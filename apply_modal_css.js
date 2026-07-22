const fs = require('fs');
const themeCss = `
/* =========================================================
   MODALS & OVERLAYS OVERRIDES
   ========================================================= */

.modal {
  background: rgba(15, 23, 42, 0.4) !important;
  backdrop-filter: blur(4px) !important;
  display: none; /* hidden by default */
  align-items: center !important;
  justify-content: center !important;
  z-index: 1000 !important;
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  width: 100% !important;
  height: 100% !important;
}
.modal.show {
  display: flex !important;
}

.modal-content, .settings-modal, .barcode-modal {
  background: var(--bg-card) !important;
  border-radius: var(--radius-lg) !important;
  padding: 32px !important;
  box-shadow: var(--shadow-lg) !important;
  border: 1px solid var(--border) !important;
  max-width: 90% !important;
  max-height: 90vh !important;
  overflow-y: auto !important;
}

.modal-header {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  margin-bottom: 24px !important;
  border-bottom: 1px solid var(--border) !important;
  padding-bottom: 16px !important;
}

.modal-header h2, .modal-header h3 {
  margin: 0 !important;
  font-size: 20px !important;
  font-weight: 600 !important;
  color: var(--text-main) !important;
}

.modal-close, .close-btn {
  background: transparent !important;
  border: none !important;
  font-size: 24px !important;
  color: var(--text-muted) !important;
  cursor: pointer !important;
  padding: 4px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}
.modal-close:hover, .close-btn:hover {
  color: var(--danger) !important;
}

.modal-body {
  margin-bottom: 24px !important;
}

.modal-footer {
  display: flex !important;
  justify-content: flex-end !important;
  gap: 12px !important;
  border-top: 1px solid var(--border) !important;
  padding-top: 16px !important;
}

/* Toast Notifications */
#toast {
  background: var(--bg-card) !important;
  color: var(--text-main) !important;
  border-radius: var(--radius-md) !important;
  padding: 16px 24px !important;
  box-shadow: var(--shadow-md) !important;
  border: 1px solid var(--border) !important;
  font-weight: 500 !important;
  font-size: 14px !important;
  border-left: 4px solid var(--success) !important;
}
#toast.error {
  border-left: 4px solid var(--danger) !important;
}
#toast.warning {
  border-left: 4px solid var(--warning) !important;
}
`;
fs.appendFileSync('index.css', '\n' + themeCss);
console.log('Appended modal CSS to index.css');
