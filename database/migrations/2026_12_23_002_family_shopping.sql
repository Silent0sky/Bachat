-- ============================================================================
-- Migration 2026-12-23 002 — Family Shared Shopping (live shared cart)
-- Family groups are society-scoped; a group owns ONE shared cart that every
-- active member reads/writes through the normal cart endpoints when family
-- mode is active. carts.cart_version powers stale-update protection.
-- ============================================================================
SET NAMES utf8mb4;

/* ---- Family groups (per society) ---- */
CREATE TABLE IF NOT EXISTS family_groups (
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

/* ---- Members + pending invitations ---- */
CREATE TABLE IF NOT EXISTS family_members (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  group_id     INT UNSIGNED NOT NULL,
  user_id      INT UNSIGNED NULL,            -- NULL while the invitation is pending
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

/* ---- Activity history ---- */
CREATE TABLE IF NOT EXISTS family_activity (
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

/* ---- Shared carts + concurrency version ---- */
ALTER TABLE carts
  MODIFY user_id INT UNSIGNED NULL,                     -- NULL = family/shared cart
  ADD COLUMN family_group_id INT UNSIGNED NULL AFTER user_id,
  ADD COLUMN cart_version BIGINT NOT NULL DEFAULT 1 AFTER society_id,
  ADD KEY idx_cart_family (family_group_id),
  ADD CONSTRAINT fk_cart_family FOREIGN KEY (family_group_id) REFERENCES family_groups (id) ON DELETE CASCADE;

/* ---- Orders created from a shared cart ---- */
ALTER TABLE orders
  ADD COLUMN family_group_id INT UNSIGNED NULL AFTER coupon_id,
  ADD CONSTRAINT fk_order_family FOREIGN KEY (family_group_id) REFERENCES family_groups (id) ON DELETE SET NULL;
