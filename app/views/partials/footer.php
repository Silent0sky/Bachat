<?php /** Footer — sticks to bottom (CSS .b-footer + body flex). Vars: $society */ ?>
<footer class="b-footer mt-auto">
  <div class="container">
    <div class="row gy-3 align-items-center py-4">
      <div class="col-md-5">
        <div class="d-flex align-items-center gap-2">
          <img src="<?= asset('img/logo.svg') ?>" alt="" width="26" height="26">
          <strong><?= e(t('app.name')) ?></strong>
          <span class="text-muted small">· <?= e(t('app.tagline')) ?></span>
        </div>
      </div>
      <div class="col-md-4 text-md-center small">
        <a href="<?= url('/') ?>" class="text-decoration-none text-muted me-3"><?= e(t('footer.home')) ?></a>
        <a href="<?= url(auth_check() ? '/tickets/new' : '/login') ?>" class="text-decoration-none text-muted me-3"><?= e(t('footer.support')) ?></a>
        <a href="<?= url('/join') ?>" class="text-decoration-none text-muted"><?= e(t('nav.join')) ?></a>
      </div>
      <div class="col-md-3 text-md-end small text-muted">
        <?= e(t('app.powered_by')) ?>
      </div>
    </div>
    <div class="pb-4 small text-muted d-flex align-items-center gap-1">
      <i data-lucide="info" width="14" height="14"></i> <?= e(t('app.sample_prices')) ?>
    </div>
  </div>
</footer>
