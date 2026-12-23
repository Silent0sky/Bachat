<?php
/**
 * Vendor PO detail card (included from vendor/pos.php).
 * Vars: $detail, $detailItems
 */
$canAct = $detail['status'] === 'sent';
?>
<div class="b-card mb-4" style="border:2px solid var(--b-green);">
  <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
    <div>
      <div class="small text-muted"><?= e(t('vendor.po_no')) ?></div>
      <h2 class="h4 fw-bold mb-1"><?= e($detail['po_no']) ?></h2>
      <span class="<?= status_badge($detail['status']) ?>"><?= e(ucwords(str_replace('_', ' ', $detail['status']))) ?></span>
    </div>
    <div class="text-md-end small text-muted">
      <div><i data-lucide="calendar" width="13" height="13" class="me-1"></i><?= e(t('vendor.expected')) ?>: <strong><?= e(human_date($detail['expected_at'])) ?></strong></div>
      <div><i data-lucide="building-2" width="13" height="13" class="me-1"></i><?= e(t('proc.society')) ?>: <?= e($detail['society_name'] ?? t('common.na')) ?></div>
    </div>
  </div>

  <div class="table-responsive mt-3">
    <table class="table table-sm align-middle mb-0">
      <thead>
        <tr>
          <th><?= e(t('common.name')) ?></th>
          <th><?= e(t('vendor.ordered')) ?></th>
          <th><?= e(t('vendor.received')) ?></th>
          <th><?= e(t('common.price')) ?></th>
          <th class="text-end"><?= e(t('common.total')) ?></th>
        </tr>
      </thead>
      <tbody>
      <?php $sum = 0.0; foreach ($detailItems as $it): $line = round((float) $it['unit_price'] * (float) $it['qty'], 2); $sum += $line; ?>
        <tr>
          <td>
            <span class="fw-semibold"><?= e(product_name($it)) ?></span>
            <span class="small text-muted d-block"><?= e($it['brand_name'] ?? '') ?> <?= e(pack_label($it['pack_size'], $it['unit'])) ?></span>
          </td>
          <td><?= e(qty($it['qty'])) ?></td>
          <td><?= e(qty($it['received_qty'])) ?></td>
          <td><?= money($it['unit_price']) ?></td>
          <td class="text-end"><?= money($line) ?></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
      <tfoot>
        <tr><td colspan="4" class="text-end fw-bold"><?= e(t('shop.grand_total')) ?></td><td class="text-end price fs-5"><?= money($detail['total'] ?: $sum) ?></td></tr>
      </tfoot>
    </table>
  </div>

  <?php if ($canAct): ?>
  <div class="row g-2 align-items-end border-top pt-3 mt-1">
    <div class="col-12 col-md-6">
      <label class="form-label small fw-semibold"><?= e(t('vendor.note_label')) ?></label>
      <input type="text" class="form-control" form="poAct" name="note" maxlength="255" placeholder="<?= e(t('vendor.note_ph')) ?>">
    </div>
    <div class="col-12 col-md-6 d-flex gap-2 justify-content-md-end">
      <form method="post" action="<?= url('/vendor/purchase-orders/' . (int) $detail['id'] . '/status') ?>" id="poAct" class="d-flex gap-2">
        <?= csrf_field() ?>
        <input type="hidden" name="status" value="accepted">
        <button type="submit" class="btn btn-brand b-btn-pill"><i data-lucide="check" width="15" height="15" class="me-1"></i><?= e(t('vendor.accept')) ?></button>
      </form>
      <form method="post" action="<?= url('/vendor/purchase-orders/' . (int) $detail['id'] . '/status') ?>" data-confirm="<?= e(t('vendor.po_cancel_confirm')) ?>">
        <?= csrf_field() ?>
        <input type="hidden" name="status" value="cancelled">
        <button type="submit" class="btn btn-outline-danger b-btn-pill"><?= e(t('vendor.cancel_po')) ?></button>
      </form>
    </div>
  </div>
  <?php else: ?>
    <div class="b-note mt-3"><i data-lucide="info"></i><span><?= e(t('vendor.po_readonly_note')) ?></span></div>
  <?php endif; ?>
</div>
