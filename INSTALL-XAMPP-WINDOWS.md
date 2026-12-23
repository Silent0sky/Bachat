# Bachat — Windows XAMPP Installation Guide (localhost in ~15 minutes)

Run the complete Bachat PHP application on your Windows PC with XAMPP
(Apache + MySQL + phpMyAdmin). **No Composer, no Node.js, no terminal commands** —
everything below is download, copy-paste and click.

---

## 1. Install XAMPP

1. Download **XAMPP for Windows** (the PHP 8.2.x build) from
   <https://www.apachefriends.org>.
2. Run the installer → Next → keep the default location **`C:\xampp`** → Install.
   *Do not install into `C:\Program Files` (Windows permission issues).*
3. Open the **XAMPP Control Panel** from the Start menu. Optionally click the
   disk icon → enable autostart for Apache and MySQL.

> Apache needs `mod_rewrite` — it is enabled by default in XAMPP.

## 2. Copy the project files

1. Extract this ZIP anywhere (e.g. Desktop).
2. Move the extracted folder into `C:\xampp\htdocs\` and rename it to **`bachat`**,
   so you end up with exactly this structure:

   ```
   C:\xampp\htdocs\bachat\index.php
   C:\xampp\htdocs\bachat\cron.php
   C:\xampp\htdocs\bachat\database\database.sql
   C:\xampp\htdocs\bachat\.htaccess          (hidden file — enable "Show hidden items" in Explorer)
   C:\xampp\htdocs\bachat\app\
   C:\xampp\htdocs\bachat\assets\
   C:\xampp\htdocs\bachat\uploads\
   C:\xampp\htdocs\bachat\README.md
   C:\xampp\htdocs\bachat\INSTALL-XAMPP-WINDOWS.md
   ```

## 3. Start Apache and MySQL

In the XAMPP Control Panel click **Start** next to **Apache** and next to
**MySQL**. Both module names should turn green.

- Apache busy on port 80? → Troubleshooting **T1** below.
- MySQL busy on port 3306? → Troubleshooting **T2** below.

## 4. Create the database and import the SQL (phpMyAdmin)

1. Browser → <http://localhost/phpmyadmin>
2. Left sidebar → **New** → Database name: **`bachat`** → Collation:
   **`utf8mb4_general_ci`** → **Create**.
3. Select the `bachat` database on the left → **Import** tab →
   **Choose file** → pick **`database/database.sql`** from this folder → **Go**
   (button at the bottom of the page).
4. Wait for the green success banner — it creates ~70 tables **plus demo data**
   (2 societies, 39 products with bundled sample photos, variants, services,
   coupons, banners and all demo users).

> MySQL root credentials on XAMPP are: user **root**, **empty password**.
> You do not need to create any database user.

## 5. Configuration — already correct for localhost

`app/config/config.php` ships with XAMPP-matching defaults:

```php
'db' => [
    'host' => 'localhost',
    'name' => 'bachat',   // must match the database you created in §4
    'user' => 'root',     // XAMPP default
    'pass' => '',         // XAMPP default (empty)
],
```

So **no edit is required**. Recommended (optional) hardening for later:
- `security.secret_key` → any long random text.
- `app.cron_secret` → another long random text (used by `cron.php`).
- To start from the template instead, copy `app/config/config.example.php`
  to `app/config/config.php` and fill in the same values.

## 6. Open the application

Visit **<http://localhost/bachat/>** — you should see the society landing page.

**If clean URLs** (like `http://localhost/bachat/shop`) show the XAMPP welcome
page or a 404 instead of the app, your install lives in a sub-folder and Apache
needs the base path:

1. Open `C:\xampp\htdocs\bachat\.htaccess` in Notepad.
2. Change the line `RewriteBase /` to `RewriteBase /bachat/`.
3. Save and restart Apache in the XAMPP Control Panel.

**Zero-edit alternative (always works):** the app supports fallback URLs —
<http://localhost/bachat/index.php?r=/login>

## 7. Demo database data & login credentials

The SQL import (§4) seeds everything below. **Change passwords immediately
after first login** (Profile → Change password):

| Role | Email | Password |
|---|---|---|
| Super Admin (platform owner) | `super@bachat.test` | `SuperAdmin@2025` |
| Society Admin — Green Meadow Residency | `admin.gm@greenmeadow.test` | `SocietyAdmin@2025` |
| Society Admin — Sunrise Heights | `admin.sh@sunrise.test` | `SocietyAdmin@2025` |
| Resident — active member of Green Meadow | `priya@example.com` | `Resident@2025` |
| Resident — pending membership approval | `rahul@example.com` | `Resident@2025` |
| Vendor — FreshFarms Wholesale | `freshfarms@vendor.test` | `Vendor@2025` |
| Vendor — SwiftServe Facilities | `swiftserve@vendor.test` | `Vendor@2025` |
| Delivery staff — Green Meadow | `vijay@delivery.test` | `Delivery@2025` |
| Delivery staff — Sunrise Heights | `meena@delivery.test` | `Delivery@2025` |

**Suggested demo tour:** log in as `priya@example.com` (active resident of
Green Meadow Residency) → Quick Shop → add items to the trolley → checkout →
then open **"Shop in 3D"** (`/shop/3d`) for the first-person supermarket —
the 3D trolley syncs with the same real cart. Admin flows: log in as
`admin.gm@greenmeadow.test` (approve members, verify UPI payments) or
`super@bachat.test` (societies, catalog, reports).

## 8. What is inside this package

| Item | Notes |
|---|---|
| Complete PHP 8.1+ source (`index.php`, `app/`, `cron.php`) | MVC, PDO prepared statements, CSRF, role + society isolation |
| `database/database.sql` | Full schema + demo seed data (phpMyAdmin import) |
| `assets/` | Theme CSS, app JS, the **3D store engine** (Three.js bundled locally in `assets/js/v3d/store-engine.js`) |
| `uploads/products/` | Product + banner sample photos (PHP execution disabled via `uploads/.htaccess`) |
| `.htaccess` | Routing, protection of `app/` and `database/database.sql`, security headers, gzip |
| `app/config/config.example.php` | Configuration template |
| `README.md` | Full feature list + general hosting deployment guide |
| Libraries | No Composer packages. Bootstrap 5, Chart.js and Google Fonts load from CDN (internet needed for styling); the 3D engine is fully local |

## 9. Troubleshooting

| # | Symptom | Fix |
|---|---|---|
| T1 | Apache won't start / port 80 busy | Another app (Skype, IIS "World Wide Web Publishing Service") owns port 80. Stop it (`services.msc` → W3SVC → Stop), or in XAMPP Config set Apache port to 8080 and use `http://localhost:8080/bachat/` |
| T2 | MySQL won't start / port 3306 busy | Stop the other MySQL/Skype instance, or change the port in `C:\xampp\mysql\bin\my.ini` |
| T3 | DB connection error / "Access denied" | MySQL module not started, or the database name is not exactly `bachat` (§4 + §5 must match) |
| T4 | Clean URLs show the XAMPP welcome page or 404 | `RewriteBase` sub-folder fix — see §6; instant fallback `index.php?r=/shop` |
| T5 | phpMyAdmin import error | You must select the `bachat` database first (not just "Import" on the server root); upload `database/database.sql` |
| T6 | Product images missing / upload fails | `uploads\` must be writable: right-click → Properties → untick Read-only (Apache runs as your user in XAMPP) |
| T7 | Blank page / 500 | In `app/config/config.php` set `'env' => 'development'`, reload — the real error appears; it is almost always DB credentials |
| T8 | Pages unstyled | Bootstrap/Chart.js load from CDN — connect to the internet once (browser caches afterwards) |
| T9 | `.htaccess` missing after extraction | Windows hides dotfiles; enable Explorer → View → Show → Hidden items. Without it, use the `?r=` fallback URLs |

## 10. Later: deploy to real hosting

The same package runs on Apache/cPanel PHP shared hosts —
follow **README.md § 3** (create DB in the control panel, import `database/database.sql` via
phpMyAdmin, upload files, edit `app/config/config.php` with the hosting's
DB credentials).

---

*Bachat (बचत) — Har Society Ki Smart Bachat • Local package generated from the
Bachat project workspace.*
