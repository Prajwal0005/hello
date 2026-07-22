const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

const helpEn = `        <div id="helpLangEn" class="lang-panel active">
          <div class="help-grid">
            <div class="help-card">
              <h4>1. Login & First-Time Setup</h4>
              <p>Create the first Admin user on new install, then login.</p>
              <ul>
                <li>First install shows Setup screen for Admin username + password.</li>
                <li>After setup, login is required every time the app opens.</li>
                <li>Admin can create cashier users from Admin section.</li>
                <li>Use Logout to switch users safely.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>2. Billing (Barcode & Cart)</h4>
              <p>Scan items, review cart, and keep the counter fast.</p>
              <ul>
                <li>Press Ctrl+F to focus barcode input, then scan.</li>
                <li>Scanning the same barcode increases quantity automatically.</li>
                <li>Use X to remove items; Edit/Return if needed.</li>
                <li>Out-of-stock items are blocked.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>3. Discount, Loyalty & Payment</h4>
              <p>Apply offers, redeem points, and take payment.</p>
              <ul>
                <li>Discount cannot exceed subtotal.</li>
                <li>Select customer to redeem loyalty points.</li>
                <li>Cash/UPI/Card/Split supported; cash auto-fills total.</li>
                <li>Complete sale, then print thermal or A4 invoice.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>4. Products & Stock</h4>
              <p>Maintain accurate catalog and inventory.</p>
              <ul>
                <li>Enter barcode/SKU, unit, pack size, price and stock.</li>
                <li>GST > 0 requires HSN (4–8 digits).</li>
                <li>Use Auto Barcode if item has no code.</li>
                <li>CSV import for bulk add; archive instead of delete.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>5. Purchases & Supplier Stock-in</h4>
              <p>Record supplier invoices to increase stock.</p>
              <ul>
                <li>Add supplier, enter invoice no and items.</li>
                <li>Qty and cost price required; batch/expiry optional.</li>
                <li>Save purchase to add stock; return reduces stock safely.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>6. Reports & Refunds</h4>
              <p>View sales, GST, and refund records.</p>
              <ul>
                <li>Filter by date range and payment mode.</li>
                <li>Print daily summary; export GST/Refund CSV.</li>
                <li>Refund/Return needs Admin PIN and updates stock.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>7. Backup & Admin</h4>
              <p>Keep data safe and manage hardware.</p>
              <ul>
                <li>Daily auto backup + manual backup supported.</li>
                <li>Restore from list with Admin PIN; app restarts.</li>
                <li>Hardware settings for printer/scanner/cash drawer.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>8. Khata & Shortcuts</h4>
              <p>Track credit accounts and work faster.</p>
              <ul>
                <li>Create khata accounts; add credit/payment entries.</li>
                <li>Ledger shows balance and history for each customer.</li>
                <li>Shortcuts: F2 Dashboard, F3 Billing, F4 Products, F5 Reports.</li>
                <li>Ctrl+Enter checkout, Ctrl+P thermal, Ctrl+Shift+P A4.</li>
              </ul>
            </div>
          </div>
        </div>`;

const helpHi = `        <div id="helpLangHi" class="lang-panel">
          <div class="help-grid">
            <div class="help-card">
              <h4>1. ????? ?? ???? ??? ?????</h4>
              <p>??? ??????? ???? ?? ???? Admin ????? ?????, ??? ????? ?????</p>
              <ul>
                <li>Setup ??????? ??? Admin username + password ??????</li>
                <li>???? ??? ?? ??? ????? ????? ?????</li>
                <li>Admin ?????? ?? cashier users ??????</li>
                <li>Logout ?? ????? ??????</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>2. ?????? (?????? ?? ?????)</h4>
              <p>Barcode scan ???? cart ????? ?? ????? ?????? ?????</p>
              <ul>
                <li>Ctrl+F ?? barcode input focus ???? ?? scan ?????</li>
                <li>?? ?? barcode ???-??? scan ???? ?? qty ???????</li>
                <li>X ?? item ?????; ????? ?? ?? Edit/Return ?????</li>
                <li>Out-of-stock item block ??????</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>3. ?????????, ??????? ?? ??????</h4>
              <p>Discount ?????, loyalty redeem ???? ?? payment ????</p>
              <ul>
                <li>Discount subtotal ?? ?????? ???? ?? ?????</li>
                <li>Customer select ???? loyalty points redeem ?????</li>
                <li>Cash/UPI/Card/Split supported; cash auto-fill ???? ???</li>
                <li>Sale complete ?? ??? Thermal/A4 print ?????</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>4. Products ?? Stock</h4>
              <p>Catalog ?? inventory ??? ?????</p>
              <ul>
                <li>Barcode/SKU, unit, pack size, price ?? stock ?????</li>
                <li>GST > 0 ???? ?? HSN (4–8 digits) ????? ???</li>
                <li>Auto Barcode ?? ??? code ???? ???</li>
                <li>Bulk add ?? ??? CSV import; delete ?? ??? archive ?????</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>5. Purchases ?? Supplier</h4>
              <p>Supplier purchase ?? stock ????? ???</p>
              <ul>
                <li>Supplier ?????? ?? invoice no ?? ??? purchase ??????</li>
                <li>Qty ?? cost price ?????; batch/expiry optional?</li>
                <li>Save purchase ?? stock ??????; return ?? stock ??????</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>6. Reports ?? Refunds</h4>
              <p>Sales, GST ?? refund ?? ??????? ??????</p>
              <ul>
                <li>Date/payment filter ?? ??????? ??????</li>
                <li>Daily summary print ????; GST/Refund CSV export ?????</li>
                <li>Refund/Return ?? ??? Admin PIN ????? ???</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>7. Backup ?? Admin</h4>
              <p>Data ???????? ???? ?? hardware ??? ?????</p>
              <ul>
                <li>Daily auto backup + manual backup available ???</li>
                <li>Restore list ?? ????; Admin PIN ??????</li>
                <li>Hardware settings ??? printer/scanner/cash drawer ??? ?????</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>8. ???? + Shortcuts</h4>
              <p>Credit customers ?? ????? ?? fast keys?</p>
              <ul>
                <li>???? account ????? ?? credit/payment entry ???????</li>
                <li>Ledger ??? balance ?? history ???????</li>
                <li>Shortcuts: F2 Dashboard, F3 Billing, F4 Products, F5 Reports.</li>
                <li>Ctrl+Enter checkout, Ctrl+P thermal, Ctrl+Shift+P A4.</li>
              </ul>
            </div>
          </div>
        </div>`;

const helpKn = `        <div id="helpLangKn" class="lang-panel">
          <div class="help-grid">
            <div class="help-card">
              <h4>1. ?????? ????? ???? ?????</h4>
              <p>??? ???????????????? ????? Admin user/password ?????.</p>
              <ul>
                <li>Setup screen ????? Admin username + password ????.</li>
                <li>???? ????????? ?????? ?????.</li>
                <li>Admin ????????? cashier users ?????.</li>
                <li>Logout ???? ????? ??????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>2. ????????? (???????? & ??????)</h4>
              <p>Barcode scan ???? cart ???????.</p>
              <ul>
                <li>Ctrl+F ???? barcode input focus ???? scan ????.</li>
                <li>??? barcode ????? scan ??????? qty ???????????.</li>
                <li>X ???? ???? item ??????????; ??????? Edit/Return.</li>
                <li>Out-of-stock items block ????????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>3. Discount, Loyalty & Payment</h4>
              <p>Discount ????, loyalty redeem ????, payment ???????.</p>
              <ul>
                <li>Discount subtotal ???? ?????? ???????.</li>
                <li>Customer ????? ???? loyalty points redeem ????.</li>
                <li>Cash/UPI/Card/Split supported; cash auto-fill ????????.</li>
                <li>Sale complete ?? ???? Thermal/A4 print ????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>4. Products & Stock</h4>
              <p>Catalog ????? inventory update ????.</p>
              <ul>
                <li>Barcode/SKU, unit, pack size, price ????? stock ????.</li>
                <li>GST > 0 ?????? HSN (4–8 digits) ?????.</li>
                <li>Auto Barcode ??? barcode ?????????.</li>
                <li>Bulk add ?? CSV import; delete ???? archive ????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>5. Purchases & Supplier</h4>
              <p>Supplier purchase ???? stock ????????.</p>
              <ul>
                <li>Supplier ??????, invoice no ?????? purchase ????.</li>
                <li>Qty ????? cost price ?????; batch/expiry optional.</li>
                <li>Save purchase stock ?????????????; return stock ????? ?????????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>6. Reports & Refunds</h4>
              <p>Sales/GST/refund records ????.</p>
              <ul>
                <li>Date/payment filter ???? reports ????.</li>
                <li>Daily summary print; GST/Refund CSV export.</li>
                <li>Refund/Return ?? Admin PIN ????; stock update ????????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>7. Backup & Admin</h4>
              <p>Data ??????????????? ????? hardware ???? ????.</p>
              <ul>
                <li>Daily auto backup + manual backup ????.</li>
                <li>List ???? restore; Admin PIN ?????.</li>
                <li>Hardware settings ???? printer/scanner/cash drawer ????.</li>
              </ul>
            </div>
            <div class="help-card">
              <h4>8. Khata + Shortcuts</h4>
              <p>Credit ledger ????? ???? keys.</p>
              <ul>
                <li>Khata account ????? credit/payment entry ??????.</li>
                <li>Ledger ????? balance ????? history ???????????.</li>
                <li>Shortcuts: F2 Dashboard, F3 Billing, F4 Products, F5 Reports.</li>
                <li>Ctrl+Enter checkout, Ctrl+P thermal, Ctrl+Shift+P A4.</li>
              </ul>
            </div>
          </div>
        </div>`;

function replaceBetween(source, startMarker, endMarker, replacement) {
  const startIndex = source.indexOf(startMarker);
  if (startIndex === -1) throw new Error(`Start marker not found: ${startMarker}`);
  const endIndex = source.indexOf(endMarker, startIndex);
  if (endIndex === -1) throw new Error(`End marker not found: ${endMarker}`);
  return source.slice(0, startIndex) + replacement + source.slice(endIndex);
}

html = replaceBetween(html, '<div id="helpLangEn"', '<div id="helpLangHi"', helpEn + '\n\n        <div id="helpLangHi"');
html = replaceBetween(html, '<div id="helpLangHi"', '<div id="helpLangKn"', helpHi + '\n\n        <div id="helpLangKn"');
html = replaceBetween(html, '<div id="helpLangKn"', '      </div>\n    </div>\n\n    <div id="customers"', helpKn + '\n      </div>\n    </div>\n\n    <div id="customers"');

fs.writeFileSync(filePath, html, 'utf8');
console.log('How To Use content updated.');
