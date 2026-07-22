# BillSwift POS - Master Phase Plan

This file maps the planned POS roadmap to the current Electron + HTML + JavaScript + SQLite codebase.

Current stack:
- Desktop: Electron
- UI: HTML, CSS, JavaScript
- Database: SQLite
- IPC bridge: `preload.js`
- Main process logic: `main.js`

## Current Status Summary

### Already implemented or mostly implemented
- Core barcode billing
- Cart, quantity merge, remove item
- Discount
- Cash and change
- Invoice numbering
- Thermal and A4 print
- Sales save in SQLite
- Local cart save
- Product add/delete
- GST + HSN
- Low stock view
- User login with roles
- Admin PIN
- Backup / restore
- Audit logs and backup logs
- Barcode label printing

### Partial / planned next
- Categories
- Product search
- Product edit
- Bulk import
- Purchase system
- Advanced reports dashboard
- Customer database
- Multiple payment modes
- Manager role
- Cash drawer / customer display
- Advanced analytics

## Phase 1 - Core POS Billing System

### Status
Implemented

### Scope
- Barcode scanning input
- Add product to cart by barcode
- Quantity auto increase for repeated scans
- Remove item from cart
- Discount support
- Cash payment and change calculation
- Invoice number auto increment
- Print invoice
- Save sale in SQLite
- Cart auto-save using localStorage

### Current files
- [index.html](C:/Users/prajw/OneDrive/Desktop/GSM%20Billing%20Software/index.html)
- [main.js](C:/Users/prajw/OneDrive/Desktop/GSM%20Billing%20Software/main.js)
- [preload.js](C:/Users/prajw/OneDrive/Desktop/GSM%20Billing%20Software/preload.js)
- [database.js](C:/Users/prajw/OneDrive/Desktop/GSM%20Billing%20Software/database.js)

## Phase 2 - Inventory Management

### Status
Partial

### Already present
- Low stock table
- Out-of-stock blocking
- Product add/delete
- Auto stock reduction after sale

### Pending
- Product categories
- Product search by name
- Product edit functionality
- Bulk import using CSV/Excel

### Database changes planned
- Add `category_id` to `products`
- Add `categories` table

### UI changes planned
- Product search box
- Category dropdown
- Edit product form/modal
- Import CSV button

### Recommended build order
1. Categories table and dropdown
2. Search filter in products page
3. Edit product action
4. CSV import

## Phase 3 - Purchase System

### Status
Planned

### Features
- Supplier database
- Purchase invoices
- Stock increase after purchase
- Purchase history
- Purchase reports

### Database tables planned
- `suppliers`
- `purchases`
- `purchase_items`

### UI screens planned
- Suppliers section
- New purchase screen
- Purchase history table
- Purchase reports card/table

### Notes
- Purchase flow must increase product stock
- Purchase delete/edit should also rebalance stock safely

## Phase 4 - Reports Dashboard

### Status
Partial

### Already present
- Daily revenue
- Today bills
- Today items
- Total revenue
- Sales list

### Pending
- Monthly sales
- Top selling products
- Profit report
- Stock report
- Cash vs digital payment report
- Charts/dashboard cards

### Recommended implementation
1. Monthly aggregates
2. Top product query
3. Stock report
4. Payment mode report
5. Profit report after purchase module is ready

## Phase 5 - Customer System

### Status
Planned

### Features
- Customer profiles
- Phone number tracking
- Purchase history
- Loyalty points
- Customer-specific discounts
- Customer display during billing

### Database tables planned
- `customers`
- `customer_loyalty_log`

### Sales changes planned
- Add `customer_id` to `sales`

### UI changes planned
- Customer search box in billing
- Add customer form
- Customer history screen

## Phase 6 - Payment System

### Status
Partial

### Already present
- Cash payment workflow

### Pending
- UPI
- Card
- Split payment

### Database changes planned
- Add payment fields to `sales`
  - `payment_mode`
  - `cash_amount`
  - `upi_amount`
  - `card_amount`

### UI changes planned
- Payment mode selector
- Split payment fields
- Save payment breakdown in invoice/reports

## Phase 7 - Staff Login System

### Status
Partial

### Already present
- Login screen
- Admin role
- Cashier role
- Role-based menu access
- User creation and deletion

### Pending
- Manager role
- More granular permissions

### Database changes planned
- Expand `users.role` to include `manager`

### UI changes planned
- Manager-specific menu visibility

## Phase 8 - Data Security & Backup

### Status
Implemented mostly

### Already present
- Manual backup
- Automatic daily backup
- Restore database from backup
- Backup logs
- Audit logs
- Restart after restore

### Possible improvements
- Encrypted backup export
- Backup integrity verification
- Restore dry-run check

## Phase 9 - Hardware Integration

### Status
Partial

### Already present
- USB barcode scanner compatible flow
- 80mm thermal receipt output
- Barcode label print

### Pending
- Cash drawer trigger
- Customer display
- Site-specific thermal calibration preset

### Notes
- USB barcode scanner works as keyboard input
- Thermal printer support is software-ready; final calibration depends on actual printer model

## Phase 10 - Advanced POS Features

### Status
Planned

### Features
- Self checkout kiosk mode
- Online store integration
- Mobile POS
- Smart reorder suggestions
- Sales prediction from historical data

### Recommendation
Do not start this phase before Phases 3, 5 and 6 are complete.

## Suggested Real Build Order From Here

1. Phase 2 remaining work
   Product categories, search, edit, bulk import
2. Phase 6 payment upgrade
   UPI, card, split payment
3. Phase 3 purchase system
   Suppliers and purchases
4. Phase 4 report expansion
   Monthly, top products, stock report, profit
5. Phase 5 customer system
6. Phase 7 manager role
7. Phase 9 remaining hardware
8. Phase 10 advanced features

## Delivery Rule

Do not merge a new phase into the live shop build until:
- Billing is tested
- Stock movement is verified
- Backup is created
- Print is verified
- Role access is checked
