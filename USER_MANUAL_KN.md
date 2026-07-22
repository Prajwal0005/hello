# BillSwift POS - ಬಳಕೆದಾರ ಕೈಪಿಡಿ (ಕನ್ನಡ)

## 1. ಉದ್ದೇಶ
BillSwift POS ಸೂಪರ್ ಮಾರ್ಕೆಟ್/ಕಿರಾಣಿ ಅಂಗಡಿಗಳಿಗೆ ಡೆಸ್ಕ್‌ಟಾಪ್ ಬಿಲ್ಲಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್.
ಇದರಲ್ಲಿ barcode billing, product management, reports, print, backup/restore ಮತ್ತು user login ಇದೆ.

## 2. ಸಿಸ್ಟಮ್ ಅಗತ್ಯತೆ
- Windows 10/11
- ಕೀಬೋರ್ಡ್ + ಮಾಉಸ್
- ಐಚ್ಛಿಕ: USB ಬಾರ್ಕೋಡ್ ಸ್ಕ್ಯಾನರ್
- ಐಚ್ಛಿಕ: ಥರ್ಮಲ್ ಪ್ರಿಂಟರ್ / A4 ಪ್ರಿಂಟರ್

## 3. ಇನ್‌ಸ್ಟಾಲೇಶನ್
1. `BillSwift POS Setup <version>.exe` ರನ್ ಮಾಡಿ.
2. ಇನ್‌ಸ್ಟಾಲ್ ಸ್ಟೆಪ್ಸ್ ಪೂರ್ಣಗೊಳಿಸಿ.
3. ಡೆಸ್ಕ್‌ಟಾಪ್ ಶಾರ್ಟ್‌ಕಟ್‌ನಿಂದ ಆಪ್ ತೆರೆಯಿರಿ.

## 4. ಮೊದಲ ಬಾರಿ ಸೆಟಪ್ (First Time Setup)
1. ಆಪ್ ತೆರೆಯಿರಿ.
2. ಯಾವುದೇ user ಇಲ್ಲದಿದ್ದರೆ Sign In ನಲ್ಲಿ **First Time Setup** ಕಾಣುತ್ತದೆ.
3. ಹೊಸ **Username** ಮತ್ತು **Password** ನಮೂದಿಸಿ.
4. **Admin** role ಆಯ್ಕೆ ಮಾಡಿ **Create User** ಕ್ಲಿಕ್ ಮಾಡಿ.
5. ನಂತರ ಅದೇ username/password ಬಳಸಿ login ಮಾಡಿ.

ಟಿಪ್ಪಣಿ:
- ಮೊದಲ login ನಂತರ ಹೊಸ user ಸೃಷ್ಟಿ ಮಾಡಲು Admin ಮಾತ್ರ (Admin > User Management).

## 5. ಲಾಗಿನ್ (ಪ್ರತಿ ಬಾರಿ ಆಪ್ ತೆರೆಯುವಾಗ)
1. Username ಮತ್ತು Password ನಮೂದಿಸಿ.
2. **Sign In** ಕ್ಲಿಕ್ ಮಾಡಿ.

## 6. ಮುಖ್ಯ ವಿಭಾಗಗಳು
- **Billing**: ಸ್ಕ್ಯಾನ್, ಕಾರ್ಟ್, ಡಿಸ್ಕೌಂಟ್, ಕ್ಯಾಶ್/ಚೇಂಜ್, ಸೇಲ್ ಪೂರ್ಣ, ಪ್ರಿಂಟ್
- **Products**: ಪ್ರೊಡಕ್ಟ್ add/edit/delete, ಸ್ಟಾಕ್, GST/HSN, auto barcode, ಲೇಬಲ್
- **Customers**: ಗ್ರಾಹಕ ಪಟ್ಟಿ, loyalty/discount (enable ಇದ್ದರೆ)
- **Purchases**: ಸಪ್ಲೈಯರ್, ಖರೀದಿ ಎಂಟ್ರಿ, stock in
- **Reports**: ಸೇಲ್ಸ್ ಲಿಸ್ಟ್, ರೆವೆನು ಸಾರಾಂಶ, ರಿಫಂಡ್/ರಿಟರ್ನ್
- **Admin**: PIN, users, backup/restore, logs, settings

## 7. ಪ್ರೊಡಕ್ಟ್ ಸೆಟಪ್
1. **Products** ತೆರೆಯಿರಿ.
2. ವಿವರಗಳನ್ನು ತುಂಬಿ:
   - Name
   - Category
   - Barcode ಅಥವಾ **Auto Barcode**
   - Price
   - Unit (pcs/kg/l/pack)
   - Pack size ಮತ್ತು pack unit (ಅಗತ್ಯವಿದ್ದರೆ)
   - GST % (ಐಚ್ಛಿಕ)
   - HSN (GST > 0 ಇದ್ದರೆ ಅಗತ್ಯ)
   - Stock
3. **Add Product** ಕ್ಲಿಕ್ ಮಾಡಿ.

## 8. ಬಿಲ್ಲಿಂಗ್ ಪ್ರಕ್ರಿಯೆ
1. **Billing** ತೆರೆಯಿರಿ.
2. ಬಾರ್ಕೋಡ್ ಇನ್‌ಪುಟ್‌ನಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.
3. ಐಟಂ ಕಾರ್ಟ್‌ನಲ್ಲಿ ಸೇರುತ್ತದೆ.
4. ಐಚ್ಛಿಕ:
   - `X` ಬಳಸಿ ಐಟಂ ತೆಗೆದುಹಾಕಿ
   - Discount ಹಾಕಿ
   - Cash ಹಾಕಿ Change ಲೆಕ್ಕಿಸಿ
   - Payment mode ಆಯ್ಕೆ ಮಾಡಿ
5. **Complete Sale** ಕ್ಲಿಕ್ ಮಾಡಿ.
6. ಪ್ರಿಂಟ್:
   - **Print Thermal**
   - **Print A4**

## 9. ಕೊನೆಯ ಬಿಲ್ ರಿಪ್ರಿಂಟ್
Billing ನಿಂದ:
- **Reprint Thermal**
- **Reprint A4**

## 10. ಸೇಲ್ಸ್ ರಿಪೋರ್ಟ್‌ಗಳು
**Reports** ನಲ್ಲಿ:
- Today Revenue
- Today Bills
- Today Items
- Total Revenue
- Sales table ಮತ್ತು refund history

ಸೆಲ್ delete ಮಾಡಲು:
- Admin ವಿಭಾಗದಲ್ಲಿ PIN ನಮೂದಿಸಿ
- Reports ನಲ್ಲಿ **Delete** ಕ್ಲಿಕ್ ಮಾಡಿ

## 11. ಬ್ಯಾಕಪ್ ಮತ್ತು ರಿಸ್ಟೋರ್
**Admin** ನಲ್ಲಿ:
- **Create Backup Now**: ತಕ್ಷಣ ಬ್ಯಾಕಪ್
- **Refresh Backup List**: ಲಿಸ್ಟ್ ಅಪ್‌ಡೇಟ್
- **Restore Selected Backup**: ಆಯ್ಕೆ ಮಾಡಿದ ಬ್ಯಾಕಪ್ ರಿಸ್ಟೋರ್ (PIN ಅಗತ್ಯ)

ರಿಸ್ಟೋರ್ ನಂತರ:
- ಆಪ್ auto-restart ಆಗುತ್ತದೆ.

## 12. Admin PIN
Default Admin PIN: `1234`
PIN ಬದಲಿಸಲು:
1. Current PIN ನಮೂದಿಸಿ
2. New PIN ನಮೂದಿಸಿ
3. Confirm PIN ನಮೂದಿಸಿ
4. **Change PIN** ಕ್ಲಿಕ್ ಮಾಡಿ

## 13. User Management
Admin ಮಾಡಬಹುದು:
- ಹೊಸ user ಸೃಷ್ಟಿ (Admin/Cashier/Manager) + password
- user delete

## 14. Barcode Scanner Setup
USB scanner ಕೀಬೋರ್ಡ್‌ನಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.

Checklist:
1. USB ಮೂಲಕ scanner connect ಮಾಡಿ
2. ಕರ್ಸರ್ barcode input ನಲ್ಲಿ ಇರಲಿ
3. Scanner Enter suffix (CR) enable ಇರಲಿ
4. Notepad ನಲ್ಲಿ ಒಮ್ಮೆ test ಮಾಡಿ

## 15. Printer Modes
- **Thermal**: ರಸೀದಿ ಫಾರ್ಮಾಟ್
- **A4**: ಪೂರ್ಣ invoice

Windows print preview ಕಾಣದಿದ್ದರೆ, ಆಪ್ PDF preview ಮಾಡುತ್ತದೆ.

## 16. Troubleshooting
### A) Login ಆಗುತ್ತಿಲ್ಲ
- Username ಮತ್ತು Password ಪರಿಶೀಲಿಸಿ
- ಮೊದಲ install ಆಗಿದ್ದರೆ **First Time Setup** ನಲ್ಲಿ user ಸೃಷ್ಟಿಸಿ

### B) Product add ಆಗುತ್ತಿಲ್ಲ
- Barcode Products ಲಿಸ್ಟ್‌ನಲ್ಲಿ ಇದೆ ಎಂದು ಪರಿಶೀಲಿಸಿ
- Stock > 0 ಇರಬೇಕು

### C) Sale delete ಆಗುತ್ತಿಲ್ಲ
- Admin PIN ಸರಿಯಾಗಿ ನಮೂದಿಸಿ

### D) Backup restore fail
- ಸರಿಯಾದ backup file ಆಯ್ಕೆ ಮಾಡಿ
- ಸರಿಯಾದ PIN ಹಾಕಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ

### E) Scanner ಓದುವುದಿಲ್ಲ
- Notepad ನಲ್ಲಿ test ಮಾಡಿ
- Scanner Enter suffix enable ಮಾಡಿ

## 17. Daily Closing Checklist
1. Pending bills ಪೂರ್ಣಗೊಳಿಸಿ
2. Reports ಪರಿಶೀಲಿಸಿ
3. **Create Backup Now** ಕ್ಲಿಕ್ ಮಾಡಿ
4. ಆಪ್ ಮುಚ್ಚಿ

## 18. Support Notes
ಸಮಸ್ಯೆ ಬಂದರೆ ಈ ಮಾಹಿತಿಯನ್ನು ಶೇರ್ ಮಾಡಿ:
- Error screenshot
- ನೀವು ಮಾಡಿದ action
- ದಿನಾಂಕ/ಸಮಯ
