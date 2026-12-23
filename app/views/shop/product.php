<?php
/**
 * Product detail (Agent A) — variants, add-to-cart, favourites, save-to-list, reviews.
 * Vars: $product, $variants, $favIds, $reviews, $lists.
 */
$catLabel = (string) ($product['cat_name_' . lang()] ?? '') ?: (string) ($product['cat_name_en'] ?? '');
$favIds   = $favIds ?? [];
?>
<style>
  .b-fav svg { width: 16px; height: 16px; }
  .b-fav.active { color: #D6336C; border-color: #F3C4DA; background: #FDF0F6; }
  .b-fav.active svg { fill: currentColor; }
</style>

<nav aria-label="breadcrumb" class="mb-3">
  <ol class="breadcrumb small mb-0">
    <li class="breadcrumb-item"><a href="<?= url('/shop') ?>" class="text-decoration-none text-brand"><?= e(t('nav.shop')) ?></a></li>
    <li class="breadcrumb-item"><a href="<?= url('/shop/category/' . (int) $product['cat_id']) ?>" class="text-decoration-none text-brand"><?= e($catLabel) ?></a></li>
    <li class="breadcrumb-item active" aria-current="page"><?= e(product_name($product)) ?></li>
  </ol>
</nav>

<div class="row g-4 mb-4">
  <div class="col-12 col-md-5 col-lg-4">
    <?php if (!empty($product['image'])): ?>
      <img src="<?= e(upload_url($product['image'])) ?>" alt="<?= e(product_name($product)) ?>"
           class="w-100 rounded-4 fade-up" style="aspect-ratio:1/.9;object-fit:cover;">
    <?php else: ?>
      <div class="w-100 rounded-4 d-flex align-items-center justify-content-center fade-up"
           style="aspect-ratio:1/.9;background:linear-gradient(135deg,#EAF6EF,#FDF6E7);">
        <i data-lucide="package" style="width:74px;height:74px;color:#9BC4AC;"></i>
      </div>
    <?php endif; ?>
  </div>
  <div class="col-12 col-md-7 col-lg-8">
    <h1 class="section-title"><?= e(product_name($product)) ?></h1>
    <span class="b-badge-grey mb-2"><?= e($catLabel) ?></span>
    <?php if (!empty($product['description'])): ?>
      <p class="text-muted mt-3 mb-2"><?= e($product['description']) ?></p>
    <?php endif; ?>
    <div class="b-note mt-2">
      <i data-lucide="info"></i>
      <span><?= e(t('app.sample_prices')) ?></span>
    </div>
  </div>
</div>

<h2 class="fs-5 fw-bold mb-2"><?= e(t('shop.choose_options')) ?></h2>

<?php foreach ($variants as $v):
    $stock    = (float) $v['stock_qty'];
    $maxQty   = $v['max_qty'] !== null ? min((float) $v['max_qty'], max($stock, (float) $v['min_qty'])) : max($stock, (float) $v['min_qty']);
    $hasPrice = (float) $v['price'] < (float) $v['reference_price'];
?>
  <div class="b-card product-buy d-flex flex-wrap align-items-center gap-2 gap-md-3 mb-2 fade-up">
    <div class="flex-grow-1" style="min-width:150px;">
      <div class="fw-bold"><?= e(pack_label($v['pack_size'], $v['unit'])) ?></div>
      <div class="small text-muted"><?= e($v['brand_name'] ?: '—') ?><?= $v['sku'] ? ' · ' . e($v['sku']) : '' ?></div>
    </div>
    <div class="text-start text-md-center">
      <div class="price"><?= e(money($v['price'])) ?></div>
      <?php if ($hasPrice): ?><div class="price-old"><?= e(money($v['reference_price'])) ?></div><?php endif; ?>
    </div>
    <span class="<?= $stock > 0 ? 'b-badge-green' : 'b-badge-red' ?> flex-shrink-0">
      <?= e(t($stock > 0 ? 'shop.in_stock' : 'shop.out_of_stock')) ?>
    </span>
    <?php if ($stock > 0): ?>
      <div class="qty-stepper">
        <button type="button" class="qty-minus" aria-label="minus">−</button>
        <input type="number" class="qty-input" value="<?= e(qty(max((float) $v['min_qty'], 1))) ?>"
               data-min="<?= e(qty($v['min_qty'])) ?>" data-max="<?= e(qty($maxQty)) ?>" data-step="1"
               data-qty-for="<?= (int) $v['id'] ?>"
               aria-label="<?= e(t('common.qty')) ?>">
        <button type="button" class="qty-plus" aria-label="plus">+</button>
      </div>
      <button type="button" class="btn btn-brand btn-sm b-btn-pill px-3" data-add-to-cart="<?= (int) $v['id'] ?>">
        <i data-lucide="shopping-cart" class="me-1"></i><?= e(t('shop.add_to_cart')) ?>
      </button>
    <?php else: ?>
      <span class="btn btn-soft btn-sm b-btn-pill disabled"><?= e(t('shop.out_of_stock')) ?></span>
    <?php endif; ?>
    <button type="button" class="btn btn-soft btn-sm b-fav <?= in_array((int) $v['id'], $favIds, true) ? 'active' : '' ?>"
            data-fav-toggle="<?= (int) $v['id'] ?>" aria-label="<?= e(t('nav.favourites')) ?>">
      <i data-lucide="heart"></i>
    </button>
  </div>
<?php endforeach; ?>

<?php if ($variants && $lists): ?>
<div class="b-card mb-4 fade-up">
  <form method="post" action="<?= url('/lists/0/items') ?>" class="row g-2 align-items-end">
    <?= csrf_field() ?>
    <div class="col-12 col-md-4">
      <label class="form-label small fw-semibold mb-1" for="sl-variant"><?= e(t('shop.pack_size')) ?></label>
      <select class="form-select form-select-sm" id="sl-variant" name="variant_id">
        <?php foreach ($variants as $v): ?>
          <option value="<?= (int) $v['id'] ?>"><?= e(pack_label($v['pack_size'], $v['unit'])) ?><?= $v['brand_name'] ? ' · ' . e($v['brand_name']) : '' ?> — <?= e(money($v['price'])) ?></option>
        <?php endforeach; ?>
      </select>
    </div>
    <div class="col-6 col-md-3">
      <label class="form-label small fw-semibold mb-1" for="sl-list"><?= e(t('shop.save_to_list')) ?></label>
      <select class="form-select form-select-sm" id="sl-list" name="list_id">
        <?php foreach ($lists as $l): ?>
          <option value="<?= (int) $l['id'] ?>"><?= e($l['name']) ?></option>
        <?php endforeach; ?>
      </select>
    </div>
    <div class="col-4 col-md-2">
      <label class="form-label small fw-semibold mb-1" for="sl-qty"><?= e(t('shop.qty')) ?></label>
      <input type="number" class="form-control form-control-sm" id="sl-qty" name="qty" value="1" min="0.5" step="1">
    </div>
    <div class="col-12 col-md-3">
      <button type="submit" class="btn btn-outline-brand btn-sm b-btn-pill w-100">
        <i data-lucide="list-plus" class="me-1"></i><?= e(t('shop.save_to_list')) ?>
      </button>
    </div>
  </form>
</div>
<?php endif; ?>

<h2 class="fs-5 fw-bold mt-4 mb-2"><?= e(t('shop.customer_reviews')) ?></h2>
<?php if (!$reviews): ?>
  <div class="b-card empty-state">
    <i data-lucide="star"></i>
    <p><?= e(t('shop.no_reviews')) ?></p>
  </div>
<?php else: ?>
  <?php foreach ($reviews as $r): ?>
    <div class="b-card mb-2 fade-up">
      <div class="d-flex justify-content-between align-items-start gap-2 flex-wrap">
        <div>
          <span class="rating-stars"><?= str_repeat('★', (int) $r['rating']) ?><?= str_repeat('☆', max(0, 5 - (int) $r['rating'])) ?></span>
          <?php if (!empty($r['title'])): ?><span class="fw-semibold ms-2"><?= e($r['title']) ?></span><?php endif; ?>
        </div>
        <span class="small text-muted"><?= e(human_date($r['created_at'])) ?></span>
      </div>
      <?php if (!empty($r['body'])): ?>
        <p class="small mt-2 mb-2"><?= e($r['body']) ?></p>
      <?php endif; ?>
      <?php if (!empty($r['photo'])): ?>
        <img src="<?= e(upload_url($r['photo'])) ?>" alt="" class="rounded-3 mb-2" style="max-height:140px;">
      <?php endif; ?>
      <div class="small text-muted">
        <i data-lucide="badge-check" class="b-verified" style="width:14px;height:14px;vertical-align:-2px;"></i>
        <?= e(explode(' ', (string) $r['user_name'])[0]) ?> · <?= e(t('shop.verified_buyer')) ?>
      </div>
    </div>
  <?php endforeach; ?>
<?php endif; ?>
