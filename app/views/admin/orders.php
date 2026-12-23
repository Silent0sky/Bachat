<?php
/** Society orders. Vars: $rows, $fStatus, $fType, $fQ */
$statuses = ['pending' => 'Pending', 'confirmed' => 'Confirmed', 'packed' => 'Packed', 'ready' => 'Ready', 'out_for_delivery' => 'Out for delivery', 'delivered' => 'Delivered', 'cancelled' => 'Cancelled', 'failed' => 'Failed'];
$types = ['regular' => 'Regular', 'campaign' => 'Campaign', 'repeat' => 'Repeat'];
?>
<div class="mb-4">
  <h1 class="section-title mb-2">Orders</h1>
  <form method="get" action="<?= url('/admin/orders') ?>" class="b-card">
    <div class="row g-2 align-items-end">
      <div class="col-12 col-md-4">
        <div class="input-icon">
          <i data-lucide="search"></i>
          <input class="form-control" name="q" placeholder="Order no, resident or phone…" value="<?= e($fQ) ?>">
        </div>
      </div>
      <div class="col-6 col-md-3">
        <select class="form-select" name="status">
          <option value="">All statuses</option>
          <?php foreach ($statuses as $k => $lbl): ?>
            <option value="<?= $k ?>" <?= $fStatus === $k ? 'selected' : '' ?>><?= $lbl ?></option>
          <?php endforeach; ?>
        </select>
      </div>
      <div class="col-6 col-md-3">
        <select class="form-select" name="type">
          <option value="">All types</option>
          <?php foreach ($types as $k => $lbl): ?>
            <option value="<?= $k ?>" <?= $fType === $k ? 'selected' : '' ?>><?= $lbl ?></option>
          <?php endforeach; ?>
        </select>
      </div>
      <div class="col-12 col-md-2 d-flex gap-2">
        <button class="btn btn-forest flex-fill">Filter</button>
        <a class="btn btn-soft" href="<?= url('/admin/orders') ?>">Reset</a>
      </div>
    </div>
  </form>
</div>

<?php if ($rows === []): ?>
  <div class="b-card"><div class="empty-state"><i data-lucide="package-open"></i><p>No orders match these filters.</p></div></div>
<?php else: ?>
<div class="b-table fade-up">
  <div class="table-responsive">
    <table class="table table-hover align-middle mb-0">
      <thead><tr><th>Order</th><th>Resident</th><th>Type</th><th>Fulfilment</th><th>Items</th><th>Total</th><th>Status</th><th class="text-end">Action</th></tr></thead>
      <tbody>
        <?php foreach ($rows as $o): ?>
          <tr>
            <td>
              <div class="fw-semibold"><?= e($o['order_no']) ?></div>
              <div class="small text-muted"><?= e(human_dt($o['created_at'])) ?></div>
            </td>
            <td class="small"><?= e($o['user_name']) ?><div class="text-muted"><?= e($o['contact_name'] ?? '') ?> <?= $o['contact_phone'] ? '· ' . e($o['contact_phone']) : '' ?></div></td>
            <td><span class="b-badge-grey"><?= e($types[$o['type']] ?? $o['type']) ?></span></td>
            <td class="small"><?= $o['fulfilment'] === 'delivery' ? '<i data-lucide="bike" width="14" height="14"></i> delivery' : '<i data-lucide="store" width="14" height="14"></i> pickup' ?></td>
            <td class="small"><?= (int) $o['item_count'] ?></td>
            <td class="fw-semibold"><?= money($o['total']) ?></td>
            <td><span class="<?= e(status_badge($o['status'])) ?>"><?= e(str_replace('_', ' ', $o['status'])) ?></span></td>
            <td class="text-end"><a class="btn btn-sm btn-soft" href="<?= url('/admin/orders/' . $o['id']) ?>">Open</a></td>
          </tr>
        <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
<?php endif; ?>
