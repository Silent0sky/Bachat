<?php
/** Vendor: reviews on my services / vendor profile (read-only). Vars: $reviews, $avg */
$stars = fn (int $n): string => str_repeat('★', max(0, min(5, $n))) . str_repeat('☆', max(0, 5 - $n));
?>
<div class="d-flex justify-content-between align-items-end flex-wrap gap-2 mb-4">
  <div>
    <h1 class="section-title mb-1"><?= e(t('bookings.vendor_reviews_title')) ?></h1>
    <p class="text-muted small mb-0"><?= e(t('bookings.vendor_reviews_sub')) ?></p>
  </div>
  <div class="b-card py-2 px-3 d-flex align-items-center gap-2">
    <span class="rating-stars fs-5"><?= e($stars((int) round($avg))) ?></span>
    <span class="fw-bold"><?= e(qty(round($avg, 1))) ?></span>
    <span class="small text-muted">/ 5</span>
  </div>
</div>

<?php if (empty($reviews)): ?>
  <div class="empty-state b-card">
    <i data-lucide="star"></i>
    <p><?= e(t('bookings.vendor_reviews_none')) ?></p>
  </div>
<?php else: ?>
<div class="row g-3">
  <?php foreach ($reviews as $r): ?>
    <div class="col-md-6">
      <div class="b-card h-100">
        <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
          <div>
            <span class="rating-stars"><?= e($stars((int) $r['rating'])) ?></span>
            <div class="fw-semibold"><?= e($r['title'] ?: ($r['service_name'] ?: 'Review')) ?></div>
            <div class="small text-muted">
              <?= e($r['user_name']) ?>
              <?php if (!empty($r['service_name'])): ?> · <?= e($r['service_name']) ?><?php endif; ?>
              · <?= e(human_date($r['created_at'])) ?>
            </div>
          </div>
          <span class="<?= status_badge($r['status']) ?>"><?= e(ucfirst((string) $r['status'])) ?></span>
        </div>
        <?php if (!empty($r['body'])): ?>
          <p class="small text-muted mb-2"><?= nl2br(e($r['body'])) ?></p>
        <?php endif; ?>
        <?php if (!empty($r['photo'])): ?>
          <a href="<?= e(upload_url($r['photo'])) ?>" target="_blank" rel="noopener">
            <img src="<?= e(upload_url($r['photo'])) ?>" alt="review photo" class="rounded-3" style="max-height:110px;">
          </a>
        <?php endif; ?>
        <?php if (!empty($r['reply'])): ?>
          <div class="b-note mt-2"><i data-lucide="corner-down-right"></i><span><strong>Reply:</strong> <?= e($r['reply']) ?></span></div>
        <?php endif; ?>
      </div>
    </div>
  <?php endforeach; ?>
</div>
<?php endif; ?>
