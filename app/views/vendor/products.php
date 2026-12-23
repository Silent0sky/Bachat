<?php
/**
 * Vendor products + variants. Vars: $products, $variants (product_id => rows),
 *                                    $categories, $brands, $units
 */
?>
<div class="d-flex flex-wrap justify-content-between align-items-center mt-4 mb-3 gap-2">
  <div>
    <h1 class="section-title mb-1"><?= e(t('vendor.products_title')) ?></h1>
    <p class="text-muted mb-0"><?= e(t('vendor.products_sub')) ?></p>
  </div>
  <button class="btn btn-brand b-btn-pill" type="button" data-bs-toggle="collapse" data-bs-target="#newProduct">
    <i data-lucide="plus" width="16" height="16" class="me-1"></i><?= e(t('vendor.add_product')) ?>
  </button>
</div>

<?php /* ---------- NEW PRODUCT ---------- */ ?>
<div class="collapse mb-4" id="newProduct">
  <div class="b-card">
    <h5 class="fw-bold mb-3"><?= e(t('vendor.add_product')) ?></h5>
    <form method="post" action="<?= url('/vendor/products') ?>" enctype="multipart/form-data">
      <?= csrf_field() ?>
      <div class="row g-3">
        <div class="col-12 col-md-6">
          <label class="form-label small fw-semibold"><?= e(t('vendor.product_name')) ?> *</label>
          <input type="text" class="form-control" name="name_en" required maxlength="150" value="<?= e(old('name_en')) ?>">
        </div>
        <div class="col-6 col-md-3">
          <label class="form-label small fw-semibold"><?= e(t('vendor.product_name_hi')) ?></label>
          <input type="text" class="form-control" name="name_hi" maxlength="150" value="<?= e(old('name_hi')) ?>">
        </div>
        <div class="col-6 col-md-3">
          <label class="form-label small fw-semibold"><?= e(t('vendor.product_name_mr')) ?></label>
          <input type="text" class="form-control" name="name_mr" maxlength="150" value="<?= e(old('name_mr')) ?>">
        </div>
        <div class="col-12 col-md-6">
          <label class="form-label small fw-semibold"><?= e(t('demand.category')) ?> *</label>
          <select class="form-select" name="category_id" required>
            <option value="">—</option>
            <?php foreach ($categories as $cat): ?>
              <option value="<?= (int) $cat['id'] ?>" <?= old('category_id') == $cat['id'] ? 'selected' : '' ?>><?= e(product_name($cat)) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div class="col-6 col-md-3">
          <label class="form-label small fw-semibold"><?= e(t('vendor.unit')) ?></label>
          <select class="form-select" name="unit">
            <?php foreach ($units as $u): ?><option value="<?= e($u) ?>"><?= e(unit_label($u)) ?></option><?php endforeach; ?>
          </select>
        </div>
        <div class="col-6 col-md-3">
          <label class="form-label small fw-semibold"><?= e(t('vendor.image')) ?></label>
          <input type="file" class="form-control" name="image" accept="image/*">
        </div>
        <div class="col-12">
          <label class="form-label small fw-semibold"><?= e(t('vendor.description')) ?></label>
          <textarea class="form-control" name="description" rows="2" maxlength="2000"><?= e(old('description')) ?></textarea>
        </div>
      </div>
      <button type="submit" class="btn btn-brand b-btn-pill mt-3"><?= e(t('common.save')) ?></button>
    </form>
  </div>
</div>

<?php if (!$products): ?>
<div class="empty-state b-card my-4"><i data-lucide="boxes"></i><p class="mt-2"><?= e(t('vendor.no_products')) ?></p></div>
<?php endif; ?>

<?php foreach ($products as $p): $pvars = $variants[(int) $p['id']] ?? []; ?>
<div class="b-card mb-3">
  <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
    <div class="d-flex align-items-center gap-3">
      <?php if ($p['image']): ?>
        <img src="<?= e(upload_url($p['image'])) ?>" alt="" width="52" height="52" class="rounded-3 object-fit-cover">
      <?php else: ?>
        <span class="bg-brand-soft rounded-3 d-flex align-items-center justify-content-center" style="width:52px;height:52px;"><i data-lucide="package" width="20" height="20" class="text-brand"></i></span>
      <?php endif; ?>
      <div>
        <div class="fw-bold"><?= e($p['name_en']) ?></div>
        <div class="small text-muted"><?= e($p['unit']) ?> · <?= e($p['slug']) ?></div>
      </div>
    </div>
    <div class="d-flex align-items-center gap-2">
      <span class="<?= $p['is_active'] ? 'b-badge-green' : 'b-badge-amber' ?>">
        <?= e($p['is_active'] ? t('vendor.approved') : t('vendor.pending_approval')) ?>
      </span>
      <button class="btn btn-sm btn-soft b-btn-pill" type="button" data-bs-toggle="collapse" data-bs-target="#var-<?= (int) $p['id'] ?>">
        <i data-lucide="plus" width="14" height="14" class="me-1"></i><?= e(t('vendor.add_variant')) ?>
      </button>
    </div>
  </div>

  <?php if ($pvars): ?>
  <div class="table-responsive mt-3">
    <table class="table table-sm align-middle mb-0">
      <thead><tr><th><?= e(t('shop.brand')) ?></th><th><?= e(t('shop.pack_size')) ?></th><th>SKU</th><th><?= e(t('vendor.reference_price')) ?></th><th><?= e(t('vendor.selling_price')) ?></th><th><?= e(t('campaigns.min_qty')) ?></th></tr></thead>
      <tbody>
      <?php foreach ($pvars as $v): ?>
        <tr>
          <td><?= e($v['brand_name'] ?? t('common.na')) ?></td>
          <td><?= e(pack_label($v['pack_size'], $v['unit'])) ?></td>
          <td class="small text-muted"><?= e($v['sku'] ?? '—') ?></td>
          <td><?= money($v['reference_price']) ?></td>
          <td class="price"><?= money($v['selling_price']) ?></td>
          <td><?= e(qty($v['min_qty'])) ?></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>
  </div>
  <?php else: ?>
    <p class="small text-muted mt-3 mb-0"><?= e(t('vendor.no_variants')) ?></p>
  <?php endif; ?>

  <div class="collapse mt-3" id="var-<?= (int) $p['id'] ?>">
    <form method="post" action="<?= url('/vendor/variants') ?>" class="border-top pt-3">
      <?= csrf_field() ?>
      <input type="hidden" name="product_id" value="<?= (int) $p['id'] ?>">
      <div class="row g-3">
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold"><?= e(t('shop.brand')) ?></label>
          <select class="form-select" name="brand_id">
            <option value="">—</option>
            <?php foreach ($brands as $b): ?><option value="<?= (int) $b['id'] ?>"><?= e($b['name']) ?></option><?php endforeach; ?>
          </select>
        </div>
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold"><?= e(t('shop.pack_size')) ?> *</label>
          <input type="number" class="form-control" name="pack_size" required min="0.001" step="0.001">
        </div>
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold"><?= e(t('vendor.unit')) ?></label>
          <select class="form-select" name="unit">
            <?php foreach ($units as $u): ?><option value="<?= e($u) ?>"><?= e(unit_label($u)) ?></option><?php endforeach; ?>
          </select>
        </div>
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold">SKU</label>
          <input type="text" class="form-control" name="sku" maxlength="40">
        </div>
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold"><?= e(t('vendor.reference_price')) ?></label>
          <input type="number" class="form-control" name="reference_price" min="0" step="0.01" value="0">
        </div>
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold"><?= e(t('vendor.selling_price')) ?> *</label>
          <input type="number" class="form-control" name="selling_price" required min="0" step="0.01">
        </div>
        <div class="col-6 col-md-2">
          <label class="form-label small fw-semibold"><?= e(t('campaigns.min_qty')) ?></label>
          <input type="number" class="form-control" name="min_qty" min="0" step="0.5" value="1">
        </div>
      </div>
      <button type="submit" class="btn btn-brand btn-sm b-btn-pill mt-3"><?= e(t('common.add')) ?></button>
    </form>
  </div>
</div>
<?php endforeach; ?>
