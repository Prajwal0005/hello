const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The backup from July 2nd only had 3 buttons (View, Edit, Delete).
// We need to restore the 4 buttons (A4 Print, Thermal Print, Edit, Delete) 
// exactly as they were shown in the user's screenshot.

// First, let's target the exact td that we modified in our last fix (or the original if the fix is gone)
const regex1 = /<td[^>]*>\s*<button[^>]+>View<\/button>\s*<button[^>]+>Edit<\/button>\s*<button[^>]+>Delete<\/button>\s*<\/td>/g;
const regex2 = /<td>\s*<button type="button" class="erp-btn" onclick="openSavedCustomerBill\('\$\{esc\(bill\.id\)\}'\)">View<\/button>\s*<button type="button" class="erp-btn" style="background:#f59e0b; margin-left: 5px;" onclick="startSaleEdit\('\$\{esc\(bill\.id\)\}'\)">Edit<\/button>\s*<button type="button" class="erp-btn" style="background:#ef4444; margin-left: 5px;" onclick="window\.deleteCustomerBill\('\$\{esc\(bill\.id\)\}'\)">Delete<\/button>\s*<\/td>/g;

const correctFourButtonsHtml = `              <td>
                <button type="button" class="erp-btn" onclick="viewSaleInvoice(Number('\${esc(bill.id)}'), 'a4')">A4 Print</button>
                <button type="button" class="erp-btn" style="background:#6366f1; margin-left: 5px;" onclick="viewSaleInvoice(Number('\${esc(bill.id)}'), 'thermal')">Thermal Print</button>
                <button type="button" class="erp-btn" style="background:#f59e0b; margin-left: 5px;" onclick="startSaleEdit('\${esc(bill.id)}')">Edit</button>
                <button type="button" class="erp-btn" style="background:#ef4444; margin-left: 5px;" onclick="window.deleteCustomerBill('\${esc(bill.id)}')">Delete</button>
              </td>`;

if (html.match(regex1) || html.match(regex2)) {
    html = html.replace(regex1, correctFourButtonsHtml);
    html = html.replace(regex2, correctFourButtonsHtml);
    fs.writeFileSync('index.html', html);
    console.log("Successfully restored the 4 original Action Buttons (A4 Print, Thermal Print, Edit, Delete)!");
} else {
    // If we already applied the flexbox fix previously:
    const regex3 = /<td[^>]*>\s*<button[^>]*>View<\/button>[\s\S]*?<button[^>]*>Edit<\/button>[\s\S]*?<button[^>]*>Delete<\/button>\s*<\/td>/g;
    if (html.match(regex3)) {
        html = html.replace(regex3, correctFourButtonsHtml);
        fs.writeFileSync('index.html', html);
        console.log("Successfully restored the 4 original Action Buttons over the flexbox fix!");
    } else {
        console.log("Could not find the target buttons to replace.");
    }
}
