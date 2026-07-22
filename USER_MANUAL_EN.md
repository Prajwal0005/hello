# BillSwift POS - User Manual (English)

## 1. Purpose
BillSwift POS is a desktop billing software for supermarkets/kirana stores.
It supports barcode billing, product management, sales reports, printing, backup/restore, and user login.

## 2. System Requirements
- Windows 10/11
- Keyboard + mouse
- Optional: USB barcode scanner
- Optional: thermal printer / normal A4 printer

## 3. Installation
1. Run `BillSwift POS Setup <version>.exe`.
2. Complete the installation steps.
3. Open the app from the desktop shortcut.

## 4. First-Time Setup (Required on a fresh install)
1. Launch the app.
2. If no users exist, a **First Time Setup** card appears on the Sign In screen.
3. Enter a new **username** and **password**.
4. Choose **Admin** role and click **Create User**.
5. Sign in with the new username and password.

Note:
- After first login, only Admin can create new users (Admin > User Management).

## 5. Login (Every time you open the app)
1. Enter your **username** and **password**.
2. Click **Sign In**.

## 6. Main Sections
- **Billing**: Barcode scan, cart, discount, cash/change, complete sale, print.
- **Products**: Add/edit/delete products, stock, GST/HSN, auto barcode, labels.
- **Customers**: Customer list, loyalty/discounts (if enabled).
- **Purchases**: Supplier, purchase entry, stock in.
- **Reports**: Sales list, revenue summary, refunds/returns.
- **Admin**: PIN, users, backup/restore, logs, settings.

## 7. Product Setup
1. Open **Products**.
2. Fill product details:
   - Name
   - Category
   - Barcode or **Auto Barcode**
   - Price
   - Unit (pcs/kg/l/pack)
   - Pack size and pack unit (if applicable)
   - GST % (optional)
   - HSN (required if GST > 0)
   - Stock
3. Click **Add Product**.

## 8. Billing Process
1. Open **Billing**.
2. Scan barcode in the barcode input.
3. Item appears in the cart.
4. Optional:
   - Remove item using `X`
   - Apply discount
   - Enter cash and calculate change
   - Choose payment mode
5. Click **Complete Sale**.
6. Print:
   - **Print Thermal**
   - **Print A4**

## 9. Reprint Last Bill
From Billing:
- **Reprint Thermal**
- **Reprint A4**

## 10. Sales Reports
Open **Reports** to view:
- Today revenue
- Today bills
- Today items
- Total revenue
- Sales table and refund history

Delete a sale (if enabled):
- Enter Admin PIN in Admin section
- Use **Delete** in Reports

## 11. Backup and Restore
Open **Admin**:
- **Create Backup Now**: manual backup
- **Refresh Backup List**: reload backups
- **Restore Selected Backup**: restore selected backup (Admin PIN required)

After restore:
- App auto-restarts.

## 12. Admin PIN
Default Admin PIN: `1234`
Change PIN in Admin:
1. Enter current PIN
2. Enter new PIN
3. Confirm new PIN
4. Click **Change PIN**

## 13. User Management
Admin can:
- Create new user (Admin/Cashier/Manager) with password
- Delete user

## 14. Barcode Scanner Setup
USB scanner works like a keyboard.

Checklist:
1. Connect scanner via USB
2. Keep cursor in barcode input box
3. Ensure scanner sends Enter suffix (CR)
4. Test once in Notepad

## 15. Printer Modes
- **Thermal**: receipt format
- **A4**: full invoice format

If Windows print preview does not appear, the app generates a PDF preview.

## 16. Troubleshooting
### A) Login not working
- Check username and password
- If first install, create user in **First Time Setup**

### B) Product not adding
- Check barcode exists
- Check stock > 0

### C) Delete sale not working
- Verify Admin PIN

### D) Backup restore failed
- Select correct backup file
- Re-enter Admin PIN

### E) Scanner not reading
- Test in Notepad
- Enable Enter suffix in scanner settings

## 17. Daily Closing Checklist
1. Complete pending bills
2. Check reports
3. Click **Create Backup Now**
4. Close the app

## 18. Support Notes
For support, share:
- Error screenshot
- Action attempted
- Date/time of issue
