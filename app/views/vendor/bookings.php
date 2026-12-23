<?php
/** Vendor: service bookings. Vars: $bookings, $stats */
$sname = fn (array $b): string => (string) ($b['name_' . lang()] ?? '') !== '' ? (string) $b['name_' . lang()] : (string) $b['name_en'];
?>
<div class="b-main-header d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
  <div>
    <h1 class="section-title mb-1"><?= e(t('bookings.vendor_title')) ?></h1>
    <p class="text-muted small mb-0"><?= e(t('bookings.vendor_sub')) ?></p>
  </div>
  <a class="btn btn-soft btn-sm b-btn-pill" href="<?= url('/vendor/reviews') ?>">
    <i data-lucide="star" width="14" height="14"></i> <?= e(t('bookings.vendor_reviews_title')) ?>
  </a>
</div>

<div class="row g-3 mb-4">
  <div class="col-6 col-lg-4">
    <div class="b-card stat-card">
      <div class="stat-value"><?= (int) $stats['pending'] ?></div>
      <div class="stat-label"><?= e(t('common.status')) ?>: pending</div>
      <div class="stat-icon bg-brand-soft"><i data-lucide="inbox"></i></div>
    </div>
  </div>
  <div class="col-6 col-lg-4">
    <div class="b-card stat-card">
      <div class="stat-value"><?= (int) $stats['active'] ?></div>
      <div class="stat-label">Active jobs</div>
      <div class="stat-icon bg-brand-soft"><i data-lucide="wrench"></i></div>
    </div>
  </div>
  <div class="col-6 col-lg-4">
    <div class="b-card stat-card">
      <div class="stat-value"><?= (int) $stats['completed'] ?></div>
      <div class="stat-label">Completed</div>
      <div class="stat-icon bg-brand-soft"><i data-lucide="check-circle-2"></i></div>
    </div>
  </div>
</div>

<?php if (empty($bookings)): ?>
  <div class="empty-state b-card">
    <i data-lucide="calendar-check"></i>
    <p><?= e(t('bookings.vendor_none')) ?></p>
  </div>
<?php else: ?>
<div class="b-table">
  <div class="table-responsive">
    <table class="table align-middle mb-0">
      <thead>
        <tr>
          <th><?= e(t('bookings.booking_no')) ?></th>
          <th><?= e(t('bookings.service')) ?></th>
          <th><?= e(t('bookings.vendor_resident')) ?></th>
          <th><?= e(t('bookings.slot')) ?></th>
          <th><?= e(t('common.price')) ?></th>
          <th><?= e(t('common.status')) ?></th>
          <th class="text-end"><?= e(t('common.actions')) ?></th>
        </tr>
      </thead>
      <tbody>
        <?php foreach ($bookings as $b):
            $id = (int) $b['id'];
            $canAccept = $b['status'] === 'pending';
            $canStart  = in_array($b['status'], ['confirmed', 'assigned'], true);
            $canDone   = $b['status'] === 'in_progress';
            $canCancel = in_array($b['status'], ['pending', 'confirmed', 'assigned'], true);
            $needAction = $canAccept || $canStart || $canDone || $canCancel;
        ?>
        <tr>
          <td>
            <div class="fw-semibold"><?= e($b['booking_no']) ?></div>
            <div class="small text-muted"><?= e(human_date($b['created_at'])) ?></div>
          </td>
          <td>
            <div class="small fw-semibold"><?= e($sname($b)) ?></div>
            <div class="small text-muted"><?= e($b['category']) ?> · <?= e(t('services.duration_mins', ['n' => (string) (int) $b['duration_mins']])) ?></div>
          </td>
          <td class="small">
            <?= e($b['resident_name'] ?? '—') ?>
            <div class="text-muted"><?= e($b['society_name'] ?? '') ?></div>
          </td>
          <td class="small"><?= e(human_dt($b['slot_at'])) ?></td>
          <td class="fw-semibold"><?= e(money($b['price'])) ?></td>
          <td>
            <span class="<?= status_badge($b['status']) ?>"><?= e(ucfirst(str_replace('_', ' ', (string) $b['status']))) ?></span>
            <?php if (!empty($b['campaign_title'])): ?>
              <div class="small text-muted mt-1"><?= e(t('bookings.group_deal')) ?></div>
            <?php endif; ?>
          </td>
          <td class="text-end" style="min-width:210px;">
            <?php if ($canAccept): ?>
              <form method="post" action="<?= url('/vendor/bookings/' . $id . '/status') ?>" class="d-inline">
                <?= csrf_field() ?><input type="hidden" name="action" value="accept">
                <button class="btn btn-brand btn-sm b-btn-pill"><?= e(t('bookings.vendor_accept')) ?></button>
              </form>
            <?php endif; ?>
            <?php if ($canStart): ?>
              <form method="post" action="<?= url('/vendor/bookings/' . $id . '/status') ?>" class="d-inline">
                <?= csrf_field() ?><input type="hidden" name="action" value="start">
                <button class="btn btn-forest btn-sm b-btn-pill"><?= e(t('bookings.vendor_start')) ?></button>
              </form>
            <?php endif; ?>
            <?php if ($needAction): ?>
              <button class="btn btn-soft btn-sm b-btn-pill" type="button" data-bs-toggle="collapse" data-bs-target="#vb-<?= $id ?>">
                <i data-lucide="more-horizontal" width="14" height="14"></i>
              </button>
            <?php endif; ?>
          </td>
        </tr>
        <?php if ($needAction): ?>
        <tr class="collapse" id="vb-<?= $id ?>">
          <td colspan="7" class="bg-brand-soft">
            <div class="row g-3">
              <div class="col-md-5 small">
                <div class="fw-semibold text-muted"><?= e(t('bookings.address')) ?></div>
                <div><?= e($b['address_text'] ?: '—') ?></div>
                <div class="mt-1"><?= e(t('bookings.phone')) ?>:
                  <?php if (!empty($b['contact_phone'])): ?>
                    <a href="tel:<?= e($b['contact_phone']) ?>" class="text-decoration-none fw-semibold"><?= e($b['contact_phone']) ?></a>
                  <?php else: ?>—<?php endif; ?>
                </div>
                <?php if (!empty($b['notes'])): ?>
                  <div class="mt-1 text-muted"><?= e(t('common.notes')) ?>: <?= e($b['notes']) ?></div>
                <?php endif; ?>
              </div>

              <?php if ($canDone): ?>
              <div class="col-md-4">
                <div class="b-note mb-2"><i data-lucide="key-round"></i><span><?= e(t('bookings.vendor_complete_hint')) ?></span></div>
                <form method="post" action="<?= url('/vendor/bookings/' . $id . '/status') ?>" class="d-flex gap-2 align-items-end">
                  <?= csrf_field() ?>
                  <input type="hidden" name="action" value="complete">
                  <div class="flex-grow-1">
                    <label class="form-label small fw-semibold mb-1"><?= e(t('bookings.vendor_otp_label')) ?></label>
                    <input type="text" class="form-control form-control-sm" name="otp" inputmode="numeric"
                           pattern="\d{6}" maxlength="6" placeholder="••••••" style="letter-spacing:4px;" required>
                  </div>
                  <button type="submit" class="btn btn-forest btn-sm b-btn-pill">
                    <i data-lucide="check" width="14" height="14"></i> <?= e(t('bookings.vendor_complete')) ?>
                  </button>
                </form>
              </div>
              <?php endif; ?>

              <?php if ($canCancel): ?>
              <div class="col-md-<?= $canDone ? '3' : '7' ?>">
                <form method="post" action="<?= url('/vendor/bookings/' . $id . '/status') ?>" class="d-flex gap-2 align-items-end"
                      data-confirm="<?= e(t('services.cancel_confirm')) ?>">
                  <?= csrf_field() ?>
                  <input type="hidden" name="action" value="cancel">
                  <div class="flex-grow-1">
                    <label class="form-label small fw-semibold mb-1"><?= e(t('bookings.vendor_reason')) ?></label>
                    <input type="text" class="form-control form-control-sm" name="reason" maxlength="255" required>
                  </div>
                  <button type="submit" class="btn btn-outline-danger btn-sm b-btn-pill">
                    <i data-lucide="x-circle" width="14" height="14"></i> <?= e(t('bookings.vendor_cancel')) ?>
                  </button>
                </form>
              </div>
              <?php endif; ?>
            </div>
          </td>
        </tr>
        <?php endif; ?>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
<?php endif; ?>
