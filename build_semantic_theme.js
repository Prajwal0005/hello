const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// 1. Remove old injected styles
html = html.replace(/<style id="btn-theme-styles">[\s\S]*?<\/style>/g, '');
html = html.replace(/<style id="erp-unified-theme">[\s\S]*?<\/style>/g, '');
// Also remove contrast fixes if they got placed outside somehow
html = html.replace(/\/\* =========================================\s*12\. GLOBAL CONTRAST & VISIBILITY FIXES[\s\S]*?\*\//g, '');

// 2. Enhance existing theme declarations with semantic variables
const themeRegex = /(body\[data-theme="[^"]+"\]\s*{)([^}]+)(})/g;
html = html.replace(themeRegex, (match, open, content, close) => {
    // Check if it's the dark theme (billswift)
    const isDark = content.includes('--bg: #141724') || content.includes('var(--bg, #141724)');
    
    const semanticVars = `
      /* Semantic Design Tokens */
      --surface: var(--card);
      --surface-hover: ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)'};
      --text-primary: var(--text);
      --text-secondary: ${isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.6)'};
      --text-on-primary: #FFFFFF;
      --border: var(--line);
      --border-focus: var(--primary);
      --danger: #EF4444;
      --danger-hover: #DC2626;
      --success: #10B981;
      --warning: #F59E0B;
      
      --sidebar-bg: var(--primary);
      --sidebar-hover: rgba(255, 255, 255, 0.1);
      --sidebar-active: #FFFFFF;
      --sidebar-text: rgba(255, 255, 255, 0.8);
      --sidebar-active-text: var(--primary);

      --shadow-sm: 0 1px 2px rgba(0, 0, 0, ${isDark ? '0.3' : '0.05'});
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, ${isDark ? '0.4' : '0.1'});
      
      --radius-sm: 4px;
      --radius-md: 8px;
      --radius-lg: 12px;
`;
    // Prevent duplicate injections
    if (content.includes('--surface: var(--card)')) {
        return match;
    }
    return open + content + semanticVars + close;
});

// 3. Inject Global Design System
const globalDesignSystem = `
  <style id="global-design-system">
    /* ============================================================
       GLOBAL SEMANTIC DESIGN SYSTEM
       Fully Dynamic, High Contrast, and Future-Proof
       ============================================================ */

    /* BASE TYPOGRAPHY */
    body {
        background: var(--bg) !important;
        color: var(--text-primary) !important;
        font-family: "Inter", "Segoe UI", system-ui, sans-serif !important;
        letter-spacing: 0.2px;
    }

    h1, h2, h3, h4, .header-title {
        color: var(--text-primary) !important;
        font-weight: 700 !important;
    }

    /* BUTTONS */
    .btn-sys {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 8px 16px;
        border-radius: var(--radius-md);
        font-family: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        box-shadow: var(--shadow-sm);
        border: 1px solid transparent;
        outline: none;
        white-space: nowrap;
    }
    .btn-sys:active { transform: translateY(1px); }
    
    .btn-sys-primary {
        background: var(--primary) !important;
        color: var(--text-on-primary) !important;
        border-color: var(--primary) !important;
    }
    .btn-sys-primary:hover {
        background: var(--primary-2) !important;
        box-shadow: var(--shadow-md);
    }
    
    .btn-sys-secondary, .btn-sys-neutral {
        background: var(--surface) !important;
        color: var(--text-primary) !important;
        border-color: var(--border) !important;
    }
    .btn-sys-secondary:hover, .btn-sys-neutral:hover {
        background: var(--surface-hover) !important;
        color: var(--primary) !important;
        border-color: var(--primary) !important;
    }

    .btn-sys-danger {
        background: var(--surface) !important;
        color: var(--danger) !important;
        border-color: var(--danger) !important;
    }
    .btn-sys-danger:hover {
        background: var(--danger) !important;
        color: #ffffff !important;
    }

    /* FORMS & INPUTS */
    label {
        font-size: 13px !important;
        font-weight: 600 !important;
        color: var(--text-secondary) !important;
        margin-bottom: 6px !important;
        display: block !important;
    }
    input, select, textarea {
        background: var(--surface) !important;
        color: var(--text-primary) !important;
        border: 1px solid var(--border) !important;
        border-radius: var(--radius-sm) !important;
        padding: 8px 12px !important;
        font-size: 14px !important;
        transition: all 0.2s ease !important;
        width: 100%;
        box-sizing: border-box;
    }
    input::placeholder, textarea::placeholder {
        color: var(--text-secondary) !important;
        opacity: 0.7;
    }
    input:focus, select:focus, textarea:focus {
        border-color: var(--border-focus) !important;
        outline: none !important;
        box-shadow: 0 0 0 3px rgba(150, 150, 150, 0.2) !important; /* Neutral focus ring */
    }

    /* CARDS & PANELS */
    .panel, .card, .dashboard-card, .khata-card, .report-card, .settings-panel, .cart-area, .pos-product-item {
        background: var(--surface) !important;
        border: 1px solid var(--border) !important;
        border-radius: var(--radius-md) !important;
        box-shadow: var(--shadow-sm) !important;
    }
    .panel, .card, .settings-panel {
        padding: 24px !important;
    }

    /* SIDEBAR */
    .sidebar {
        background: var(--sidebar-bg) !important;
        border-right: 1px solid var(--sidebar-bg) !important;
    }
    .sidebar .brand {
        color: var(--sidebar-active) !important;
        border-bottom: 1px solid var(--sidebar-hover) !important;
    }
    .sidebar .nav-item {
        color: var(--sidebar-text) !important;
        border-radius: var(--radius-sm) !important;
        margin: 4px 16px !important;
        padding: 10px 16px !important;
        font-weight: 500 !important;
    }
    .sidebar .nav-item:hover {
        background: var(--sidebar-hover) !important;
        color: var(--sidebar-active) !important;
    }
    .sidebar .nav-item.active {
        background: var(--sidebar-active) !important;
        color: var(--sidebar-active-text) !important;
        font-weight: 700 !important;
    }

    /* TABLES */
    .table-card {
        background: var(--surface) !important;
        border: 1px solid var(--border) !important;
        border-radius: var(--radius-md) !important;
        overflow: hidden;
    }
    table th {
        background: var(--surface-hover) !important;
        color: var(--text-secondary) !important;
        font-weight: 600 !important;
        text-transform: uppercase !important;
        font-size: 12px !important;
        border-bottom: 2px solid var(--border) !important;
        padding: 14px 16px !important;
    }
    table td {
        background: var(--surface) !important;
        color: var(--text-primary) !important;
        border-bottom: 1px solid var(--border) !important;
        padding: 14px 16px !important;
    }
    table tr:hover td {
        background: var(--surface-hover) !important;
    }

    /* HIGHLIGHTS & TOTALS (AUTOMATIC CONTRAST) */
    .grand-total-row, .summary-total, .report-total-row, .tab.active, .badge.active, .pill.active, .active-tab {
        background: var(--primary) !important;
        color: var(--text-on-primary) !important;
        border-color: var(--primary) !important;
    }
    .grand-total-row *, .summary-total *, .report-total-row *, .tab.active *, .badge.active *, .pill.active *, .active-tab * {
        color: var(--text-on-primary) !important;
    }
    
    .stat-value, .highlight-text, .grand-total-amount {
        color: var(--primary) !important;
    }
    /* Ensure amounts inside solid primary backgrounds turn white */
    .grand-total-row .grand-total-amount, .summary-total .grand-total-amount {
        color: var(--text-on-primary) !important;
    }

    /* MODALS / DIALOGS */
    .popup-overlay {
        background: rgba(0, 0, 0, 0.5) !important;
        backdrop-filter: blur(4px) !important;
    }
    .popup-content {
        background: var(--surface) !important;
        border-radius: var(--radius-lg) !important;
        box-shadow: var(--shadow-md) !important;
        border: 1px solid var(--border) !important;
    }
    .popup-header {
        background: var(--surface-hover) !important;
        border-bottom: 1px solid var(--border) !important;
        padding: 20px 24px !important;
    }
    .popup-header h2, .popup-header h3 {
        color: var(--text-primary) !important;
    }
    .popup-body {
        padding: 24px !important;
        background: var(--surface) !important;
    }
    .popup-footer {
        background: var(--surface-hover) !important;
        border-top: 1px solid var(--border) !important;
        padding: 16px 24px !important;
    }

    /* AUTOCOMPLETE */
    .custom-autocomplete {
        background: var(--surface) !important;
        border: 1px solid var(--border) !important;
        box-shadow: var(--shadow-md) !important;
        border-radius: var(--radius-sm) !important;
    }
    .custom-autocomplete div {
        color: var(--text-primary) !important;
    }
    .custom-autocomplete div.active, .custom-autocomplete div:hover {
        background: var(--primary) !important;
        color: var(--text-on-primary) !important;
    }

    /* OVERRIDES */
    .top-header {
        background: var(--surface) !important;
        border-bottom: 1px solid var(--border) !important;
    }
    div[style*="linear-gradient"] {
        background: none !important;
        background-color: transparent !important;
    }

  </style>
`;

if (!html.includes('id="global-design-system"')) {
    html = html.replace('</head>', globalDesignSystem + '\n</head>');
}

fs.writeFileSync(htmlPath, html);
console.log("Global Semantic Design System successfully injected!");
