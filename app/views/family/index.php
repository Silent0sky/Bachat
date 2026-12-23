<?php
/**
 * Family Shared Shopping hub.
 * Vars: $groups, $group (active in family mode), $members, $invites,
 *       $activity, $cartState, $flags, $inFamilyMode
 */
use App\Core\Features;
?>
<div class="mb-4">
  <h1 class="section-title mb-1"><?= e(t('family.title')) ?></h1>
  <p class="text-muted small mb-0"><?= e(t('family.subtitle')) ?></p>
</div>

<div class="row g-4">
  <div class="col-lg-8">
    <?php if (!empty($flags['family_shared_checkout']) && $inFamilyMode && $cartState): ?>
    <div class="b-card mb-4 fade-up border-success">
      <div class="d-flex align-items-center justify-content-between flex-wrap gap-2">
        <div>
          <h2 class="h6 fw-bold text-brand mb-1"><?= e(t('family.shared_cart')) ?> — <?= e($group['name'] ?? '') ?></h2>
          <p class="small text-muted mb-0">
            <?= e(t('family.cart_items', ['n' => (string) ($cartState['count'] ?? 0)])) ?>
            · <?= e(t('family.cart_subtotal')) ?> <strong><?= e(money($cartState['subtotal'] ?? 0)) ?></strong>
          </p>
        </div>
        <div class="d-flex gap-2">
          <a class="btn btn-brand btn-sm" href="<?= url('/cart') ?>"><?= e(t('family.open_cart')) ?></a>
          <a class="btn btn-outline-success btn-sm" href="<?= url('/checkout') ?>"><?= e(t('family.checkout')) ?></a>
        </div>
      </div>
      <div class="small text-muted mt-2" id="family-sync-indicator" data-poll="1">
        <span class="spinner-border spinner-border-sm me-1" style="width:.8em;height:.8em;"></span>
        <?= e(t('family.syncing')) ?>
      </div>
    </div>
    <?php endif; ?>

    <?php foreach ($groups as $g): ?>
    <?php $isOwner = ($g['my_role'] ?? '') === 'owner'; ?>
    <div class="b-card mb-3 fade-up">
      <div class="d-flex align-items-start justify-content-between flex-wrap gap-2">
        <div>
          <h2 class="h6 fw-bold mb-1"><?= e($g['name']) ?>
            <span class="badge <?= $isOwner ? 'b-badge-green' : 'b-badge-blue' ?> ms-1"><?= e(t('family.role.' . ($g['my_role'] ?? 'shopping'))) ?></span>
          </h2>
          <p class="small text-muted mb-0">
            <?= e(t('family.members_count', ['n' => (string) $g['member_count']])) ?>
            · <?= e(t('family.code')) ?> <code><?= e($g['invite_code']) ?></code>
          </p>
        </div>
        <div class="d-flex gap-2 flex-wrap">
          <?php if (isset($group['id']) && (int) $group['id'] === (int) $g['id']): ?>
            <form method="post" action="<?= url('/family/mode') ?>" class="d-inline">
              <?= csrf_field() ?><input type="hidden" name="group_id" value="0">
              <button class="btn btn-sm btn-outline-secondary"><?= e(t('family.mode_off')) ?></button>
            </form>
          <?php else: ?>
            <form method="post" action="<?= url('/family/mode') ?>" class="d-inline">
              <?= csrf_field() ?><input type="hidden" name="group_id" value="<?= (int) $g['id'] ?>">
              <button class="btn btn-sm btn-brand"><?= e(t('family.shop_together')) ?></button>
            </form>
          <?php endif; ?>
          <?php if ($isOwner): ?>
            <form method="post" action="<?= url('/family/delete') ?>" class="d-inline" data-confirm="<?= e(t('family.confirm_delete')) ?>">
              <?= csrf_field() ?><input type="hidden" name="group_id" value="<?= (int) $g['id'] ?>">
              <button class="btn btn-sm btn-outline-danger"><?= e(t('family.delete')) ?></button>
            </form>
          <?php else: ?>
            <form method="post" action="<?= url('/family/leave') ?>" class="d-inline" data-confirm="<?= e(t('family.confirm_leave')) ?>">
              <?= csrf_field() ?><input type="hidden" name="group_id" value="<?= (int) $g['id'] ?>">
              <button class="btn btn-sm btn-outline-danger"><?= e(t('family.leave')) ?></button>
            </form>
          <?php endif; ?>
        </div>
      </div>
    </div>
    <?php endforeach; ?>

    <div class="b-card mb-4 fade-up">
      <h2 class="h6 fw-bold text-brand mb-3"><?= e(t('family.create_title')) ?></h2>
      <form method="post" action="<?= url('/family/group') ?>" class="row g-2 align-items-end">
        <?= csrf_field() ?>
        <div class="col-sm-8">
          <label class="form-label small fw-semibold mb-1"><?= e(t('family.name')) ?></label>
          <input class="form-control" name="name" maxlength="80" required placeholder="<?= e(t('family.name_placeholder')) ?>">
        </div>
        <div class="col-sm-4">
          <button class="btn btn-brand w-100"><?= e(t('family.create')) ?></button>
        </div>
      </form>
    </div>

    <?php if ($inFamilyMode && $members): ?>
    <div class="b-card mb-4 fade-up">
      <h2 class="h6 fw-bold text-brand mb-3"><?= e(t('family.members_title')) ?></h2>
      <div class="table-responsive">
        <table class="table align-middle">
          <thead><tr><th><?= e(t('common.name')) ?></th><th><?= e(t('common.email')) ?></th><th><?= e(t('family.role')) ?></th><th class="text-end"></th></tr></thead>
          <tbody>
          <?php foreach ($members as $m): $iAmOwner = ($group['my_role'] ?? '') === 'owner'; ?>
            <tr>
              <td class="fw-semibold"><?= e($m['name'] ?? '—') ?></td>
              <td class="small text-muted"><?= e($m['email'] ?? '—') ?></td>
              <td>
                <?php if ($iAmOwner && $m['role'] !== 'owner'): ?>
                  <form method="post" action="<?= url('/family/members/' . (int) $m['id'] . '/role') ?>" class="d-flex gap-2 align-items-center">
                    <?= csrf_field() ?>
                    <select name="role" class="form-select form-select-sm" style="width:auto;">
                      <option value="shopping" <?= $m['role'] === 'shopping' ? 'selected' : '' ?>><?= e(t('family.role.shopping')) ?></option>
                      <option value="viewer" <?= $m['role'] === 'viewer' ? 'selected' : '' ?>><?= e(t('family.role.viewer')) ?></option>
                    </select>
                    <button class="btn btn-sm btn-outline-brand"><?= e(t('common.save')) ?></button>
                  </form>
                <?php else: ?>
                  <span class="badge <?= $m['role'] === 'owner' ? 'b-badge-green' : 'b-badge-blue' ?>"><?= e(t('family.role.' . $m['role'])) ?></span>
                <?php endif; ?>
              </td>
              <td class="text-end">
                <?php if ($iAmOwner && $m['role'] !== 'owner'): ?>
                  <form method="post" action="<?= url('/family/members/' . (int) $m['id'] . '/remove') ?>" class="d-inline" data-confirm="<?= e(t('family.confirm_remove')) ?>">
                    <?= csrf_field() ?>
                    <button class="btn btn-sm btn-outline-danger"><?= e(t('family.remove')) ?></button>
                  </form>
                <?php endif; ?>
              </td>
            </tr>
          <?php endforeach; ?>
          </tbody>
        </table>
      </div>

      <?php if (!empty($flags['family_invites'])): ?>
      <hr class="my-3">
      <h3 class="h6 fw-bold mb-2"><?= e(t('family.invite_title')) ?></h3>
      <form method="post" action="<?= url('/family/invite') ?>" class="row g-2 align-items-end" id="family-invite-form">
        <?= csrf_field() ?>
        <input type="hidden" name="group_id" value="<?= (int) ($group['id'] ?? 0) ?>">
        <div class="col-sm-5">
          <label class="form-label small fw-semibold mb-1"><?= e(t('family.invite_role')) ?></label>
          <select name="role" class="form-select">
            <option value="shopping"><?= e(t('family.role.shopping')) ?></option>
            <option value="viewer"><?= e(t('family.role.viewer')) ?></option>
          </select>
        </div>
        <div class="col-sm-4">
          <button class="btn btn-brand w-100"><?= e(t('family.invite_create')) ?></button>
        </div>
      </form>
      <div id="family-invite-result" class="mt-2"></div>
      <?php if ($invites): ?>
        <p class="small text-muted mt-3 mb-1"><?= e(t('family.pending_invites')) ?></p>
        <ul class="small text-muted mb-0">
          <?php foreach ($invites as $inv): ?>
            <li><?= e(t('family.role.' . $inv['role'])) ?> · <code><?= e(url('/family/join/' . $inv['invite_token'])) ?></code> · <?= e(human_dt($inv['created_at'])) ?></li>
          <?php endforeach; ?>
        </ul>
      <?php endif; ?>
      <?php endif; ?>
    </div>
    <?php endif; ?>
  </div>

  <div class="col-lg-4">
    <?php if (!empty($flags['family_activity'])): ?>
    <div class="b-card mb-4 fade-up">
      <h2 class="h6 fw-bold text-brand mb-3"><?= e(t('family.activity_title')) ?></h2>
      <?php if ($activity): ?>
        <ul class="list-unstyled mb-0 family-activity">
          <?php foreach ($activity as $a): ?>
            <li class="pb-2 mb-2 border-bottom">
              <span class="small fw-semibold"><?= e($a['name'] ?? '—') ?></span>
              <span class="small text-muted">— <?= e(t('family.action.' . $a['action'], $a['action'])) ?></span>
              <?php if ($a['detail']): ?><div class="small text-muted"><?= e($a['detail']) ?></div><?php endif; ?>
              <div class="small text-muted"><?= e(human_dt($a['created_at'])) ?></div>
            </li>
          <?php endforeach; ?>
        </ul>
      <?php else: ?>
        <p class="small text-muted mb-0"><?= e(t('family.activity_empty')) ?></p>
      <?php endif; ?>
    </div>
    <?php endif; ?>

    <div class="b-card mb-4 fade-up">
      <h2 class="h6 fw-bold text-brand mb-2"><?= e(t('family.how_title')) ?></h2>
      <ol class="small text-muted mb-0 ps-3">
        <li><?= e(t('family.how1')) ?></li>
        <li><?= e(t('family.how2')) ?></li>
        <li><?= e(t('family.how3')) ?></li>
        <li><?= e(t('family.how4')) ?></li>
      </ol>
    </div>
  </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  /* confirm dialogs */
  document.querySelectorAll('form[data-confirm]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      if (!window.confirm(f.getAttribute('data-confirm'))) e.preventDefault();
    });
  });

  /* invite → show shareable link inline */
  var inviteForm = document.getElementById('family-invite-form');
  if (inviteForm) inviteForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(inviteForm);
    fd.append('_token', window.BACHAT_CSRF);
    fetch(window.BACHAT_URL + 'family/invite', {
      method: 'POST', body: fd, headers: { 'X-Requested-With': 'XMLHttpRequest' }
    }).then(function (r) { return r.json(); }).then(function (j) {
      var box = document.getElementById('family-invite-result');
      if (j && j.ok) {
        box.innerHTML = '<div class="alert alert-success py-2 small mb-0">' +
          '<strong><?= e(t('family.invite_ready')) ?></strong><br>' +
          '<input class="form-control form-control-sm mt-1" readonly value="' + j.join_url + '" onclick="this.select()">';
      } else {
        box.innerHTML = '<div class="alert alert-danger py-2 small mb-0">' + ((j && j.message) || 'Error') + '</div>';
      }
    }).catch(function () { inviteForm.submit(); });
  });

  /* live sync indicator: poll /family/state while on this page */
  var ind = document.getElementById('family-sync-indicator');
  if (ind) {
    setInterval(function () {
      if (document.hidden) return;
      fetch(window.BACHAT_URL + 'family/state', { headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.familyMode) return;
          ind.textContent = '<?= e(t('family.sync_ok', ['n' => ':n'])) ?>'.replace(':n', String((j.members || []).length)) +
            ' · <?= e(t('family.cart_items', ['n' => ':c'])) ?>'.replace(':c', String(j.cart.count)) +
            ' · v' + j.version;
        })
        .catch(function () {});
    }, 6000);
  }
});
</script>
<style>
.btn-outline-brand { color: var(--b-green, #28A66A); border-color: var(--b-green, #28A66A); }
.btn-outline-brand:hover { color: #fff; background: var(--b-green, #28A66A); }
</style>
