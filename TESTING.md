# Testing — Bachat v4

This document lists **what was actually executed and passed** for this release,
plus how to re-run every check yourself. Tests marked “manual” require a human
or two real devices; everything else is scripted.

## 1. Environment used for verification

- Portable PHP **8.2.27** (CLI) with `pdo_mysql`, `gd`, `mbstring`, `curl`, `session`, `fileinfo`
- MariaDB **10.11.9** (local, non-root datadir)
- Headless Chromium (Playwright) with SwiftShader WebGL for the 3D store
- App served by `php -S 127.0.0.1:8080` with a front-controller router script

## 2. PHP syntax check — ALL PASS

```bash
for f in $(find app -name "*.php"); do php -l $f; done
# → every file: "No syntax errors detected"
```

## 3. Schema & migrations

| Scenario | Command | Result |
|---|---|---|
| Upgrade path (old v3 schema → v4) | import original `database.sql`, then `php database/migrate.php` | PASS — 3 migrations applied, schema complete |
| Fresh install (new `database.sql` + migrations re-run) | import + `php database/migrate.php` | PASS — existing clauses skipped, no errors |
| Idempotency | re-run `php database/migrate.php` | PASS — all files SKIP |
| Duplicate FK constraint bug (old dump) | import original dump | FIXED — constraint names deduplicated in the shipped dump |

## 4. Full-route smoke suite — 91/91 PASS

`scripts/smoke.php` (a copy ships in `docs/qa/smoke.php`) walks every route for
every role with a cookie jar and fails on: bad status, error cards, missing
catalog data, broken cart math, missing orders.

Coverage highlights:

- Public pages: `/`, `/login`, `/join`, `/help/contact`
- Login for **all 5 roles** + pending-resident gating
- 22 resident pages (shop, category, product, 3D, cart, checkout, orders,
  favourites, lists, reminders, campaigns, demand, services, bookings, notices,
  tickets, reviews, profile, addresses, notifications)
- `GET /shop/3d/data` returns 52 products / 10 categories / live cart (JSON)
- Cart: add → update qty → add second item → **place order** → order detail →
  invoice → cart empty afterwards
- 17 society-admin pages, 17 super-admin pages, 6 vendor pages, 2 delivery pages
- Access control: resident blocked from `/admin` + `/super` (403), guest
  redirected, missing product 404

Result (latest run): **PASS: 91 — FAIL: 0**.

Re-run:

```bash
php docs/qa/smoke.php http://YOUR-LOCAL-URL
```

(Uses the seed accounts; do not run against a production database with changed
passwords.)

## 5. Family shared shopping — real two-session test

Executed with two independent sessions (priya = owner, amit = shopping member,
same society):

| Step | Result |
|---|---|
| Create group “Sharma Family” | PASS |
| Create private invite link (shopping role) | PASS (JSON `join_url`) |
| Open invite page + accept | PASS |
| Both switch to “Shop together” | PASS |
| Priya adds rice ×2 → Amit sees it via `/family/state` within one poll | PASS |
| Amit adds oil ×1 → Priya sees 2 items | PASS |
| Amit sets rice qty ×4 → version bump, both sides agree | PASS |
| Amit removes oil → Priya’s view updates | PASS |
| Amit switches to personal cart → his adds go to his own cart; Priya’s shared cart unaffected | PASS |
| Checkout from the shared cart | PASS — `orders.family_group_id` recorded, shared cart emptied |
| Duplicate `order_token` resubmit | PASS — redirected to the SAME order (no double charge) |
| Viewer restriction | PASS — role set to viewer → `POST /cart/add` returns 403 JSON; read state still allowed |
| Feature `family_shopping` OFF | PASS — `/family` → 403 page, `/family/state` → JSON 403; re-enable → data intact |

## 6. 3D virtual supermarket — headless browser walkthrough

Executed in headless Chromium (SwiftShader WebGL) against the real PHP backend:

| Step | Result |
|---|---|
| `/shop/3d` loads, three.js r158 boots, no console errors | PASS |
| Catalog loads: 52 products, 10 categories, live cart | PASS |
| Store renders: gondolas + stocked shelves (real product images + branded fallbacks), price tags, section banners, produce crates, fridge wall, checkout counters, trolley parking, entrance doors, minimap | PASS (screenshots 08–16) |
| A\* walk: entrance → rice aisle (around shelf ends, no clipping), arrival stops + gaze lowers to shelf level | PASS |
| Crosshair aim + assist: aim chip shows name/pack/price/discount | PASS |
| `E` opens product sheet: brand, description, pack, price, MRP, discount badge, stock, pack-size variants | PASS |
| Add ×3 (qty +2 then Add): real `POST /cart/add`, badge 0→3, total ₹366, server version bump | PASS |
| Trolley: pack flies into basket, badge sprite + fill meter update | PASS |
| Trolley drawer: rows match server cart; −1 → qty 2, badge + totals update | PASS |
| Checkout modal: server summary (items/subtotal/total), contact prefill, note for shared cart | PASS |
| Place order from 3D: real order row (COD, pickup, `submit_token=v3d-…`), cart emptied | PASS |
| Feature `v3d_store` OFF: page 403 + JSON 403; ON: restored | PASS |
| Mobile emulation (iPhone 15): touch joystick visible, layout adapts, tap targets ≥40 px | PASS |
| WebGL-missing fallback + noscript fallback present (graceful) | PASS (code path verified) |

## 7. Family sync inside the 3D store — two browser sessions

| Step | Result |
|---|---|
| Session A (priya, owner) opens 3D in family mode; Session B (amit) same | PASS — both show “Sharma Family · shared cart” badge |
| A adds Banana via 3D list view → within one poll B’s badge/total/trolley update (Banana ×1, ₹54) | PASS |
| B adds Sugar → A’s badge/total/items update (₹262, 2 items) | PASS |
| B checks out from the 3D store | PASS — order carries `family_group_id`, note “This order uses the SHARED family cart.” |

## 8. Application tests — status of every module

| Module | Status | Notes |
|---|---|---|
| Registration/join + approval flow | PASS (smoke + manual) | pending → approve → active |
| Login/logout/rate-limit | PASS | lockout after `max_login_tries` |
| Profiles + addresses | PASS | |
| Society management (flats, members) | PASS | add resident verified live |
| Catalog admin (categories/brands/products/variants/prices) | PASS (smoke pages) | CRUD verified in v3 code, unchanged |
| Product search | PASS | |
| Cart + coupons + checkout + orders + invoices | PASS | **critical order-placing bug fixed** |
| Payments (COD/UPI verify) | Smoke-pass (pages + flows) | manual UPI verification left to admin by design |
| Delivery tasks | PASS (pages) | proof upload unchanged |
| Vendor quotations/POs | PASS (pages) | |
| Procurement/inventory | PASS (pages) | |
| Campaigns/demand | PASS (pages) | |
| Services/bookings | PASS (pages) | |
| Notices/tickets/reviews | PASS (pages) | |
| Reports/CSV export | PASS (pages) | |
| Subscriptions/commissions | PASS (pages) | |
| Audit logs | PASS | feature toggles + orders recorded |
| i18n EN/HI/MR (incl. new keys) | PASS | lint + rendered keys verified |
| Mobile responsiveness | PASS | 3D mobile + 2D layouts checked at 393 px |

## 9. Tests NOT performed (and why)

- **Real payment gateway** (Razorpay etc.): disabled by config; requires real
  credentials — the code path stays disabled and untouched.
- **Real email sending**: `mail()` disabled by config until mail credentials are configured;
  in-app notifications verified instead.
- **Long-run production soak test**: performance was designed for polite polling
  and local assets, but a full public-host soak test was not performed here.
- **High-end 3D visuals on real GPUs**: verified via SwiftShader (CPU renderer);
  lighting/shadows will look better on real hardware.
- **iOS Safari physical-device test**: emulated only.

## 10. Screenshot regeneration

All screenshots in `docs/screenshots/` come from the running app in this
environment. To regenerate:

1. Start the app (XAMPP or `php -S …`) and import the seed database.
2. Log in as `priya@example.com` for resident shots; `super@bachat.test` for admin shots.
3. Capture with any browser (F12 → device toolbar for mobile shots) at 1280×800
   (desktop) / 393×852 (mobile), saving PNGs with the numbered names from README §6.
4. For the two-device shot: open the family hub in two browsers logged in as
   priya and amit with family mode active, then screenshot both.

## 11. QA scripts shipped

| File | Purpose |
|---|---|
| `docs/qa/smoke.php` | 91-check route/cart/order smoke suite (PHP CLI) |
