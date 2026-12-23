<?php
/** Disabled feature page (feature flag OFF) — used by the Router guard. */
$flagKey = isset($flagKey) ? $flagKey : '';
?>
<!DOCTYPE html>
<html lang="<?= e(lang()) ?>">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= e(t('features.disabled_title')) ?> · Bachat</title>
<link rel="icon" href="<?= asset('img/logo.svg') ?>" type="image/svg+xml">
<style>
  :root { --green:#16452F; --fresh:#28A66A; --mint:#EAF7EF; --amber:#F4B942; }
  * { box-sizing:border-box; }
  body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center;
         font-family:'Inter',system-ui,sans-serif; background:linear-gradient(160deg,var(--mint) 0%,#FFFDF8 60%);
         color:var(--green); padding:24px; }
  .card { background:#fff; border-radius:24px; padding:48px 36px; max-width:480px; width:100%; text-align:center;
          box-shadow:0 20px 60px rgba(22,69,47,.12); }
  .code { font-size:48px; line-height:1; color:var(--fresh); font-weight:800; }
  h1 { font-size:22px; margin:12px 0 8px; }
  p { color:#5c6f66; margin:0 0 24px; font-size:14.5px; line-height:1.6; }
  a.btn { display:inline-block; padding:12px 28px; border-radius:999px; background:var(--fresh); color:#fff;
          text-decoration:none; font-weight:600; }
  .brand { margin-top:24px; font-size:13px; color:#8aa094; }
</style>
</head>
<body>
  <div class="card" role="alert">
    <div class="code">&#9889;</div>
    <h1><?= e(t('features.disabled_title')) ?></h1>
    <p><?= e(t('features.disabled_msg')) ?></p>
    <a class="btn" href="<?= e(url('/dashboard')) ?>"><?= e(t('features.back_dashboard')) ?></a>
    <div class="brand">Bachat · Har Society Ki Smart Bachat</div>
  </div>
</body>
</html>
