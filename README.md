# Bachat (बचत) - Har Society Ki Smart Bachat

<div align="center">

**A complete society grocery and bulk-buying platform built with PHP and MySQL.**

[![PHP](https://img.shields.io/badge/PHP-8.1%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-5.7%2B-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-Academic-blue.svg)](#license)

</div>

---

## Screenshots

### Browser / Desktop

> Desktop screenshots are stored in [`docs/screenshots/`](docs/screenshots/).

| Landing and Login | Resident Dashboard |
|---|---|
| ![Desktop landing page](docs/screenshots/desktop-home.png) | ![Resident dashboard](docs/screenshots/desktop-dashboard.png) |

| Quick Shop | 3D Virtual Store |
|---|---|
| ![Quick shop](docs/screenshots/desktop-shop.png) | ![3D virtual store](docs/screenshots/desktop-3d-store.png) |

### Mobile

| Login | Dashboard | Shop |
|---|---|---|
| ![Mobile login](docs/screenshots/mobile-login.png) | ![Mobile dashboard](docs/screenshots/mobile-dashboard.png) | ![Mobile shop](docs/screenshots/mobile-shop.png) |

## Documentation and Diagrams

- [Complete Bachat Synopsis](docs/Bachat_Synopsis_Complete.docx)
- [ER Diagram - Synopsis](docs/er-diagram.png)
- [System Architecture - Synopsis](docs/system-architecture.png)
- [DFD Level 0 - Synopsis](docs/dfd-level-0.png)
- [DFD Level 1 - Synopsis](docs/dfd-level-1.png)
- [Order to Delivery Workflow](docs/workflow-order-to-delivery.png)
- [Database Guide](docs/DATABASE.md)
- [Architecture and Data-Flow Sources](docs/architecture.md)

### Entity Relationship Diagram

![Bachat ER Diagram](docs/er-diagram.png)

---

## 1. What is inside

| Area | Highlights |
|---|---|
| Multi-society SaaS | Unlimited societies, per-society branding, prices, UPI id, delivery fee, language |
| Roles | Super Admin, Society Admin, Resident (owner/tenant), Vendor, Delivery Staff |
| Catalog | Category → Product → Brand/Variant → Pack size → Qty. 3 languages for names |
| Shopping | Search, filters, favourites, saved lists, reminders, cart, coupons, checkout with explicit confirmation |
| Bulk buying | Campaigns with targets/deadlines, demand aggregation, vendor quotations, POs, goods receipt, distribution, estimated/confirmed savings, failed-target & extension workflows |
| Services | Solo booking + group campaigns (interested → final price → confirm), providers, slots, cancellation |
| Orders | Immutable price snapshots, invoices, order timeline, cancellations, refunds |
| Payments | COD, manual UPI (UTR + screenshot + admin verification), optional gateway placeholders. **Unverified payments are never marked paid** |
| Delivery | Task assignment, statuses, OTP/photo proof, failure reasons, history |
| Community | Notices (pinned/scheduled/expiry/read), support tickets (SLA, replies, feedback), verified-purchase reviews with moderation & vendor replies, demand voting |
| SaaS revenue | Society subscriptions (monthly/yearly) + fixed/percent commissions, revenue reports |
| Reports | Chart.js dashboards, filters, CSV export, print — society-scoped by role |
| Security | password_hash/bcrypt, PDO prepared statements everywhere, CSRF on every POST, society isolation, rate-limited login, safe uploads, audit logs, secrets in config |
| i18n | English, हिन्दी, मराठी across the app; per-user preference, per-society default |

## 2. Requirements

- PHP **8.1+** (8.2/8.3 recommended) with `pdo_mysql`, `fileinfo`, `mbstring`
- MySQL 5.7+ / MariaDB 10.3+
- Apache with `mod_rewrite` (works without it too — see §5)

## 3. Installation (InfinityFree & any cPanel shared host)

1. **Create the database**
   - In the hosting panel, create a MySQL database and user (InfinityFree: `epiz_..._bachat`).
2. **Import the schema**
   - Open phpMyAdmin → select the database → *Import* → upload **`database.sql`** → Go.
   - This creates all tables **plus sample seed data** (categories, 39 products with
     bundled sample photos, variants, services, coupons, two demo societies).
     Seeded prices are marked as *sample prices*.
3. **Upload the files**
   - Easiest: upload **this whole ZIP** into `htdocs/` via the file manager and use
     *Unarchive* (InfinityFree supports ZIP extraction). Otherwise upload everything
     in this folder into `htdocs/` (keep the structure — `index.php`, `app/`,
     `assets/`, `uploads/`, `cron.php`, `.htaccess`).
4. **Configure**
   - Edit **`app/config/config.php`**:
     - `db.host` (InfinityFree: like `sqlXXX.infinityfree.com`), `db.name`, `db.user`, `db.pass`
     - `app.base_url` → your site URL (or leave `''` to auto-detect)
     - `app.cron_secret` → any long random string (used by cron.php)
     - `security.secret_key` → another long random string
   - Optional: `payments.upi.vpa` default UPI; each society can override it in its Settings.
5. **First login**
   - Visit `https://your-site/login`
   - Super Admin: **super@bachat.test / SuperAdmin@2025** → **change this password immediately**
     (Profile → change password).
   - Other demo logins are listed in the header of `database.sql`.
6. **Set permissions**
   - `uploads/` must be writable (755 is usually fine on shared hosting).

## 4. Creating a new society (no code changes)

Super Admin → **Societies** → *Add society* → fill name, city, UPI id, delivery fee,
commission, subscription plan → **Save**. Then create a **Society Admin** user from
*Users & Roles* and assign the society. Residents join from the public **Join** page
(or via the society landing page `/society/{slug}`) and are approved by the Society Admin.

## 5. URL routing

- With `mod_rewrite`: clean URLs like `/shop`, `/orders/12`.
- Without `mod_rewrite` (rare): the app automatically supports `/index.php?r=/shop`.

## 6. Cron (optional but recommended)

Point any external cron service (e.g. cron-job.org) to:

```
https://your-site/cron.php?key=YOUR_CRON_SECRET
```

Every 15 minutes is ideal. It closes/extends bulk campaigns past deadlines, moves service
campaigns to pricing, expires subscriptions & notices, and fires shopping reminders.

## 7. Payments — important notes

- **COD**: allowed (configurable per society settings).
- **Manual UPI**: resident pays to the society UPI id / QR, submits UTR + screenshot;
  the authorized verifier (Society Admin or Super Admin — per society setting) must
  **Verify** it. Only verified payments mark an order paid.
- **Online gateway**: built as a secure placeholder — enable only after adding your
  credentials in `config.php` and implementing the provider's server-side verification.
  Never trust client-side callbacks.

## 8. Security checklist (already implemented)

- All queries use **PDO prepared statements**; output escaped via `e()`.
- **CSRF token** validated for every POST (419 page on failure).
- Sessions: HttpOnly, SameSite=Lax, idle timeout, regeneration on login.
- Login throttling: 5 failed attempts → 15-minute lock (`login_attempts`).
- Role + society scoping enforced in the router **and** re-checked in controllers.
- Uploads: MIME sniffed with `finfo`, random names, PHP execution blocked in `/uploads`.
- Audit log for sensitive actions (approvals, price edits, payment verification, settings).
- Secrets only in `app/config/config.php`; `app/` is blocked from direct web access.

## 9. Backups

- phpMyAdmin → Export → Quick → SQL. Keep weekly copies off-site.
- Restore = import the SQL file into a fresh database + re-upload files.

## 10. Troubleshooting

| Symptom | Fix |
|---|---|
| Blank page / 500 | Set `app.env` to `development` in config.php to see the error; usually DB credentials |
| "Access denied" on images | `uploads/` not writable — set 755/775 |
| 404 on every page | Ensure `.htaccess` was uploaded (hidden file!). Fallback: `/index.php?r=/shop` |
| Login says locked | 5 failed attempts — wait 15 minutes or clear `login_attempts` in phpMyAdmin |
| Emails not sending | Free hosts restrict `mail()`; in-app notifications always work. Configure a real mail provider for production email |

## 11. Folder structure

```
index.php            Front controller
cron.php             Scheduled jobs (secret key protected)
database.sql         Full schema + seed data (phpMyAdmin import)
.htaccess            Routing + protection (app/, database.sql blocked)
app/
  config/            config.php (edit), config.example.php
  core/              Router, Auth, Database, Session, CSRF, Validator, Lang, Audit…
  controllers/       MVC controllers (per module)
  models/            Thin data mappers
  services/          Notify, CronService
  views/             Layout + all pages (Bootstrap 5 + custom theme)
  lang/              en.php, hi.php, mr.php + per-module extras
assets/              css/app.css (theme), js/app.js (interactions), img/
uploads/             User uploads (PHP execution disabled)
```


## 11a. Bachat Fresh Mart — 3D Virtual Store (new)

A **first-person walkthrough supermarket** (Three.js/WebGL) that reuses the exact
same catalog, society isolation, prices and cart as Quick Shop. Residents open it
from the shop page ("Shop in 3D" chip) or directly at `/shop/3d`.

**The experience**
- 1.6 m eye-height camera, pushable 3D trolley that fills with real cart items,
  3 fully stocked gondola aisles + multideck fridge wall (Dairy) + produce tables
  (Fruits & Vegetables), shelf-edge price cards, hanging aisle signs, checkout
  counters, glass entrance.
- **Desktop:** click to look (pointer lock), WASD or **arrow keys to walk —
  ← → turn, A/D slide, Shift sprints**; E / Enter / Space picks up (with
  aim-assist so the crosshair does not need to sit exactly on a pack); click
  works too.
- **Touch:** left virtual joystick to walk, drag to look, tap a product or the
  floor, green action button under the aim chip.
- The trolley IS the Bachat cart: adds go through the existing
  `POST /cart/add|update|remove` (`variant_id` + `qty`, CSRF + AJAX headers) so
  **all cart validation stays server-side**. The fly-to-trolley animation and
  basket contents only update after the server confirmed the change. Browsing
  in 3D never creates orders, payments or stock holds.
- Devices without WebGL (or after a context crash) get a graceful fallback card
  linking back to Quick Shop; a slow-device watchdog offers the same switch;
  reduced-motion preferences disable camera animation; the scene is fully
  disposed when leaving the page.

**How it works**
- `GET /shop/3d` renders the immersive page (`app/views/shop/virtual_store.php`).
- `GET /shop/3d/data` returns the society-scoped JSON catalog (society price
  overrides applied, out-of-stock variants flagged, live cart items included) —
  the same authorization rules as every other shop route (resident role +
  society membership). The 8 floor categories are ordered/selected for the 3D
  layout (produce tables, fridge wall, 6 gondola aisles); the product list view
  still shows up to 10 categories.
- `assets/js/virtual-store-engine.js` is the self-contained 3D engine
  (Three.js bundled, exposes `window.BachatV3D`).
- `assets/js/virtual-store.js` is the UI layer: crosshair + aim chip, product
  sheet with pack-size variants, trolley sheet, list view, tutorial, joystick.
- Product visuals come straight from each variant's product image
  (`products.image`) — sample photos are bundled in `uploads/products/`
  (slug-matched); upload real photos in Super Admin → Catalog and they appear
  on the 3D shelves automatically. No 3D model per product is required.
- The engine source lives in the companion Next.js workspace
  (`src/lib/v3d/engine.ts`). To rebuild the bundle after editing:
  `bun build src/lib/v3d/engine.ts --format=iife --minify --outfile=bachat/assets/js/virtual-store-engine.js`
- Languages: all UI strings are translation keys under `v3d.*`
  (`app/lang/extra/v3d_{en,hi,mr}.php`).

## 12. License / credits

Built as a complete platform starter. Replace sample data with real prices before going live.
**Powered by Bachat** branding is configurable per society.
