-- ============================================================================
-- Migration 2026-12-23 001 — Central Feature Flags
-- Powers the Super Admin → Features dashboard. Every optional feature is
-- gated by this table (UI hidden + backend endpoints blocked when off).
-- Re-enabling a feature never destroys data created while it was off.
-- ============================================================================
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS feature_flags (
  flag_key   VARCHAR(60)  NOT NULL,
  enabled    TINYINT(1)   NOT NULL DEFAULT 1,
  updated_by INT UNSIGNED NULL,
  updated_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (flag_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT IGNORE INTO feature_flags (flag_key, enabled) VALUES
  ('v3d_store',               1),  -- 3D Virtual Supermarket (page + catalog + cart UI)
  ('v3d_first_person',        1),  -- 3D first-person walk mode (vs. guided/overview only)
  ('v3d_sound',               1),  -- 3D sound effects
  ('v3d_hq_graphics',         1),  -- 3D high-quality graphics (shadows + full lights)
  ('family_shopping',         1),  -- Family Shared Shopping (groups, shared cart)
  ('family_invites',          1),  -- Family invitations (join by code/link)
  ('family_activity',         1),  -- Family activity history
  ('family_shared_checkout',  1);  -- Checkout directly from the shared family cart

UPDATE feature_flags SET updated_at = CURRENT_TIMESTAMP;
