const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

const contrastFixes = `
    /* =========================================
       12. GLOBAL CONTRAST & VISIBILITY FIXES
       ========================================= */
       
    /* 1. Grand Total & Summary Rows - Force high contrast */
    .grand-total-row, 
    .summary-total, 
    .report-total-row {
      background: var(--primary) !important;
      color: #ffffff !important;
      padding: 12px 16px !important;
      border-radius: var(--radius) !important;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1) !important;
    }
    .grand-total-row *, 
    .summary-total *, 
    .report-total-row * {
      color: #ffffff !important;
    }

    /* 2. Active Sidebar Navigation Items */
    .sidebar .nav-item.active,
    .sidebar .nav-item.active * {
      color: #ffffff !important;
    }

    /* 3. Badges, Chips, and Active Tabs */
    .tab.active,
    .badge.active,
    .pill.active {
      background: var(--primary) !important;
      color: #ffffff !important;
    }
    
    /* 4. Ensure inputs have visible text on all themes */
    input, select, textarea {
      color: var(--text) !important;
      background: var(--card) !important;
    }
    input::placeholder, textarea::placeholder {
      color: var(--muted) !important;
      opacity: 0.7 !important;
    }

    /* 5. Highlighted Data in Cards/Reports */
    .stat-value, .grand-total-amount, .highlight-text {
      /* If it's on a card (light bg), it can be primary. If it's inside a total row (primary bg), it's white. */
      color: var(--primary) !important;
    }
    .grand-total-row .grand-total-amount,
    .summary-total .grand-total-amount,
    .grand-total-row .stat-value {
      color: #ffffff !important;
    }
    
    /* 6. Dashboard specific stats contrast */
    .dashboard-card .stat-value {
      color: var(--primary) !important;
    }
    
    /* 7. Dropdowns and Auto-complete */
    .custom-autocomplete div {
      color: var(--text) !important;
    }
    .custom-autocomplete div.active,
    .custom-autocomplete div:hover {
      background: var(--primary) !important;
      color: #ffffff !important;
    }
`;

// Insert the contrast fixes right before the closing style tag of the dynamic ERP block
const erpThemeRegex = /(<style id="erp-unified-theme">[\s\S]*?)(<\/style>)/;
if (erpThemeRegex.test(html)) {
    // Check if we already applied fixes to avoid duplication
    if (!html.includes('12. GLOBAL CONTRAST & VISIBILITY FIXES')) {
        html = html.replace(erpThemeRegex, '$1' + contrastFixes + '\n$2');
        fs.writeFileSync(htmlPath, html);
        console.log("Contrast and visibility fixes applied successfully!");
    } else {
        console.log("Contrast fixes already applied.");
    }
} else {
    console.error("Could not find erp-unified-theme to apply contrast fixes.");
}
