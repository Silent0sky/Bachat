# Changelog

All notable changes to Bachat. Format based on Keep a Changelog; versions are
release tags of the delivered ZIP.

## [4.0.0] — 2026-12-23 — “Fresh Mart 3D + Family” production release

### Added
- **3D Virtual Supermarket rebuild** (`assets/js/v3d/`):
  - Procedural, realistic store: entrance with automatic sliding doors, welcome
    signage with Bachat branding, large floor with wayfinding strip, ceiling light
    panels, walls with accent stripe, exit area, trolley parking bay.
  - Shelves stocked from the **real database**: gondola aisles with tight
    supermarket-style facings, canvas price labels per product, hanging section
    banners, fruit & vegetable crate tables, glass-door fridge wall (dairy),
    checkout counters with belts and a **live billing display** that shows the
    current cart totals.
  - Realistic metal shopping trolley (frame, basket, handle, 4 rotating wheels)
    that follows the shopper; server-confirmed cart items appear inside it
    (compact stacking + quantity badge + fill meter + add/remove animations).
  - First-person navigation: WASD/arrow keys, mouse-look (pointer lock), touch
    joystick, tap-to-walk with **A\* pathfinding** and collision detection
    (walls, shelves, counters, chillers, produce tables).
  - Product interaction: crosshair aim with aim-assist, highlight, aim chip
    (name/price/discount), product sheet with brand, description, pack size,
    price, MRP/discount, stock, quantity selector, other pack sizes.
  - HUD: Bachat branding, current section indicator, product search with
    instant results, category shortcut chips, product count/cart count/cart
    total, **minimap** (zones + player arrow), guided tour mode, fullscreen,
    sound toggle, quality presets (Low/Medium/High) + FPS autoscaler, mobile
    control toggle, trolley fill meter.
  - 3D checkout counter: walking into the checkout zone shows a checkout CTA;
    the modal fetches the **server** cart summary (items, subtotal, coupon
    discount, total), applies/removes coupons, and places the order through the
    real `POST /checkout` (COD + store pickup) with a one-time `order_token`
    that prevents duplicate submissions.
  - Performance: instanced product meshes, procedural textures, quality
    presets, pixel-ratio autoscaling, shadow/quality fallbacks, graceful
    WebGL-missing fallback to the 2D shop.
  - Sound effects generated with WebAudio (no audio assets).
- **Family Shared Shopping** (feature-flagged):
  - Family groups per society, private invite links, owner/shopping/viewer roles.
  - One **shared cart** per group; members in family mode shop with it through
    the normal cart endpoints; `carts.cart_version` bumps on every write.
  - `GET /family/state` JSON polling (≈6 s, pauses on hidden tabs) powers live
    sync on 2D pages and inside the 3D trolley (both directions verified).
  - Shared-cart checkout records `orders.family_group_id`; viewers are
    read-only **server-side**; society-level isolation enforced.
  - Family hub page (`/family`) with members, invites, activity history and
    sync indicator; accept-invitation page; full en/hi/mr translations.
- **Admin Feature Management** (`/super/features`): eight flags (3D store,
  first-person nav, 3D sound, 3D HQ graphics, family shopping, invites,
  activity, shared checkout). Router middleware blocks pages + JSON endpoints
  of disabled features; controller-level re-checks for critical actions; data
  preserved when toggled off/on.
- **Database migrations** (`database/migrations/` + `database/migrate.php`):
  statement-level planner (skips existing columns/indexes/constraints), works
  identically on MariaDB 10.x and MySQL 5.7+, tracks applied files, idempotent
  re-runs; web access protected by the cron secret.
- **Duplicate-order submission guard**: `orders.submit_token` + same-order
  redirect on resubmit (used by both the 2D form and the 3D modal).
- Locally bundled vendor libraries: Bootstrap 5.3.3 CSS+JS, lucide icons,
  Chart.js 4.4.3 (no CDN dependency for core UI).
- Docs: `README.md` (full guide), `INSTALL-INFINITYFREE.md`, `SECURITY.md`,
  `TESTING.md`, `CHANGELOG.md`, `.gitignore`, real screenshots under
  `docs/screenshots/`.

### Fixed (real bugs found by the audit)
- **`database.sql` failed to import** — two tables declared the same foreign-key
  constraint names (`fk_ci_campaign` / `fk_ci_variant` in `campaign_items` vs
  `cart_items`), which violates unique-constraint naming → renamed (`fk_campitem_*`).
- **Every page crashed** — `include_lang_switch()` was declared inside a
  conditional block *after* its first call in `partials/nav.php` (PHP does not
  hoist conditionally-declared functions) → moved to `app/helpers/functions.php`.
- **Checkout was impossible with real phone numbers** — the Validator compared
  `min:6`/`max:20` **numerically** for numeric strings, so any 10-digit mobile
  number failed “may not be greater than 20” → added a dedicated `phone` rule and
  migrated all phone validations (Cart, Auth, Profile, Booking, SocietyAdmin,
  Vendor, SuperAdmin).
- **Order placement always failed** — `placeOrder()` wrote `(int) $v['id']` into
  `order_items.variant_id`, but the cart query never selects `v.id` (it is
  `variant_id`), so every order inserted variant **0** and violated the FK →
  fixed to `variant_id`; the same fix applied to stock reservation and stock
  movements.
- **Cart badge ignored family mode** — the mobile bottom-nav counted only the
  personal cart → now uses the active cart via `CartService`.
- **Inline SQL comments broke the migration parser** (comment text glued to the
  next ALTER clause) → comment stripping order fixed.
- Fresh installs of `database.sql` now match the migrated schema exactly (family
  columns, feature flags, submit token included).

### Changed
- 3D pages now load `assets/js/v3d/three.min.js` (r158, local) + readable
  `store-engine.js` + `store-ui.js`; the old single-file minified engine bundle
  (`virtual-store-engine.js`, `virtual-store.js`) was retired.
- `/shop/3d/data` payload extended: brand, description per product, feature
  flags, cart version + family payload.
- Language switcher helper, sidebar (Features entry), bottom-nav (family mode
  marker), checkout form (hidden `order_token`) updated.

### Security
- Runtime security headers set in `App::boot()` (defense in depth for non-Apache setups).
- `uploads/.htaccess` blocks PHP/phtml execution inside uploads.
- Family endpoints: CSRF + role + membership + society isolation on every call;
  viewer writes rejected server-side (403).

## [3.x] — previous releases
- Initial multi-society platform (catalog, campaigns, procurement, services,
  delivery, community, subscriptions, reports) and the first 3D store prototype.
