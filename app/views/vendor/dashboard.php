<?php
/**
 * Vendor dashboard. Vars: $openRfqs, $openRfqCount, $qSubmitted, $qSelected,
 *                         $posInProgress, $latestPos, $listings, $listingsActive
 */
?>
<h1 class="section-title mt-4"><?= e(t('vendor.dashboard_title')) ?></h1>
<p class="text-muted mb-4"><?= e(t('vendor.dashboard_sub')) ?></p>

<div class="row g-3 mb-4">
  <div class="col-6 col-lg-3">
    <div class="b-card stat-card h-100">
      <div class="stat-icon bg-brand-soft"><i data-lucide="file-text" class="text-brand"></i></div>
      <div class="stat-value"><?= (int) $openRfqCount ?></div>
      <div class="stat-label"><?= e(t('vendor.open_rfqs')) ?></div>
    </div>
  </div>
  <div class="col-6 col-lg-3">
    <div class="b-card stat-card h-100">
      <div class="stat-icon bg-brand-soft"><i data-lucide="send" class="text-brand"></i></div>
      <div class="stat-value"><?= (int) $qSubmitted ?></div>
      <div class="stat-label"><?= e(t('vendor.quotations_submitted')) ?></div>
    </div>
  </div>
  <div class="col-6 col-lg-3">
    <div class="b-card stat-card h-100">
      <div class="stat-icon bg-brand-soft"><i data-lucide="badge-check" class="text-brand"></i></div>
      <div class="stat-value"><?= (int) $qSelected ?></div>
      <div class="stat-label"><?= e(t('vendor.quotations_selected')) ?></div>
    </div>
  </div>
  <div class="col-6 col-lg-3">
    <div class="b-card stat-card h-100">
      <div class="stat-icon bg-brand-soft"><i data-lucide="truck" class="text-brand"></i></div>
      <div class="stat-value"><?= (int) $posInProgress ?></div>
      <div class="stat-label"><?= e(t('vendor.pos_in_progress')) ?></div>
    </div>
  </div>
</div>

<div class="row g-4">
  <div class="col-12 col-lg-7">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2 class="h6 fw-bold text-muted text-uppercase mb-0"><?= e(t('vendor.open_rfq_list')) ?></h2>
      <a href="<?= url('/vendor/quotations') ?>" class="btn btn-sm btn-outline-brand b-btn-pill"><?= e(t('vendor.quotations_title')) ?></a>
    </div>
    <?php if (!$openRfqs): ?>
      <div class="empty-state b-card"><i data-lucide="check-circle-2"></i><p class="mt-2"><?= e(t('vendor.rfq_none')) ?></p></div>
    <?php else: ?>
      <?php foreach ($openRfqs as $c): ?>
        <a href="<?= url('/vendor/quotations#camp-' . (int) $c['id']) ?>" class="list-tile mb-2 text-decoration-none text-reset">
          <span class="b-icon-tile bg-brand-soft rounded-3 d-flex align-items-center justify-content-center" style="width:42px;height:42px;flex:0 0 42px;">
            <i data-lucide="megaphone" width="18" height="18" class="text-brand"></i>
          </span>
          <span class="flex-grow-1">
            <span class="d-block fw-semibold"><?= e($c['title']) ?></span>
            <span class="d-block small text-muted">
              <?= e(t('common.deadline')) ?>: <?= e(human_dt($c['deadline'])) ?>
            </span>
          </span>
          <i data-lucide="chevron-right" width="18" height="18" class="text-muted"></i>
        </a>
      <?php endforeach; ?>
    <?php endif; ?>

    <div class="d-flex justify-content-between align-items-center mt-4 mb-3">
      <h2 class="h6 fw-bold text-muted text-uppercase mb-0"><?= e(t('vendor.latest_pos')) ?></h2>
      <a href="<?= url('/vendor/purchase-orders') ?>" class="btn btn-sm btn-outline-brand b-btn-pill"><?= e(t('vendor.pos_title')) ?></a>
    </div>
    <?php if (!$latestPos): ?>
      <div class="empty-state b-card"><i data-lucide="truck"></i><p class="mt-2"><?= e(t('proc.no_pos')) ?></p></div>
    <?php else: ?>
      <div class="table-responsive b-table">
        <table class="table table-sm align-middle mb-0">
          <thead><tr><th><?= e(t('vendor.po_no')) ?></th><th><?= e(t('proc.society')) ?></th><th><?= e(t('common.total')) ?></th><th><?= e(t('common.status')) ?></th></tr></thead>
          <tbody>
          <?php foreach ($latestPos as $po): ?>
            <tr>
              <td class="fw-semibold"><a class="text-decoration-none" href="<?= url('/vendor/purchase-orders?id=' . $po['id']) ?>"><?= e($po['po_no']) ?></a></td>
              <td class="small"><?= e($po['society_name'] ?? t('common.na')) ?></td>
              <td class="price"><?= money($po['total']) ?></td>
              <td><span class="<?= status_badge($po['status']) ?>"><?= e(ucwords(str_replace('_', ' ', $po['status']))) ?></span></td>
            </tr>
          <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    <?php endif; ?>
  </div>

  <div class="col-12 col-lg-5">
    <h2 class="h6 fw-bold text-muted text-uppercase mb-3"><?= e(t('vendor.quick_links')) ?></h2>
    <a href="<?= url('/vendor/quotations') ?>" class="list-tile mb-2 text-decoration-none text-reset">
      <span class="b-icon-tile bg-brand-soft rounded-3 d-flex align-items-center justify-content-center" style="width:42px;height:42px;flex:0 0 42px;"><i data-lucide="file-text" width="18" height="18" class="text-brand"></i></span>
      <span class="flex-grow-1 fw-semibold"><?= e(t('vendor.quotations_title')) ?></span>
      <i data-lucide="chevron-right" width="18" height="18" class="text-muted"></i>
    </a>
    <a href="<?= url('/vendor/products') ?>" class="list-tile mb-2 text-decoration-none text-reset">
      <span class="b-icon-tile bg-brand-soft rounded-3 d-flex align-items-center justify-content-center" style="width:42px;height:42px;flex:0 0 42px;"><i data-lucide="boxes" width="18" height="18" class="text-brand"></i></span>
      <span class="flex-grow-1">
        <span class="d-block fw-semibold"><?= e(t('vendor.products_title')) ?></span>
        <span class="d-block small text-muted"><?= (int) $listings ?> <?= e(t('vendor.listings')) ?> · <?= (int) $listingsActive ?> <?= e(t('vendor.listings_live')) ?></span>
      </span>
      <i data-lucide="chevron-right" width="18" height="18" class="text-muted"></i>
    </a>
    <a href="<?= url('/vendor/purchase-orders') ?>" class="list-tile mb-2 text-decoration-none text-reset">
      <span class="b-icon-tile bg-brand-soft rounded-3 d-flex align-items-center justify-content-center" style="width:42px;height:42px;flex:0 0 42px;"><i data-lucide="truck" width="18" height="18" class="text-brand"></i></span>
      <span class="flex-grow-1 fw-semibold"><?= e(t('vendor.pos_title')) ?></span>
      <i data-lucide="chevron-right" width="18" height="18" class="text-muted"></i>
    </a>

    <div class="b-note mt-3"><i data-lucide="info"></i><span><?= e(t('vendor.quotation_note')) ?></span></div>
  </div>
</div>
