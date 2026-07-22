const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// The string we inserted previously
const regex = /<td style="min-width: 220px; padding: 8px; vertical-align: middle;">\s*<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; width: 100%; align-items: center;">([\s\S]*?)<\/div>\s*<\/td>/g;

// SVG Icons
const svgEdit = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`;
const svgDelete = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;
const svgA4 = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`;
const svgThermal = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"></path><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 17V7"></path></svg>`;

const newGridHtml = `<td style="min-width: 220px; padding: 8px; vertical-align: middle;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; width: 100%; align-items: center;">
                  <button type="button" style="background:#1E5A8A; color:#fff; border:none; padding:6px; border-radius:8px; font-size:13px; font-weight:500; cursor:pointer; width:100%; height:32px; display:flex; align-items:center; justify-content:center; box-shadow:0 1px 2px rgba(0,0,0,0.05); transition:all 150ms; box-sizing: border-box;" onmouseover="this.style.background='#174a73'; this.style.boxShadow='0 2px 4px rgba(0,0,0,0.1)';" onmouseout="this.style.background='#1E5A8A'; this.style.boxShadow='0 1px 2px rgba(0,0,0,0.05)';" onclick="startSaleEdit('\${esc(bill.id)}')">${svgEdit} Edit</button>
                  <button type="button" style="background:#fff; color:#EF4444; border:1px solid #EF4444; padding:6px; border-radius:8px; font-size:13px; font-weight:500; cursor:pointer; width:100%; height:32px; display:flex; align-items:center; justify-content:center; box-shadow:0 1px 2px rgba(0,0,0,0.05); transition:all 150ms; box-sizing: border-box;" onmouseover="this.style.background='#fef2f2'; this.style.boxShadow='0 2px 4px rgba(239,68,68,0.1)';" onmouseout="this.style.background='#fff'; this.style.boxShadow='0 1px 2px rgba(0,0,0,0.05)';" onclick="window.deleteCustomerBill('\${esc(bill.id)}')">${svgDelete} Delete</button>
                  <button type="button" style="background:#fff; color:#2F6FA3; border:1px solid #D6E2F0; padding:6px; border-radius:8px; font-size:13px; font-weight:500; cursor:pointer; width:100%; height:32px; display:flex; align-items:center; justify-content:center; box-shadow:0 1px 2px rgba(0,0,0,0.05); transition:all 150ms; box-sizing: border-box;" onmouseover="this.style.background='#F5F8FC'; this.style.borderColor='#2F6FA3';" onmouseout="this.style.background='#fff'; this.style.borderColor='#D6E2F0';" onclick="viewSaleInvoice(Number('\${esc(bill.id)}'), 'a4')">${svgA4} A4 Print</button>
                  <button type="button" style="background:#fff; color:#2F6FA3; border:1px solid #D6E2F0; padding:6px; border-radius:8px; font-size:13px; font-weight:500; cursor:pointer; width:100%; height:32px; display:flex; align-items:center; justify-content:center; box-shadow:0 1px 2px rgba(0,0,0,0.05); transition:all 150ms; box-sizing: border-box;" onmouseover="this.style.background='#F5F8FC'; this.style.borderColor='#2F6FA3';" onmouseout="this.style.background='#fff'; this.style.borderColor='#D6E2F0';" onclick="viewSaleInvoice(Number('\${esc(bill.id)}'), 'thermal')">${svgThermal} Thermal</button>
                </div>
              </td>`;

if (regex.test(html)) {
  html = html.replace(regex, newGridHtml);
  fs.writeFileSync('index.html', html);
  console.log("Actions UI updated to the premium blue theme.");
} else {
  // If the user's previous HTML was the original 4-button horizontal flexbox, we can replace that too
  const flexRegex = /<td[^>]*>\s*<button type="button" class="erp-btn"[^>]*>A4 Print<\/button>[\s\S]*?<button type="button" class="erp-btn"[^>]*>Thermal Print<\/button>[\s\S]*?<button type="button" class="erp-btn"[^>]*>Edit<\/button>[\s\S]*?<button type="button" class="erp-btn"[^>]*>Delete<\/button>\s*<\/td>/g;
  if (flexRegex.test(html)) {
    html = html.replace(flexRegex, newGridHtml);
    fs.writeFileSync('index.html', html);
    console.log("Actions UI (original layout) updated to the premium blue theme.");
  } else {
    console.log("Could not find the target grid to replace.");
  }
}
