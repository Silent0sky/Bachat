<?php
/**
 * Public vendor registration page. No extra vars.
 */
?>
<div class="row justify-content-center py-5">
  <div class="col-12 col-md-8 col-lg-6">
    <div class="text-center mb-4">
      <div class="d-inline-flex align-items-center justify-content-center bg-brand-soft rounded-circle mb-3" style="width:64px;height:64px;">
        <i data-lucide="store" width="28" height="28" class="text-brand"></i>
      </div>
      <h1 class="section-title"><?= e(t('vendor.register_title')) ?></h1>
      <p class="text-muted"><?= e(t('vendor.register_sub')) ?></p>
    </div>

    <div class="b-card">
      <form method="post" action="<?= url('/vendor/register') ?>" enctype="multipart/form-data">
        <?= csrf_field() ?>
        <div class="mb-3">
          <label class="form-label small fw-semibold"><?= e(t('vendor.business_name')) ?> *</label>
          <input type="text" class="form-control" name="name" required maxlength="120" value="<?= e(old('name')) ?>">
        </div>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label small fw-semibold"><?= e(t('common.email')) ?> *</label>
            <input type="email" class="form-control" name="email" required maxlength="150" value="<?= e(old('email')) ?>">
          </div>
          <div class="col-md-6">
            <label class="form-label small fw-semibold"><?= e(t('common.phone')) ?></label>
            <input type="tel" class="form-control" name="phone" maxlength="20" value="<?= e(old('phone')) ?>">
          </div>
          <div class="col-md-6">
            <label class="form-label small fw-semibold"><?= e(t('common.password')) ?> *</label>
            <input type="password" class="form-control" name="password" required minlength="6" maxlength="64">
          </div>
          <div class="col-md-6">
            <label class="form-label small fw-semibold"><?= e(t('vendor.password_confirm')) ?> *</label>
            <input type="password" class="form-control" name="password_confirmation" required maxlength="64">
          </div>
          <div class="col-12">
            <label class="form-label small fw-semibold"><?= e(t('vendor.city')) ?> *</label>
            <input type="text" class="form-control" name="city" required maxlength="80" value="<?= e(old('city')) ?>">
          </div>
          <div class="col-12">
            <label class="form-label small fw-semibold"><?= e(t('vendor.category_note')) ?></label>
            <textarea class="form-control" name="category_note" rows="3" maxlength="600" placeholder="<?= e(t('vendor.category_ph')) ?>"><?= e(old('category_note')) ?></textarea>
          </div>
        </div>
        <button type="submit" class="btn btn-brand w-100 b-btn-pill mt-4">
          <i data-lucide="store" width="16" height="16" class="me-1"></i><?= e(t('vendor.register_btn')) ?>
        </button>
      </form>
    </div>

    <div class="b-note mt-3"><i data-lucide="shield-check"></i><span><?= e(t('vendor.approval_note')) ?></span></div>
    <p class="text-center small text-muted mt-3">
      <?= e(t('vendor.have_account')) ?>
      <a href="<?= url('/login') ?>" class="text-brand fw-semibold"><?= e(t('nav.login')) ?></a>
    </p>
  </div>
</div>
