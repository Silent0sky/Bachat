<?php
/** Family invitation acceptance. Vars: $invite, $code */
?>
<div class="row justify-content-center py-4">
  <div class="col-lg-6">
    <div class="b-card fade-up text-center">
      <div class="mx-auto mb-3 d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle" style="width:64px;height:64px;">
        <i data-lucide="users" style="width:28px;height:28px;color:var(--b-green,#28A66A);"></i>
      </div>
      <h1 class="h4 fw-bold mb-1"><?= e(t('family.join_title')) ?></h1>
      <p class="text-muted small mb-4"><?= e(t('family.join_sub')) ?></p>

      <div class="border rounded-3 p-3 mb-4 text-start">
        <p class="mb-1 fw-semibold"><?= e($invite['name'] ?? '') ?></p>
        <p class="small text-muted mb-1"><?= e(t('family.society')) ?>: <?= e($invite['society_name'] ?? '') ?></p>
        <p class="small text-muted mb-1"><?= e(t('family.invited_by')) ?>: <?= e($invite['invited_by_name'] ?? '—') ?></p>
        <p class="small text-muted mb-0"><?= e(t('family.your_role')) ?>: <strong><?= e(t('family.role.' . ($invite['role'] ?? 'shopping'))) ?></strong></p>
      </div>

      <form method="post" action="<?= url('/family/join') ?>">
        <?= csrf_field() ?>
        <input type="hidden" name="code" value="<?= e($code) ?>">
        <div class="d-flex gap-2 justify-content-center">
          <a class="btn btn-outline-secondary" href="<?= url('/family') ?>"><?= e(t('common.cancel')) ?></a>
          <button class="btn btn-brand"><?= e(t('family.join_accept')) ?></button>
        </div>
      </form>
    </div>
  </div>
</div>
