<?php
/** Feature Management. Vars: $catalog (key → [label, desc, default]), $state (key → bool) */
use App\Core\Features;
$groups = [
    '3D Virtual Supermarket' => ['v3d_store', 'v3d_first_person', 'v3d_sound', 'v3d_hq_graphics'],
    'Family Shared Shopping' => ['family_shopping', 'family_invites', 'family_activity', 'family_shared_checkout'],
];
?>
<div class="mb-4">
  <h1 class="section-title mb-1">Feature Management</h1>
  <p class="text-muted small mb-0">Turn optional capabilities ON/OFF for the whole platform. Disabling hides the interface
     <strong>and</strong> blocks the backend endpoints — data is preserved, so re-enabling restores everything.</p>
</div>

<?php foreach ($groups as $groupName => $keys): ?>
<div class="b-card mb-4 fade-up">
  <h2 class="h6 fw-bold text-brand mb-3"><?= e($groupName) ?></h2>
  <div class="table-responsive">
    <table class="table align-middle mb-0">
      <thead><tr><th>Feature</th><th>What it controls</th><th class="text-end">State</th></tr></thead>
      <tbody>
      <?php foreach ($keys as $key): $on = (bool) ($state[$key] ?? false); ?>
        <tr>
          <td class="fw-semibold"><?= e(Features::label($key)) ?><br><code class="small text-muted"><?= e($key) ?></code></td>
          <td class="small text-muted"><?= e(Features::description($key)) ?></td>
          <td class="text-end">
            <form method="post" action="<?= url('/super/features/' . $key . '/toggle') ?>" class="d-inline">
              <?= csrf_field() ?>
              <input type="hidden" name="enabled" value="<?= $on ? '0' : '1' ?>">
              <button type="submit" class="btn btn-sm <?= $on ? 'btn-success' : 'btn-outline-secondary' ?>" style="min-width:92px;">
                <?= $on ? 'ON' : 'OFF' ?>
              </button>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>
  </div>
</div>
<?php endforeach; ?>

<div class="b-card mb-4 fade-up">
  <h2 class="h6 fw-bold text-brand mb-2">How gating works</h2>
  <ul class="small text-muted mb-0">
    <li>Every guarded route declares its feature (<code>feature =&gt; flag</code> in <code>app/routes.php</code>); the Router middleware blocks pages (friendly page) and JSON endpoints (JSON 403) when the flag is OFF — direct URL access included.</li>
    <li><code>App\Core\Features</code> is the single source of truth; controllers double-check critical actions (e.g. shared-cart checkout) before writing.</li>
    <li>Family groups, activity history and shared carts are never deleted when a feature is turned off — flip it back on to continue.</li>
  </ul>
</div>
