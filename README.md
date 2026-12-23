# Bachat (बचत) — Har Society Ki Smart Bachat

A complete, multi-society platform for **group grocery buying, home services, vendor management
and society operations** — built in **plain PHP 8.1+ with MySQL/MariaDB** for a normal
Apache or cPanel shared-hosting deployment (no Composer, no Node.js, no build step).

**New in v4:** a rebuilt **3D Virtual Supermarket** you can walk through (first-person, mobile
joystick, guided tour), a **realistic 3D shopping trolley that mirrors the server-confirmed
cart**, a **3D checkout counter with a live billing display**, **Family Shared Shopping with a
live synchronized shared cart** (2D + 3D), and a **central Feature Management dashboard** for
the Super Admin.

---

## Table of contents

1. [Overview](#1-overview)
2. [Main features](#2-main-features)
3. [Technology stack](#3-technology-stack)
4. [Architecture](#4-architecture)
5. [Folder structure](#5-folder-structure)
6. [Screenshots](#6-screenshots)
7. [Installation requirements](#7-installation-requirements)
8. [XAMPP setup (localhost)](#8-xampp-setup-localhost)
9. [General hosting deployment](#9-general-hosting-deployment)
10. [Database setup & migrations](#10-database-setup--migrations)
11. [Configuration](#11-configuration)
12. [Admin setup](#12-admin-setup)
13. [Resident setup](#13-resident-setup)
14. [Product management](#14-product-management)
15. [3D supermarket usage](#15-3d-supermarket-usage)
16. [Family shopping setup](#16-family-shopping-setup)
17. [Feature toggles](#17-feature-toggles)
18. [Security](#18-security)
19. [Backup and restore](#19-backup-and-restore)
20. [Testing](#20-testing)
21. [Troubleshooting](#21-troubleshooting)
22. [Known limitations](#22-known-limitations)
23. [Contribution guide](#23-contribution-guide)
24. [License](#24-license)

---

## 1. Overview

Bachat helps housing societies buy groceries **together** and cheaper:

- **Residents** shop in a society-scoped catalogue (2D quick shop **or** the immersive 3D
  Fresh Mart), share a live cart with their family, and pick up / get delivery in their society.
- **Society admins** approve members, manage orders/deliveries/payments, run bulk-buy
  campaigns, and earn commissions for the society.
- **Vendors** quote on campaigns and receive purchase orders.
- **The Super Admin** runs the platform: societies, users, catalog, procurement, payments,
  feature flags and reports.

Everything runs on one codebase with zero build tooling — upload it and it works.

## 2. Main features

| Area | Highlights |
|---|---|
| Multi-society SaaS | Unlimited societies, per-society branding, prices, UPI id, delivery fee, language |
| Roles | Super Admin, Society Admin, Resident, Vendor, Delivery Staff |
| Catalog | Category → Product → Brand/Variant → Pack size. 3 languages for names |
| Shopping | Search, filters, favourites, saved lists, reminders, cart, coupons, checkout with explicit confirmation |
| **3D supermarket** | First-person walkthrough of Bachat Fresh Mart: entrance with automatic sliding doors, welcome signage, gondola aisles stocked from the **real database**, fruit and vegetable crates, fridge wall, checkout counters with a **live billing screen**, trolley parking, minimap, search, category shortcuts, guided tour, quality presets, sound effects and a normal-shop fallback |
| **3D trolley** | Metal trolley with wheels follows you; products you add (server-confirmed) land inside it; quantity badge + capacity meter; syncs with the 2D cart |
| **3D checkout** | Stand at the checkout counter → order summary (items, subtotal, coupon discount, total) → confirm → **real order** through the existing PHP order system (duplicate-submit guarded) |
| **Family shared shopping** | Create family groups, invite by private link, roles (owner / shopping / viewer), **one live shared cart** for everyone, activity history, ~6 s polling sync, shared-cart checkout |
| Feature flags | Super Admin turns any optional feature ON/OFF (UI + backend blocked, data preserved) |
| Bulk buying | Campaigns, demand aggregation, vendor quotations, POs, goods receipt, distribution |
| Services | Solo bookings + group service campaigns |
| Orders | Immutable price snapshots, invoices, timeline, cancellations, refunds |
| Payments | COD, manual UPI with admin verification. Unverified payments are never marked paid |
| Delivery | Task assignment, statuses, OTP/photo proof |
| Community | Notices, support tickets, verified-purchase reviews with moderation |
| SaaS revenue | Society subscriptions + fixed/percent commissions |
| Reports | Chart.js dashboards, CSV export — society-scoped |
| Security | bcrypt, PDO prepared statements, CSRF everywhere, society isolation, rate-limited login, safe uploads, audit logs |
| i18n | English, हिन्दी, मराठी — including all 3D + family screens |

### Project objective

The project objective is to make society grocery shopping organised, economical and reliable:

- give each role a separate login and a correctly scoped dashboard;
- simplify catalogue browsing, cart management and checkout;
- provide an immersive 3D shopping experience that uses the real product catalogue;
- let approved family members shop together in one shared cart;
- combine society demand for bulk campaigns and vendor quotations;
- record payments and deliveries transparently;
- protect resident, society and financial data through authentication and audit controls.

### Problem addressed

Traditional society buying depends on paper lists, separate family orders, phone calls and
unrecorded cash transactions. Most families pay retail prices even when neighbours need the
same items. Bachat combines demand, supplier procurement and family shopping in one system,
so that one society can coordinate quantities, compare quotations and distribute purchases.

## 3. Technology stack

- **Backend:** PHP 8.1+ (no framework, no Composer), PDO MySQL/MariaDB
- **Database:** MySQL 5.7+ / MariaDB 10.4+ (utf8mb4)
- **Frontend:** HTML5, CSS3, JavaScript (ES2017), Bootstrap 5.3 (bundled locally)
- **3D:** Three.js r158 (bundled locally at `assets/js/v3d/three.min.js`, MIT) — procedural
  scene, no external 3D assets or paid services
- **Icons/charts:** lucide (local), Chart.js 4 (local)
- **Fonts:** Google Fonts CDN with system-font fallback (app works fully without it)
- **Hosting target:** Apache+PHP+MySQL shared host or local development server

## 4. Architecture

Classic MVC-style front controller:

```
Browser → .htaccess → index.php → App::boot()
    → Router (CSRF + auth/role/society/feature middlewares)
        → Controllers (app/controllers)
            → Core services (Auth, Database, Validator, Upload, Features…)
            → Models (thin PDO helpers)
        → Views (app/views, escaped with e())
    → JSON endpoints (X-Requested-With + CSRF header) for 3D/family/cart UIs
```

Key design rules:

- **Server-authoritative prices/stock/totals.** The client never computes money; every cart
  write re-reads variant/product/society-price rows.
- **One cart, three interfaces.** `App\Services\CartService` resolves the *active cart*
  (personal or family shared) for the 2D shop, the 3D store and family polling — no duplicate
  cart systems.
- **Cart versioning.** Every cart write bumps `carts.cart_version`; the 3D trolley and family
  members refresh only when the version moves (cheap polling, no stale overwrites).
- **Feature flags gate both UI and backend.** Routes declare `feature => flag`; the Router
  middleware blocks pages (friendly page) and JSON (JSON 403). Controllers double-check
  critical actions (e.g. shared-cart checkout).
- **Society isolation.** Every query is scoped by society; family groups live inside one society.

## 5. Folder structure

```
Bachat/
├── .htaccess                  # front controller rewrite + security headers + protection
├── index.php                  # entry point
├── cron.php                   # optional external cron (cron-job.org) entry point
├── config.example.php → see app/config/ (config.php is created by you)
├── app/
│   ├── config/                # config.php (yours) + config.example.php
│   ├── controllers/           # Shop, Cart, Order, Family, SuperAdmin, …
│   ├── core/                  # App, Router, Auth, Database, CSRF, Features, Validator, Upload…
│   ├── helpers/functions.php  # e(), url(), money(), t(), …
│   ├── lang/ + lang/extra/    # en / hi / mr translations (incl. v3d + family)
│   ├── services/              # CartService (cart resolution), Notify, CronService
│   └── views/                 # shop (incl. virtual_store.php), family/, super/, errors/…
├── assets/
│   ├── css/                   # app.css
│   ├── js/
│   │   ├── app.js             # 2D shop behaviour
│   │   └── v3d/               # three.min.js (r158) + store-engine.js + store-ui.js
│   ├── vendor/                # bootstrap, lucide, chart.js (bundled, MIT)
│   └── img/                   # logo.svg
├── database/
│   ├── database.sql           # full schema + seed (fresh installs)
│   └── migrations/            # incremental SQL migrations + migrate.php runner
├── docs/
│   └── screenshots/           # real screenshots from the running app
├── uploads/                   # product/media uploads (create subdirs as needed)
└── README.md / SECURITY.md / TESTING.md / CHANGELOG.md
```

## 6. Screenshots

Real screenshots captured from the running application are in [`docs/screenshots/`](docs/screenshots/):

| # | File | What it shows |
|---|------|----------------|
| 1 | `01-homepage.png` | Public homepage |
| 2 | `02-login.png` | Login page |
| 3 | `03-resident-dashboard.png` | Resident dashboard |
| 4 | `04-product-catalog.png` | Product catalogue |
| 5 | `05-product-detail.png` | Product detail |
| 6 | `06-cart.png` | Normal 2D shopping cart |
| 7 | `07-checkout.png` | 2D checkout |
| 8 | `08-3d-entrance.png` | 3D supermarket entrance + doors |
| 9 | `09-3d-full-store.png` | Full 3D store environment |
| 10 | `10-3d-shelf-closeup.png` | Product shelf close-up (real DB products) |
| 11 | `11-3d-produce.png` | Fruit & vegetable section |
| 12 | `12-3d-dairy.png` | Dairy fridge wall |
| 13 | `13-3d-trolley.png` | Realistic shopping trolley |
| 14 | `14-3d-trolley-items.png` | Trolley containing selected products |
| 15 | `15-3d-product-details.png` | 3D product detail panel |
| 16 | `16-3d-checkout-counter.png` | 3D checkout counter + billing screen |
| 17 | `17-3d-mobile.png` | 3D on mobile (joystick) |
| 18 | `18-family-hub.png` | Family shared shopping hub |
| 19 | `19-family-two-devices.png` | Two-device shared cart sync |
| 20 | `20-admin-features.png` | Admin Feature Management |
| 21 | `21-super-admin-dashboard.png` | Super Admin dashboard |
| 22 | `22-reports.png` | Reports |

### 3D Fresh Mart preview

<p align="center">
  <img src="docs/screenshots/09-3d-full-store.png" alt="Bachat Fresh Mart 3D supermarket" width="850">
</p>

### Real application previews

| Homepage | Resident dashboard |
|---|---|
| <img src="docs/screenshots/01-homepage.png" alt="Bachat homepage" width="420"> | <img src="docs/screenshots/03-resident-dashboard.png" alt="Resident dashboard" width="420"> |

| Login | Product catalogue |
|---|---|
| <img src="docs/screenshots/02-login.png" alt="Bachat login" width="420"> | <img src="docs/screenshots/04-product-catalog.png" alt="Product catalogue" width="420"> |

Regenerate any of them with the procedure in [TESTING.md](TESTING.md#screenshot-regeneration).

## 7. Installation requirements

- PHP **8.1+** with `pdo_mysql`, `fileinfo`, `mbstring`, `gd` (thumbnails), `curl` (optional)
- MySQL **5.7+** or MariaDB **10.4+**
- Apache with `mod_rewrite` — or any server able to route to `index.php`
  (a `?r=/path` fallback works even without rewrite)
- ~60 MB disk for the app + uploads

## 8. XAMPP setup (localhost)

1. Install XAMPP (PHP 8.1+ module) and start **Apache + MySQL**.
2. Copy the project folder to `C:\xampp\htdocs\bachat\` (or `/opt/lampp/htdocs/bachat`).
3. Create the database: open phpMyAdmin → *New* → name `bachat`, collation
   `utf8mb4_general_ci` → *Import* → upload `database/database.sql` → Go.
4. Copy `app/config/config.example.php` to `app/config/config.php` and set:

   ```php
   'db' => [
       'host' => 'localhost',
       'name' => 'bachat',
       'user' => 'root',
       'pass' => '',
       'charset' => 'utf8mb4',
   ],
   ```

5. If the incremental migrations were not applied (older database), open
   `http://localhost/bachat/database/migrate.php` once.
6. Open `http://localhost/bachat/` and log in with a seed account (see §12).

Detailed Windows screenshots/steps: [INSTALL-XAMPP-WINDOWS.md](INSTALL-XAMPP-WINDOWS.md).

## 9. General hosting deployment

1. Create a PHP 8.1+ and MySQL/MariaDB web hosting account.
2. Upload the application files to the web root using FTP, cPanel File Manager or a deployment tool.
3. Import `database/database.sql` through phpMyAdmin or MySQL CLI.
4. Copy `app/config/config.example.php` to `app/config/config.php` and set the database credentials,
   application URL and mail settings.
5. Enable Apache `mod_rewrite`; the application router uses clean URLs.
6. Make `uploads/` writable and protect the `database/` and `app/config/` locations as configured.
7. Run `database/migrate.php?key=YOUR-CRON-SECRET` once after upgrades when migration files change.

## 10. Database setup & migrations

- **Fresh install:** import `database/database.sql` (creates all 55 tables + seeds).
- **Upgrading an existing install:** run `database/migrate.php` (CLI: `php database/migrate.php`,
  web: `…/database/migrate.php?key=CRON-SECRET`). It applies `database/migrations/*.sql` in order,
  tracks applied files in a `migrations` table, and safely skips statements already present in the
  schema (works on MariaDB 10.x and MySQL 5.7+).
- Current migrations:
  - `2026_12_23_001_feature_flags.sql` — central feature flags
  - `2026_12_23_002_family_shopping.sql` — family groups/members/activity + shared carts + cart versioning
  - `2026_12_23_003_orders_submit_token.sql` — duplicate-order submission guard
- Re-running is idempotent; nothing is destroyed when re-enabled later.

## 11. Configuration

`app/config/config.php` (never committed — copy from `config.example.php`):

| Key | Meaning |
|---|---|
| `app.env` | `production` (safe errors) or `development` (verbose errors — never in production) |
| `app.base_url` | Leave `''` to auto-detect (works in sub-folders and ?r= mode) |
| `app.session.lifetime` | Idle session timeout seconds (default 7200) |
| `app.cron_secret` | Secret required by `cron.php` and `database/migrate.php` (?key=…) |
| `db.*` | Database host, name, user, pass and charset |
| `security.secret_key` | Any long random string |
| `security.max_login_tries` / `lock_minutes` | Login rate limiting |
| `payments.upi.vpa` | Society UPI id (overridable per society) |
| `payments.cod.enabled` / `payments.upi.enabled` | Checkout payment options |

## 12. Admin setup

Seed logins (from `database.sql` — **change the passwords immediately**):

| Role | Email | Password |
|---|---|---|
| Super Admin | `super@bachat.test` | `SuperAdmin@2025` |
| Society Admin (Green Meadow) | `admin.gm@greenmeadow.test` | `SocietyAdmin@2025` |
| Resident (active) | `priya@example.com` | `Resident@2025` |
| Resident (pending approval) | `rahul@example.com` | `Resident@2025` |
| Vendor | `freshfarms@vendor.test` | `Vendor@2025` |
| Delivery staff | `vijay@delivery.test` | `Delivery@2025` |

Super Admin console: `/super/dashboard` — societies, users, catalog, vendors, procurement,
payments, **Features**, reports, audit. Society Admin console: `/admin/dashboard`.

## 13. Resident setup

1. Open `/join`, pick your society, fill the flat details → membership is **pending**.
2. The Society Admin approves it (`/admin/members`).
3. Log in → `/dashboard` → shop in **Quick Shop** (`/shop`) or enter the
   **3D Fresh Mart** (`/shop/3d`).

## 14. Product management

- Super Admin → Catalog: categories, brands, products (multi-language names + description),
  variants (pack size, unit, MRP, selling price, stock, min/max qty), per-society price overrides.
- Product images upload to `uploads/products/` (MIME-verified, random names).
- Products without an image get a branded fallback in the 2D shop **and** the 3D store.
- Society Admin can override prices per society (society isolation maintained).

## 15. 3D supermarket usage

Open **/shop/3d** (or the "Shop in 3D" button on the shop page). Requirements: WebGL
(every modern browser). If WebGL is unavailable the app shows a friendly fallback link back
to Quick Shop — same products, same cart.

Controls:

| Action | Desktop | Mobile |
|---|---|---|
| Move | `W A S D` / arrow keys (`Shift` = hurry) | Left joystick; tap the floor to walk there |
| Look | Mouse (click once to capture, `Esc` releases) | Drag anywhere |
| Inspect product | Aim at it → `E` or click | Aim chip → tap product |
| Add to trolley | Product sheet → quantity → **Add** | same |
| Trolley | Aim at the trolley / cart button (top-right) | same |
| Walk to a section | Category chips / search / minimap / section banners | same |
| Checkout | Walk into the checkout zone (west counters) → **Checkout counter** button | same |
| Guided tour | **Guided tour** button (auto-walk through every section) | same |
| Settings | Gear icon: quality (Low/Medium/High), sensitivity, sound, fullscreen, joystick | same |

The trolley mirrors the **server-confirmed** cart: the pack you add flies into the basket, the
quantity badge + fill meter update, removing from the trolley drawer removes it in 3D, and the
same items appear in the normal `/cart` page. Everything goes through the same
`POST /cart/add|update|remove` endpoints as the 2D shop — no fake cart.

Quality presets: **Low** (budget phones, no shadows), **Medium** (default on phones/laptops),
**High** (desktops, full shadows + lights). An FPS autoscaler lowers resolution/shadows on slow
devices and offers a one-tap switch back to Quick Shop.

## 16. Family shopping setup

1. Resident → **Family** (`/family`) → create a group (you become the owner).
2. Create an **invite link** for the role you want (Can shop / Viewer) and share it.
3. The invitee opens the link (must be logged in, same society) → **Accept invitation**.
4. Everyone taps **Shop together** → all devices now use the SAME shared cart (a small
   “F / shared cart” marker shows on the cart badge).
5. Any add/change/remove appears on the other devices within a few seconds (polling), in the
   2D shop **and** inside the 3D trolley.
6. Any shopping member can check out; the order records the family group. Viewers are
   read-only (enforced server-side).
7. Activity history shows who did what; the owner manages roles/removal; groups can be
   deleted (data preserved).

## 17. Feature toggles

Super Admin → **Features** (`/super/features`). Eight flags:

| Flag | Controls |
|---|---|
| `v3d_store` | The whole 3D supermarket (page, catalog endpoint, UI) |
| `v3d_first_person` | Free walking (off → navigate via sections/map) |
| `v3d_sound` | 3D sound effects |
| `v3d_hq_graphics` | High quality preset availability |
| `family_shopping` | Family groups + shared cart |
| `family_invites` | Invitation links |
| `family_activity` | Activity history |
| `family_shared_checkout` | Checkout from the shared cart |

Disabling a flag hides the UI **and blocks the backend endpoints** (Router middleware +
controller re-checks). Data is preserved; re-enabling restores everything.

## 18. Security

- SQL injection: PDO prepared statements everywhere (`ATTR_EMULATE_PREPARES = false`).
- XSS: every dynamic output escaped through `e()`.
- CSRF: every POST validated (`_token` field or `X-CSRF-Token` header) → 419 otherwise.
- Sessions: httponly + SameSite=Lax + secure-on-HTTPS, idle timeout + periodic ID rotation.
- Passwords: `password_hash` (bcrypt) / `password_verify`; failed-login rate limiting + lockout.
- Society & family isolation enforced in SQL, not just the UI.
- Uploads: finfo MIME whitelist, random file names, size cap, PHP execution blocked via `uploads/.htaccess`.
- Secrets: only in `app/config/config.php` (blocked from the web by `.htaccess`).
- Runtime security headers (`X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`)
  set in `App::boot()` **and** `.htaccess`.
- Duplicate-order guard: one-time `order_token` per checkout (2D form + 3D modal).

Details and reporting policy: [SECURITY.md](SECURITY.md).

## 19. Backup and restore

**Backup:** phpMyAdmin → select the database → *Export* → Quick, SQL → save. Also download
`uploads/` (product images) via FTP.

**Restore:** import the SQL into an empty database, re-upload `uploads/`, and point
`app/config/config.php` at it. The migrations table travels inside the dump — after restore,
run `database/migrate.php` once to make sure the schema matches the code version.

## 20. Testing

See **[TESTING.md](TESTING.md)** for the full executed test report (91-route smoke suite,
family two-device sync, 3D walkthrough, checkout flows, feature gating, PHP lint) plus
instructions to re-run everything yourself.

## 21. Troubleshooting

| Symptom | Fix |
|---|---|
| Blank page / 500 | Set `app.env` to `development` temporarily; check `app/config/config.php` values |
| “DB connection failed” | Wrong database host/name/user/password or database server not running |
| 404 on every page | `mod_rewrite` missing → the app auto-falls back to `?r=/path` URLs; keep `.htaccess` shipped |
| 419 “Session expired” | The CSRF token aged out — reload the page; don’t leave forms open for hours |
| 3D store says WebGL missing | Update browser/GPU drivers, or use the Quick Shop fallback link |
| 3D store is slow | Settings → quality **Low**; the app also auto-scales and offers Quick Shop |
| Family cart not syncing | Check both users are in **Shop together** mode and in the same society; polling pauses on hidden tabs |
| Orders fail with phone error | Use 6–20 characters; digits-only numbers are fine (older installs: run migrations) |
| Migrations say “Forbidden” | Append the right `?key=` (same value as `app.cron_secret`) |

## 22. Known limitations

- Shared hosting: family sync uses a polite 6-second interval and pauses when the tab is hidden.
- No real-time WebSockets (by design — shared hosting compatible); sync latency is a few seconds.
- Payments: COD + manual UPI verification only; online gateway slots exist in config but require
  a proper provider account and server-side verification before enabling.
- The 3D scene is procedural (no photographic textures of shelves) — realistic layout and
  lighting, but deliberately lightweight for low-end phones.
- `mail()` on free hosts is unreliable; email notifications are off by default.
- Product images must be uploaded by admins; demo images are sample placeholders.

## 23. Contribution guide

1. Fork / branch (`feature/your-feature`).
2. Keep the architecture rules: PHP in `app/`, server-authoritative money, escaped output,
   CSRF on POSTs, feature flags for optional modules, migrations for schema changes.
3. Run the smoke suite (`TESTING.md`) before opening a merge request.
4. Add translations for user-facing strings (en/hi/mr) — keys live in `app/lang/`.

## 24. License

MIT License — see the header note in `index.php`. Bundled libraries keep their own licenses:
Bootstrap (MIT), Three.js (MIT), lucide (ISC), Chart.js (MIT). Seed demo data (names, prices,
images) is for testing only.
