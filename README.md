# Bachat

<p align="center">
  <img src="assets/img/logo.svg" alt="Bachat logo" width="96">
</p>

**Bachat** is a multi-society grocery, bulk-buying, home-services, and society-management platform built with PHP 8.1+, MySQL/MariaDB, HTML, CSS, and JavaScript.

[![PHP](https://img.shields.io/badge/PHP-8.1%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-5.7%2B-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-MIT-10B981.svg)](LICENSE)

## Overview

Bachat allows residents to shop at society-specific prices, combine demand for bulk campaigns, compare vendor quotations, place purchase orders, verify payments, and track deliveries. Society and platform administrators manage members, catalog data, inventory, services, reports, and governance.

## Screenshots

### Mobile experience

| Grocery catalog | Product and packs | Cart and checkout |
|---|---|---|
| <img src="assets/screenshots/01_mobile_grocery_shop.png" alt="Mobile grocery catalog" width="260"> | <img src="assets/screenshots/02_mobile_product_detail.png" alt="Mobile product detail" width="260"> | <img src="assets/screenshots/03_mobile_cart_checkout.png" alt="Mobile cart and checkout" width="260"> |

| Order tracking | Society manifest | Delivery portal |
|---|---|---|
| <img src="assets/screenshots/04_mobile_order_tracking.png" alt="Order tracking" width="260"> | <img src="assets/screenshots/05_mobile_society_manifest.png" alt="Society combined manifest" width="260"> | <img src="assets/screenshots/06_mobile_delivery_portal.png" alt="Delivery portal" width="260"> |

### Desktop and 3D store

| Desktop home | Resident dashboard | Quick shop |
|---|---|---|
| <img src="docs/screenshots/desktop-home.png" alt="Desktop home page" width="360"> | <img src="docs/screenshots/desktop-dashboard.png" alt="Resident dashboard" width="360"> | <img src="docs/screenshots/desktop-shop.png" alt="Quick shop" width="360"> |

| 3D virtual store |
|---|
| <img src="docs/screenshots/desktop-3d-store.png" alt="Bachat 3D virtual store" width="760"> |

## 3D Virtual Store

Bachat includes a first-person 3D supermarket powered by a bundled Three.js/WebGL engine.

- Access: `/shop/3d`
- Desktop controls: pointer lock, WASD or arrow keys, Shift to sprint
- Touch controls: walking joystick, drag-to-look, tap-to-interact
- Product shelves use the society catalog and society-specific variant prices
- Product selection uses the existing server-side cart API
- The virtual trolley remains synchronized with the normal cart
- WebGL failure and slow-device fallbacks return users to Quick Shop
- The scene is disposed when navigating away

Implementation files:

- [`app/views/shop/virtual_store.php`](app/views/shop/virtual_store.php)
- [`assets/js/virtual-store.js`](assets/js/virtual-store.js)
- [`assets/js/virtual-store-engine.js`](assets/js/virtual-store-engine.js)

## Core Features

- Role-based resident, society administrator, super administrator, vendor, and delivery interfaces
- Society management, flats, memberships, notices, and support tickets
- Category, product, brand, variant, and society-price catalog
- Personal cart, saved lists, favourites, reminders, coupons, and checkout
- Community bulk campaigns, demand aggregation, vendor quotations, and purchase orders
- Goods receipt, packing manifests, flat-wise delivery, OTP confirmation, and proof photos
- COD and manual UPI payments with administrator verification
- Home services, solo bookings, service campaigns, reviews, and notifications
- English, Hindi, and Marathi localization support
- Society-scoped reports, audit records, subscriptions, commissions, and CSV exports

## ER Diagram

The ER diagram below is the entity relationship diagram included in the Bachat project synopsis.

<p align="center">
  <img src="docs/er-diagram.png" alt="Bachat ER diagram from the project synopsis" width="100%">
</p>

- [ER diagram PNG](docs/er-diagram.png)
- [Synopsis ER diagram source document](docs/Bachat_Synopsis_Complete.docx)
- [Database guide](docs/DATABASE.md)

## System Architecture

- Presentation: HTML5, CSS3, JavaScript, and Bootstrap
- Application: Apache 2.4+ and custom PHP 8.1+ MVC
- Data: MySQL or MariaDB with PDO prepared statements
- Routing: front controller with Apache `mod_rewrite`
- 3D: bundled Three.js/WebGL engine

Documentation:

- [System architecture image](docs/system-architecture.png)
- [DFD Level 0](docs/dfd-level-0.png)
- [DFD Level 1](docs/dfd-level-1.png)
- [Order processing workflow](docs/order-processing-workflow.png)
- [Delivery workflow](docs/delivery-management-workflow.png)
- [Architecture source](docs/architecture.md)
- [Complete synopsis](docs/Bachat_Synopsis_Complete.docx)

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Super Admin | `admin@bachat.com` | `123456` |
| Society Admin | `society@bachat.com` | `123456` |
| Resident | `customer@bachat.com` | `123456` |
| Vendor | `vendor@bachat.com` | `123456` |
| Delivery Staff | `delivery@bachat.com` | `123456` |

Full demo-account details are available in [CREDENTIALS.md](CREDENTIALS.md). Change all demo passwords before production use.

## Installation

### Requirements

- PHP 8.1 or later with `pdo_mysql`, `fileinfo`, `mbstring`, and `gd`
- MySQL 5.7+ or MariaDB 10.3+
- Apache with `mod_rewrite`

### XAMPP

1. Clone or copy the project into `C:\xampp\htdocs\bachat`.
2. Create a `bachat` database using phpMyAdmin.
3. Import `database.sql`.
4. Copy `app/config/config.example.php` to `app/config/config.php`.
5. Set the database and application values in `config.php`.
6. Start Apache and MySQL.
7. Open `http://localhost/bachat/`.

Detailed instructions are available in [INSTALL-XAMPP-WINDOWS.md](INSTALL-XAMPP-WINDOWS.md).

## Security

- PDO prepared statements
- CSRF protection on POST requests
- Password hashing
- Session hardening
- Upload MIME validation and execution blocking
- Role and society authorization
- Audit logging
- Environment-based configuration outside the public root

## Repository Structure

```text
app/             Controllers, views, core classes, routes, services, and localization
assets/          CSS, JavaScript, logo, and screenshots
docs/            Synopsis, ER diagram, DFDs, workflows, and documentation
uploads/         Product and user-upload storage
database.sql     Database schema and demonstration data
cron.php         Scheduled lifecycle tasks
index.php        Front controller
```

## License

This project is licensed under the [MIT License](LICENSE).
