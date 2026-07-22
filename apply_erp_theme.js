const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

const erpThemeBlock = `
  <style id="erp-unified-theme">
    /* =========================================
       ERP UNIFIED DESIGN SYSTEM OVERRIDE
       ========================================= */

    /* 1. Global CSS Variables */
    :root {
      --bg: #F8FAFC !important;          
      --card: #FFFFFF !important;        
      --line: #E2E8F0 !important;        
      --line-soft: #F1F5F9 !important;
      --text: #0F172A !important;        
      --muted: #64748B !important;       
      --primary: #1E3A8A !important;     
      --primary-2: #1E40AF !important;   
      --accent-1: #2563EB !important;    
      --accent-2: #0EA5E9 !important;
      --accent-3: #F59E0B !important;
      --accent-4: #4F46E5 !important;
      --success: #16A34A !important;
      --warning: #D97706 !important;
      --danger: #DC2626 !important;
      
      --sidebar-start: #0B1120 !important;
      --sidebar-mid: #0F172A !important;
      --sidebar-end: #0B1120 !important;
      
      --radius: 8px !important;          
      --shadow: 0 1px 3px rgba(15, 23, 42, 0.05), 0 4px 10px rgba(15, 23, 42, 0.03) !important; 
      
      --control-height: 38px !important;
      --control-radius: 6px !important;
      --control-shadow: 0 1px 2px rgba(15, 23, 42, 0.05) !important;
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

    /* 3. Sidebar Navigation (Modern ERP Dark Mode) */
    .sidebar {
      background: var(--sidebar-mid) !important;
      border-right: 1px solid #1E293B !important;
      box-shadow: none !important;
    }
    .sidebar .brand {
      color: #FFFFFF !important;
      font-size: 20px !important;
      font-weight: 700 !important;
      letter-spacing: 0.5px !important;
      padding: 24px 20px !important;
      border-bottom: 1px solid #1E293B !important;
      margin-bottom: 12px;
      text-shadow: none !important;
    }
    .sidebar .nav-item {
      color: #94A3B8 !important;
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
      background: rgba(255, 255, 255, 0.05) !important;
      color: #E2E8F0 !important;
      transform: none !important;
      box-shadow: none !important;
    }
    .sidebar .nav-item.active {
      background: rgba(37, 99, 235, 0.15) !important;
      color: #3B82F6 !important;
      border-color: rgba(37, 99, 235, 0.3) !important;
      font-weight: 600 !important;
      box-shadow: none !important;
    }

    /* 4. Top Header */
    .top-header {
      background: #FFFFFF !important;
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

    /* 6. Tables (Strict ERP Styling) */
    .table-card {
      background: #FFFFFF !important;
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
      background: #F8FAFC !important;
      color: #475569 !important;
      font-weight: 600 !important;
      text-transform: uppercase !important;
      font-size: 12px !important;
      letter-spacing: 0.5px !important;
      padding: 14px 16px !important;
      border-bottom: 1px solid var(--line) !important;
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
      background: #F1F5F9 !important;
    }

    /* 7. Forms and Inputs */
    label {
      font-size: 13px !important;
      font-weight: 600 !important;
      color: #334155 !important;
      margin-bottom: 6px !important;
      display: block !important;
    }
    input, select, textarea {
      border: 1px solid #CBD5E1 !important;
      background: #FFFFFF !important;
      border-radius: var(--control-radius) !important;
      padding: 8px 12px !important;
      color: var(--text) !important;
      font-size: 14px !important;
      transition: all 0.2s ease-in-out !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.02) !important;
      width: 100%;
    }
    input:focus, select:focus, textarea:focus {
      border-color: var(--accent-1) !important;
      outline: none !important;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15) !important;
    }
    .form-row, .form-group {
      margin-bottom: 16px !important;
    }

    /* 8. POS Screen Overrides */
    #billing {
      background: var(--bg) !important;
    }
    .cart-area {
      background: #FFFFFF !important;
      border: 1px solid var(--line) !important;
      box-shadow: var(--shadow) !important;
      border-radius: var(--radius) !important;
    }
    .pos-product-item {
      border: 1px solid var(--line) !important;
      border-radius: var(--radius) !important;
      background: #FFFFFF !important;
      transition: all 0.2s ease !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.02) !important;
    }
    .pos-product-item:hover {
      border-color: var(--accent-1) !important;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.1) !important;
      transform: translateY(-2px) !important;
    }

    /* 9. Modal Dialogs */
    .popup-overlay {
      background: rgba(15, 23, 42, 0.5) !important;
      backdrop-filter: blur(4px) !important;
    }
    .popup-content {
      background: #FFFFFF !important;
      border-radius: 12px !important;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
      border: 1px solid var(--line) !important;
      overflow: hidden !important;
    }
    .popup-header {
      background: #F8FAFC !important;
      border-bottom: 1px solid var(--line) !important;
      padding: 20px 24px !important;
    }
    .popup-header h2, .popup-header h3 {
      font-size: 18px !important;
      color: var(--text) !important;
      margin: 0 !important;
    }
    .popup-body {
      padding: 24px !important;
      background: #FFFFFF !important;
    }
    .popup-footer {
      background: #F8FAFC !important;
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
      background: #FFFFFF !important;
      border: 1px solid var(--line) !important;
      border-radius: var(--radius) !important;
      box-shadow: var(--shadow) !important;
      padding: 24px !important;
    }
    .stat-value {
      font-size: 28px !important;
      font-weight: 700 !important;
      color: var(--text) !important;
    }
    .stat-label {
      color: var(--muted) !important;
      font-size: 14px !important;
      font-weight: 500 !important;
    }
    
    /* 11. Overrides for ugly gradients */
    div[style*="linear-gradient"] {
      background: none !important;
      background-color: transparent !important;
    }
    .custom-autocomplete {
       background: #FFFFFF !important;
       border: 1px solid var(--line) !important;
       box-shadow: 0 4px 12px rgba(0,0,0,0.1) !important;
       border-radius: 6px !important;
    }
    .custom-autocomplete div:hover, .custom-autocomplete div.active {
       background: #F1F5F9 !important;
       color: var(--primary) !important;
    }

  </style>
`;

if (!html.includes('id="erp-unified-theme"')) {
    html = html.replace('</head>', erpThemeBlock + '\n</head>');
}

fs.writeFileSync(htmlPath, html);
console.log("ERP Theme successfully injected into index.html!");
