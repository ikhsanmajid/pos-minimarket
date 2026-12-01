# POS Minimarket — Full-Stack Retail POS & Back-Office ERP

[![Laravel](https://img.shields.io/badge/Laravel-13.x-FF2D20?style=flat-square&logo=laravel&logoColor=white)](https://laravel.com)
[![PHP](https://img.shields.io/badge/PHP-8.3%2B-777BB4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Inertia.js](https://img.shields.io/badge/Inertia.js-v3-9553E9?style=flat-square&logo=inertia&logoColor=white)](https://inertiajs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Pest](https://img.shields.io/badge/Pest-v5-F25F5C?style=flat-square)](https://pestphp.com)

A production-grade **Retail Point of Sale (POS) & Back-Office ERP** built with **Laravel 13**, **Inertia.js v3**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Engineered to handle real-world minimarket operations end-to-end: high-concurrency cashier checkout with split payments, a multi-layer pricing & promotion engine, multi-UOM inventory with moving weighted average COGS, procurement & goods receiving, accounts payable, automated double-entry-style cashflow journaling, and executive financial reporting.

| Scale Metric | Value |
| --- | --- |
| **Domain Modules** | 17 bounded modules across Controllers, Requests, Models, Policies, and Services |
| **Data Model** | 40 Eloquent Models with full polymorphic audit trail |
| **Automated Tests** | 180+ Pest feature & unit tests covering concurrency, pricing, returns, and RBAC |
| **Access Control** | 4 RBAC roles (`Admin`, `Supervisor`, `Warehouse`, `Cashier`) + Supervisor PIN |
| **Demo Dataset** | Built-in 6-month realistic retail simulation seeder (`SixMonthSimulationSeeder`) |

---

## Application Preview

> *Add screenshots or a short demo GIF in `docs/screenshots/` to showcase the live UI:*

| POS Cashier Terminal | Role-Based Executive Dashboard |
| :---: | :---: |
| ![POS Terminal](docs/screenshots/pos-terminal.png) | ![Executive Dashboard](docs/screenshots/dashboard.png) |

| Purchase Order & Goods Receiving | Profit & Loss / Aging Reports |
| :---: | :---: |
| ![Purchase Order](docs/screenshots/purchase-order.png) | ![Financial Reports](docs/screenshots/reports.png) |

---

## Engineering Challenges & Solutions

| Business / Technical Challenge | Engineering Solution |
| --- | --- |
| **Preventing overselling & quota abuse across concurrent cashiers** | Wrapped checkout, void, voucher redemption, and daily promo quota consumption inside `DB::transaction()` with **pessimistic row locking (`lockForUpdate()`)**. |
| **Complex retail pricing rules & promo stacking** | Built a deterministic **multi-layer pricing pipeline**: base/member price -> wholesale tiers -> item promos (flash sale, near-expiry, exclusive groups) -> bundle/mix-match -> transaction promos (min spend, birthday, tebus murah, GWP, cashback) -> multi-voucher -> payment BIN promos -> per-item VAT & cash rounding. |
| **Promo & voucher abuse via partial sales returns** | Implemented **automatic clawback calculation** on partial returns: if returning an item invalidates a bundle, min-spend promo, or voucher, the lost benefit is automatically deducted from the customer's refund. |
| **Supplier co-funded promotions** | Automated **store vs. supplier discount cost-splitting** at checkout and built a dedicated **Supplier Promo Claim** settlement workflow (offset against Accounts Payable, supplier credit, or cash transfer). |
| **Preventing cashier cash manipulation & inventory shrinkage** | Enforced **blind shift closing** (cashiers count denominations without seeing expected cash), **blind stock opname** for warehouse staff, and **Supervisor PIN authorization** for voids and cash drops. |
| **End-to-end type safety between Laravel & React** | Integrated **Laravel Wayfinder** to auto-generate typed TypeScript functions for all Laravel controller actions and named routes, verified via `tsc --noEmit`. |

---

## System Architecture

### Atomic Checkout & Cross-Module Ledger Flow

```mermaid
flowchart LR
    UI["React 19 + Inertia v3<br/>POS Terminal"] -->|Wayfinder Typed Route| Ctrl["PosController"]
    Ctrl --> Pricing["PosPricingService<br/>(Multi-Layer Pipeline)"]
    Ctrl --> Tx["PosTransactionService<br/>(DB::transaction + lockForUpdate)"]
    Tx --> Inv["InventoryLedgerService<br/>Stock & StockMovement"]
    Tx --> Promo["Promotion & Voucher<br/>Quota + Co-Funding Snapshot"]
    Tx --> Loyalty["LoyaltyService<br/>FIFO Point Ledger"]
    Tx --> Fin["FinanceService<br/>Cashflow & Shift Sync"]
    Tx --> Audit["Spatie Activitylog<br/>Polymorphic Audit Trail"]
```

### Modular Directory Structure

All core backend layers are organized by **business domain** so that Models and Policies maintain 1:1 Laravel auto-discovery while keeping cross-cutting concerns isolated:

```text
app/
├── Enums/                    # Domain enums (Status, Roles, Types, Categories)
├── Http/
│   ├── Controllers/          # Grouped by module:
│   │   ├── Audit/            # ActivityLogController
│   │   ├── Auth/             # AuthController, ProfileController
│   │   ├── Catalog/          # Category, Product, MemberPrice, PriceTier
│   │   ├── Dashboard/        # HomeController
│   │   ├── Finance/          # AccountPayable, FinancialAccount, Category, Transaction
│   │   ├── Inventory/        # StockAdjustment, StockOpname
│   │   ├── Loyalty/          # CustomerController
│   │   ├── Pos/              # PosController, HeldCart, Transaction, SalesReturn
│   │   ├── Procurement/      # Supplier, PurchaseOrder, GoodsReceipt, PurchaseReturn
│   │   ├── Promotions/       # Promotion, Voucher, SupplierPromoClaim
│   │   ├── Reports/          # Sales, ProfitLoss, StockValuation, FinanceAging
│   │   ├── Settings/         # StoreSettingController
│   │   ├── Shifts/           # CashierShift, CashRegister
│   │   ├── System/           # StorageFileController
│   │   └── Users/            # UserController
│   ├── Middleware/           # RBAC, EnsureHasOpenShift guard, Inertia shared props
│   └── Requests/             # FormRequest classes grouped by module
├── Models/                   # 40 Eloquent Models grouped by module
├── Policies/                 # Authorization Policies (1:1 with Models)
├── Providers/                # AppServiceProvider (MorphMap, Factory resolver, Report Gates)
├── Rules/                    # Custom validation rules
├── Services/                 # Domain services & pure calculators grouped by module
└── Support/                  # Pure math & domain helpers (PricingMath, CoFunding, etc.)

resources/js/
├── actions/                  # Auto-generated Wayfinder controller actions
├── routes/                   # Auto-generated Wayfinder named routes
├── components/               # Reusable UI components (shadcn / Base UI)
├── layouts/                  # App & Auth layouts
└── pages/POS/                # Inertia React pages organized by module
```

---

## Core Business Modules

- **POS Terminal & Sales (`Pos`, `Pricing`):** Barcode & multi-UOM lookup, split payments (Cash, QRIS, Debit/Credit, Transfer, E-Wallet), held/parked carts, receipt printing, transaction void with full rollback, and partial/full sales returns with promo & voucher clawback.
- **Cashier Shifts & Registers (`Shifts`):** Physical register occupancy lock, shift opening/closing with denomination reconciliation & blind closing, and PIN-authorized cash in/out/drop synced to financial accounts.
- **Product Catalog & Multi-UOM (`Catalog`):** Categories, products with multi-unit conversions & per-unit barcodes, wholesale price tiers, and member-tier pricing.
- **Inventory & Warehouse (`Inventory`):** Centralized stock ledger, moving weighted average COGS calculation, approval-based stock adjustments, and blind-count stock opname.
- **Procurement & Suppliers (`Procurement`):** Multi-stage Purchase Order workflow (`Draft -> Submitted -> Approved/Rejected -> Partial/Completed`), partial goods receiving (LPB) with batch/expiry tracking, purchase returns (NRB) with AP/supplier credit deduction, and PDF document generation.
- **Promotions, Vouchers & Loyalty (`Promotions`, `Vouchers`, `Loyalty`):** Bitmask day/hour scheduling (including overnight windows), bulk voucher generation with checksum & brute-force rate limiting, supplier co-funding claims, and FIFO customer loyalty points (`Silver`, `Gold`, `Platinum`).
- **Finance & Accounts Payable (`Finance`):** Cash/bank account management, manual income/expense entries, automated cross-module cashflow posting, and PO accounts payable installments & aging.
- **Dashboards, Reports & Audit (`Dashboard`, `Reports`, `Audit`):** Role-specific KPI dashboards (`Recharts`), Sales / Profit & Loss / Stock Valuation / Finance Aging reports with CSV (formula-injection safe) & PDF (`DomPDF`) exports, and centralized activity logs.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend** | PHP 8.3+, Laravel 13, Spatie Activitylog v5, Barryvdh DomPDF, Midtrans PHP |
| **Frontend** | React 19, Inertia.js v3, TypeScript 5.7, Tailwind CSS v4, Vite+, shadcn / Base UI |
| **UI & Data Viz** | TanStack Table v9, Recharts v3, Lucide React, React Select, SweetAlert2, React Toastify |
| **Type-Safe Routing** | Laravel Wayfinder (`@laravel/vite-plugin-wayfinder`) |
| **Database** | PostgreSQL / SQLite |
| **Testing & Quality** | Pest v5, Larastan (PHPStan), Laravel Pint, TypeScript Compiler (`tsc`) |

---

## Quick Start

### Prerequisites
- PHP `>= 8.3` & Composer
- Node.js `>= 20` & NPM
- PostgreSQL or SQLite

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/<username>/pos-minimarket.git
cd pos-minimarket

# 2. Install backend & frontend dependencies
composer install
npm install
cp .env.example .env
php artisan key:generate

# 3. Configure your database in .env, then run migrations & 6-month simulation seeder
php artisan migrate --seed

# 4. Generate Wayfinder typed routes & start the dev server
php artisan wayfinder:generate
composer run dev
```

Visit `http://localhost:8000` in your browser.

---

## Demo Accounts

Default password for all seeded accounts: **`password`**

| Role | Name | Email | Supervisor/Cashier PIN |
| --- | --- | --- | --- |
| **Admin** | Budi Santoso | `admin@minimarket.test` | `123456` |
| **Supervisor** | Rina Kartika | `supervisor@minimarket.test` | `234567` |
| **Warehouse** | Dedi Kurniawan | `warehouse@minimarket.test` | `345678` |
| **Cashier** | Siti Rahmawati | `kasir@minimarket.test` | `456789` |

---

## Testing & Code Quality

```bash
# Run Pest test suite
php artisan test --compact

# Check PHP code style (Laravel Pint)
composer run lint:check

# Run static analysis (Larastan / PHPStan)
composer run types:check

# Run frontend TypeScript check
npm run types:check

# Regenerate Wayfinder typed actions & routes
php artisan wayfinder:generate
```

---

## License

This project is open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
