-- ============================================================================
-- Migration 2026-12-23 003 — Duplicate-order submission guard
-- placeOrder() accepts an optional one-time order_token; resubmitting the
-- same token returns the already-created order instead of charging twice.
-- ============================================================================
SET NAMES utf8mb4;

ALTER TABLE orders
  ADD COLUMN submit_token VARCHAR(64) NULL AFTER family_group_id,
  ADD UNIQUE KEY uq_order_submit_token (submit_token);
