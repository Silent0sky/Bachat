# Security Policy — Bachat

## Supported version

| Version | Supported |
|---|---|
| 4.0.x (this ZIP) | Yes |
| < 4.0 | No (see CHANGELOG for security-relevant fixes) |

## Reporting a vulnerability

Please open a private message / issue describing the vulnerability with steps to
reproduce. Do **not** publicly post exploitable details. Include: affected URL/route,
role required, request samples and impact. Response target: 72 hours for triage.

## Security model (what the app enforces)

### Authentication & sessions
- Passwords: `password_hash()` / `password_verify()` (bcrypt). No plain or md5/sha.
- Login rate limiting per email + IP (`login_attempts` table, `max_login_tries`
  lock for `lock_minutes`).
- Sessions: httponly cookies, SameSite=Lax, `secure` when HTTPS, idle timeout
  (`app.session.lifetime`), periodic session-ID rotation, regeneration on login.
- Suspended users are force-logged-out on every request.

### Authorization (role + scope)
- Router middlewares on every route: `auth`, `role`, `society`, and
  `feature` (feature-flag gating). Controllers re-check critical actions.
- Society isolation: resident access resolves through ACTIVE memberships;
  admin/vendor/delivery queries are scoped to `users.society_id`; family groups
  live strictly inside one society (invitations across societies are rejected).
- Family roles: `owner` (manage), `shopping` (read+write cart), `viewer`
  (read-only — enforced **server-side** in cart add/update/remove/checkout).

### Input & output
- SQL injection: PDO prepared statements everywhere; emulation disabled.
- XSS: every dynamic output escaped with `e()` (htmlspecialchars, ENT_QUOTES).
- Validation: `App\Core\Validator` with required/email/int/numeric/date/in/
  phone/length rules; prices and totals are **never** trusted from the client.
- File uploads: finfo MIME whitelist (jpg/png/webp/gif/pdf), random 32-hex names,
  size cap, images-only by default, PHP execution blocked via `uploads/.htaccess`.
- CSRF: all POSTs require `_token` (forms) or `X-CSRF-Token` (fetch); missing or
  invalid → HTTP 419.

### Money & orders
- All totals recomputed server-side from `product_variants` + `society_prices`.
- Checkout re-validates stock, min/max qty, coupons (validity window, society
  scope, usage limits, per-user limits) inside a **DB transaction**; order lines
  are immutable snapshots; stock is reserved centrally; commission rows created.
- Duplicate submissions guarded by a one-time `orders.submit_token` (2D form and
  3D modal both send one).

### Feature flags
- `App\Core\Features` gates both UI and backend: disabled features return a
  friendly 403 page (HTML) or JSON 403 on their endpoints — direct URL access
  included. Data is preserved, never destroyed, when features are toggled.

### Headers & config
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`
  (camera/mic/geo off) — set in `App::boot()` **and** `.htaccess`.
- `app/` (including `app/config/config.php`) is blocked from direct web access
  by `.htaccess` (`RewriteRule ^app/ - [F,L]`).
- `database/migrate.php` and `cron.php` require the `app.cron_secret` via `?key=`.
- Production error handling: detailed errors only in `env=development`; production
  logs via `error_log` and shows a generic 500 page. Secrets never printed.

### Hosting notes
- On shared hosting, keep `mail()` disabled unless the provider offers a verified mail route;
  use the in-app notification system.
- Keep `app.env = production` in production; the development mode leaks stack
  traces by design.

## Hardening checklist before going live
1. Change **all** seed passwords (§12 of README).
2. Set a long random `security.secret_key` and `app.cron_secret`.
3. Verify `app/config/config.php` contains real DB credentials and `env=production`.
4. Confirm HTTPS with the hosting provider so cookies get the `secure` flag.
5. Run `database/migrate.php?key=…` once and remove any local test rows.
6. Remove `INSTALL-XAMPP-WINDOWS.md` / docs if you do not want them publicly readable
   (they contain no secrets).
