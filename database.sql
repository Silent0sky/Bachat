-- ============================================================================
-- BACHAT (बचत) — Har Society Ki Smart Bachat
-- Complete MySQL / MariaDB schema + seed data
-- ----------------------------------------------------------------------------
-- HOW TO IMPORT (phpMyAdmin):
--   1. Create an empty database (e.g. `bachat`) with utf8mb4_general_ci.
--   2. Select it, open the "Import" tab and upload this file.
--   3. Then edit app/config/config.php with your DB credentials.
--
-- NOTES:
--   * All money columns are DECIMAL — never floats.
--   * Prices in seed data are SAMPLE prices for demonstration, not live market rates.
--   * Seed passwords (change them immediately after first login):
--       super@bachat.test        SuperAdmin@2025   (Super Admin)
--       admin.gm@greenmeadow.test SocietyAdmin@2025 (Society Admin — Green Meadow)
--       admin.sh@sunrise.test    SocietyAdmin@2025 (Society Admin — Sunrise)
--       priya@example.com        Resident@2025     (Resident, active member)
--       rahul@example.com        Resident@2025     (Resident, PENDING approval)
--       freshfarms@vendor.test   Vendor@2025       (Vendor, approved)
--       swiftserve@vendor.test   Vendor@2025       (Vendor, approved)
--       vijay@delivery.test      Delivery@2025     (Delivery staff)
-- ============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------------------------------------------------------
-- Settings (platform key/value store)
-- ----------------------------------------------------------------------------
CREATE TABLE settings (
  setting_key   VARCHAR(80)  NOT NULL,
  setting_value TEXT         NULL,
  updated_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Feature flags (Super Admin → Features) — central ON/OFF switches
-- ----------------------------------------------------------------------------
CREATE TABLE feature_flags (
  flag_key   VARCHAR(60)  NOT NULL,
  enabled    TINYINT(1)   NOT NULL DEFAULT 1,
  updated_by INT UNSIGNED NULL,
  updated_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (flag_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO feature_flags (flag_key, enabled) VALUES
  ('v3d_store',               1),
  ('v3d_first_person',        1),
  ('v3d_sound',               1),
  ('v3d_hq_graphics',         1),
  ('family_shopping',         1),
  ('family_invites',          1),
  ('family_activity',         1),
  ('family_shared_checkout',  1);

-- ----------------------------------------------------------------------------
-- Societies
-- ----------------------------------------------------------------------------
CREATE TABLE societies (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name                VARCHAR(150) NOT NULL,
  code                VARCHAR(30)  NOT NULL,
  slug                VARCHAR(160) NOT NULL,
  city                VARCHAR(80)  NULL,
  state               VARCHAR(80)  NULL,
  address             VARCHAR(255) NULL,
  logo                VARCHAR(255) NULL,
  banner              VARCHAR(255) NULL,
  primary_color       VARCHAR(9)   NOT NULL DEFAULT '#28A66A',
  default_language    ENUM('en','hi','mr') NOT NULL DEFAULT 'en',
  status              ENUM('active','suspended') NOT NULL DEFAULT 'active',
  upi_id              VARCHAR(80)  NULL,
  qr_image            VARCHAR(255) NULL,
  delivery_charge     DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  pickup_enabled      TINYINT(1)   NOT NULL DEFAULT 1,
  delivery_enabled    TINYINT(1)   NOT NULL DEFAULT 1,
  payment_verifier    ENUM('society_admin','super_admin') NOT NULL DEFAULT 'society_admin',
  commission_type     ENUM('fixed','percent') NOT NULL DEFAULT 'percent',
  commission_rate     DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  subscription_plan   ENUM('none','monthly','yearly') NOT NULL DEFAULT 'none',
  subscription_amount DECIMAL(10,2) NULL,
  landing_text        VARCHAR(400) NULL,
  contact_email       VARCHAR(150) NULL,
  contact_phone       VARCHAR(20)  NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_society_code (code),
  UNIQUE KEY uq_society_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Users (all roles)
-- ----------------------------------------------------------------------------
CREATE TABLE users (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  phone         VARCHAR(20)  NULL,
  password_hash VARCHAR(255) NOT NULL,
  role          ENUM('super_admin','society_admin','resident','vendor','delivery_staff') NOT NULL,
  society_id    INT UNSIGNED NULL,
  status        ENUM('active','pending','suspended') NOT NULL DEFAULT 'active',
  language      ENUM('en','hi','mr') NOT NULL DEFAULT 'en',
  avatar        VARCHAR(255) NULL,
  last_login_at DATETIME NULL,
  failed_logins INT NOT NULL DEFAULT 0,
  locked_until  DATETIME NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email),
  KEY idx_users_role_society (role, society_id),
  CONSTRAINT fk_users_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Flats
-- ----------------------------------------------------------------------------
CREATE TABLE flats (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id  INT UNSIGNED NOT NULL,
  block       VARCHAR(20)  NOT NULL DEFAULT '',
  flat_number VARCHAR(30)  NOT NULL,
  flat_type   VARCHAR(40)  NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_flat (society_id, block, flat_number),
  CONSTRAINT fk_flats_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Memberships (society join requests + approvals)
-- ----------------------------------------------------------------------------
CREATE TABLE memberships (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id      INT UNSIGNED NOT NULL,
  society_id   INT UNSIGNED NOT NULL,
  flat_id      INT UNSIGNED NULL,
  member_role  ENUM('owner','tenant') NOT NULL DEFAULT 'owner',
  status       ENUM('pending','active','rejected','removed') NOT NULL DEFAULT 'pending',
  requested_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  decided_by   INT UNSIGNED NULL,
  decided_at   DATETIME NULL,
  note         VARCHAR(255) NULL,
  PRIMARY KEY (id),
  KEY idx_memb_user (user_id),
  KEY idx_memb_society_status (society_id, status),
  CONSTRAINT fk_memb_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_memb_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE,
  CONSTRAINT fk_memb_flat FOREIGN KEY (flat_id) REFERENCES flats (id) ON DELETE SET NULL,
  CONSTRAINT fk_memb_decider FOREIGN KEY (decided_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Family Shared Shopping — groups, members, invitations, activity
-- ----------------------------------------------------------------------------
CREATE TABLE family_groups (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id    INT UNSIGNED NOT NULL,
  name          VARCHAR(80)  NOT NULL,
  owner_user_id INT UNSIGNED NOT NULL,
  invite_code   CHAR(12)     NOT NULL,
  cart_version  BIGINT       NOT NULL DEFAULT 1,
  status        ENUM('active','deleted') NOT NULL DEFAULT 'active',
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_family_invite (invite_code),
  KEY idx_family_society (society_id, status),
  CONSTRAINT fk_family_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE,
  CONSTRAINT fk_family_owner   FOREIGN KEY (owner_user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE family_members (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  group_id     INT UNSIGNED NOT NULL,
  user_id      INT UNSIGNED NULL,
  role         ENUM('owner','shopping','viewer') NOT NULL DEFAULT 'shopping',
  status       ENUM('active','invited','removed') NOT NULL DEFAULT 'invited',
  invite_token CHAR(64) NULL,
  invited_by   INT UNSIGNED NULL,
  joined_at    DATETIME NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_family_member (group_id, user_id),
  UNIQUE KEY uq_family_token (invite_token),
  KEY idx_fm_group (group_id, status),
  CONSTRAINT fk_fm_group FOREIGN KEY (group_id) REFERENCES family_groups (id) ON DELETE CASCADE,
  CONSTRAINT fk_fm_user  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE family_activity (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  group_id   INT UNSIGNED NOT NULL,
  user_id    INT UNSIGNED NULL,
  action     VARCHAR(40)  NOT NULL,
  detail     VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_fa_group (group_id, id),
  CONSTRAINT fk_fa_group FOREIGN KEY (group_id) REFERENCES family_groups (id) ON DELETE CASCADE,
  CONSTRAINT fk_fa_user  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Saved addresses
-- ----------------------------------------------------------------------------
CREATE TABLE addresses (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id    INT UNSIGNED NOT NULL,
  label      VARCHAR(60)  NOT NULL DEFAULT 'Home',
  line1      VARCHAR(255) NOT NULL,
  city       VARCHAR(80)  NULL,
  pincode    VARCHAR(10)  NULL,
  is_default TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_addr_user (user_id),
  CONSTRAINT fk_addr_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Catalog: categories, brands, products, variants, society prices
-- ----------------------------------------------------------------------------
CREATE TABLE categories (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  parent_id  INT UNSIGNED NULL,
  name_en    VARCHAR(100) NOT NULL,
  name_hi    VARCHAR(100) NULL,
  name_mr    VARCHAR(100) NULL,
  icon       VARCHAR(40)  NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  KEY idx_cat_parent (parent_id),
  CONSTRAINT fk_cat_parent FOREIGN KEY (parent_id) REFERENCES categories (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE brands (
  id    INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name  VARCHAR(100) NOT NULL,
  logo  VARCHAR(255) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_brand_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE products (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  category_id   INT UNSIGNED NOT NULL,
  name_en       VARCHAR(150) NOT NULL,
  name_hi       VARCHAR(150) NULL,
  name_mr       VARCHAR(150) NULL,
  slug          VARCHAR(180) NOT NULL,
  sku           VARCHAR(40)  NULL,
  description   TEXT NULL,
  image         VARCHAR(255) NULL,
  unit          VARCHAR(10)  NOT NULL DEFAULT 'pc',
  fulfillment   ENUM('central','vendor_direct') NOT NULL DEFAULT 'central',
  vendor_id     INT UNSIGNED NULL,
  is_active     TINYINT(1) NOT NULL DEFAULT 1,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_product_slug (slug),
  KEY idx_product_cat (category_id, is_active),
  CONSTRAINT fk_product_cat FOREIGN KEY (category_id) REFERENCES categories (id),
  CONSTRAINT fk_product_vendor FOREIGN KEY (vendor_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE product_variants (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id      INT UNSIGNED NOT NULL,
  brand_id        INT UNSIGNED NULL,
  pack_size       DECIMAL(10,3) NOT NULL DEFAULT 1,
  unit            ENUM('g','kg','ml','l','pc','pack','bottle','bag','box') NOT NULL DEFAULT 'pc',
  sku             VARCHAR(40)  NULL,
  reference_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  selling_price   DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  stock_qty       DECIMAL(10,3) NOT NULL DEFAULT 0,
  min_qty         DECIMAL(10,3) NOT NULL DEFAULT 1,
  max_qty         DECIMAL(10,3) NULL,
  is_active       TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  KEY idx_variant_product (product_id, is_active),
  KEY idx_variant_brand (brand_id),
  CONSTRAINT fk_variant_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
  CONSTRAINT fk_variant_brand FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE society_prices (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  variant_id    INT UNSIGNED NOT NULL,
  society_id    INT UNSIGNED NOT NULL,
  selling_price DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_soc_price (variant_id, society_id),
  CONSTRAINT fk_sp_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE CASCADE,
  CONSTRAINT fk_sp_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Shopping: favourites, lists, reminders, cart
-- ----------------------------------------------------------------------------
CREATE TABLE favourites (
  user_id    INT UNSIGNED NOT NULL,
  variant_id INT UNSIGNED NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, variant_id),
  CONSTRAINT fk_fav_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_fav_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE saved_lists (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id    INT UNSIGNED NOT NULL,
  name       VARCHAR(100) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_list_user (user_id),
  CONSTRAINT fk_list_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE saved_list_items (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  list_id    INT UNSIGNED NOT NULL,
  variant_id INT UNSIGNED NOT NULL,
  qty        DECIMAL(10,3) NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  UNIQUE KEY uq_list_item (list_id, variant_id),
  CONSTRAINT fk_li_list FOREIGN KEY (list_id) REFERENCES saved_lists (id) ON DELETE CASCADE,
  CONSTRAINT fk_li_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE reminders (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id    INT UNSIGNED NOT NULL,
  list_id    INT UNSIGNED NULL,
  title      VARCHAR(150) NOT NULL,
  frequency  ENUM('weekly','monthly') NOT NULL DEFAULT 'weekly',
  next_run   DATE NOT NULL,
  is_active  TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_rem_user (user_id),
  CONSTRAINT fk_rem_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_rem_list FOREIGN KEY (list_id) REFERENCES saved_lists (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE carts (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id         INT UNSIGNED NULL,          -- NULL = family shared cart
  family_group_id INT UNSIGNED NULL,          -- set when this cart belongs to a family group
  society_id      INT UNSIGNED NULL,
  cart_version    BIGINT NOT NULL DEFAULT 1,  -- bumped on every cart write (sync/anti-stale)
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_cart_user (user_id),
  KEY idx_cart_family (family_group_id),
  CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_cart_family FOREIGN KEY (family_group_id) REFERENCES family_groups (id) ON DELETE CASCADE,
  CONSTRAINT fk_cart_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE cart_items (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cart_id    INT UNSIGNED NOT NULL,
  variant_id INT UNSIGNED NOT NULL,
  qty        DECIMAL(10,3) NOT NULL DEFAULT 1,
  PRIMARY KEY (id),
  UNIQUE KEY uq_cart_item (cart_id, variant_id),
  CONSTRAINT fk_ci_cart FOREIGN KEY (cart_id) REFERENCES carts (id) ON DELETE CASCADE,
  CONSTRAINT fk_ci_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Coupons (created before orders — orders may hold a coupon FK)
-- ----------------------------------------------------------------------------
CREATE TABLE coupons (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  code           VARCHAR(40)  NOT NULL,
  title          VARCHAR(150) NULL,
  type           ENUM('fixed','percent') NOT NULL DEFAULT 'fixed',
  value          DECIMAL(10,2) NOT NULL DEFAULT 0,
  min_cart_value DECIMAL(10,2) NOT NULL DEFAULT 0,
  max_discount   DECIMAL(10,2) NULL,
  usage_limit    INT NULL,
  used_count     INT NOT NULL DEFAULT 0,
  per_user_limit INT NOT NULL DEFAULT 1,
  valid_from     DATETIME NULL,
  valid_to       DATETIME NULL,
  society_id     INT UNSIGNED NULL,
  funding_source ENUM('platform','society','vendor') NOT NULL DEFAULT 'platform',
  stacking       TINYINT(1) NOT NULL DEFAULT 0,
  is_active      TINYINT(1) NOT NULL DEFAULT 1,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_coupon_code (code),
  KEY idx_coupon_society (society_id),
  CONSTRAINT fk_coupon_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Orders (immutable price snapshots in order_items)
-- ----------------------------------------------------------------------------
CREATE TABLE orders (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_no      VARCHAR(24)  NOT NULL,
  user_id       INT UNSIGNED NOT NULL,
  society_id    INT UNSIGNED NOT NULL,
  type          ENUM('regular','campaign','repeat') NOT NULL DEFAULT 'regular',
  status        ENUM('pending','confirmed','packed','ready','out_for_delivery','delivered','cancelled','failed') NOT NULL DEFAULT 'pending',
  subtotal      DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  discount      DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  delivery_fee  DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  tax           DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  total         DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  coupon_id     INT UNSIGNED NULL,
  family_group_id INT UNSIGNED NULL,          -- set when ordered from a shared family cart
  submit_token  VARCHAR(64) NULL,             -- one-time token guarding duplicate submissions
  address_text  VARCHAR(400) NULL,
  contact_name  VARCHAR(120) NULL,
  contact_phone VARCHAR(20)  NULL,
  fulfilment    ENUM('pickup','delivery') NOT NULL DEFAULT 'pickup',
  slot_date     DATE NULL,
  slot_label    VARCHAR(60)  NULL,
  cancel_reason VARCHAR(255) NULL,
  placed_at     DATETIME NULL,
  delivered_at  DATETIME NULL,
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_order_no (order_no),
  KEY idx_order_user (user_id),
  KEY idx_order_society (society_id, status),
  UNIQUE KEY uq_order_submit_token (submit_token),
  CONSTRAINT fk_order_user FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT fk_order_society FOREIGN KEY (society_id) REFERENCES societies (id),
  CONSTRAINT fk_order_coupon FOREIGN KEY (coupon_id) REFERENCES coupons (id) ON DELETE SET NULL,
  CONSTRAINT fk_order_family FOREIGN KEY (family_group_id) REFERENCES family_groups (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE order_items (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id     INT UNSIGNED NOT NULL,
  variant_id   INT UNSIGNED NULL,
  product_name VARCHAR(150) NOT NULL,
  brand_name   VARCHAR(100) NULL,
  pack_size    DECIMAL(10,3) NULL,
  unit         VARCHAR(10)  NULL,
  qty          DECIMAL(10,3) NOT NULL,
  unit_price   DECIMAL(10,2) NOT NULL,
  line_total   DECIMAL(12,2) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_oi_order (order_id),
  CONSTRAINT fk_oi_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_oi_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE order_events (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id   INT UNSIGNED NOT NULL,
  status     VARCHAR(30)  NOT NULL,
  note       VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_oe_order (order_id),
  CONSTRAINT fk_oe_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_oe_user FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE coupon_redemptions (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  coupon_id  INT UNSIGNED NOT NULL,
  order_id   INT UNSIGNED NOT NULL,
  user_id    INT UNSIGNED NOT NULL,
  amount     DECIMAL(10,2) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_cr_coupon (coupon_id),
  KEY idx_cr_user (user_id),
  CONSTRAINT fk_cr_coupon FOREIGN KEY (coupon_id) REFERENCES coupons (id) ON DELETE CASCADE,
  CONSTRAINT fk_cr_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_cr_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Bulk campaigns + aggregation + interests
-- ----------------------------------------------------------------------------
CREATE TABLE campaigns (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id     INT UNSIGNED NULL,            -- NULL = platform-wide campaign
  title          VARCHAR(180) NOT NULL,
  description    TEXT NULL,
  type           ENUM('grocery','product') NOT NULL DEFAULT 'grocery',
  status         ENUM('draft','active','extended','closed','failed','cancelled') NOT NULL DEFAULT 'draft',
  starts_at      DATETIME NULL,
  deadline       DATETIME NULL,
  extension_count INT NOT NULL DEFAULT 0,
  delivery_cost  DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  tax_percent    DECIMAL(5,2)  NOT NULL DEFAULT 0.00,
  lead_time_days INT NOT NULL DEFAULT 7,
  created_by     INT UNSIGNED NULL,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_campaign_status (status, deadline),
  KEY idx_campaign_society (society_id),
  CONSTRAINT fk_campaign_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE,
  CONSTRAINT fk_campaign_creator FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE campaign_items (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  campaign_id     INT UNSIGNED NOT NULL,
  variant_id      INT UNSIGNED NOT NULL,
  target_qty      DECIMAL(10,3) NOT NULL DEFAULT 0,
  min_qty         DECIMAL(10,3) NOT NULL DEFAULT 0,
  aggregated_qty  DECIMAL(10,3) NOT NULL DEFAULT 0,
  quoted_price    DECIMAL(10,2) NULL,
  confirmed_price DECIMAL(10,2) NULL,
  distributed_qty DECIMAL(10,3) NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_ci_campaign (campaign_id),
  CONSTRAINT fk_campitem_campaign FOREIGN KEY (campaign_id) REFERENCES campaigns (id) ON DELETE CASCADE,
  CONSTRAINT fk_campitem_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE campaign_interests (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  campaign_id INT UNSIGNED NOT NULL,
  user_id     INT UNSIGNED NOT NULL,
  status      ENUM('interested','confirmed','cancelled') NOT NULL DEFAULT 'interested',
  note        VARCHAR(255) NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_camp_interest (campaign_id, user_id),
  CONSTRAINT fk_cint_campaign FOREIGN KEY (campaign_id) REFERENCES campaigns (id) ON DELETE CASCADE,
  CONSTRAINT fk_cint_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE campaign_interest_items (
  id               INT UNSIGNED NOT NULL AUTO_INCREMENT,
  interest_id      INT UNSIGNED NOT NULL,
  campaign_item_id INT UNSIGNED NOT NULL,
  qty              DECIMAL(10,3) NOT NULL DEFAULT 1,
  est_price        DECIMAL(10,2) NULL,
  confirmed_price  DECIMAL(10,2) NULL,
  PRIMARY KEY (id),
  KEY idx_cii_interest (interest_id),
  CONSTRAINT fk_cii_interest FOREIGN KEY (interest_id) REFERENCES campaign_interests (id) ON DELETE CASCADE,
  CONSTRAINT fk_cii_item FOREIGN KEY (campaign_item_id) REFERENCES campaign_items (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Vendor quotations + purchase orders
-- ----------------------------------------------------------------------------
CREATE TABLE quotations (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  campaign_id   INT UNSIGNED NOT NULL,
  vendor_id     INT UNSIGNED NOT NULL,
  unit_price    DECIMAL(10,2) NOT NULL,
  min_qty       DECIMAL(10,3) NOT NULL DEFAULT 0,
  delivery_cost DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax_percent   DECIMAL(5,2)  NOT NULL DEFAULT 0,
  lead_time_days INT NOT NULL DEFAULT 7,
  notes         VARCHAR(400) NULL,
  status        ENUM('submitted','selected','rejected') NOT NULL DEFAULT 'submitted',
  created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_quot_campaign (campaign_id),
  KEY idx_quot_vendor (vendor_id),
  CONSTRAINT fk_quot_campaign FOREIGN KEY (campaign_id) REFERENCES campaigns (id) ON DELETE CASCADE,
  CONSTRAINT fk_quot_vendor FOREIGN KEY (vendor_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE purchase_orders (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  po_no       VARCHAR(24) NOT NULL,
  campaign_id INT UNSIGNED NULL,
  vendor_id   INT UNSIGNED NOT NULL,
  society_id  INT UNSIGNED NULL,
  total       DECIMAL(12,2) NOT NULL DEFAULT 0,
  status      ENUM('draft','sent','accepted','partially_received','received','cancelled') NOT NULL DEFAULT 'draft',
  expected_at DATE NULL,
  created_by  INT UNSIGNED NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_po_no (po_no),
  KEY idx_po_vendor (vendor_id),
  CONSTRAINT fk_po_campaign FOREIGN KEY (campaign_id) REFERENCES campaigns (id) ON DELETE SET NULL,
  CONSTRAINT fk_po_vendor FOREIGN KEY (vendor_id) REFERENCES users (id),
  CONSTRAINT fk_po_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE SET NULL,
  CONSTRAINT fk_po_creator FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE purchase_order_items (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  po_id        INT UNSIGNED NOT NULL,
  variant_id   INT UNSIGNED NOT NULL,
  qty          DECIMAL(10,3) NOT NULL,
  received_qty DECIMAL(10,3) NOT NULL DEFAULT 0,
  unit_price   DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_poi_po (po_id),
  CONSTRAINT fk_poi_po FOREIGN KEY (po_id) REFERENCES purchase_orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_poi_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Inventory (central stock) + movements
-- ----------------------------------------------------------------------------
CREATE TABLE inventory (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  variant_id INT UNSIGNED NOT NULL,
  received   DECIMAL(10,3) NOT NULL DEFAULT 0,
  reserved   DECIMAL(10,3) NOT NULL DEFAULT 0,
  dispatched DECIMAL(10,3) NOT NULL DEFAULT 0,
  returned   DECIMAL(10,3) NOT NULL DEFAULT 0,
  damaged    DECIMAL(10,3) NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_inv_variant (variant_id),
  CONSTRAINT fk_inv_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE stock_movements (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  variant_id INT UNSIGNED NOT NULL,
  type       ENUM('in','out','reserve','release','dispatch','return','damage','adjust') NOT NULL,
  qty        DECIMAL(10,3) NOT NULL,
  ref_type   VARCHAR(30)  NULL,
  ref_id     INT UNSIGNED NULL,
  note       VARCHAR(255) NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_sm_variant (variant_id),
  CONSTRAINT fk_sm_variant FOREIGN KEY (variant_id) REFERENCES product_variants (id) ON DELETE CASCADE,
  CONSTRAINT fk_sm_user FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Home services + group campaigns + bookings
-- ----------------------------------------------------------------------------
CREATE TABLE services (
  id                   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  category             VARCHAR(60)  NOT NULL DEFAULT 'General',
  name_en              VARCHAR(150) NOT NULL,
  name_hi              VARCHAR(150) NULL,
  name_mr              VARCHAR(150) NULL,
  description          TEXT NULL,
  base_price           DECIMAL(10,2) NOT NULL DEFAULT 0,
  duration_mins        INT NOT NULL DEFAULT 60,
  vendor_id            INT UNSIGNED NULL,
  area                 VARCHAR(120) NULL,
  image                VARCHAR(255) NULL,
  cancellation_policy  VARCHAR(400) NULL,
  is_active            TINYINT(1) NOT NULL DEFAULT 1,
  created_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_service_active (is_active),
  CONSTRAINT fk_service_vendor FOREIGN KEY (vendor_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE service_campaigns (
  id                     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id             INT UNSIGNED NOT NULL,
  service_id             INT UNSIGNED NOT NULL,
  title                  VARCHAR(180) NOT NULL,
  description            TEXT NULL,
  deadline               DATETIME NULL,
  min_participants       INT NOT NULL DEFAULT 5,
  group_discount_percent DECIMAL(5,2) NOT NULL DEFAULT 0,
  estimated_price        DECIMAL(10,2) NULL,
  final_price            DECIMAL(10,2) NULL,
  slot_date              DATE NULL,
  slot_time              TIME NULL,
  vendor_id              INT UNSIGNED NULL,
  status                 ENUM('open','pricing','confirm_open','closed','cancelled') NOT NULL DEFAULT 'open',
  created_by             INT UNSIGNED NULL,
  created_at             DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_svc_campaign (society_id, status),
  CONSTRAINT fk_svc_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE,
  CONSTRAINT fk_svc_service FOREIGN KEY (service_id) REFERENCES services (id),
  CONSTRAINT fk_svc_vendor FOREIGN KEY (vendor_id) REFERENCES users (id) ON DELETE SET NULL,
  CONSTRAINT fk_svc_creator FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE service_interests (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  campaign_id     INT UNSIGNED NOT NULL,
  user_id         INT UNSIGNED NOT NULL,
  status          ENUM('interested','confirmed','cancelled') NOT NULL DEFAULT 'interested',
  confirmed_price DECIMAL(10,2) NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_svc_interest (campaign_id, user_id),
  CONSTRAINT fk_si_campaign FOREIGN KEY (campaign_id) REFERENCES service_campaigns (id) ON DELETE CASCADE,
  CONSTRAINT fk_si_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE bookings (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  booking_no          VARCHAR(24) NOT NULL,
  user_id             INT UNSIGNED NOT NULL,
  society_id          INT UNSIGNED NOT NULL,
  service_id          INT UNSIGNED NOT NULL,
  service_campaign_id INT UNSIGNED NULL,
  vendor_id           INT UNSIGNED NULL,
  slot_at             DATETIME NOT NULL,
  duration_mins       INT NOT NULL DEFAULT 60,
  status              ENUM('pending','confirmed','assigned','in_progress','completed','cancelled','rescheduled') NOT NULL DEFAULT 'pending',
  price               DECIMAL(10,2) NOT NULL DEFAULT 0,
  address_text        VARCHAR(400) NULL,
  contact_phone       VARCHAR(20)  NULL,
  notes               VARCHAR(400) NULL,
  otp_code            VARCHAR(6)   NULL,
  proof_image         VARCHAR(255) NULL,
  cancel_reason       VARCHAR(255) NULL,
  created_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_booking_no (booking_no),
  KEY idx_booking_user (user_id),
  KEY idx_booking_society (society_id, status),
  KEY idx_booking_vendor (vendor_id),
  CONSTRAINT fk_booking_user FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT fk_booking_society FOREIGN KEY (society_id) REFERENCES societies (id),
  CONSTRAINT fk_booking_service FOREIGN KEY (service_id) REFERENCES services (id),
  CONSTRAINT fk_booking_campaign FOREIGN KEY (service_campaign_id) REFERENCES service_campaigns (id) ON DELETE SET NULL,
  CONSTRAINT fk_booking_vendor FOREIGN KEY (vendor_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Delivery tasks
-- ----------------------------------------------------------------------------
CREATE TABLE delivery_tasks (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id    INT UNSIGNED NULL,
  booking_id  INT UNSIGNED NULL,
  society_id  INT UNSIGNED NOT NULL,
  assigned_to INT UNSIGNED NOT NULL,
  status      ENUM('assigned','picked','out_for_delivery','delivered','failed') NOT NULL DEFAULT 'assigned',
  otp         VARCHAR(6)  NULL,
  proof_image VARCHAR(255) NULL,
  fail_reason VARCHAR(255) NULL,
  attempts    INT NOT NULL DEFAULT 0,
  delivered_at DATETIME NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_dt_staff (assigned_to, status),
  KEY idx_dt_society (society_id),
  CONSTRAINT fk_dt_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_dt_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE CASCADE,
  CONSTRAINT fk_dt_society FOREIGN KEY (society_id) REFERENCES societies (id),
  CONSTRAINT fk_dt_staff FOREIGN KEY (assigned_to) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Payments + refunds
-- ----------------------------------------------------------------------------
CREATE TABLE payments (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id     INT UNSIGNED NULL,
  booking_id   INT UNSIGNED NULL,
  society_id   INT UNSIGNED NULL,
  user_id      INT UNSIGNED NOT NULL,
  amount       DECIMAL(12,2) NOT NULL,
  method       ENUM('upi','cod','gateway') NOT NULL DEFAULT 'upi',
  txn_ref      VARCHAR(80) NULL,
  utr          VARCHAR(80) NULL,
  proof_image  VARCHAR(255) NULL,
  status       ENUM('pending','submitted','verified','failed','refunded') NOT NULL DEFAULT 'pending',
  verified_by  INT UNSIGNED NULL,
  verified_at  DATETIME NULL,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_pay_order (order_id),
  KEY idx_pay_booking (booking_id),
  KEY idx_pay_status (status),
  CONSTRAINT fk_pay_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_pay_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE CASCADE,
  CONSTRAINT fk_pay_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE SET NULL,
  CONSTRAINT fk_pay_user FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT fk_pay_verifier FOREIGN KEY (verified_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE refunds (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id    INT UNSIGNED NULL,
  payment_id  INT UNSIGNED NULL,
  booking_id  INT UNSIGNED NULL,
  amount      DECIMAL(12,2) NOT NULL,
  reason      VARCHAR(255) NULL,
  status      ENUM('requested','approved','processed','rejected') NOT NULL DEFAULT 'requested',
  processed_by INT UNSIGNED NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_ref_order (order_id),
  CONSTRAINT fk_ref_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE SET NULL,
  CONSTRAINT fk_ref_payment FOREIGN KEY (payment_id) REFERENCES payments (id) ON DELETE SET NULL,
  CONSTRAINT fk_ref_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE SET NULL,
  CONSTRAINT fk_ref_user FOREIGN KEY (processed_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- SaaS: subscriptions + commissions
-- ----------------------------------------------------------------------------
CREATE TABLE subscriptions (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id INT UNSIGNED NOT NULL,
  plan       ENUM('monthly','yearly') NOT NULL DEFAULT 'monthly',
  amount     DECIMAL(10,2) NOT NULL DEFAULT 0,
  status     ENUM('pending_payment','active','expired','suspended') NOT NULL DEFAULT 'pending_payment',
  starts_at  DATE NULL,
  ends_at    DATE NULL,
  paid_at    DATETIME NULL,
  note       VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_sub_society (society_id, status),
  CONSTRAINT fk_sub_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE commissions (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id   INT UNSIGNED NULL,
  booking_id INT UNSIGNED NULL,
  society_id INT UNSIGNED NOT NULL,
  vendor_id  INT UNSIGNED NULL,
  type       ENUM('fixed','percent') NOT NULL DEFAULT 'percent',
  rate       DECIMAL(10,2) NOT NULL DEFAULT 0,
  amount     DECIMAL(12,2) NOT NULL DEFAULT 0,
  status     ENUM('due','recorded') NOT NULL DEFAULT 'due',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_comm_society (society_id),
  CONSTRAINT fk_comm_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE SET NULL,
  CONSTRAINT fk_comm_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE SET NULL,
  CONSTRAINT fk_comm_society FOREIGN KEY (society_id) REFERENCES societies (id),
  CONSTRAINT fk_comm_vendor FOREIGN KEY (vendor_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Reviews (verified purchase gating happens in code)
-- ----------------------------------------------------------------------------
CREATE TABLE reviews (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id     INT UNSIGNED NOT NULL,
  society_id  INT UNSIGNED NULL,
  target_type ENUM('product','vendor','service','delivery') NOT NULL,
  target_id   INT UNSIGNED NOT NULL,
  order_id    INT UNSIGNED NULL,
  booking_id  INT UNSIGNED NULL,
  rating      TINYINT NOT NULL DEFAULT 5,
  title       VARCHAR(150) NULL,
  body        TEXT NULL,
  photo       VARCHAR(255) NULL,
  status      ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  reply       TEXT NULL,
  replied_at  DATETIME NULL,
  report_count INT NOT NULL DEFAULT 0,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_rev_target (target_type, target_id, status),
  KEY idx_rev_user (user_id),
  CONSTRAINT fk_rev_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_rev_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE SET NULL,
  CONSTRAINT fk_rev_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Support tickets
-- ----------------------------------------------------------------------------
CREATE TABLE support_tickets (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT,
  ticket_no       VARCHAR(24) NOT NULL,
  user_id         INT UNSIGNED NOT NULL,
  society_id      INT UNSIGNED NULL,
  subject         VARCHAR(200) NOT NULL,
  category        VARCHAR(60)  NOT NULL DEFAULT 'General',
  priority        ENUM('low','medium','high','urgent') NOT NULL DEFAULT 'medium',
  status          ENUM('open','in_progress','waiting','resolved','closed','reopened') NOT NULL DEFAULT 'open',
  order_id        INT UNSIGNED NULL,
  booking_id      INT UNSIGNED NULL,
  assigned_to     INT UNSIGNED NULL,
  sla_due_at      DATETIME NULL,
  feedback_rating TINYINT NULL,
  closed_at       DATETIME NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_ticket_no (ticket_no),
  KEY idx_ticket_user (user_id),
  KEY idx_ticket_society (society_id, status),
  CONSTRAINT fk_ticket_user FOREIGN KEY (user_id) REFERENCES users (id),
  CONSTRAINT fk_ticket_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE SET NULL,
  CONSTRAINT fk_ticket_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE SET NULL,
  CONSTRAINT fk_ticket_booking FOREIGN KEY (booking_id) REFERENCES bookings (id) ON DELETE SET NULL,
  CONSTRAINT fk_ticket_assignee FOREIGN KEY (assigned_to) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE ticket_messages (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  ticket_id  INT UNSIGNED NOT NULL,
  user_id    INT UNSIGNED NOT NULL,
  message    TEXT NOT NULL,
  attachment VARCHAR(255) NULL,
  is_staff   TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tm_ticket (ticket_id),
  CONSTRAINT fk_tm_ticket FOREIGN KEY (ticket_id) REFERENCES support_tickets (id) ON DELETE CASCADE,
  CONSTRAINT fk_tm_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Announcements
-- ----------------------------------------------------------------------------
CREATE TABLE announcements (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id INT UNSIGNED NULL,
  title      VARCHAR(200) NOT NULL,
  body       TEXT NOT NULL,
  image      VARCHAR(255) NULL,
  attachment VARCHAR(255) NULL,
  audience   ENUM('all','residents','admins') NOT NULL DEFAULT 'all',
  is_pinned  TINYINT(1) NOT NULL DEFAULT 0,
  publish_at DATETIME NULL,
  expires_at DATETIME NULL,
  created_by INT UNSIGNED NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_ann_society (society_id),
  CONSTRAINT fk_ann_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE,
  CONSTRAINT fk_ann_user FOREIGN KEY (created_by) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE announcement_reads (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  announcement_id INT UNSIGNED NOT NULL,
  user_id        INT UNSIGNED NOT NULL,
  read_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_ann_read (announcement_id, user_id),
  CONSTRAINT fk_ar_ann FOREIGN KEY (announcement_id) REFERENCES announcements (id) ON DELETE CASCADE,
  CONSTRAINT fk_ar_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Notifications
-- ----------------------------------------------------------------------------
CREATE TABLE notifications (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id    INT UNSIGNED NOT NULL,
  type       VARCHAR(40)  NOT NULL DEFAULT 'general',
  title      VARCHAR(180) NOT NULL,
  body       VARCHAR(500) NULL,
  link       VARCHAR(255) NULL,
  is_read    TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_notif_user (user_id, is_read),
  CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Demand voting
-- ----------------------------------------------------------------------------
CREATE TABLE demand_votes (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  society_id  INT UNSIGNED NULL,
  user_id     INT UNSIGNED NOT NULL,
  item_type   ENUM('product','service') NOT NULL DEFAULT 'product',
  title       VARCHAR(180) NOT NULL,
  details     VARCHAR(600) NULL,
  category_id INT UNSIGNED NULL,
  status      ENUM('open','validated','converted','rejected') NOT NULL DEFAULT 'open',
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_dv_society (society_id, status),
  CONSTRAINT fk_dv_society FOREIGN KEY (society_id) REFERENCES societies (id) ON DELETE CASCADE,
  CONSTRAINT fk_dv_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_dv_cat FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE demand_vote_interests (
  id      INT UNSIGNED NOT NULL AUTO_INCREMENT,
  vote_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_dvi (vote_id, user_id),
  CONSTRAINT fk_dvi_vote FOREIGN KEY (vote_id) REFERENCES demand_votes (id) ON DELETE CASCADE,
  CONSTRAINT fk_dvi_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ----------------------------------------------------------------------------
-- Security: audit logs + login attempts
-- ----------------------------------------------------------------------------
CREATE TABLE audit_logs (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id     INT UNSIGNED NULL,
  action      VARCHAR(60)  NOT NULL,
  entity_type VARCHAR(40)  NULL,
  entity_id   INT UNSIGNED NULL,
  details     TEXT NULL,
  ip          VARCHAR(45)  NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_audit_user (user_id),
  KEY idx_audit_action (action),
  CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE login_attempts (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email      VARCHAR(150) NULL,
  ip         VARCHAR(45)  NULL,
  success    TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_la_email (email),
  KEY idx_la_ip (ip)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- SEED DATA (all sample data — edit freely from the admin panels)
-- ============================================================================

INSERT INTO settings (setting_key, setting_value) VALUES
('support_email', 'support@bachat.test'),
('support_phone', '+91 90000 00000'),
('sample_prices_note', 'All seeded prices are SAMPLE prices for demonstration — not live market rates.'),
('default_commission_percent', '2.50'),
('whatsapp_enabled', '0'),
('sms_enabled', '0'),
('browser_push_enabled', '0');

INSERT INTO societies (id, name, code, slug, city, state, address, primary_color, default_language, status, upi_id, delivery_charge, pickup_enabled, delivery_enabled, payment_verifier, commission_type, commission_rate, subscription_plan, subscription_amount, landing_text, contact_email, contact_phone) VALUES
(1, 'Green Meadow Residency', 'GMRES', 'green-meadow-residency', 'Pune', 'Maharashtra', 'Baner Road, Pune 411045', '#28A66A', 'en', 'active', 'greenmeadow@upi', 20.00, 1, 1, 'society_admin', 'percent', 2.50, 'monthly', 499.00, 'A green, gated community of 240 families. Bulk-buy your monthly groceries together and save every month.', 'office@greenmeadow.test', '+91 90000 11111'),
(2, 'Sunrise Heights', 'SUNH', 'sunrise-heights', 'Nashik', 'Maharashtra', 'Gangapur Road, Nashik 422013', '#F4B942', 'hi', 'active', 'sunriseh@upi', 25.00, 1, 1, 'society_admin', 'percent', 3.00, 'yearly', 4999.00, 'आपकी सोसाइटी, आपकी बचत — मिलकर खरीदें, स्मार्ट बचत करें।', 'office@sunriseheights.test', '+91 90000 22222');

INSERT INTO users (id, name, email, phone, password_hash, role, society_id, status, language) VALUES
(1, 'Platform Owner', 'super@bachat.test', '+91 90000 00001', '$2y$10$0EugPbSGaNFND1nL8BfbLOeB6rvRknnE67cfjavWmdzvQgQCSD73i', 'super_admin', NULL, 'active', 'en'),
(2, 'Anita Deshmukh', 'admin.gm@greenmeadow.test', '+91 90000 00002', '$2y$10$IF3xblgzgdrrGBeUKG48Cu1TO9GV.JVxvfIHT802nbuIvldOSkHn6', 'society_admin', 1, 'active', 'en'),
(3, 'Rakesh Verma', 'admin.sh@sunrise.test', '+91 90000 00003', '$2y$10$IF3xblgzgdrrGBeUKG48Cu1TO9GV.JVxvfIHT802nbuIvldOSkHn6', 'society_admin', 2, 'active', 'hi'),
(4, 'Priya Sharma', 'priya@example.com', '+91 90000 00004', '$2y$10$UgbT0k9Im.yeP4xPG932furFTzVSdqMxKswdPyxRF9qR9/blIFAsK', 'resident', NULL, 'active', 'en'),
(5, 'Rahul Patil', 'rahul@example.com', '+91 90000 00005', '$2y$10$UgbT0k9Im.yeP4xPG932furFTzVSdqMxKswdPyxRF9qR9/blIFAsK', 'resident', NULL, 'active', 'mr'),
(6, 'FreshFarms Wholesale', 'freshfarms@vendor.test', '+91 90000 00006', '$2y$10$gTW6rbKq9BTGMp8DkbQUyuKoRy9qFahGfsbCLPKZ3Ri4mtioF5BtS', 'vendor', NULL, 'active', 'en'),
(7, 'SwiftServe Facilities', 'swiftserve@vendor.test', '+91 90000 00007', '$2y$10$gTW6rbKq9BTGMp8DkbQUyuKoRy9qFahGfsbCLPKZ3Ri4mtioF5BtS', 'vendor', NULL, 'active', 'en'),
(8, 'Vijay Kale', 'vijay@delivery.test', '+91 90000 00008', '$2y$10$NXRnNpmvyLTlQ/HhYlKv5eWiwNbQ5ahs8bbhTQoXkFVZheW/7784G', 'delivery_staff', 1, 'active', 'mr'),
(9, 'Meena Jadhav', 'meena@delivery.test', '+91 90000 00009', '$2y$10$NXRnNpmvyLTlQ/HhYlKv5eWiwNbQ5ahs8bbhTQoXkFVZheW/7784G', 'delivery_staff', 2, 'active', 'hi');

INSERT INTO flats (id, society_id, block, flat_number, flat_type) VALUES
(1, 1, 'A', '101', '3 BHK'), (2, 1, 'A', '102', '2 BHK'), (3, 1, 'B', '201', '3 BHK'),
(4, 2, 'C', '501', '2 BHK'), (5, 2, 'C', '502', '3 BHK');

INSERT INTO memberships (id, user_id, society_id, flat_id, member_role, status, decided_by, decided_at) VALUES
(1, 4, 1, 1, 'owner', 'active', 2, NOW()),
(2, 5, 2, 4, 'tenant', 'pending', NULL, NULL);

INSERT INTO addresses (id, user_id, label, line1, city, pincode, is_default) VALUES
(1, 4, 'Home', 'Flat A-101, Green Meadow Residency, Baner Road', 'Pune', '411045', 1);

INSERT INTO categories (id, parent_id, name_en, name_hi, name_mr, icon, sort_order) VALUES
(1,  NULL, 'Groceries & Staples', 'किराना और स्टेपल्स', 'किराणा व स्टेपल्स', 'shopping-basket', 1),
(2,  1, 'Rice', 'चावल', 'तांदूळ', 'wheat', 1),
(3,  1, 'Atta & Flours', 'आटा और आटे', 'पीठी', 'wheat', 2),
(4,  1, 'Dal & Pulses', 'दाल और pulses', 'डाळ व कडधान्य', 'bean', 3),
(5,  1, 'Cooking Oil', 'तेल', 'तेल', 'droplets', 4),
(6,  1, 'Sugar & Jaggery', 'चीनी और गुड़', 'साखर व गूळ', 'candy', 5),
(7,  1, 'Spices & Masala', 'मसाले', 'मसाले', 'flame', 6),
(8,  1, 'Dairy & Breakfast', 'डेयरी और नाश्ता', 'दुग्धजन्य व नाश्ता', 'milk', 7),
(9,  1, 'Snacks & Dry Fruits', 'स्नैक्स और ड्राई फ्रूट्स', 'स्नॅक्स व सुकामेवा', 'cookie', 8),
(10, NULL, 'Household Cleaning', 'घर की सफाई', 'घराची स्वच्छता', 'spray-can', 2),
(11, 10, 'Detergents', 'डिटर्जेंट', 'डिटर्जंट', 'shirt', 1),
(12, 10, 'Dishwashing', 'बर्तन साफ करना', 'भांडी धुणे', 'utensils', 2),
(13, 10, 'Floor & Bathroom Cleaners', 'फ्लोर और बाथरूम क्लीनर', 'फ्लोर व स्नानगृह क्लीनर', 'brush', 3),
(14, 10, 'Garbage Bags & Tools', 'कचरा बैग और औज़ार', 'कचरा पिशवी व अवजारे', 'trash-2', 4),
(15, NULL, 'Personal & Baby Care', 'पर्सनल और बेबी केयर', 'वैयक्तिक व बाळ उत्पादने', 'heart', 3),
(16, NULL, 'Home Essentials & Stationery', 'गृह उपयोगी व स्टेशनरी', 'गृहोपयोगी व स्टेशनरी', 'pencil', 4),
(17, NULL, 'Fruits & Vegetables', 'फल और सब्ज़ियाँ', 'फळे व भाज्या', 'apple', 5);

INSERT INTO brands (id, name) VALUES
(1,'India Gate'),(2,'Daawat'),(3,'Aashirvaad'),(4,'Fortune'),(5,'Tata'),
(6,'Santoor'),(7,'Dettol'),(8,'Dove'),(9,'Surf Excel'),(10,'Vim'),
(11,'Lizol'),(12,'Colgate'),(13,'Parle'),(14,'Amul'),(15,'MDH');

INSERT INTO products (id, category_id, name_en, name_hi, name_mr, slug, sku, description, unit, fulfillment, is_active) VALUES
(1, 2, 'Sonamasoori Rice', 'सोनमसूरी चावल', 'सोनमसूरी तांदूळ', 'sonamasoori-rice', 'BCH-RICE-01', 'Everyday premium Sonamasoori rice. Sold per pack; bulk campaigns get wholesale rates.', 'kg', 'central', 1),
(2, 2, 'Basmati Rice', 'बासमती चावल', 'बासमती तांदूळ', 'basmati-rice', 'BCH-RICE-02', 'Long grain basmati for pulao and biryani.', 'kg', 'central', 1),
(3, 2, 'Kolam Rice', 'कोलम चावल', 'कोलम तांदूळ', 'kolam-rice', 'BCH-RICE-03', 'Soft everyday Kolam rice.', 'kg', 'central', 1),
(4, 3, 'Whole Wheat Atta', 'गेहूं का आटा', 'गहू पिठी', 'whole-wheat-atta', 'BCH-ATTA-01', 'Chakki fresh whole wheat atta.', 'kg', 'central', 1),
(5, 4, 'Toor Dal (Arhar)', 'तूर दाल', 'तूर डाळ', 'toor-dal', 'BCH-DAL-01', 'Unpolished toor dal.', 'kg', 'central', 1),
(6, 5, 'Sunflower Oil', 'सूरजमुखी तेल', 'सूर्यफूल तेल', 'sunflower-oil', 'BCH-OIL-01', 'Refined sunflower oil, rich in Vitamin E.', 'l', 'central', 1),
(7, 6, 'Sugar', 'चीनी', 'साखर', 'sugar', 'BCH-SUG-01', 'Refined sugar crystals.', 'kg', 'central', 1),
(8, 7, 'Turmeric Powder', 'हल्दी पाउडर', 'हळद पावडर', 'turmeric-powder', 'BCH-SPICE-01', 'Pure haldi powder, no additives.', 'g', 'central', 1),
(9, 15, 'Bath Soap', 'नहाने का साबुन', 'अंघोळीचा साबण', 'bath-soap', 'BCH-SOAP-01', 'Popular bath soap brands. Price is per bar.', 'g', 'central', 1),
(10, 11, 'Detergent Powder', 'डिटर्जेंट पाउडर', 'डिटर्जंट पावडर', 'detergent-powder', 'BCH-DETG-01', 'Tough stain removal detergent powder.', 'kg', 'central', 1),
(11, 12, 'Dishwash Bar', 'बर्तन साफ़ करने का साबुन', 'भांडी साबण', 'dishwash-bar', 'BCH-DISH-01', 'Lemon dishwash bar. Price per bar.', 'g', 'central', 1),
(12, 13, 'Floor Cleaner', 'फ्लोर क्लीनर', 'फ्लोर क्लीनर', 'floor-cleaner', 'BCH-FLR-01', 'Disinfectant floor cleaner liquid.', 'ml', 'central', 1),
(13, 9, 'Biscuits — Family Pack', 'बिस्कुट — फैमिली पैक', 'बिस्किट — फॅमिली पॅक', 'biscuits-family-pack', 'BCH-BISC-01', 'Classic glucose biscuits, family pack.', 'g', 'central', 1),
(14, 8, 'Toned Milk Pouch', 'टोन्ड मिल्क पाउच', 'दुध पिशवी', 'toned-milk-pouch', 'BCH-MILK-01', 'Fresh toned milk, delivered by local vendor.', 'ml', 'vendor_direct', 1),
(15, 15, 'Toothpaste', 'टूथपेस्ट', 'टूथपेस्ट', 'toothpaste', 'BCH-TP-01', 'Cavity protection toothpaste.', 'g', 'central', 1),
(16, 14, 'Garbage Bags (30 pcs)', 'कचरा बैग (30 पीस)', 'कचरा पिशवी (30 पीस)', 'garbage-bags-30', 'BCH-GB-01', 'Medium biodegradable garbage bags, roll of 30.', 'bag', 'central', 1);

INSERT INTO product_variants (id, product_id, brand_id, pack_size, unit, sku, reference_price, selling_price, stock_qty, min_qty, max_qty, is_active) VALUES
(1, 1, 2, 1, 'kg', 'BCH-RICE-01-DAW-1', 62.00, 56.00, 500, 1, 25, 1),
(2, 1, 2, 5, 'kg', 'BCH-RICE-01-DAW-5', 300.00, 268.00, 120, 1, 10, 1),
(3, 1, 1, 5, 'kg', 'BCH-RICE-01-IG-5', 315.00, 285.00, 100, 1, 10, 1),
(4, 2, 2, 1, 'kg', 'BCH-RICE-02-DAW-1', 135.00, 122.00, 200, 1, 20, 1),
(5, 2, 2, 5, 'kg', 'BCH-RICE-02-DAW-5', 650.00, 585.00, 60, 1, 8, 1),
(6, 3, 2, 10, 'kg', 'BCH-RICE-03-DAW-10', 540.00, 499.00, 40, 1, 5, 1),
(7, 4, 3, 5, 'kg', 'BCH-ATTA-01-ASH-5', 275.00, 245.00, 300, 1, 10, 1),
(8, 4, 3, 10, 'kg', 'BCH-ATTA-01-ASH-10', 520.00, 470.00, 150, 1, 6, 1),
(9, 5, 5, 1, 'kg', 'BCH-DAL-01-TT-1', 175.00, 158.00, 400, 1, 10, 1),
(10, 5, 5, 5, 'kg', 'BCH-DAL-01-TT-5', 850.00, 775.00, 80, 1, 6, 1),
(11, 6, 4, 1, 'l', 'BCH-OIL-01-FT-1', 145.00, 132.00, 300, 1, 12, 1),
(12, 6, 4, 5, 'l', 'BCH-OIL-01-FT-5', 700.00, 645.00, 60, 1, 6, 1),
(13, 7, 5, 1, 'kg', 'BCH-SUG-01-TT-1', 46.00, 42.50, 600, 1, 25, 1),
(14, 7, 5, 5, 'kg', 'BCH-SUG-01-TT-5', 225.00, 208.00, 120, 1, 10, 1),
(15, 8, 15, 100, 'g', 'BCH-SPICE-01-MDH-100', 38.00, 34.00, 500, 1, 20, 1),
(16, 8, 15, 200, 'g', 'BCH-SPICE-01-MDH-200', 72.00, 64.00, 250, 1, 15, 1),
(17, 9, 6, 100, 'g', 'BCH-SOAP-01-SC-100', 34.00, 30.00, 400, 1, 24, 1),
(18, 9, 7, 100, 'g', 'BCH-SOAP-01-DT-100', 36.00, 32.00, 400, 1, 24, 1),
(19, 9, 8, 100, 'g', 'BCH-SOAP-01-DV-100', 45.00, 41.00, 300, 1, 24, 1),
(20, 10, 9, 1, 'kg', 'BCH-DETG-01-SX-1', 145.00, 129.00, 200, 1, 10, 1),
(21, 10, 9, 4, 'kg', 'BCH-DETG-01-SX-4', 540.00, 498.00, 60, 1, 5, 1),
(22, 11, 10, 200, 'g', 'BCH-DISH-01-VIM-200', 30.00, 27.00, 500, 1, 24, 1),
(23, 11, 10, 700, 'g', 'BCH-DISH-01-VIM-700', 95.00, 87.00, 150, 1, 12, 1),
(24, 12, 11, 500, 'ml', 'BCH-FLR-01-LZ-500', 145.00, 128.00, 200, 1, 10, 1),
(25, 12, 11, 1000, 'ml', 'BCH-FLR-01-LZ-1000', 265.00, 238.00, 100, 1, 8, 1),
(26, 13, 13, 800, 'g', 'BCH-BISC-01-PL-800', 90.00, 82.00, 300, 1, 12, 1),
(27, 14, 14, 500, 'ml', 'BCH-MILK-01-AM-500', 29.00, 27.00, 0, 1, 6, 1),
(28, 15, 12, 200, 'g', 'BCH-TP-01-CG-200', 112.00, 99.00, 250, 1, 12, 1),
(29, 16, NULL, 1, 'bag', 'BCH-GB-01-M30', 65.00, 55.00, 300, 1, 10, 1);

-- ---------------------------------------------------------------------------
-- Starter catalog extension: fresh produce, dairy & breakfast, more staples,
-- spices, snacks and personal care. Sample photos are bundled in
-- uploads/products/ (slug-matched) so the shop and the 3D Fresh Mart shelves
-- look real on a fresh install. Prices are SAMPLE prices — replace them.
-- ---------------------------------------------------------------------------
UPDATE products SET image = 'uploads/products/basmati-rice.jpg'     WHERE slug = 'basmati-rice';
UPDATE products SET image = 'uploads/products/whole-wheat-atta.jpg' WHERE slug = 'whole-wheat-atta';
UPDATE products SET image = 'uploads/products/toor-dal.jpg'         WHERE slug = 'toor-dal';
UPDATE products SET image = 'uploads/products/sunflower-oil.jpg'    WHERE slug = 'sunflower-oil';
UPDATE products SET image = 'uploads/products/sugar.jpg'            WHERE slug = 'sugar';
UPDATE products SET image = 'uploads/products/turmeric-powder.jpg'  WHERE slug = 'turmeric-powder';
UPDATE products SET image = 'uploads/products/detergent-powder.jpg' WHERE slug = 'detergent-powder';
UPDATE products SET image = 'uploads/products/bathing-soap.jpg'     WHERE slug = 'bath-soap';
UPDATE products SET image = 'uploads/products/biscuits.jpg'         WHERE slug = 'biscuits-family-pack';
UPDATE products SET image = 'uploads/products/milk.jpg'             WHERE slug = 'toned-milk-pouch';
UPDATE products SET image = 'uploads/products/toothpaste.jpg'       WHERE slug = 'toothpaste';

INSERT INTO products (id, category_id, name_en, name_hi, name_mr, slug, sku, description, unit, fulfillment, is_active, image) VALUES
(17, 17, 'Banana (Robusta)', 'केला (रोबस्टा)', 'केळी (रोबस्टा)', 'banana', 'BCH-FV-01', 'Farm-fresh robusta bananas, sold per kg.', 'kg', 'central', 1, 'uploads/products/banana.jpg'),
(18, 17, 'Tomato (Hybrid)', 'टमाटर (हाइब्रिड)', 'टोमॅटो (हायब्रिड)', 'tomato', 'BCH-FV-02', 'Firm hybrid tomatoes for curries and salads.', 'kg', 'central', 1, 'uploads/products/tomato.jpg'),
(19, 17, 'Onion', 'प्याज़', 'कांदा', 'onion', 'BCH-FV-03', 'Daily-use onions, sorted and cleaned.', 'kg', 'central', 1, 'uploads/products/onion.jpg'),
(20, 17, 'Potato', 'आलू', 'बटाटा', 'potato', 'BCH-FV-04', 'Fresh table potatoes, medium size.', 'kg', 'central', 1, 'uploads/products/potato.jpg'),
(21, 17, 'Apple (Shimla)', 'सेब (शिमला)', 'सफरचंद (शिमला)', 'apple', 'BCH-FV-05', 'Crisp Shimla apples, graded per kg.', 'kg', 'central', 1, 'uploads/products/apple.jpg'),
(22, 8, 'Curd (Dahi)', 'दही', 'दही', 'curd', 'BCH-DRY-02', 'Thick set curd pack, chilled.', 'g', 'central', 1, 'uploads/products/curd.jpg'),
(23, 8, 'Butter', 'मक्खन', 'लोणी', 'butter', 'BCH-DRY-03', 'Creamy salted butter block.', 'g', 'central', 1, 'uploads/products/butter.jpg'),
(24, 8, 'Paneer (Cottage Cheese)', 'पनीर', 'पनीर', 'paneer', 'BCH-DRY-04', 'Soft fresh paneer block.', 'g', 'central', 1, 'uploads/products/paneer.jpg'),
(25, 8, 'Table Eggs', 'अंडे', 'अंडी', 'eggs', 'BCH-DRY-05', 'Farm eggs, tray of 6.', 'pc', 'central', 1, 'uploads/products/eggs.jpg'),
(26, 8, 'Milk Bread', 'दूध ब्रेड', 'दुध ब्रेड', 'bread', 'BCH-DRY-06', 'Soft milk bread loaf.', 'pack', 'central', 1, 'uploads/products/bread.jpg'),
(27, 5, 'Pure Cow Ghee', 'शुद्ध गाय का घी', 'शुद्ध गायीचे तूप', 'ghee', 'BCH-OIL-02', 'Granular pure cow ghee, jar.', 'l', 'central', 1, 'uploads/products/ghee.jpg'),
(28, 5, 'Coconut Oil', 'नारियल तेल', 'खोबरेल तेल', 'coconut-oil', 'BCH-OIL-03', 'Edible coconut oil for cooking.', 'ml', 'central', 1, 'uploads/products/coconut-oil.jpg'),
(29, 4, 'Moong Dal', 'मूंग दाल', 'मूग डाळ', 'moong-dal', 'BCH-DAL-02', 'Unpolished yellow moong dal.', 'kg', 'central', 1, 'uploads/products/moong-dal.jpg'),
(30, 7, 'Red Chilli Powder', 'लाल मिर्च पाउडर', 'लाल तिखट', 'red-chilli-powder', 'BCH-SPICE-02', 'Spicy red chilli powder from sun-dried chillies.', 'g', 'central', 1, 'uploads/products/red-chilli-powder.jpg'),
(31, 7, 'Garam Masala', 'गरम मसाला', 'गरम मसाला', 'garam-masala', 'BCH-SPICE-03', 'Warming all-purpose garam masala blend.', 'g', 'central', 1, 'uploads/products/garam-masala.jpg'),
(32, 7, 'Iodized Salt', 'आयोडीन युक्त नमक', 'आयोडायझड मीठ', 'salt', 'BCH-SPICE-04', 'Free-flowing iodized salt.', 'kg', 'central', 1, 'uploads/products/salt.jpg'),
(33, 9, 'Instant Noodles', 'इंस्टेंट नूडल्स', 'झटपट नूडल्स', 'instant-noodles', 'BCH-SNK-01', 'Masala instant noodles, single pack.', 'g', 'central', 1, 'uploads/products/instant-noodles.jpg'),
(34, 9, 'Potato Chips', 'पोटैटो चिप्स', 'बटाटा चिप्स', 'potato-chips', 'BCH-SNK-02', 'Crispy salted potato chips pouch.', 'g', 'central', 1, 'uploads/products/potato-chips.jpg'),
(35, 9, 'Leaf Tea', 'चाय पत्ती', 'चहा पाने', 'tea-leaves', 'BCH-SNK-03', 'Strong CTC tea leaves.', 'g', 'central', 1, 'uploads/products/tea-leaves.jpg'),
(36, 9, 'Instant Coffee', 'इंस्टेंट कॉफ़ी', 'इन्स्टंट कॉफी', 'coffee', 'BCH-SNK-04', 'Classic instant coffee granules.', 'g', 'central', 1, 'uploads/products/coffee.jpg'),
(37, 9, 'Chocolate Bar', 'चॉकलेट बार', 'चॉकलेट बार', 'chocolate', 'BCH-SNK-05', 'Milk chocolate bar, family size.', 'g', 'central', 1, 'uploads/products/chocolate.jpg'),
(38, 15, 'Shampoo', 'शैम्पू', 'शॅम्पू', 'shampoo', 'BCH-PC-01', 'Daily-care shampoo bottle.', 'ml', 'central', 1, 'uploads/products/shampoo.jpg'),
(39, 12, 'Dishwash Liquid Gel', 'डिशवॉश लिक्विड जेल', 'भांडी धुण्याचा जेल', 'dishwash-liquid', 'BCH-DISH-02', 'Lemon dishwash liquid gel, bottle.', 'ml', 'central', 1, 'uploads/products/dishwash-liquid.jpg');

INSERT INTO product_variants (id, product_id, brand_id, pack_size, unit, sku, reference_price, selling_price, stock_qty, min_qty, max_qty, is_active) VALUES
(30, 17, NULL, 1, 'kg', 'BCH-FV-01-LCL-1', 62.00, 54.00, 200, 1, 10, 1),
(31, 18, NULL, 1, 'kg', 'BCH-FV-02-LCL-1', 48.00, 42.00, 200, 1, 10, 1),
(32, 19, NULL, 1, 'kg', 'BCH-FV-03-LCL-1', 38.00, 34.00, 300, 1, 10, 1),
(33, 20, NULL, 1, 'kg', 'BCH-FV-04-LCL-1', 36.00, 31.00, 300, 1, 10, 1),
(34, 21, NULL, 1, 'kg', 'BCH-FV-05-LCL-1', 220.00, 198.00, 100, 1, 5, 1),
(35, 22, 14, 400, 'g', 'BCH-DRY-02-AM-400', 35.00, 30.00, 150, 1, 12, 1),
(36, 23, 14, 500, 'g', 'BCH-DRY-03-AM-500', 295.00, 268.00, 120, 1, 6, 1),
(37, 24, 14, 200, 'g', 'BCH-DRY-04-AM-200', 92.00, 82.00, 100, 1, 10, 1),
(38, 25, NULL, 6, 'pc', 'BCH-DRY-05-LCL-6', 48.00, 42.00, 200, 1, 10, 1),
(39, 26, NULL, 1, 'pack', 'BCH-DRY-06-BR-1', 45.00, 40.00, 100, 1, 6, 1),
(40, 27, 14, 1, 'l', 'BCH-OIL-02-AM-1', 640.00, 598.00, 80, 1, 5, 1),
(41, 28, NULL, 500, 'ml', 'BCH-OIL-03-PC-500', 175.00, 158.00, 120, 1, 10, 1),
(42, 29, 5, 1, 'kg', 'BCH-DAL-02-TT-1', 165.00, 148.00, 250, 1, 10, 1),
(43, 30, 15, 100, 'g', 'BCH-SPICE-02-MDH-100', 42.00, 37.00, 300, 1, 20, 1),
(44, 31, 15, 100, 'g', 'BCH-SPICE-03-MDH-100', 78.00, 69.00, 250, 1, 20, 1),
(45, 32, 5, 1, 'kg', 'BCH-SPICE-04-TT-1', 30.00, 26.50, 400, 1, 20, 1),
(46, 33, NULL, 70, 'g', 'BCH-SNK-01-MS-70', 16.00, 14.00, 400, 1, 24, 1),
(47, 34, NULL, 52, 'g', 'BCH-SNK-02-LT-52', 20.00, 17.50, 300, 1, 24, 1),
(48, 35, 5, 500, 'g', 'BCH-SNK-03-TT-500', 265.00, 245.00, 150, 1, 10, 1),
(49, 36, 5, 200, 'g', 'BCH-SNK-04-TT-200', 330.00, 299.00, 100, 1, 10, 1),
(50, 37, NULL, 120, 'g', 'BCH-SNK-05-FM-120', 60.00, 54.00, 200, 1, 24, 1),
(51, 38, 8, 340, 'ml', 'BCH-PC-01-DV-340', 399.00, 349.00, 120, 1, 10, 1),
(52, 39, 10, 500, 'ml', 'BCH-DISH-02-VIM-500', 149.00, 132.00, 200, 1, 12, 1);

INSERT INTO society_prices (variant_id, society_id, selling_price) VALUES
(1, 1, 54.00), (7, 1, 240.00), (11, 1, 129.00), (13, 1, 41.00), (17, 1, 29.00),
(1, 2, 55.50), (7, 2, 242.00);

INSERT INTO services (id, category, name_en, name_hi, name_mr, description, base_price, duration_mins, vendor_id, area, cancellation_policy) VALUES
(1, 'AC & Appliances', 'AC Service & Gas Refill', 'AC सर्विस और गैस रिफिल', 'AC सर्व्हिस व गॅस रिफिल', 'Deep-clean of filters, coil check and gas top-up by certified technician.', 599.00, 90, 7, 'Pune', 'Free cancellation up to 6 hours before the slot.'),
(2, 'Plumbing', 'Plumber Visit', 'प्लंबर विज़िट', 'प्लंबर भेट', 'Leak fixing, tap/mixer replacement, blockage clearing. Spare parts at actuals.', 249.00, 60, 7, 'Pune', 'Free cancellation up to 3 hours before the slot.'),
(3, 'Electrical', 'Electrician Visit', 'इलेक्ट्रिशियन विज़िट', 'इलेक्ट्रिशियन भेट', 'Switch, socket, fan, light repairs and installation checks.', 249.00, 60, 7, 'Pune', 'Free cancellation up to 3 hours before the slot.'),
(4, 'Cleaning', 'Deep Home Cleaning (2BHK)', 'डीप होम क्लीनिंग (2BHK)', 'डीप होम क्लिनिंग (2BHK)', 'Full flat deep cleaning — kitchen, bathrooms, floors, windows. Team of 3.', 1999.00, 240, 7, 'Pune', 'Free cancellation up to 24 hours before the slot.'),
(5, 'Pest Control', 'Pest Control (Full Flat)', 'पेस्ट कंट्रोल', 'कीटक नियंत्रण', 'Odourless, child-safe pest control for cockroaches and ants. 90-day warranty.', 1499.00, 120, 7, 'Pune', 'Free cancellation up to 12 hours before the slot.'),
(6, 'Cleaning', 'Sofa & Carpet Shampooing', 'सोफा और कालीन शैम्पू', 'सोफा व कार्पेट शॅम्पू', 'Machine shampooing of sofa set and carpets.', 899.00, 120, 7, 'Pune', 'Free cancellation up to 12 hours before the slot.'),
(7, 'Vehicle Care', 'Car Wash (Doorstep)', 'कार वॉश (डोरस्टेप)', 'कार वॉश (दारासमोर)', 'Exterior foam wash + interior vacuum at your parking spot.', 349.00, 45, 7, 'Pune', 'Free cancellation up to 2 hours before the slot.'),
(8, 'Daily Essentials', 'Water Can Delivery (20L)', 'पानी की कैन डिलीवरी (20L)', 'पाणी कॅन वितरण (20L)', 'Sealed 20L water cans delivered to your flat. Price per can.', 40.00, 15, 7, 'Pune', 'Cancel anytime before the morning delivery round.');

INSERT INTO coupons (id, code, title, type, value, min_cart_value, max_discount, per_user_limit, valid_from, valid_to, society_id, funding_source, is_active) VALUES
(1, 'FIRST50', 'Flat ₹50 off on your first Bachat order', 'fixed', 50.00, 500.00, NULL, 1, NOW(), DATE_ADD(NOW(), INTERVAL 60 DAY), NULL, 'platform', 1),
(2, 'BULK10', '10% off on bulk carts above ₹1,500', 'percent', 10.00, 1500.00, 300.00, 5, NOW(), DATE_ADD(NOW(), INTERVAL 90 DAY), NULL, 'platform', 1),
(3, 'GM100', '₹100 off — Green Meadow exclusive', 'fixed', 100.00, 800.00, NULL, 3, NOW(), DATE_ADD(NOW(), INTERVAL 45 DAY), 1, 'society', 1);

INSERT INTO announcements (id, society_id, title, body, audience, is_pinned, publish_at, created_by) VALUES
(1, 1, 'Monthly bulk grocery campaign starts Monday', 'Dear residents, our monthly bulk grocery campaign opens Monday. Rice, atta, oil and dal at wholesale prices. Final prices will be confirmed after vendor quotation comparison — nothing is charged until you explicitly confirm your order.', 'residents', 1, NOW(), 2),
(2, 1, 'Deep cleaning group deal — 20% off', 'We are collecting interest for a society-wide deep cleaning weekend. If at least 10 flats join, everyone gets a 20% group discount. Register your interest from the Services page.', 'residents', 0, NOW(), 2);

INSERT INTO demand_votes (id, society_id, user_id, item_type, title, details, category_id, status) VALUES
(1, 1, 4, 'product', 'Organic jaggery blocks', 'Looking for chemical-free organic jaggery in 1kg blocks for the whole society.', 6, 'open'),
(2, 1, 4, 'service', 'Weekend yoga classes in clubhouse', 'A certified instructor twice a week; group pricing if 15+ residents join.', NULL, 'open');

INSERT INTO subscriptions (id, society_id, plan, amount, status, starts_at, ends_at, paid_at) VALUES
(1, 1, 'monthly', 499.00, 'active', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 1 MONTH), NOW()),
(2, 2, 'yearly', 4999.00, 'pending_payment', NULL, NULL, NULL);

-- Opening stock for a few central variants (sample)
INSERT INTO inventory (variant_id, received, reserved, dispatched, returned, damaged) VALUES
(1, 500, 0, 0, 0, 0), (7, 300, 0, 0, 0, 2), (11, 300, 0, 0, 0, 0),
(13, 600, 0, 0, 0, 0), (17, 400, 0, 0, 0, 0), (29, 300, 0, 0, 0, 0);

INSERT INTO notifications (user_id, type, title, body, link) VALUES
(4, 'welcome', 'Welcome to Bachat!', 'Your Green Meadow membership is active. Start with this month''s bulk campaign.', '/campaigns'),
(5, 'membership', 'Membership pending approval', 'Your Sunrise Heights membership request is with the society admin.', '/join/pending');
