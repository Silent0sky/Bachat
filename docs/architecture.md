# Bachat Architecture

## System Overview

```mermaid
flowchart LR
    Browser --> Router[PHP Front Controller]
    Router --> Auth[Authentication / Authorization]
    Auth --> Controllers
    Controllers --> Models[PDO Data Models]
    Models --> DB[(MySQL / MariaDB)]
    Controllers --> Views[Bootstrap / JavaScript Views]
    Views --> Browser
    Cron[Cron Service] --> Models
    Cron --> Notifications
```

## Data Flow Diagram - Level 0

```mermaid
flowchart LR
    Resident -->|Login, shop, cart, orders| Bachat[Bachat System]
    SocietyAdmin[Society Administrator] -->|Approvals, inventory, payments| Bachat
    SuperAdmin[Super Administrator] -->|Societies, catalog, SaaS| Bachat
    Vendor -->|Quotations, products, POs| Bachat
    Delivery[Delivery Staff] -->|Task status, OTP proof| Bachat
    Bachat -->|Dashboards, invoices, notifications| Users[Application Users]
    Bachat --> DB[(MySQL Database)]
```

## Entity Relationship Diagram

```mermaid
erDiagram
    SOCIETY ||--o{ FLAT : contains
    SOCIETY ||--o{ MEMBERSHIP : manages
    SOCIETY ||--o{ FAMILY_GROUP : contains
    USER ||--o{ MEMBERSHIP : joins
    USER ||--o{ FAMILY_MEMBER : participates
    FAMILY_GROUP ||--o{ FAMILY_MEMBER : has
    FAMILY_GROUP ||--o{ FAMILY_ACTIVITY : records
    FAMILY_GROUP ||--o| CART : shares
    USER ||--o{ ADDRESS : has
    USER ||--o{ CART : owns
    CART ||--o{ CART_ITEM : contains
    PRODUCT_VARIANT ||--o{ CART_ITEM : selected_in
    CATEGORY ||--o{ PRODUCT : groups
    PRODUCT ||--o{ PRODUCT_VARIANT : offers
    SOCIETY ||--o{ SOCIETY_PRICE : overrides
    PRODUCT_VARIANT ||--o{ SOCIETY_PRICE : priced_for
    USER ||--o{ ORDER : places
    SOCIETY ||--o{ ORDER : receives
    ORDER ||--o{ ORDER_ITEM : contains
    ORDER ||--o{ PAYMENT : has
    ORDER ||--o{ DELIVERY_TASK : dispatched_by
    CAMPAIGN ||--o{ CAMPAIGN_ITEM : includes
    CAMPAIGN ||--o{ CAMPAIGN_INTEREST : aggregates
    CAMPAIGN ||--o{ QUOTATION : receives
    QUOTATION ||--o{ PURCHASE_ORDER : creates
    PURCHASE_ORDER ||--o{ PURCHASE_ORDER_ITEM : contains
```
