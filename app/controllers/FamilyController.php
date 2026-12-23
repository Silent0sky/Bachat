<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Core\Audit;
use App\Core\Auth;
use App\Core\Controller;
use App\Core\Database;
use App\Core\Features;
use App\Core\Session;
use App\Services\CartService;

/**
 * Family Shared Shopping — live synchronized shared cart.
 *
 * One family group per society owns ONE shared cart (carts.family_group_id).
 * Members in family mode shop with that cart through the normal /cart
 * endpoints; /family/state provides low-cost JSON polling so every device
 * (2D shop and 3D trolley) reflects the same server-confirmed cart.
 *
 * Authorization: society-scoped (society-level isolation), membership-checked
 * on every call, role-checked (owner / shopping / viewer). CSRF enforced by
 * the Router for all POSTs. Polling is a plain GET so it works everywhere
 * PHP polling avoids WebSockets/Redis/Node.js dependencies.
 */
final class FamilyController extends Controller
{
    private function wantsJson(): bool
    {
        return strtolower((string) ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '')) === 'xmlhttprequest'
            || str_contains(strtolower((string) ($_SERVER['HTTP_ACCEPT'] ?? '')), 'application/json');
    }

    private function myMembership(int $groupId): ?array
    {
        return CartService::membership($groupId, (int) Auth::id());
    }

    private function requireGroup(int $groupId, array $roles = []): array
    {
        $group = Database::fetch(
            'SELECT g.*, m.role AS my_role FROM family_groups g
             JOIN family_members m ON m.group_id = g.id AND m.user_id = ? AND m.status = "active"
             WHERE g.id = ? AND g.status = "active" LIMIT 1',
            [(int) Auth::id(), $groupId]
        );
        if (!$group) {
            if ($this->wantsJson()) {
                $this->json(['ok' => false, 'message' => t('family.not_member')], 403);
            }
            flash('error', t('family.not_member'));
            $this->redirect('/family');
        }
        if ($roles && !in_array($group['my_role'] ?? '', $roles, true)) {
            if ($this->wantsJson()) {
                $this->json(['ok' => false, 'message' => t('family.no_permission')], 403);
            }
            flash('error', t('family.no_permission'));
            $this->redirect('/family');
        }
        return $group;
    }

    /* ==================================================================
     *  GET /family — family hub (create / manage / switch mode)
     * ================================================================== */
    public function index(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $uid = (int) Auth::id();
        $sid = (int) Auth::societyId();

        /* all groups I belong to in this society */
        $groups = Database::fetchAll(
            'SELECT g.*, m.role AS my_role, m.status AS my_status,
                    (SELECT COUNT(*) FROM family_members fm WHERE fm.group_id = g.id AND fm.status = "active") AS member_count
             FROM family_groups g
             JOIN family_members m ON m.group_id = g.id AND m.user_id = ?
             WHERE g.society_id = ? AND g.status = "active"
             ORDER BY g.id ASC',
            [$uid, $sid]
        );

        $activeGroup = CartService::activeFamilyGroup();
        $members = [];
        $invites = [];
        $activity = [];
        $cartState = null;
        if ($activeGroup) {
            $gid = (int) $activeGroup['id'];
            $members = Database::fetchAll(
                'SELECT m.id, m.role, m.status, m.joined_at, u.name, u.email
                 FROM family_members m LEFT JOIN users u ON u.id = m.user_id
                 WHERE m.group_id = ? AND m.status = "active"
                 ORDER BY FIELD(m.role, "owner", "shopping", "viewer"), m.id ASC',
                [$gid]
            );
            if (Features::enabled('family_invites')) {
                $invites = Database::fetchAll(
                    'SELECT m.id, m.role, m.created_at, m.invite_token
                     FROM family_members m
                     WHERE m.group_id = ? AND m.status = "invited" AND m.user_id IS NULL
                     ORDER BY m.id DESC LIMIT 5',
                    [$gid]
                );
            }
            if (Features::enabled('family_activity')) {
                $activity = Database::fetchAll(
                    'SELECT a.action, a.detail, a.created_at, u.name
                     FROM family_activity a LEFT JOIN users u ON u.id = a.user_id
                     WHERE a.group_id = ? ORDER BY a.id DESC LIMIT 15',
                    [$gid]
                );
            }
            $cartId = (int) Database::scalar('SELECT id FROM carts WHERE family_group_id = ? LIMIT 1', [$gid]);
            if ($cartId) {
                $items = CartService::items($cartId, $sid);
                $cartState = [
                    'count'    => (int) round(array_sum(array_map(fn ($i) => (float) $i['qty'], $items))),
                    'subtotal' => CartService::subtotal($items),
                    'items'    => $items,
                ];
            }
        }

        $this->view('family/index', [
            'pageTitle'  => t('family.title'),
            'active'     => 'family',
            'groups'     => $groups,
            'group'      => $activeGroup,
            'members'    => $members,
            'invites'    => $invites,
            'activity'   => $activity,
            'cartState'  => $cartState,
            'flags'      => [
                'family_invites'   => Features::enabled('family_invites'),
                'family_activity'  => Features::enabled('family_activity'),
                'family_shared_checkout' => Features::enabled('family_shared_checkout'),
            ],
            'inFamilyMode' => $activeGroup !== null,
        ]);
    }

    /* ==================================================================
     *  POST /family/group — create a group (creator becomes owner)
     * ================================================================== */
    public function createGroup(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $uid = (int) Auth::id();
        $sid = (int) Auth::societyId();

        $name = mb_substr((string) ($this->post('name', '') ?? ''), 0, 80);
        if (mb_strlen(trim($name)) < 2) {
            if ($this->wantsJson()) {
                $this->json(['ok' => false, 'message' => t('family.name_required')], 422);
            }
            flash('error', t('family.name_required'));
            $this->redirect('/family');
        }

        $existing = Database::scalar(
            'SELECT COUNT(*) FROM family_groups g JOIN family_members m ON m.group_id = g.id AND m.user_id = ?
             WHERE g.society_id = ? AND g.status = "active"',
            [$uid, $sid]
        );
        if ((int) $existing >= 3) {
            if ($this->wantsJson()) {
                $this->json(['ok' => false, 'message' => t('family.too_many_groups')], 422);
            }
            flash('error', t('family.too_many_groups'));
            $this->redirect('/family');
        }

        $code = self::randomCode();
        Database::run(
            'INSERT INTO family_groups (society_id, name, owner_user_id, invite_code, cart_version, status, created_at)
             VALUES (?,?,?,?,1,"active",NOW())',
            [$sid, $name, $uid, $code]
        );
        $gid = (int) Database::pdo()->lastInsertId();
        Database::run(
            'INSERT INTO family_members (group_id, user_id, role, status, joined_at, created_at)
             VALUES (?,?, "owner", "active", NOW(), NOW())',
            [$gid, $uid]
        );
        CartService::logFamilyActivity($gid, $uid, 'group.created', $name);
        Audit::log('family.group_created', 'family_group', $gid, ['name' => $name]);

        if ($this->wantsJson()) {
            $this->json(['ok' => true, 'group_id' => $gid, 'name' => $name]);
        }
        flash('success', t('family.created'));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  POST /family/invite — create an invitation link/token (owner)
     * ================================================================== */
    public function invite(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        if (!Features::enabled('family_invites')) {
            flash('error', t('features.disabled_msg'));
            $this->redirect('/family');
        }
        $gid = (int) ($this->post('group_id', 0) ?? 0);
        $group = $this->requireGroup($gid, ['owner']);

        $activeCount = (int) Database::scalar(
            'SELECT COUNT(*) FROM family_members WHERE group_id = ? AND status = "active"', [$gid]
        );
        if ($activeCount >= 8) {
            flash('error', t('family.group_full'));
            $this->redirect('/family');
        }
        $pending = (int) Database::scalar(
            'SELECT COUNT(*) FROM family_members WHERE group_id = ? AND status = "invited" AND user_id IS NULL', [$gid]
        );
        if ($pending >= 5) {
            flash('error', t('family.too_many_invites'));
            $this->redirect('/family');
        }

        $role = $this->post('role') === 'viewer' ? 'viewer' : 'shopping';
        $token = bin2hex(random_bytes(24));
        Database::run(
            'INSERT INTO family_members (group_id, user_id, role, status, invite_token, invited_by, created_at)
             VALUES (?, NULL, ?, "invited", ?, ?, NOW())',
            [$gid, $role, $token, (int) Auth::id()]
        );
        CartService::logFamilyActivity($gid, (int) Auth::id(), 'member.invited', $role);

        if ($this->wantsJson()) {
            $this->json(['ok' => true, 'join_url' => url('/family/join/' . $token), 'role' => $role]);
        }
        flash('success', t('family.invite_created'));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  GET /family/join/{code} — preview invitation (token or group code)
     * ================================================================== */
    public function showJoin(string $code): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $code = trim($code);
        $invite = Database::fetch(
            'SELECT m.id AS member_row_id, m.role, m.status, m.user_id, g.id AS group_id, g.name, g.invite_code,
                    s.name AS society_name, u.name AS invited_by_name
             FROM family_members m
             JOIN family_groups g ON g.id = m.group_id AND g.status = "active"
             JOIN societies s ON s.id = g.society_id
             LEFT JOIN users u ON u.id = m.invited_by
             WHERE m.invite_token = ? OR (m.user_id IS NULL AND g.invite_code = ?)
             ORDER BY m.id DESC LIMIT 1',
            [$code, $code]
        );
        if (!$invite || $invite['status'] !== 'invited' || $invite['user_id'] !== null) {
            http_response_code(404);
            include APP . '/views/errors/404.php';
            exit;
        }
        $inSociety = Database::scalar(
            'SELECT COUNT(*) FROM family_groups WHERE id = ? AND society_id = ?',
            [(int) $invite['group_id'], (int) Auth::societyId()]
        );
        if ((int) $inSociety === 0) {
            flash('error', t('family.other_society'));   // society-level isolation
            $this->redirect('/family');
        }
        $this->view('family/join', [
            'pageTitle' => t('family.join_title'),
            'active'    => 'family',
            'invite'    => $invite,
            'code'      => $code,
        ]);
    }

    /* ==================================================================
     *  POST /family/join — accept invitation
     * ================================================================== */
    public function join(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        if (!Features::enabled('family_invites')) {
            flash('error', t('features.disabled_msg'));
            $this->redirect('/family');
        }
        $uid  = (int) Auth::id();
        $code = (string) ($this->post('code', '') ?? '');

        $invite = Database::fetch(
            'SELECT m.id AS member_row_id, m.role, m.status, m.user_id, g.id AS group_id, g.society_id
             FROM family_members m JOIN family_groups g ON g.id = m.group_id AND g.status = "active"
             WHERE m.invite_token = ? OR (m.user_id IS NULL AND g.invite_code = ?)
             ORDER BY m.id DESC LIMIT 1',
            [$code, $code]
        );
        if (!$invite || $invite['status'] !== 'invited' || $invite['user_id'] !== null) {
            flash('error', t('family.invite_invalid'));
            $this->redirect('/family');
        }
        if ((int) $invite['society_id'] !== (int) Auth::societyId()) {
            flash('error', t('family.other_society'));   // society-level isolation
            $this->redirect('/family');
        }

        $already = Database::fetch(
            'SELECT id FROM family_members WHERE group_id = ? AND user_id = ? LIMIT 1',
            [(int) $invite['group_id'], $uid]
        );
        if ($already) {
            Database::run('DELETE FROM family_members WHERE id = ?', [(int) $invite['member_row_id']]);
            Database::run(
                'UPDATE family_members SET role = ?, status = "active", joined_at = NOW() WHERE id = ?',
                [$invite['role'], (int) $already['id']]
            );
        } else {
            Database::run(
                'UPDATE family_members SET user_id = ?, status = "active", joined_at = NOW() WHERE id = ?',
                [$uid, (int) $invite['member_row_id']]
            );
        }
        CartService::logFamilyActivity((int) $invite['group_id'], $uid, 'member.joined', (string) (auth_user()['name'] ?? ''));
        flash('success', t('family.joined'));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  POST /family/mode — activate / deactivate family shopping mode
     * ================================================================== */
    public function mode(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        if (!Features::enabled('family_shopping')) {
            Session::forget('family_mode_group');
            if ($this->wantsJson()) {
                $this->json(['ok' => false, 'message' => t('features.disabled_msg')], 403);
            }
            flash('error', t('features.disabled_msg'));
            $this->redirect('/family');
        }
        $gid = (int) ($this->post('group_id', 0) ?? 0);
        if ($gid <= 0) {
            Session::forget('family_mode_group');
            CartService::logFamilyActivity(null, (int) Auth::id(), 'mode.personal', '');
            if ($this->wantsJson()) {
                $this->json(['ok' => true, 'familyMode' => false]);
            }
            flash('success', t('family.mode_personal'));
            $this->redirect('/family');
        }
        $group = $this->requireGroup($gid);
        Session::set('family_mode_group', (int) $group['id']);
        CartService::logFamilyActivity((int) $group['id'], (int) Auth::id(), 'mode.family', '');
        if ($this->wantsJson()) {
            $this->json(['ok' => true, 'familyMode' => true, 'group' => ['id' => (int) $group['id'], 'name' => (string) $group['name']]]);
        }
        flash('success', t('family.mode_family_on', ['name' => (string) $group['name']]));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  POST /family/members/{id}/role — owner changes a member role
     * ================================================================== */
    public function setRole(string $id): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $mid    = (int) $id;
        $member = Database::fetch('SELECT * FROM family_members WHERE id = ? LIMIT 1', [$mid]);
        if (!$member) {
            flash('error', t('common.error'));
            $this->redirect('/family');
        }
        $group = $this->requireGroup((int) $member['group_id'], ['owner']);
        if ((int) $member['user_id'] === (int) Auth::id() || $member['role'] === 'owner') {
            flash('error', t('family.cant_change_owner'));
            $this->redirect('/family');
        }
        $role = (string) ($this->post('role', '') ?? '');
        if (!in_array($role, ['shopping', 'viewer'], true)) {
            flash('error', t('common.error'));
            $this->redirect('/family');
        }
        Database::run('UPDATE family_members SET role = ? WHERE id = ?', [$role, $mid]);
        CartService::logFamilyActivity((int) $group['id'], (int) Auth::id(), 'member.role', $role);
        flash('success', t('family.role_updated'));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  POST /family/members/{id}/remove — owner removes a member
     * ================================================================== */
    public function removeMember(string $id): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $mid    = (int) $id;
        $member = Database::fetch('SELECT * FROM family_members WHERE id = ? LIMIT 1', [$mid]);
        if (!$member) {
            flash('error', t('common.error'));
            $this->redirect('/family');
        }
        $group = $this->requireGroup((int) $member['group_id'], ['owner']);
        if ($member['role'] === 'owner' || (int) $member['user_id'] === (int) Auth::id()) {
            flash('error', t('family.cant_remove_owner'));
            $this->redirect('/family');
        }
        Database::run('UPDATE family_members SET status = "removed", invite_token = NULL WHERE id = ?', [$mid]);
        /* if the removed member was in this family's mode, drop their session flag */
        if ((int) (Session::get('family_mode_group') ?? 0) === (int) $group['id']) {
            Session::forget('family_mode_group');
        }
        CartService::logFamilyActivity((int) $group['id'], (int) Auth::id(), 'member.removed', (string) $member['user_id']);
        flash('success', t('family.member_removed'));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  POST /family/leave — member leaves the group
     * ================================================================== */
    public function leave(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $gid = (int) ($this->post('group_id', 0) ?? 0);
        $member = Database::fetch(
            'SELECT * FROM family_members WHERE group_id = ? AND user_id = ? LIMIT 1',
            [$gid, (int) Auth::id()]
        );
        if ($member && $member['role'] !== 'owner') {
            Database::run('UPDATE family_members SET status = "removed", invite_token = NULL WHERE id = ?', [(int) $member['id']]);
            CartService::logFamilyActivity($gid, (int) Auth::id(), 'member.left', '');
            if ((int) (Session::get('family_mode_group') ?? 0) === $gid) {
                Session::forget('family_mode_group');
            }
            flash('success', t('family.left'));
        } elseif ($member) {
            flash('error', t('family.owner_cannot_leave'));
        }
        $this->redirect('/family');
    }

    /* ==================================================================
     *  POST /family/delete — owner deletes (archives) the group
     * ================================================================== */
    public function deleteGroup(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        $gid = (int) ($this->post('group_id', 0) ?? 0);
        $group = $this->requireGroup($gid, ['owner']);
        Database::run('UPDATE family_groups SET status = "deleted" WHERE id = ?', [$gid]);
        Session::forget('family_mode_group');
        Audit::log('family.group_deleted', 'family_group', $gid, ['name' => (string) $group['name']]);
        flash('success', t('family.deleted'));
        $this->redirect('/family');
    }

    /* ==================================================================
     *  GET /family/state — JSON polling endpoint (live sync)
     *  Returns cart version + items + members; clients compare `version`
     *  and refresh only when it moved (cheap on shared hosting).
     * ================================================================== */
    public function state(): void
    {
        $this->requireRole(['resident']);
        $this->requireMembership();
        if (!$this->wantsJson()) {
            $this->redirect('/family');
        }
        $family = CartService::activeFamilyGroup();
        if (!$family) {
            $this->json(['ok' => true, 'familyMode' => false, 'version' => null, 'cart' => ['count' => 0, 'items' => []]]);
        }
        $gid = (int) $family['id'];
        $sid = (int) Auth::societyId();
        $me  = $this->myMembership($gid);

        $cartId  = (int) Database::scalar('SELECT id FROM carts WHERE family_group_id = ? LIMIT 1', [$gid]);
        $items   = $cartId ? CartService::items($cartId, $sid) : [];
        $version = (int) $family['cart_version'];
        if ($cartId) {
            $version = max($version, (int) Database::scalar('SELECT cart_version FROM carts WHERE id = ?', [$cartId]));
        }

        $members = Database::fetchAll(
            'SELECT u.name, m.role FROM family_members m JOIN users u ON u.id = m.user_id
             WHERE m.group_id = ? AND m.status = "active" ORDER BY m.id ASC LIMIT 10',
            [$gid]
        );

        $activity = [];
        if (Features::enabled('family_activity')) {
            $activity = Database::fetchAll(
                'SELECT a.action, a.detail, a.created_at, u.name
                 FROM family_activity a LEFT JOIN users u ON u.id = a.user_id
                 WHERE a.group_id = ? ORDER BY a.id DESC LIMIT 8',
                [$gid]
            );
        }

        $canShop = in_array($me['role'] ?? 'shopping', ['owner', 'shopping'], true)
            && Features::enabled('family_shopping');

        $this->json([
            'ok'         => true,
            'familyMode' => true,
            'group'      => ['id' => $gid, 'name' => (string) $family['name']],
            'version'    => $version,
            'members'    => array_map(fn ($m) => ['name' => $m['name'] ?? '?', 'role' => $m['role']], $members),
            'canShop'    => $canShop,
            'canCheckout'=> $canShop && Features::enabled('family_shared_checkout'),
            'cart'       => [
                'count'    => (int) round(array_sum(array_map(fn ($i) => (float) $i['qty'], $items))),
                'subtotal' => CartService::subtotal($items),
                'version'  => $version,
                'items'    => array_map(fn ($i) => [
                    'variantId' => (int) $i['variant_id'],
                    'name'      => product_name($i),
                    'packSize'  => pack_label($i['pack_size'], $i['unit']),
                    'qty'       => (float) $i['qty'],
                    'price'     => round((float) $i['unit_price'], 2),
                    'imageUrl'  => upload_url($i['image']),
                ], $items),
            ],
            'activity' => array_map(fn ($a) => [
                'action' => $a['action'], 'detail' => $a['detail'],
                'by' => $a['name'] ?? '—', 'at' => human_dt($a['created_at']),
            ], $activity),
        ]);
    }

    private static function randomCode(): string
    {
        $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        $code = '';
        for ($i = 0; $i < 12; $i++) {
            $code .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        }
        return $code;
    }
}
