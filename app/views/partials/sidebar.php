<?php
/** Sidebar for super_admin / society_admin / vendor. Vars: $user, $active */
$role   = $user['role'] ?? null;
$active = $active ?? '';
$links  = [];
if ($role === 'super_admin') {
    $links = [
        ['super-dashboard', '/super/dashboard', 'layout-dashboard', 'Dashboard'],
        ['super-societies', '/super/societies', 'building-2', 'Societies'],
        ['super-users', '/super/users', 'users', 'Users & Roles'],
        ['super-catalog', '/super/catalog', 'shopping-basket', 'Catalog'],
        ['super-vendors', '/super/vendors', 'store', 'Vendors'],
        ['super-campaigns', '/super/campaigns', 'megaphone', 'Bulk Campaigns'],
        ['super-quotations', '/super/quotations', 'file-text', 'Quotations'],
        ['super-purchase-orders', '/super/purchase-orders', 'truck', 'Purchase Orders'],
        ['super-inventory', '/super/inventory', 'warehouse', 'Inventory'],
        ['super-payments', '/super/payments', 'badge-indian-rupee', 'Payments'],
        ['super-refunds', '/super/refunds', 'undo-2', 'Refunds'],
        ['super-coupons', '/super/coupons', 'ticket-percent', 'Coupons'],
        ['super-subscriptions', '/super/subscriptions', 'credit-card', 'Subscriptions'],
        ['super-commissions', '/super/commissions', 'percent', 'Commissions'],
        ['super-reviews', '/super/reviews', 'star', 'Reviews'],
        ['super-tickets', '/super/tickets', 'life-buoy', 'Support'],
        ['super-reports', '/super/reports', 'bar-chart-3', 'Reports'],
        ['super-audit', '/super/audit', 'scroll-text', 'Audit Logs'],
        ['super-settings', '/super/settings', 'settings', 'Platform Settings'],
        ['super-features', '/super/features', 'toggle-right', 'Features'],
    ];
} elseif ($role === 'society_admin') {
    $links = [
        ['admin-dashboard', '/admin/dashboard', 'layout-dashboard', 'Dashboard'],
        ['admin-members', '/admin/members', 'users', 'Members & Approvals'],
        ['admin-flats', '/admin/flats', 'door-open', 'Flats'],
        ['admin-orders', '/admin/orders', 'package', 'Orders'],
        ['admin-payments', '/admin/payments', 'badge-indian-rupee', 'Payment Verification'],
        ['admin-deliveries', '/admin/deliveries', 'bike', 'Deliveries'],
        ['admin-campaigns', '/admin/campaigns', 'megaphone', 'Bulk Campaigns'],
        ['admin-inventory', '/admin/inventory', 'warehouse', 'Distribution'],
        ['admin-demand', '/admin/demand', 'vote', 'Demand Board'],
        ['admin-service-campaigns', '/admin/service-campaigns', 'wrench', 'Service Campaigns'],
        ['admin-bookings', '/admin/bookings', 'calendar-check', 'Bookings'],
        ['admin-notices', '/admin/notices', 'megaphone', 'Notices'],
        ['admin-tickets', '/admin/tickets', 'life-buoy', 'Support'],
        ['admin-reviews', '/admin/reviews', 'star', 'Reviews'],
        ['admin-coupons', '/admin/coupons', 'ticket-percent', 'Coupons'],
        ['admin-reports', '/admin/reports', 'bar-chart-3', 'Reports'],
        ['admin-settings', '/admin/settings', 'settings', 'Society Settings'],
    ];
} elseif ($role === 'vendor') {
    $links = [
        ['vendor-dashboard', '/vendor/dashboard', 'layout-dashboard', 'Dashboard'],
        ['vendor-quotations', '/vendor/quotations', 'file-text', 'Quotations / RFQs'],
        ['vendor-products', '/vendor/products', 'boxes', 'My Products'],
        ['vendor-purchase-orders', '/vendor/purchase-orders', 'truck', 'Purchase Orders'],
        ['vendor-bookings', '/vendor/bookings', 'calendar-check', 'Service Bookings'],
        ['vendor-reviews', '/vendor/reviews', 'star', 'Reviews'],
    ];
}
?>
<aside class="b-sidebar d-flex flex-column">
  <div class="b-side-head">
    <span class="b-side-title"><?= e(t('nav.admin')) ?></span>
    <?php if ($society = current_society()): ?>
      <span class="b-side-sub"><?= e($society['name']) ?></span>
    <?php elseif ($role === 'super_admin'): ?>
      <span class="b-side-sub">Platform Console</span>
    <?php endif; ?>
  </div>
  <nav class="b-side-nav overflow-auto" aria-label="Panel navigation">
    <?php foreach ($links as $l): [$key, $href, $icon, $label] = $l; ?>
      <a href="<?= url($href) ?>" class="b-side-link <?= $active === $key ? 'active' : '' ?>">
        <i data-lucide="<?= e($icon) ?>"></i><span><?= e($label) ?></span>
      </a>
    <?php endforeach; ?>
  </nav>
</aside>
