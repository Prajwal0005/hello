const fs = require('fs');
const themeCss = `
/* =========================================================
   BILLING SCREEN OVERRIDES (supermarket-pos-layout)
   ========================================================= */

.supermarket-pos-layout {
  height: 100% !important;
  display: flex !important;
  flex-direction: column !important;
  overflow: hidden !important;
}

.pos-main-grid {
  display: flex !important;
  flex-direction: row !important;
  height: 100% !important;
  gap: 0 !important;
  background: var(--bg-main) !important;
  border-radius: var(--radius-lg) !important;
  overflow: hidden !important;
}

.pos-cart-panel {
  flex: 1 !important;
  display: flex !important;
  flex-direction: column !important;
  background: var(--bg-card) !important;
  border-right: 1px solid var(--border) !important;
  overflow: hidden !important;
}

.cart-table-wrapper {
  flex: 1 !important;
  overflow-y: auto !important;
}

.pos-table-modern {
  border-collapse: separate !important;
  border-spacing: 0 !important;
  border: none !important;
}

.pos-table-modern th {
  position: sticky !important;
  top: 0 !important;
  z-index: 10 !important;
  background: #f8fafc !important;
  border-bottom: 1px solid var(--border) !important;
}

.pos-summary-panel {
  width: 360px !important;
  background: #f8fafc !important;
  display: flex !important;
  flex-direction: column !important;
  overflow-y: auto !important;
  border-left: 1px solid var(--border) !important;
}

.summary-card, .pos-payment-card {
  background: var(--bg-card) !important;
  border-radius: var(--radius-sm) !important;
  border: 1px solid var(--border) !important;
  padding: 16px !important;
  margin: 16px !important;
  margin-top: 0 !important;
  box-shadow: var(--shadow-sm) !important;
}

.pos-header-customer-area {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 16px !important;
}

.customer-row-new input, .customer-row-new select {
  font-family: 'Inter', sans-serif !important;
  border-radius: var(--radius-sm) !important;
  border: 1px solid var(--border) !important;
}

.summary-detail-row {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  margin-bottom: 8px !important;
  color: var(--text-muted) !important;
  font-size: 14px !important;
}
.summary-detail-row span:last-child {
  color: var(--text-main) !important;
  font-weight: 500 !important;
}

.grand-total-row {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  font-size: 24px !important;
  font-weight: 700 !important;
  color: var(--text-main) !important;
  margin-top: 16px !important;
  padding-top: 16px !important;
  border-top: 1px dashed var(--border) !important;
}

.payment-modes-grid {
  display: grid !important;
  grid-template-columns: 1fr 1fr !important;
  gap: 8px !important;
  margin-bottom: 16px !important;
}
.pay-mode-btn {
  border-radius: var(--radius-sm) !important;
  padding: 12px 8px !important;
  font-weight: 600 !important;
  border: 1px solid var(--border) !important;
  background: var(--bg-card) !important;
  color: var(--text-muted) !important;
}
.pay-mode-btn.active {
  background: rgba(37, 99, 235, 0.1) !important;
  border-color: var(--primary) !important;
  color: var(--primary) !important;
}

#checkoutBtn {
  width: 100% !important;
  padding: 16px !important;
  font-size: 18px !important;
  font-weight: 600 !important;
  border-radius: var(--radius-sm) !important;
  background: var(--success) !important;
  color: #fff !important;
  margin-top: auto !important;
  margin: 16px !important;
  margin-top: 0 !important;
  width: calc(100% - 32px) !important;
}
#checkoutBtn:hover {
  background: #16a34a !important;
}
`;
fs.appendFileSync('index.css', '\n' + themeCss);
console.log('Appended billing UI CSS to index.css');
