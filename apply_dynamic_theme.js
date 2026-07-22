const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// The new dynamic button block
const dynamicButtonBlock = `
  <style id="btn-theme-styles">
    /* Universal Button Theme (Dynamic) */
    .btn-sys {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 8px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
      border: 1px solid transparent;
      outline: none;
      white-space: nowrap;
    }
    .btn-sys:active {
      transform: translateY(1px);
    }
    
    /* Primary (Inherits from Theme) */
    .btn-sys-primary {
      background: var(--primary);
      color: #ffffff !important;
      border-color: var(--primary);
    }
    .btn-sys-primary:hover {
      background: var(--primary-2);
      box-shadow: 0 4px 6px rgba(0,0,0,0.15);
    }
    
    /* Secondary */
    .btn-sys-secondary {
      background: #ffffff;
      color: var(--primary) !important;
      border-color: var(--primary);
    }
    .btn-sys-secondary:hover {
      background: var(--bg);
      border-color: var(--primary-2);
      color: var(--primary-2) !important;
    }
    
    /* Danger */
    .btn-sys-danger {
      background: #ffffff;
      color: var(--danger) !important;
      border-color: var(--danger);
      opacity: 0.8;
    }
    .btn-sys-danger:hover {
      background: var(--danger);
      color: #ffffff !important;
      opacity: 1;
    }
    
    /* Neutral */
    .btn-sys-neutral {
      background: #ffffff;
      color: #1F2937 !important;
      border-color: #E5E7EB;
    }
    .btn-sys-neutral:hover {
      background: #F9FAFB;
      border-color: #D1D5DB;
    }
    
    .btn-sys svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
  </style>
`;

// The new dynamic ERP theme block
const dynamicErpBlock = `
  <style id="erp-unified-theme">
    /* =========================================
       ERP UNIFIED DESIGN SYSTEM OVERRIDE (DYNAMIC)
       ========================================= */

    /* We DO NOT override colors in :root anymore so data-theme works.
       We only define structural/shadow variables that are missing. */
    :root {
      --radius: 8px !important;          
      --shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 4px 10px rgba(0, 0, 0, 0.03) !important; 
      --control-height: 38px !important;
      --control-radius: 6px !important;
      --control-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
    }

    /* 2. Base Typography and Body */
    body {
      background: var(--bg) !important;
      color: var(--text) !important;
      font-family: "Inter", "Segoe UI", system-ui, sans-serif !important;
      letter-spacing: 0.1px;
    }
    
    h1, h2, h3, h4, .header-title {
      color: var(--primary) !important;
      font-weight: 700 !important;
      letter-spacing: -0.02em;
    }

    /* 3. Sidebar Navigation (Dynamic Theme) */
    .sidebar {
      background: var(--primary) !important;
      border-right: 1px solid var(--primary-2) !important;
      box-shadow: none !important;
    }
    .sidebar .brand {
      color: #FFFFFF !important;
      font-size: 20px !important;
      font-weight: 700 !important;
      letter-spacing: 0.5px !important;
      padding: 24px 20px !important;
      border-bottom: 1px solid var(--primary-2) !important;
      margin-bottom: 12px;
      text-shadow: none !important;
    }
    .sidebar .nav-item {
      color: rgba(255, 255, 255, 0.8) !important;
      border-radius: 6px !important;
      margin: 4px 16px !important;
      padding: 10px 16px !important;
      font-weight: 500 !important;
      font-size: 14px !important;
      transition: all 0.2s ease !important;
      border: 1px solid transparent !important;
      background: transparent !important;
    }
    .sidebar .nav-item:hover {
      background: rgba(255, 255, 255, 0.1) !important;
      color: #FFFFFF !important;
      transform: none !important;
      box-shadow: none !important;
    }
    .sidebar .nav-item.active {
      background: #FFFFFF !important;
      color: var(--primary) !important;
      font-weight: 700 !important;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1) !important;
    }

    /* 4. Top Header */
    .top-header {
      background: var(--card) !important;
      border-bottom: 1px solid var(--line) !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.02) !important;
      padding: 16px 24px !important;
    }

    /* 5. Panels and Cards */
    .panel, .card, .dashboard-card, .khata-card, .report-card, .settings-panel {
      background: var(--card) !important;
      border: 1px solid var(--line) !important;
      border-radius: var(--radius) !important;
      box-shadow: var(--shadow) !important;
      padding: 24px !important;
    }

    /* 6. Tables */
    .table-card {
      background: var(--card) !important;
      border-radius: var(--radius) !important;
      box-shadow: var(--shadow) !important;
      border: 1px solid var(--line) !important;
      overflow: hidden !important;
    }
    table {
      width: 100% !important;
      border-collapse: separate !important;
      border-spacing: 0 !important;
    }
    table th {
      background: var(--bg) !important;
      color: var(--text) !important;
      font-weight: 600 !important;
      text-transform: uppercase !important;
      font-size: 12px !important;
      letter-spacing: 0.5px !important;
      padding: 14px 16px !important;
      border-bottom: 2px solid var(--line) !important;
    }
    table td {
      padding: 14px 16px !important;
      border-bottom: 1px solid var(--line) !important;
      color: var(--text) !important;
      font-size: 14px !important;
      vertical-align: middle !important;
    }
    table tr:last-child td {
      border-bottom: none !important;
    }
    table tr:hover td {
      background: var(--bg) !important;
    }

    /* 7. Forms and Inputs */
    label {
      font-size: 13px !important;
      font-weight: 600 !important;
      color: var(--text) !important;
      margin-bottom: 6px !important;
      display: block !important;
    }
    input, select, textarea {
      border: 1px solid var(--line) !important;
      background: var(--card) !important;
      border-radius: var(--control-radius) !important;
      padding: 8px 12px !important;
      color: var(--text) !important;
      font-size: 14px !important;
      transition: all 0.2s ease-in-out !important;
      box-shadow: inset 0 1px 2px rgba(0,0,0,0.02) !important;
      width: 100%;
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--primary) !important;
      outline: none !important;
      box-shadow: 0 0 0 2px var(--primary-2) !important;
    }
    .form-row, .form-group {
      margin-bottom: 16px !important;
    }

    /* 8. POS Screen Overrides */
    #billing {
      background: var(--bg) !important;
    }
    .cart-area {
      background: var(--card) !important;
      border: 1px solid var(--line) !important;
      box-shadow: var(--shadow) !important;
      border-radius: var(--radius) !important;
    }
    .pos-product-item {
      border: 1px solid var(--line) !important;
      border-radius: var(--radius) !important;
      background: var(--card) !important;
      transition: all 0.2s ease !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.02) !important;
    }
    .pos-product-item:hover {
      border-color: var(--primary) !important;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
      transform: translateY(-2px) !important;
    }

    /* 9. Modal Dialogs */
    .popup-overlay {
      background: rgba(0, 0, 0, 0.4) !important;
      backdrop-filter: blur(4px) !important;
    }
    .popup-content {
      background: var(--card) !important;
      border-radius: 12px !important;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1) !important;
      border: 1px solid var(--line) !important;
      overflow: hidden !important;
    }
    .popup-header {
      background: var(--bg) !important;
      border-bottom: 1px solid var(--line) !important;
      padding: 20px 24px !important;
    }
    .popup-header h2, .popup-header h3 {
      font-size: 18px !important;
      color: var(--primary) !important;
      margin: 0 !important;
    }
    .popup-body {
      padding: 24px !important;
      background: var(--card) !important;
    }
    .popup-footer {
      background: var(--bg) !important;
      border-top: 1px solid var(--line) !important;
      padding: 16px 24px !important;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }
    
    /* 10. Dashboard specific */
    .dashboard-grid {
      gap: 20px !important;
    }
    .stat-card {
      background: var(--card) !important;
      border: 1px solid var(--line) !important;
      border-radius: var(--radius) !important;
      box-shadow: var(--shadow) !important;
      padding: 24px !important;
    }
    .stat-value {
      font-size: 28px !important;
      font-weight: 700 !important;
      color: var(--primary) !important;
    }
    .stat-label {
      color: var(--text) !important;
      font-size: 14px !important;
      font-weight: 500 !important;
    }
    
    /* 11. Overrides for ugly gradients */
    div[style*="linear-gradient"] {
      background: none !important;
      background-color: transparent !important;
    }
    .custom-autocomplete {
       background: var(--card) !important;
       border: 1px solid var(--line) !important;
       box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
       border-radius: 6px !important;
    }
    .custom-autocomplete div:hover, .custom-autocomplete div.active {
       background: var(--bg) !important;
       color: var(--primary) !important;
    }

  </style>
`;

// Replace the old btn-theme-styles block
const btnThemeRegex = /<style id="btn-theme-styles">[\s\S]*?<\/style>/;
if (btnThemeRegex.test(html)) {
    html = html.replace(btnThemeRegex, dynamicButtonBlock.trim());
} else {
    console.error("Could not find btn-theme-styles");
}

// Replace the old erp-unified-theme block
const erpThemeRegex = /<style id="erp-unified-theme">[\s\S]*?<\/style>/;
if (erpThemeRegex.test(html)) {
    html = html.replace(erpThemeRegex, dynamicErpBlock.trim());
} else {
    console.error("Could not find erp-unified-theme");
}

fs.writeFileSync(htmlPath, html);
console.log("Successfully updated dynamic theming!");
