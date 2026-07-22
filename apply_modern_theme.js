const fs = require('fs');

const themeCss = `
/* =========================================================
   MODERN PREMIUM RETAIL POS THEME OVERRIDES
   ========================================================= */

/* General Resets */
body {
  background-color: var(--bg-main) !important;
  color: var(--text-main) !important;
  font-family: 'Inter', sans-serif !important;
}

/* Base Layout */
.app-layout {
  display: flex !important;
  height: 100vh !important;
  overflow: hidden !important;
  background-color: var(--bg-main) !important;
}

/* Sidebar Overrides */
.sidebar {
  width: var(--sidebar-width) !important;
  background: var(--bg-card) !important;
  color: var(--text-main) !important;
  box-shadow: var(--shadow-sm) !important;
  border-right: 1px solid var(--border) !important;
  padding: 16px 12px !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 8px !important;
  z-index: 10 !important;
}

.sidebar-brand {
  background: transparent !important;
  border: none !important;
  padding: 8px 12px !important;
  margin-bottom: 16px !important;
  color: var(--text-main) !important;
}
.sidebar-brand span {
  color: var(--text-main) !important;
  font-weight: 700 !important;
  font-size: 16px !important;
}
.brand-icon {
  background: var(--primary) !important;
  border-radius: 8px !important;
  box-shadow: none !important;
}
.brand-icon svg {
  fill: #fff !important;
}

.sidebar-section-title {
  color: var(--text-muted) !important;
  font-size: 11px !important;
  text-transform: uppercase !important;
  font-weight: 600 !important;
  padding: 8px 12px !important;
  margin: 8px 0 0 0 !important;
  letter-spacing: 0.5px !important;
}

.sidebar button {
  background: transparent !important;
  color: var(--text-muted) !important;
  border-radius: var(--radius-sm) !important;
  padding: 10px 12px !important;
  font-size: 14px !important;
  font-weight: 500 !important;
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
  border: none !important;
  transition: all 0.2s ease !important;
  box-shadow: none !important;
}
.sidebar button:hover {
  background: rgba(37, 99, 235, 0.05) !important;
  color: var(--primary) !important;
}
.sidebar button.active {
  background: var(--primary) !important;
  color: #fff !important;
  box-shadow: var(--shadow-sm) !important;
}
.sidebar button svg {
  fill: currentColor !important;
  opacity: 0.8 !important;
}

/* Main Content Area */
.main-content {
  flex: 1 !important;
  display: flex !important;
  flex-direction: column !important;
  background: var(--bg-main) !important;
  height: 100vh !important;
  overflow: hidden !important;
}

/* Topbar */
.app-topbar {
  background: var(--bg-card) !important;
  border-bottom: 1px solid var(--border) !important;
  padding: 0 24px !important;
  height: var(--header-height) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  box-shadow: none !important;
  flex-shrink: 0 !important;
  margin: 0 !important;
  border-radius: 0 !important;
}
.app-topbar h2 {
  color: var(--text-main) !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  margin: 0 !important;
}
.topbar-actions {
  display: flex !important;
  align-items: center !important;
  gap: 16px !important;
}
.connection-status {
  background: rgba(34, 197, 94, 0.1) !important;
  color: var(--success) !important;
  border: 1px solid rgba(34, 197, 94, 0.2) !important;
  border-radius: var(--radius-sm) !important;
  padding: 4px 12px !important;
  font-weight: 500 !important;
}

/* Tab Content Areas */
.tab-content {
  flex: 1 !important;
  overflow-y: auto !important;
  padding: 24px !important;
  background: var(--bg-main) !important;
}
#tabBilling {
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  height: 100% !important;
  overflow: hidden !important;
}

/* Buttons */
.btn, button, .primary-btn, .secondary-btn, .action-btn {
  font-family: 'Inter', sans-serif !important;
  border-radius: var(--radius-sm) !important;
  font-weight: 500 !important;
  padding: 8px 16px !important;
  transition: all 0.2s ease !important;
  border: 1px solid transparent !important;
  box-shadow: none !important;
}
.btn-primary, .primary-btn, #checkoutBtn {
  background: var(--success) !important;
  color: #fff !important;
}
.btn-primary:hover, .primary-btn:hover, #checkoutBtn:hover {
  background: #16a34a !important;
  transform: translateY(-1px) !important;
  box-shadow: var(--shadow-sm) !important;
}
.btn-secondary, .secondary-btn {
  background: #fff !important;
  color: var(--text-main) !important;
  border: 1px solid var(--border) !important;
}
.btn-secondary:hover, .secondary-btn:hover {
  background: #f1f5f9 !important;
}
.btn-danger {
  background: #fff !important;
  color: var(--danger) !important;
  border: 1px solid var(--danger) !important;
}

/* Cards */
.card, .dashboard-card, .stats-card, .summary-panel, .products-panel, .kpi-card {
  background: var(--bg-card) !important;
  border-radius: var(--radius-md) !important;
  border: 1px solid var(--border) !important;
  box-shadow: var(--shadow-sm) !important;
  padding: 20px !important;
}
.kpi-card h3 {
  color: var(--text-muted) !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  text-transform: none !important;
}
.kpi-card p {
  color: var(--text-main) !important;
  font-size: 28px !important;
  font-weight: 700 !important;
  margin-top: 8px !important;
}

/* Inputs & Forms */
input, select, textarea, .form-input, .form-select {
  font-family: 'Inter', sans-serif !important;
  background: #fff !important;
  border: 1px solid var(--border) !important;
  border-radius: var(--radius-sm) !important;
  padding: 10px 12px !important;
  color: var(--text-main) !important;
  transition: border-color 0.2s ease !important;
  box-shadow: none !important;
}
input:focus, select:focus, textarea:focus {
  border-color: var(--primary) !important;
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1) !important;
}

/* Tables */
table, .data-table {
  width: 100% !important;
  border-collapse: separate !important;
  border-spacing: 0 !important;
  background: var(--bg-card) !important;
  border-radius: var(--radius-md) !important;
  border: 1px solid var(--border) !important;
  overflow: hidden !important;
}
th {
  background: #f8fafc !important;
  color: var(--text-muted) !important;
  font-weight: 600 !important;
  font-size: 12px !important;
  text-transform: uppercase !important;
  padding: 12px 16px !important;
  border-bottom: 1px solid var(--border) !important;
}
td {
  padding: 12px 16px !important;
  color: var(--text-main) !important;
  font-size: 14px !important;
  border-bottom: 1px solid var(--border) !important;
}
tr:last-child td {
  border-bottom: none !important;
}
tr:hover td {
  background: #f1f5f9 !important;
}

/* Billing specific layout overrides */
.billing-grid {
  display: flex !important;
  flex-direction: row !important;
  height: 100% !important;
  gap: 0 !important;
  padding: 0 !important;
  background: var(--bg-main) !important;
}
.billing-left {
  flex: 1 !important;
  display: flex !important;
  flex-direction: column !important;
  border-right: 1px solid var(--border) !important;
  background: var(--bg-card) !important;
}
.billing-right {
  width: 360px !important;
  background: #f8fafc !important;
  display: flex !important;
  flex-direction: column !important;
  overflow-y: auto !important;
}

/* Product Search Bar in Billing */
.product-search-bar {
  padding: 16px !important;
  border-bottom: 1px solid var(--border) !important;
  background: var(--bg-card) !important;
}
#productSearch {
  width: 100% !important;
  padding: 12px 16px !important;
  font-size: 16px !important;
  border-radius: var(--radius-sm) !important;
  background: #f1f5f9 !important;
  border: 1px solid transparent !important;
}
#productSearch:focus {
  background: #fff !important;
  border: 1px solid var(--primary) !important;
}

/* Cart Table Area */
.cart-area {
  flex: 1 !important;
  overflow-y: auto !important;
  padding: 0 !important;
}
.cart-area table {
  border: none !important;
  border-radius: 0 !important;
}
.cart-area th {
  position: sticky !important;
  top: 0 !important;
  z-index: 5 !important;
}

/* Customer & Payment Side Panel */
.customer-panel, .payment-panel {
  padding: 20px !important;
  background: transparent !important;
  border: none !important;
  border-bottom: 1px solid var(--border) !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}
.customer-panel h3, .payment-panel h3 {
  font-size: 14px !important;
  color: var(--text-muted) !important;
  text-transform: uppercase !important;
  font-weight: 600 !important;
  margin-bottom: 12px !important;
}

.totals-panel {
  background: #fff !important;
  padding: 20px !important;
  border-top: 1px solid var(--border) !important;
  box-shadow: 0 -4px 6px -1px rgb(0 0 0 / 0.05) !important;
  position: sticky !important;
  bottom: 0 !important;
  z-index: 10 !important;
}

.total-row {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  margin-bottom: 8px !important;
  color: var(--text-main) !important;
}
.total-row.grand-total {
  font-size: 24px !important;
  font-weight: 700 !important;
  margin-top: 12px !important;
  padding-top: 12px !important;
  border-top: 1px dashed var(--border) !important;
}

#checkoutBtn {
  width: 100% !important;
  padding: 16px !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  border-radius: var(--radius-sm) !important;
  margin-top: 16px !important;
}

/* Make inputs in cart larger for touch */
.qty-btn {
  width: 32px !important;
  height: 32px !important;
  border-radius: 4px !important;
  background: #f1f5f9 !important;
  border: 1px solid var(--border) !important;
  color: var(--text-main) !important;
  font-size: 16px !important;
}
.qty-input {
  width: 48px !important;
  height: 32px !important;
  text-align: center !important;
  font-size: 14px !important;
  border: 1px solid var(--border) !important;
  border-radius: 4px !important;
}
`;

const currentCss = fs.readFileSync('index.css', 'utf8');
fs.writeFileSync('index.css', currentCss + '\n' + themeCss);
console.log('Appended modern premium theme CSS.');
