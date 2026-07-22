# BillSwift POS Handover Package

## Deliverables

1. Installer
   - `dist/GSM Super Market Setup 1.0.1.exe`

2. User manuals
   - `USER_MANUAL_EN.md`
   - `USER_MANUAL_HI.md`
   - `USER_MANUAL_KN.md`

3. Quick start
   - `QUICK_START_GUIDE.md`
   - `QUICK_START_GUIDE_PRINT.html` (print to PDF)

4. QA and support docs
   - `PRE_DELIVERY_QA_CHECKLIST.md`
   - `UPDATE_PROCESS.md`
   - `HARDWARE_SETUP_GUIDE.md`

## Client handover flow

1. Install `GSM Super Market Setup 1.0.1.exe`
2. First-time setup: create Admin user + password
3. Login with created credentials
4. Set Admin PIN
5. Add products or import CSV
6. Check printer in `Admin -> Hardware Settings`
7. Check scanner in `Billing`
8. Create first backup

## Default credentials

- First-time setup requires creating a new Admin user (no default login shown to client).
- Default Admin PIN: `1234`

## Must change after installation

1. Admin password (created during setup)
2. Cashier password (after creating cashier user)
3. Admin PIN
4. Hardware settings

## Data paths

- App database: stored in BillSwift app user data folder
- Backups: stored in BillSwift app backup folder

## Support note

If hardware is replaced later:

1. Recheck printer
2. Recheck scanner
3. Recheck cash drawer command
4. Recheck customer display placement
