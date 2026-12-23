<?php
/** Top navigation — adapts to role. Vars: $user, $society, $active */
$role      = $user['role'] ?? null;
$active    = $active ?? '';
$unreadN   = 0;
if ($user) {
    try {
        $unreadN = (int) \App\Core\Database::scalar('SELECT COUNT(*) FROM notifications WHERE user_id = ? AND is_read = 0', [$user['id']]);
    } catch (\Throwable $e) { $unreadN = 0; }
}
$appName = $society['name'] ?? t('app.name');
?>
<header>
<nav class="navbar navbar-expand-lg b-nav sticky-top">
  <div class="<?= (in_array($role, ['super_admin','society_admin','vendor'], true)) ? 'container-fluid' : 'container' ?>">
    <a class="navbar-brand b-brand" href="<?= url(auth_check() ? (match($role){ 'super_admin'=>'/super/dashboard','society_admin'=>'/admin/dashboard','vendor'=>'/vendor/dashboard','delivery_staff'=>'/delivery/dashboard', default=>'/dashboard'}) : '/') ?>">
      <img src="<?= asset('img/logo.svg') ?>" alt="Bachat logo" width="34" height="34" class="b-logo">
      <span class="b-brand-text"><?= e($appName) ?></span>
      <span class="b-brand-tag d-none d-xl-inline"><?= e(t('app.tagline')) ?></span>
    </a>

    <button class="navbar-toggler b-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNav" aria-controls="mobileNav" aria-label="Menu">
      <i data-lucide="menu"></i>
    </button>

    <div class="collapse navbar-collapse d-none d-lg-flex">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
        <?php if (!$user): ?>
          <li class="nav-item"><a class="nav-link <?= $active==='home'?'active':'' ?>" href="<?= url('/') ?>"><?= e(t('nav.home')) ?></a></li>
          <li class="nav-item"><a class="nav-link <?= $active==='join'?'active':'' ?>" href="<?= url('/join') ?>"><?= e(t('nav.join')) ?></a></li>
          <li class="nav-item"><a class="nav-link b-btn-nav" href="<?= url('/login') ?>"><?= e(t('nav.login')) ?></a></li>
        <?php else: ?>
          <?php if ($role === 'resident'): ?>
            <li class="nav-item"><a class="nav-link <?= $active==='dashboard'?'active':'' ?>" href="<?= url('/dashboard') ?>"><i data-lucide="layout-dashboard" class="me-1"></i><?= e(t('nav.dashboard')) ?></a></li>
            <li class="nav-item"><a class="nav-link <?= $active==='shop'?'active':'' ?>" href="<?= url('/shop') ?>"><i data-lucide="shopping-basket" class="me-1"></i><?= e(t('nav.shop')) ?></a></li>
            <li class="nav-item"><a class="nav-link <?= $active==='campaigns'?'active':'' ?>" href="<?= url('/campaigns') ?>"><i data-lucide="users" class="me-1"></i><?= e(t('nav.campaigns')) ?></a></li>
            <li class="nav-item"><a class="nav-link <?= $active==='services'?'active':'' ?>" href="<?= url('/services') ?>"><i data-lucide="wrench" class="me-1"></i><?= e(t('nav.services')) ?></a></li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle <?= in_array($active, ['orders','bookings','notices','tickets','demand','favourites','lists','reminders','profile'], true)?'active':'' ?>" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><?= e(t('nav.more')) ?></a>
              <ul class="dropdown-menu dropdown-menu-end b-dropdown">
                <li><a class="dropdown-item" href="<?= url('/orders') ?>"><i data-lucide="package"></i> <?= e(t('nav.orders')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/bookings') ?>"><i data-lucide="calendar-check"></i> <?= e(t('nav.bookings')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/notices') ?>"><i data-lucide="megaphone"></i> <?= e(t('nav.notices')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/demand') ?>"><i data-lucide="vote"></i> <?= e(t('nav.demand')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/favourites') ?>"><i data-lucide="heart"></i> <?= e(t('nav.favourites')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/lists') ?>"><i data-lucide="list-checks"></i> <?= e(t('nav.lists')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/tickets') ?>"><i data-lucide="life-buoy"></i> <?= e(t('nav.tickets')) ?></a></li>
                <li><a class="dropdown-item" href="<?= url('/profile') ?>"><i data-lucide="user-cog"></i> <?= e(t('nav.profile')) ?></a></li>
              </ul>
            </li>
          <?php elseif (in_array($role, ['super_admin','society_admin'], true)): ?>
            <li class="nav-item"><a class="nav-link <?= str_starts_with($active,'admin-')||str_starts_with($active,'super-')?'active':'' ?>" href="<?= url($role==='super_admin'?'/super/dashboard':'/admin/dashboard') ?>"><i data-lucide="shield" class="me-1"></i><?= e(t('nav.admin')) ?></a></li>
          <?php elseif ($role === 'vendor'): ?>
            <li class="nav-item"><a class="nav-link <?= $active==='vendor-quotations'?'active':'' ?>" href="<?= url('/vendor/quotations') ?>"><?= e(t('nav.reports')) ?></a></li>
          <?php endif; ?>
          <?php if ($role !== 'delivery_staff'): ?>
          <li class="nav-item">
            <a class="nav-link position-relative <?= $active==='notifications'?'active':'' ?>" href="<?= url('/notifications') ?>" aria-label="<?= e(t('nav.notifications')) ?>">
              <i data-lucide="bell"></i>
              <?php if ($unreadN > 0): ?><span class="badge b-badge-dot"><?= $unreadN > 99 ? '99+' : $unreadN ?></span><?php endif; ?>
            </a>
          </li>
          <?php endif; ?>
          <li class="nav-item"><?= include_lang_switch($lang ?? 'en') ?></li>
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle b-user-chip" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span class="b-avatar"><?= e(mb_strtoupper(mb_substr($user['name'], 0, 1))) ?></span>
              <span class="d-none d-xl-inline ms-1"><?= e($user['name']) ?></span>
            </a>
            <ul class="dropdown-menu dropdown-menu-end b-dropdown">
              <li><h6 class="dropdown-header"><?= e($user['email']) ?> · <?= e(t('role.' . $role)) ?></h6></li>
              <li><a class="dropdown-item" href="<?= url('/profile') ?>"><i data-lucide="user-cog"></i> <?= e(t('nav.profile')) ?></a></li>
              <?php if ($role === 'society_admin' && $society): ?><li><a class="dropdown-item" href="<?= url('/society/' . $society['slug']) ?>"><i data-lucide="building-2"></i> <?= e(t('footer.society')) ?></a></li><?php endif; ?>
              <li><hr class="dropdown-divider"></li>
              <li>
                <form method="post" action="<?= url('/logout') ?>"><?= csrf_field() ?>
                  <button type="submit" class="dropdown-item text-danger"><i data-lucide="log-out"></i> <?= e(t('nav.logout')) ?></button>
                </form>
              </li>
            </ul>
          </li>
        <?php endif; ?>
      </ul>
    </div>
  </div>
</nav>

<!-- Mobile offcanvas menu -->
<div class="offcanvas offcanvas-end b-offcanvas" tabindex="-1" id="mobileNav" aria-labelledby="mobileNavLabel">
  <div class="offcanvas-header">
    <h5 class="offcanvas-title b-brand-text" id="mobileNavLabel"><?= e($appName) ?></h5>
    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div class="offcanvas-body">
    <?php if (!$user): ?>
      <a class="b-mnav-link" href="<?= url('/') ?>"><i data-lucide="home"></i><?= e(t('nav.home')) ?></a>
      <a class="b-mnav-link" href="<?= url('/join') ?>"><i data-lucide="building-2"></i><?= e(t('nav.join')) ?></a>
      <a class="btn btn-brand w-100 mt-2" href="<?= url('/login') ?>"><?= e(t('nav.login')) ?></a>
    <?php else: ?>
      <?php if ($role === 'resident'): ?>
        <a class="b-mnav-link" href="<?= url('/dashboard') ?>"><i data-lucide="layout-dashboard"></i><?= e(t('nav.dashboard')) ?></a>
        <a class="b-mnav-link" href="<?= url('/shop') ?>"><i data-lucide="shopping-basket"></i><?= e(t('nav.shop')) ?></a>
        <a class="b-mnav-link" href="<?= url('/campaigns') ?>"><i data-lucide="users"></i><?= e(t('nav.campaigns')) ?></a>
        <a class="b-mnav-link" href="<?= url('/services') ?>"><i data-lucide="wrench"></i><?= e(t('nav.services')) ?></a>
        <a class="b-mnav-link" href="<?= url('/orders') ?>"><i data-lucide="package"></i><?= e(t('nav.orders')) ?></a>
        <a class="b-mnav-link" href="<?= url('/bookings') ?>"><i data-lucide="calendar-check"></i><?= e(t('nav.bookings')) ?></a>
        <a class="b-mnav-link" href="<?= url('/notices') ?>"><i data-lucide="megaphone"></i><?= e(t('nav.notices')) ?></a>
        <a class="b-mnav-link" href="<?= url('/demand') ?>"><i data-lucide="vote"></i><?= e(t('nav.demand')) ?></a>
        <a class="b-mnav-link" href="<?= url('/favourites') ?>"><i data-lucide="heart"></i><?= e(t('nav.favourites')) ?></a>
        <a class="b-mnav-link" href="<?= url('/lists') ?>"><i data-lucide="list-checks"></i><?= e(t('nav.lists')) ?></a>
        <a class="b-mnav-link" href="<?= url('/reminders') ?>"><i data-lucide="alarm-clock"></i><?= e(t('nav.reminders')) ?></a>
        <a class="b-mnav-link" href="<?= url('/tickets') ?>"><i data-lucide="life-buoy"></i><?= e(t('nav.tickets')) ?></a>
      <?php elseif (in_array($role, ['super_admin','society_admin'], true)): ?>
        <a class="b-mnav-link" href="<?= url($role==='super_admin'?'/super/dashboard':'/admin/dashboard') ?>"><i data-lucide="shield"></i><?= e(t('nav.admin')) ?></a>
      <?php elseif ($role === 'vendor'): ?>
        <a class="b-mnav-link" href="<?= url('/vendor/dashboard') ?>"><i data-lucide="store"></i><?= e(t('nav.vendor_panel')) ?></a>
        <a class="b-mnav-link" href="<?= url('/vendor/quotations') ?>"><i data-lucide="file-text"></i>Quotations</a>
        <a class="b-mnav-link" href="<?= url('/vendor/products') ?>"><i data-lucide="boxes"></i>Products</a>
        <a class="b-mnav-link" href="<?= url('/vendor/purchase-orders') ?>"><i data-lucide="truck"></i>Purchase orders</a>
      <?php elseif ($role === 'delivery_staff'): ?>
        <a class="b-mnav-link" href="<?= url('/delivery/dashboard') ?>"><i data-lucide="map-pin"></i><?= e(t('nav.delivery_panel')) ?></a>
        <a class="b-mnav-link" href="<?= url('/delivery/history') ?>"><i data-lucide="history"></i>History</a>
      <?php endif; ?>
      <a class="b-mnav-link" href="<?= url('/notifications') ?>"><i data-lucide="bell"></i><?= e(t('nav.notifications')) ?><?= $unreadN ? ' <span class="badge b-badge-green">' . $unreadN . '</span>' : '' ?></a>
      <a class="b-mnav-link" href="<?= url('/profile') ?>"><i data-lucide="user-cog"></i><?= e(t('nav.profile')) ?></a>
      <div class="mt-3"><?= include_lang_switch($lang ?? 'en') ?></div>
      <form method="post" action="<?= url('/logout') ?>" class="mt-3"><?= csrf_field() ?>
        <button class="btn btn-outline-danger w-100" type="submit"><i data-lucide="log-out" class="me-1"></i><?= e(t('nav.logout')) ?></button>
      </form>
    <?php endif; ?>
  </div>
</div>
</header>
<?php
/** small inline helper (local to this partial) */
if (!function_exists('include_lang_switch')) {
    function include_lang_switch(string $current): string {
        $langs = ['en' => 'English', 'hi' => 'हिन्दी', 'mr' => 'मराठी'];
        $out = '<i data-lucide="languages" class="text-muted"></i><select class="form-select form-select-sm b-langsel" onchange="location.href=this.value" aria-label="Language">';
        foreach ($langs as $code => $label) {
            $out .= '<option value="' . url('/lang/' . $code) . '"' . ($current === $code ? ' selected' : '') . '>' . e($label) . '</option>';
        }
        $out .= '</select>';
        return $out;
    }
}
?>
