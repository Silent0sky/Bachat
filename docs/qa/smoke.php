<?php
/**
 * Bachat smoke test — walks every route for each role and reports pages
 * that render an error card (403/404/419/500) or fail with a bad status.
 * Usage: /home/z/my-project/runtime/php /home/z/my-project/scripts/smoke.php [base]
 */
$base = $argv[1] ?? 'http://127.0.0.1:8080';

function req(string $method, string $url, array $opts = []): array {
    static $cookies = [];
    $key = $opts['jar'] ?? 'default';
    $ch = curl_init($url);
    $hdr = [];
    if (!empty($opts['json'])) { $hdr[] = 'X-Requested-With: XMLHttpRequest'; $hdr[] = 'Accept: application/json'; }
    if (!empty($opts['token'])) { $hdr[] = 'X-CSRF-Token: ' . $opts['token']; }
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HEADER => true,
        CURLOPT_COOKIE => $cookies[$key] ?? '',
        CURLOPT_TIMEOUT => 30,
    ]);
    if ($method === 'POST') {
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($opts['data'] ?? []));
    }
    curl_setopt($ch, CURLOPT_HTTPHEADER, $hdr);
    $res = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    $hsize = curl_getinfo($ch, CURLINFO_HEADER_SIZE);
    $headers = substr($res, 0, $hsize);
    $body = substr($res, $hsize);
    // store cookies
    preg_match_all('/^Set-Cookie:\s*([^;]+)/mi', $headers, $m);
    if ($m[1]) {
        $cookies[$key] = implode('; ', array_map(fn($c) => trim($c), $m[1]));
    }
    curl_close($ch);
    return ['status' => $status, 'body' => $body, 'headers' => $headers];
}

function csrfOf(array $r): ?string {
    if (preg_match('/BACHAT_CSRF = "([^"]+)"/', $r['body'], $m)) return $m[1];
    if (preg_match('/name="_token" value="([^"]+)"/', $r['body'], $m)) return $m[1];
    return null;
}

$fail = 0;
$pass = 0;

function check(string $label, array $r, array $okStatus = [200], bool $allowRedirect = true): void {
    global $fail, $pass;
    $st = $r['status'];
    $isErrCard = strpos($r['body'], 'Something went wrong') !== false
        || strpos($r['body'], '>403<') !== false
        || strpos($r['body'], '>404<') !== false
        || strpos($r['body'], '>419<') !== false;
    $ok = in_array($st, $okStatus, true) || ($allowRedirect && in_array($st, [301, 302, 303], true));
    if ($ok && $st === 200 && $isErrCard) $ok = false;
    if ($ok) { $pass++; echo "PASS  [$st] $label\n"; }
    else { $fail++; echo "FAIL  [$st] $label" . ($isErrCard ? " (error card)" : "") . "\n"; }
}

/* ---------------- public ---------------- */
$r = req('GET', "$base/");
check('public / (homepage)', $r);
$r = req('GET', "$base/login"); $guestToken = csrfOf($r);
check('public /login', $r);
$r = req('GET', "$base/join"); check('public /join', $r);
$r = req('GET', "$base/help/contact"); check('public /help/contact', $r);

/* ---------------- login each role ---------------- */
$roles = [
    'resident'      => ['priya@example.com', 'Resident@2025'],
    'resident2'     => ['rahul@example.com', 'Resident@2025'], // pending approval
    'society_admin' => ['admin.gm@greenmeadow.test', 'SocietyAdmin@2025'],
    'super_admin'   => ['super@bachat.test', 'SuperAdmin@2025'],
    'vendor'        => ['freshfarms@vendor.test', 'Vendor@2025'],
    'delivery'      => ['vijay@delivery.test', 'Delivery@2025'],
];
$sessions = [];
foreach ($roles as $key => [$email, $pw]) {
    $jar = "jar_$key";
    $r = req('GET', "$base/login", ['jar' => $jar]);
    $tok = csrfOf($r);
    $r = req('POST', "$base/login", ['jar' => $jar, 'data' => ['_token' => $tok, 'email' => $email, 'password' => $pw]]);
    // verify session: each role opens its own landing page (200 = logged in)
    $probe = [
        'resident' => '/dashboard', 'resident2' => '/join/pending', 'society_admin' => '/admin/dashboard',
        'super_admin' => '/super/dashboard', 'vendor' => '/vendor/dashboard', 'delivery' => '/delivery/dashboard',
    ][$key];
    $r2 = req('GET', "$base$probe", ['jar' => $jar]);
    check("login $key → $probe", $r2);
    $sessions[$key] = ['jar' => $jar];
}

/* ---------------- resident pages ---------------- */
$resPages = ['/shop', '/shop/category/2', '/shop/product/1', '/shop/3d', '/cart', '/checkout',
             '/orders', '/favourites', '/lists', '/reminders', '/campaigns', '/demand',
             '/services', '/service-campaigns', '/bookings', '/notices', '/tickets', '/tickets/new',
             '/reviews/new', '/profile', '/profile/addresses', '/notifications'];
foreach ($resPages as $p) {
    $r = req('GET', "$base$p", ['jar' => 'jar_resident']);
    check("resident GET $p", $r);
}
$r = req('GET', "$base/shop/3d/data", ['jar' => 'jar_resident', 'json' => true]);
check('resident GET /shop/3d/data (JSON)', $r);
$d = json_decode($r['body'], true);
if (!is_array($d) || empty($d['products'])) { echo "FAIL  3d data missing products\n"; $fail++; }
else { echo "PASS  3d data: " . count($d['products']) . " products, " . count($d['categories']) . " categories\n"; $pass++; }

/* resident2 (pending) should be redirected to /join/pending */
$r = req('GET', "$base/shop", ['jar' => 'jar_resident2']);
check('pending resident /shop → redirect', $r, [200, 302]);

/* ---------------- cart ops (resident) ---------------- */
$tok = csrfOf(req('GET', "$base/shop", ['jar' => 'jar_resident']));
$r = req('POST', "$base/cart/add", ['jar' => 'jar_resident', 'token' => $tok, 'json' => true, 'data' => ['variant_id' => 1, 'qty' => 2]]);
check('POST /cart/add variant 1', $r, [200]);
$j = json_decode($r['body'], true);
echo ($j['ok'] ?? false) ? "PASS  cart add ok: {$j['message']}\n" : "FAIL  cart add: " . substr($r['body'], 0, 120) . "\n";
$req1 = $j['ok'] ?? false; $pass += (int)($j['ok'] ?? false); $fail += (int)!($j['ok'] ?? false);

$r = req('POST', "$base/cart/update", ['jar' => 'jar_resident', 'token' => $tok, 'json' => true, 'data' => ['variant_id' => 1, 'qty' => 3]]);
$j = json_decode($r['body'], true); $ok = ($j['ok'] ?? false); $pass += (int)$ok; $fail += (int)!$ok;
echo $ok ? "PASS  cart update qty=3\n" : "FAIL  cart update: {$r['body']}\n";

$r = req('POST', "$base/cart/add", ['jar' => 'jar_resident', 'token' => $tok, 'json' => true, 'data' => ['variant_id' => 11, 'qty' => 1]]);
$j = json_decode($r['body'], true); $ok = ($j['ok'] ?? false); $pass += (int)$ok; $fail += (int)!$ok;
echo $ok ? "PASS  cart add variant 11\n" : "FAIL  cart add v11: " . substr($r['body'],0,120) . "\n";

/* checkout page + place order */
$r = req('GET', "$base/checkout", ['jar' => 'jar_resident']);
check('resident GET /checkout (with items)', $r);
$r = req('POST', "$base/checkout", ['jar' => 'jar_resident', 'token' => $tok, 'data' => [
    'confirm' => '1', 'fulfilment' => 'pickup', 'payment_method' => 'cod',
    'contact_name' => 'Priya Test', 'contact_phone' => '9876543210',
]]);
check('POST /checkout (place order)', $r, [200, 302]);
if (preg_match('#Location: .*/orders/(\d+)#', $r['headers'], $m)) {
    echo "PASS  order created id={$m[1]}\n"; $pass++;
    $r = req('GET', "$base/orders/{$m[1]}", ['jar' => 'jar_resident']);
    check("resident order detail", $r);
    $r = req('GET', "$base/orders/{$m[1]}/invoice", ['jar' => 'jar_resident']);
    check("resident invoice", $r);
} else {
    echo "FAIL  order not created after checkout POST\n"; $fail++;
}

/* cart page after order (empty) */
$r = req('GET', "$base/cart", ['jar' => 'jar_resident']);
check('cart page after order', $r);

/* ---------------- society admin ---------------- */
$adminPages = ['/admin/dashboard', '/admin/members', '/admin/flats', '/admin/orders', '/admin/deliveries',
               '/admin/payments', '/admin/campaigns', '/admin/demand', '/admin/inventory',
               '/admin/service-campaigns', '/admin/bookings', '/admin/notices', '/admin/tickets',
               '/admin/reviews', '/admin/coupons', '/admin/reports', '/admin/settings'];
foreach ($adminPages as $p) {
    $r = req('GET', "$base$p", ['jar' => 'jar_society_admin']);
    check("society_admin GET $p", $r);
}

/* ---------------- super admin ---------------- */
$superPages = ['/super/dashboard', '/super/societies', '/super/users', '/super/catalog', '/super/vendors',
               '/super/purchase-orders', '/super/inventory', '/super/campaigns', '/super/quotations',
               '/super/coupons', '/super/subscriptions', '/super/commissions', '/super/payments',
               '/super/refunds', '/super/reports', '/super/audit', '/super/settings'];
foreach ($superPages as $p) {
    $r = req('GET', "$base$p", ['jar' => 'jar_super_admin']);
    check("super_admin GET $p", $r);
}

/* ---------------- vendor ---------------- */
$vendorPages = ['/vendor/dashboard', '/vendor/quotations', '/vendor/products', '/vendor/purchase-orders', '/vendor/bookings', '/vendor/reviews'];
foreach ($vendorPages as $p) {
    $r = req('GET', "$base$p", ['jar' => 'jar_vendor']);
    check("vendor GET $p", $r);
}

/* ---------------- delivery ---------------- */
foreach (['/delivery/dashboard', '/delivery/history'] as $p) {
    $r = req('GET', "$base$p", ['jar' => 'jar_delivery']);
    check("delivery GET $p", $r);
}

/* ---------------- security checks ---------------- */
$r = req('GET', "$base/admin/dashboard", ['jar' => 'jar_resident']);
check('resident blocked from /admin (403)', $r, [403]);
$r = req('GET', "$base/super/dashboard", ['jar' => 'jar_resident']);
check('resident blocked from /super (403)', $r, [403]);
$r = req('GET', "$base/dashboard", ['jar' => 'default']);
check('guest redirected from /dashboard', $r, [302]);
$r = req('GET', "$base/shop/product/999999", ['jar' => 'jar_resident']);
check('missing product → 404', $r, [404]);

echo "\n====================\nPASS: $pass  FAIL: $fail\n";
exit($fail > 0 ? 1 : 0);
