const fs = require('fs');
const themeCss = `
/* =========================================================
   DASHBOARD & OTHER SCREENS OVERRIDES
   ========================================================= */

.page {
  padding: 0 !important;
  background: var(--bg-main) !important;
}

.section-head {
  padding: 24px !important;
  background: var(--bg-card) !important;
  border-bottom: 1px solid var(--border) !important;
  margin-bottom: 24px !important;
  border-radius: var(--radius-lg) !important;
  box-shadow: var(--shadow-sm) !important;
  display: flex !important;
  justify-content: space-between !important;
  align-items: flex-start !important;
}

.section-head h2 {
  font-size: 24px !important;
  font-weight: 700 !important;
  color: var(--text-main) !important;
  margin: 0 0 8px 0 !important;
}

.section-kicker {
  font-size: 12px !important;
  text-transform: uppercase !important;
  font-weight: 600 !important;
  color: var(--primary) !important;
  letter-spacing: 0.5px !important;
  margin-bottom: 4px !important;
}

.section-subtitle {
  font-size: 14px !important;
  color: var(--text-muted) !important;
  margin: 0 !important;
}

.section-body {
  padding: 0 24px 24px 24px !important;
}

/* Dashboard Specifics */
.dash-grid {
  display: grid !important;
  grid-template-columns: repeat(4, 1fr) !important;
  gap: 20px !important;
  margin-bottom: 24px !important;
}

.dash-card {
  background: var(--bg-card) !important;
  border-radius: var(--radius-md) !important;
  padding: 20px !important;
  border: 1px solid var(--border) !important;
  box-shadow: var(--shadow-sm) !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 8px !important;
}

.dash-card .card-icon {
  font-size: 24px !important;
  background: rgba(37, 99, 235, 0.1) !important;
  color: var(--primary) !important;
  width: 48px !important;
  height: 48px !important;
  border-radius: var(--radius-sm) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin-bottom: 8px !important;
}

.dash-card .card-title {
  color: var(--text-muted) !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  text-transform: uppercase !important;
  letter-spacing: 0.5px !important;
}

.dash-card .card-value {
  color: var(--text-main) !important;
  font-size: 28px !important;
  font-weight: 700 !important;
}

.dash-row {
  display: grid !important;
  grid-template-columns: 2fr 1fr !important;
  gap: 24px !important;
}

.chart-container {
  background: var(--bg-card) !important;
  border-radius: var(--radius-lg) !important;
  padding: 24px !important;
  border: 1px solid var(--border) !important;
  box-shadow: var(--shadow-sm) !important;
}

.chart-header {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  margin-bottom: 20px !important;
}

.chart-header h3 {
  font-size: 16px !important;
  font-weight: 600 !important;
  color: var(--text-main) !important;
  margin: 0 !important;
}

/* Products Table */
.controls-bar {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  margin-bottom: 20px !important;
  gap: 16px !important;
  background: var(--bg-card) !important;
  padding: 16px 20px !important;
  border-radius: var(--radius-md) !important;
  border: 1px solid var(--border) !important;
  box-shadow: var(--shadow-sm) !important;
}

.controls-left, .controls-right {
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
}

/* Scrollbars */
::-webkit-scrollbar {
  width: 8px !important;
  height: 8px !important;
}
::-webkit-scrollbar-track {
  background: transparent !important;
}
::-webkit-scrollbar-thumb {
  background: rgba(100, 116, 139, 0.2) !important;
  border-radius: 4px !important;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(100, 116, 139, 0.4) !important;
}

/* Fix forms inside cards */
.settings-grid {
  display: grid !important;
  grid-template-columns: 250px 1fr !important;
  gap: 32px !important;
}

.settings-nav {
  display: flex !important;
  flex-direction: column !important;
  gap: 8px !important;
}

.settings-nav button {
  text-align: left !important;
  padding: 12px 16px !important;
  border-radius: var(--radius-sm) !important;
  background: transparent !important;
  color: var(--text-muted) !important;
  border: 1px solid transparent !important;
  font-weight: 500 !important;
  transition: all 0.2s ease !important;
}

.settings-nav button.active {
  background: #fff !important;
  color: var(--primary) !important;
  border: 1px solid var(--border) !important;
  box-shadow: var(--shadow-sm) !important;
}
`;
fs.appendFileSync('index.css', '\n' + themeCss);
console.log('Appended dashboard CSS to index.css');
