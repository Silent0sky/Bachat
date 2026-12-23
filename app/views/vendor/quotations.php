<?php
/**
 * Vendor quotations / RFQs. Vars: $campaigns, $items (campaign_id => rows), $myQuotes (campaign_id => quotation)
 */
?>
<h1 class="section-title mt-4"><?= e(t('vendor.quotations_title')) ?></h1>
<p class="text-muted mb-4"><?= e(t('vendor.quotations_sub')) ?></p>

<?php if (!$campaigns): ?>
<div class="empty-state b-card my-4"><i data-lucide="file-text"></i><p class="mt-2"><?= e(t('vendor.rfq_none')) ?></p></div>
<?php endif; ?>

<?php foreach ($campaigns as $c): $my = $myQuotes[(int) $c['id']] ?? null; ?>
<div class="b-card mb-3" id="camp-<?= (int) $c['id'] ?>">
  <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
    <div>
      <h5 class="fw-bold mb-1"><?= e($c['title']) ?></h5>
      <div class="small text-muted">
        <i data-lucide="clock" width="13" height="13" class="me-1"></i><?= e(t('common.deadline')) ?>: <?= e(human_dt($c['deadline'])) ?>
        · <?= e(t('campaigns.type_' . $c['type'])) ?>
      </div>
    </div>
    <?php if ($my): ?>
      <span class="<?= status_badge($my['status']) ?>"><?= e(t('vendor.my_quotation')) ?>: <?= e(t('vendor.quotation_' . $my['status'])) ?></span>
    <?php else: ?>
      <button class="btn btn-sm btn-brand b-btn-pill" type="button" data-bs-toggle="collapse" data-bs-target="#quote-<?= (int) $c['id'] ?>">
        <?= e(t('vendor.submit_quotation')) ?>
      </button>
    <?php endif; ?>
  </div>

  <?php $citems = $items[(int) $c['id']] ?? []; ?>
  <?php if ($citems): ?>
  <div class="table-responsive mt-3">
    <table class="table table-sm align-middle mb-0">
      <thead><tr><th><?= e(t('common.name')) ?></th><th><?= e(t('proc.target_qty')) ?></th><th><?= e(t('proc.aggregated')) ?></th><th><?= e(t('vendor.requested_price_hint')) ?></th></tr></thead>
      <tbody>
      <?php foreach ($citems as $it): ?>
        <tr>
          <td>
            <span class="fw-semibold"><?= e(product_name($it)) ?></span>
            <span class="small text-muted d-block"><?= e($it['brand_name'] ?? '') ?> <?= e(pack_label($it['pack_size'], $it['unit'])) ?></span>
          </td>
          <td><?= e(qty($it['target_qty'])) ?></td>
          <td><?= e(qty($it['aggregated_qty'])) ?></td>
          <td class="small text-muted"><?= $it['quoted_price'] !== null ? money($it['quoted_price']) : '—' ?></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>
  </div>
  <?php endif; ?>

  <?php if ($my): ?>
    <div class="b-note mt-3"><i data-lucide="info"></i>
      <span><?= e(t('vendor.quoted_note')) ?> <?= money($my['unit_price']) ?> · <?= e(t('vendor.min_qty')) ?> <?= e(qty($my['min_qty'])) ?>
        · <?= e(t('vendor.delivery_cost')) ?> <?= money($my['delivery_cost']) ?> · <?= e(t('vendor.lead_time')) ?> <?= (int) $my['lead_time_days'] ?>d</span>
    </div>
  <?php else: ?>
    <div class="collapse mt-3" id="quote-<?= (int) $c['id'] ?>">
      <form method="post" action="<?= url('/vendor/quotations') ?>" class="border-top pt-3">
        <?= csrf_field() ?>
        <input type="hidden" name="campaign_id" value="<?= (int) $c['id'] ?>">
        <div class="row g-3">
          <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold"><?= e(t('vendor.unit_price')) ?> *</label>
            <input type="number" class="form-control" name="unit_price" required min="0" step="0.01">
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold"><?= e(t('vendor.min_qty')) ?></label>
            <input type="number" class="form-control" name="min_qty" min="0" step="0.5" value="0">
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold"><?= e(t('vendor.delivery_cost')) ?></label>
            <input type="number" class="form-control" name="delivery_cost" min="0" step="0.01" value="0">
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold"><?= e(t('vendor.tax_percent')) ?></label>
            <input type="number" class="form-control" name="tax_percent" min="0" max="99" step="0.01" value="0">
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label small fw-semibold"><?= e(t('vendor.lead_time')) ?></label>
            <input type="number" class="form-control" name="lead_time_days" min="0" max="90" value="7">
          </div>
          <div class="col-12">
            <label class="form-label small fw-semibold"><?= e(t('vendor.notes_label')) ?></label>
            <textarea class="form-control" name="notes" rows="2" maxlength="400" placeholder="<?= e(t('vendor.notes_ph')) ?>"></textarea>
          </div>
        </div>
        <button type="submit" class="btn btn-brand b-btn-pill mt-3"><i data-lucide="send" width="15" height="15" class="me-1"></i><?= e(t('vendor.submit_quotation')) ?></button>
      </form>
    </div>
  <?php endif; ?>
</div>
<?php endforeach; ?>
