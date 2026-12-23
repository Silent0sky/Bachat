<?php

declare(strict_types=1);

namespace App\Services;

use App\Core\Auth;
use App\Core\Database;
use App\Core\Session;

/**
 * Single source of truth for cart resolution + mutation bookkeeping.
 *
 * One cart, three interfaces:
 *   - normal 2D shop (/cart, /shop),
 *   - the 3D supermarket (/shop/3d),
 *   - family shared shopping (/family).
 * All read/write the SAME rows through this service — no duplicate cart systems.
 *
 * Cart scopes:
 *   personal  → carts.user_id = uid, family_group_id IS NULL
 *   family    → carts.family_group_id = gid, user_id IS NULL (shared)
 *
 * Every write bumps carts.cart_version. Clients compare versions to avoid
 * stale overwrites; the server always re-reads state before mutating.
 */
final class CartService
{
    /** Family group the user has activated for this session, if any + valid. */
    public static function activeFamilyGroup(): ?array
    {
        $gid = Session::get('family_mode_group');
        if (!$gid || !Auth::check() || Auth::role() !== 'resident') {
            return null;
        }
        $gid = (int) $gid;
        $g = Database::fetch(
            'SELECT g.* FROM family_groups g
             JOIN family_members m ON m.group_id = g.id AND m.user_id = ? AND m.status = "active"
             WHERE g.id = ? AND g.status = "active" LIMIT 1',
            [(int) Auth::id(), $gid]
        );
        return $g ?: null;
    }

    /** Get-or-create the cart the user is currently shopping with. */
    public static function activeCart(int $uid, ?int $societyId): array
    {
        $family = self::activeFamilyGroup();
        if ($family) {
            $cart = Database::fetch(
                'SELECT * FROM carts WHERE family_group_id = ? LIMIT 1',
                [(int) $family['id']]
            );
            if (!$cart) {
                Database::run(
                    'INSERT INTO carts (user_id, family_group_id, society_id, cart_version, created_at)
                     VALUES (NULL, ?, ?, 1, NOW())',
                    [(int) $family['id'], $societyId]
                );
                $cart = Database::fetch('SELECT * FROM carts WHERE family_group_id = ? LIMIT 1', [(int) $family['id']]);
            }
            return is_array($cart) ? $cart : [];
        }

        $cart = Database::fetch(
            'SELECT * FROM carts WHERE user_id = ? AND family_group_id IS NULL LIMIT 1',
            [$uid]
        );
        if (!$cart) {
            Database::run(
                'INSERT INTO carts (user_id, society_id, cart_version, created_at) VALUES (?,?,1,NOW())',
                [$uid, $societyId]
            );
            $cart = Database::fetch(
                'SELECT * FROM carts WHERE user_id = ? AND family_group_id IS NULL LIMIT 1',
                [$uid]
            );
        }
        return is_array($cart) ? $cart : [];
    }

    /** Live cart rows joined with product/variant data + effective society price. */
    public static function items(int $cartId, int $societyId): array
    {
        return Database::fetchAll(
            'SELECT ci.id AS cart_item_id, ci.variant_id, ci.qty,
                    v.id AS variant_id, v.pack_size, v.unit, v.sku, v.stock_qty, v.min_qty, v.max_qty,
                    v.is_active AS variant_active, v.reference_price,
                    p.id AS product_id, p.name_en, p.name_hi, p.name_mr, p.description, p.image,
                    p.is_active AS product_active, p.fulfillment, p.category_id,
                    b.name AS brand_name,
                    COALESCE(sp.selling_price, v.selling_price) AS unit_price
             FROM cart_items ci
             JOIN product_variants v ON v.id = ci.variant_id
             JOIN products p ON p.id = v.product_id
             LEFT JOIN brands b ON b.id = v.brand_id
             LEFT JOIN society_prices sp ON sp.variant_id = v.id AND sp.society_id = ?
             WHERE ci.cart_id = ?
             ORDER BY ci.id ASC',
            [$societyId, $cartId]
        );
    }

    public static function subtotal(array $items): float
    {
        $sum = 0.0;
        foreach ($items as $it) {
            $sum += round(((float) $it['unit_price']) * ((float) $it['qty']), 2);
        }
        return round($sum, 2);
    }

    /** Bump the cart version after any write (anti-stale sync). */
    public static function bumpVersion(int $cartId): int
    {
        Database::run('UPDATE carts SET cart_version = cart_version + 1 WHERE id = ?', [$cartId]);
        $v = Database::scalar('SELECT cart_version FROM carts WHERE id = ?', [$cartId]);
        return (int) $v;
    }

    /** Log to family activity when the cart belongs to a family group. */
    public static function logFamilyActivity(?int $familyGroupId, ?int $userId, string $action, string $detail = ''): void
    {
        if (!$familyGroupId) {
            return;
        }
        try {
            Database::run(
                'INSERT INTO family_activity (group_id, user_id, action, detail, created_at) VALUES (?,?,?,?,NOW())',
                [$familyGroupId, $userId, $action, mb_substr($detail, 0, 255)]
            );
        } catch (\Throwable) {
            // activity logging must never break cart operations
        }
    }

    /** Current family membership (any status) for a user + group. */
    public static function membership(int $groupId, int $userId): ?array
    {
        return Database::fetch(
            'SELECT * FROM family_members WHERE group_id = ? AND user_id = ? AND status IN ("active","invited") LIMIT 1',
            [$groupId, $userId]
        );
    }

    /**
     * May the current user WRITE to the active cart? Viewers are read-only
     * inside family mode. Owners and shopping members can write.
     */
    public static function canShopActiveCart(): bool
    {
        $family = self::activeFamilyGroup();
        if (!$family) {
            return true; // personal cart — always writable
        }
        $me = self::membership((int) $family['id'], (int) Auth::id());
        return in_array($me['role'] ?? 'shopping', ['owner', 'shopping'], true);
    }
}
