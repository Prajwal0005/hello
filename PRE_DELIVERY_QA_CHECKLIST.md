# BillSwift POS - Pre-Delivery QA Checklist

Date: ____________  
Client Name: ____________  
Store Name: ____________  
Tester: ____________

## Quick Automated Check (Optional)
- [ ] Run `npm run qa:smoke` and confirm "QA smoke checks: OK"
- [ ] Run `npm run qa:smoke:report` to save log in `scripts/logs/`

## 1) Install & Launch
- [ ] Fresh installer run completed
- [ ] Desktop shortcut created
- [ ] App opens without error
- [ ] App icon/logo visible correctly

## 2) Login & Roles
- [ ] First-time setup screen appears on fresh install
- [ ] Create Admin user (username + password) succeeds
- [ ] Login works with created credentials
- [ ] Logout/login cycle works
- [ ] Role-based access is correct

## 3) Product Management
- [ ] Add product works
- [ ] Duplicate barcode is blocked
- [ ] GST + HSN validation works
- [ ] Delete product works
- [ ] Low stock section updates

## 4) Barcode Billing
- [ ] USB scanner input reads in billing barcode box
- [ ] Single scan adds product
- [ ] Repeated scan increases quantity
- [ ] Wrong barcode shows error
- [ ] Out-of-stock scan is blocked

## 5) Cart & Payment
- [ ] Remove item from cart works
- [ ] Discount apply works
- [ ] Discount cannot exceed subtotal
- [ ] Cash input works
- [ ] Change calculation works
- [ ] Complete sale works

## 6) Stock Integrity
- [ ] Stock reduces after sale
- [ ] No negative stock allowed
- [ ] Sale delete restores stock
- [ ] Stock remains correct after app restart

## 7) Reports
- [ ] Today revenue updates correctly
- [ ] Today bills count updates correctly
- [ ] Today items count updates correctly
- [ ] Total revenue updates correctly
- [ ] Sales list loads properly

## 8) Security Actions
- [ ] Sale delete requires Admin PIN
- [ ] Invalid Admin PIN is blocked
- [ ] Admin PIN change works
- [ ] User create/delete works

## 9) Data Validation & Edge Cases
- [ ] Product name required
- [ ] Price/stock cannot be negative
- [ ] GST > 0 requires valid 4-8 digit HSN
- [ ] Duplicate barcode blocked
- [ ] Purchase qty must be > 0
- [ ] Purchase cost price cannot be negative
- [ ] Batch expiry accepts valid date or empty
- [ ] Discount field rejects non-numeric
- [ ] Split payment total must be >= total

## 10) Print (Thermal + A4)
- [ ] Thermal print preview/print works
- [ ] A4 print preview/print works
- [ ] Reprint last thermal works
- [ ] Reprint last A4 works
- [ ] Invoice number/date/amount correct on print

## 11) Backup & Restore
- [ ] Manual backup creation works
- [ ] Backup list loads correctly
- [ ] Restore with valid PIN works
- [ ] App auto-restarts after restore
- [ ] Restored data is correct

## 12) Logs & Export
- [ ] Backup logs load correctly
- [ ] Audit logs load correctly
- [ ] Backup logs CSV export works
- [ ] Audit logs CSV export works
- [ ] Export opens correctly in Excel

## 13) Update Safety
- [ ] New installer update installed successfully
- [ ] Existing store data retained after update
- [ ] Existing users retained after update
- [ ] Existing reports retained after update

## Final Sign-off
- [ ] Ready for client handover

Notes:
- ________________________________________________________
- ________________________________________________________
- ________________________________________________________

Tester Signature: _____________________  
Client Signature: _____________________
