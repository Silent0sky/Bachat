# Bachat Database Guide

## Import

1. Create a UTF8MB4 database.
2. Import `database.sql` in phpMyAdmin.
3. Configure `app/config/config.php` from `app/config/config.example.php`.

The schema contains society, membership, catalog, cart, ordering, procurement,
payment, delivery, service, community, SaaS, notification, and audit domains.

## Core Relationships

- One society has many flats and memberships.
- One resident has one or more memberships, addresses, carts, and orders.
- A category has many products; a product has many variants.
- Society-specific prices override base variant prices.
- Orders contain immutable order-item snapshots.
- Campaigns contain campaign items and resident interests.
- Campaign quotations lead to purchase orders and goods receipts.
- Deliveries are associated with orders and assigned delivery staff.
- Payment records belong to orders and require administrative verification when
  payments are submitted manually.
- Each society can contain one or more family shopping groups.
- Family groups have an owner, shopping/viewer members, private invitations,
  a shared cart, live cart versioning, and an activity history.
- Feature flags control optional platform features such as the 3D store,
  first-person navigation, family shopping, and shared-cart checkout.

## Entity Relationship Diagram

See [the ER diagram](er-diagram.png). A Mermaid source is available in
[architecture.md](architecture.md).
