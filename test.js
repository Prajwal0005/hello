
    let carts = [];
    const MAX_CARTS = 6;
    let activeCartIndex = Number(localStorage.getItem("pos_activeCartIndex")) || 0;
    if (activeCartIndex < 0 || activeCartIndex >= MAX_CARTS) activeCartIndex = 0;

    try {
      const savedCarts = localStorage.getItem("pos_carts");
      if (savedCarts) carts = JSON.parse(savedCarts);
    } catch(e) {}

    while (carts.length < MAX_CARTS) {
      carts.push({
        items: [], discount: 0, loyaltyRedeemedPoints: 0, nextCartLineId: 1,
        customerName: "", customerPhone: "", paymentMode: "cash"
      });
    }

    // Migrate from old single-cart format if missing
    if (!localStorage.getItem("pos_carts") && localStorage.getItem("cart")) {
      try {
        carts[0].items = JSON.parse(localStorage.getItem("cart")) || [];
        carts[0].discount = Number(localStorage.getItem("discount")) || 0;
        carts[0].customerName = localStorage.getItem("customerName") || "";
        carts[0].customerPhone = localStorage.getItem("customerPhone") || "";
      } catch(e) {}
    }

    let cart = [...carts[activeCartIndex].items];
    let discount = carts[activeCartIndex].discount;
    let loyaltyRedeemedPoints = carts[activeCartIndex].loyaltyRedeemedPoints;
    let nextCartLineId = carts[activeCartIndex].nextCartLineId || 1;
    let lastPrintedSale = null;
    let saleReturnDraft = null;
    const productBatchesCache = {};

    cart = Array.isArray(cart)
      ? cart.map((item, index) => {
          const originalPrice = Number(item.originalPrice ?? item.price ?? 0);
          const itemDiscount = Number(item.discount || 0);
          return {
            lineId: Number(item.lineId || index + 1),
            originalPrice,
            discount: itemDiscount,
            price: originalPrice - itemDiscount,
            preferredBatchId: item.preferredBatchId ? Number(item.preferredBatchId) : null,
            batchNo: String(item.batchNo || ""),
            expiryDate: String(item.expiryDate || ""),
            markdownPercent: Number(item.markdownPercent || 0),
            hasBatchTracking: Boolean(item.hasBatchTracking),
            batchAvailableQty: Number(item.batchAvailableQty || 0),
            ...item,
          };
        })
      : [];
    nextCartLineId = cart.reduce((maxId, item) => Math.max(maxId, Number(item.lineId || 0)), 0) + 1;

    const barcodeInput = document.getElementById("barcode");
    const productBarcodeInput = document.getElementById("pBarcode");
    const labelCopiesInput = document.getElementById("labelCopies");
    const themeSelect = document.getElementById("themeSelect");
    const bgSelect = document.getElementById("bgSelect");
    const savedTheme = localStorage.getItem("theme") || "forest";
    applyTheme(savedTheme, true);
    const savedBg = localStorage.getItem("bgStyle") || "classic";
    applyBackground(savedBg, true);
    const cashInput = document.getElementById("cash");
    const upiAmountInput = document.getElementById("upiAmount");
    const cardAmountInput = document.getElementById("cardAmount");
    const discountInput = document.getElementById("discount");
    const loyaltyAvailableInput = document.getElementById("loyaltyAvailable");
    const loyaltyRedeemInput = document.getElementById("loyaltyRedeem");
    const loyaltyRedeemAmountText = document.getElementById("loyaltyRedeemAmount");
    const loyaltyRedeemHint = document.getElementById("loyaltyRedeemHint");
    const paymentModeInput = document.getElementById("paymentMode");
    const billingCustomerSearchInput = document.getElementById("billingCustomerSearch");
    const billingCustomerSelect = document.getElementById("billingCustomerSelect");
    const saleSaveBtn = document.getElementById("saleSaveBtn");
    const saleEditCancelBtn = document.getElementById("saleEditCancelBtn");
    const totalText = document.getElementById("total");
    const finalTotalText = document.getElementById("finalTotal");
    const changeText = document.getElementById("change");
    const cartTable = document.getElementById("cartTable");
    const billingHint = document.getElementById("billingHint");
    const customerMsg = document.getElementById("customerMessage");
    const khataMessage = document.getElementById("khataMessage");
    const khataNameInput = document.getElementById("khataName");
    const khataPhoneInput = document.getElementById("khataPhone");
    const khataAddressInput = document.getElementById("khataAddress");
    const khataOpeningBalanceInput = document.getElementById("khataOpeningBalance");
    const khataEntryAccountSelect = document.getElementById("khataEntryAccount");
    const khataEntryTypeSelect = document.getElementById("khataEntryType");
    const khataEntryAmountInput = document.getElementById("khataEntryAmount");
    const khataEntryNoteInput = document.getElementById("khataEntryNote");
    const khataAccountsTable = document.getElementById("khataAccountsTable");
    const khataEntriesTable = document.getElementById("khataEntriesTable");
    const khataBalanceText = document.getElementById("khataBalance");
    const customerSearchInput = document.getElementById("customerSearch");
    const totalCustomersCount = document.getElementById("totalCustomersCount");
    const customerNameInput = document.getElementById("customerName");
    const customerPhoneInput = document.getElementById("customerPhone");
    const customerEmailInput = document.getElementById("customerEmail");
    const customerAddressInput = document.getElementById("customerAddress");
    const customerDiscountInput = document.getElementById("customerDiscount");
    const customerSaveBtn = document.getElementById("customerSaveBtn");
    const customerCancelBtn = document.getElementById("customerCancelBtn");
    const customersTable = document.getElementById("customersTable");
    const customerHistoryPanel = document.getElementById("customerHistoryPanel");
    const customerHistoryTitle = document.getElementById("customerHistoryTitle");
    const customerHistorySummary = document.getElementById("customerHistorySummary");
    const customerHistoryTable = document.getElementById("customerHistoryTable");
    const gstSummaryTable = document.getElementById("gstSummaryTable");
    const productTableBody = document.getElementById("productTable");

    const productSearchInput = document.getElementById("productSearch");
    const totalProductsCount = document.getElementById("totalProductsCount");
    const quickAddGrid = document.getElementById("quickAddGrid");
    const productCategoryFilter = document.getElementById("productCategoryFilter");
    const productArchiveFilter = document.getElementById("productArchiveFilter");
    const categoryList = document.getElementById("categoryList");
    const productSaveBtn = document.getElementById("productSaveBtn");
    const productCancelBtn = document.getElementById("productCancelBtn");
    const csvImportFileInput = document.getElementById("csvImportFile");
    const msg = document.getElementById("message");
    const productMsg = document.getElementById("productMessage");
    const reportMsg = document.getElementById("reportMessage");
    const dashboardMsg = document.getElementById("dashboardMessage");
    const salesSearchInput = document.getElementById("salesSearch");
    const salesDateFromInput = document.getElementById("salesDateFrom");
    const salesDateToInput = document.getElementById("salesDateTo");
    const salesPaymentFilter = document.getElementById("salesPaymentFilter");
    const saleRefundReasonInput = document.getElementById("saleRefundReason");
    const saleReturnPanel = document.getElementById("saleReturnPanel");
    const saleReturnInfo = document.getElementById("saleReturnInfo");
    const saleReturnSaleIdInput = document.getElementById("saleReturnSaleId");
    const saleReturnCustomerInput = document.getElementById("saleReturnCustomer");
    const saleReturnPaymentInput = document.getElementById("saleReturnPayment");
    const saleReturnReasonInput = document.getElementById("saleReturnReason");
    const saleReturnItemsTable = document.getElementById("saleReturnItemsTable");
    const saleReturnSubtotalText = document.getElementById("saleReturnSubtotal");
    const saleReturnDiscountText = document.getElementById("saleReturnDiscount");
    const saleReturnLoyaltyText = document.getElementById("saleReturnLoyalty");
    const saleReturnTotalText = document.getElementById("saleReturnTotal");
    const saleReturnSummaryNote = document.getElementById("saleReturnSummaryNote");
    const refundSearchInput = document.getElementById("refundSearch");
    const refundPaymentFilter = document.getElementById("refundPaymentFilter");
    const refundDateFromInput = document.getElementById("refundDateFrom");
    const refundDateToInput = document.getElementById("refundDateTo");
    const saleReturnsTable = document.getElementById("saleReturnsTable");
    const dashReorderTable = document.getElementById("dashReorderTable");
    const dashExpiryTable = document.getElementById("dashExpiryTable");
    const adminMsg = document.getElementById("adminMessage");
    const syncSummary = document.getElementById("syncSummary");
    const syncQueueTable = document.getElementById("syncQueueTable");
    const mobileCompanionSummary = document.getElementById("mobileCompanionSummary");
    const backupStatusEl = document.getElementById("backupStatus");
    const storeNameInput = document.getElementById("storeNameInput");
    const storeAddressInput = document.getElementById("storeAddressInput");
    const storePhoneInput = document.getElementById("storePhoneInput");
    const storeGstinInput = document.getElementById("storeGstinInput");
    const storeFooterInput = document.getElementById("storeFooterInput");
    const storeLogoPathInput = document.getElementById("storeLogoPathInput");
    const appLanguageSelect = document.getElementById("appLanguageSelect");
    const legacyInvoiceStoreName = document.getElementById("legacyInvoiceStoreName");
    const backupFileSelect = document.getElementById("backupFileSelect");
    const backupLogsTable = document.getElementById("backupLogsTable");
    const backupStatusFilter = document.getElementById("backupStatusFilter");
    const backupActionFilter = document.getElementById("backupActionFilter");
    const backupDateFrom = document.getElementById("backupDateFrom");
    const backupDateTo = document.getElementById("backupDateTo");
    const backupLogSearch = document.getElementById("backupLogSearch");
    const backupPageSizeSelect = document.getElementById("backupPageSize");
    const backupPrevBtn = document.getElementById("backupPrevBtn");
    const backupNextBtn = document.getElementById("backupNextBtn");
    const backupPageInfo = document.getElementById("backupPageInfo");
    const auditStatusFilter = document.getElementById("auditStatusFilter");
    const auditActionFilter = document.getElementById("auditActionFilter");
    const auditDateFrom = document.getElementById("auditDateFrom");
    const auditDateTo = document.getElementById("auditDateTo");
    const auditSearch = document.getElementById("auditSearch");
    const auditPageSizeSelect = document.getElementById("auditPageSize");
    const auditPrevBtn = document.getElementById("auditPrevBtn");
    const auditNextBtn = document.getElementById("auditNextBtn");
    const auditPageInfo = document.getElementById("auditPageInfo");
    const auditLogsTable = document.getElementById("auditLogsTable");
    const menuDashboard = document.getElementById("menuDashboard");
    const menuBilling = document.getElementById("menuBilling");
    const menuPurchases = document.getElementById("menuPurchases");
    const menuCustomers = document.getElementById("menuCustomers");
    const menuKhata = document.getElementById("menuKhata");
    const menuReports = document.getElementById("menuReports");
    const menuAdvancedReports = document.getElementById("menuAdvancedReports");
    const menuHelp = document.getElementById("menuHelp");
    const menuProducts = document.getElementById("menuProducts");
    const menuStockAdjustments = document.getElementById("menuStockAdjustments");
    const menuAdmin = document.getElementById("menuAdmin");
    const headerStoreName = document.getElementById("headerStoreName");
    const headerSectionName = document.getElementById("headerSectionName");
    const headerModePill = document.getElementById("headerModePill");
    const headerUserPill = document.getElementById("headerUserPill");
    const billingUserPill = document.getElementById("billingUserPill");
    const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
    const activeUserLabel = document.getElementById("activeUserLabel");
    const activeUserAvatar = document.getElementById("activeUserAvatar");
    const activeUserEmail = document.getElementById("activeUserEmail");
    const sidebarUserInitials = document.getElementById("sidebarUserInitials");
    const sidebarUserName = document.getElementById("sidebarUserName");
    const sidebarUserRole = document.getElementById("sidebarUserRole");
    const loginScreen = document.getElementById("loginScreen");
    const appShell = document.getElementById("appShell");
    const loginUsername = document.getElementById("loginUsername");
    const loginPassword = document.getElementById("loginPassword");
    const loginBtn = document.getElementById("loginBtn");
    const loginMessage = document.getElementById("loginMessage");
    const logoutBtn = document.getElementById("logoutBtn");
    const userMgmtPanel = document.getElementById("userMgmtPanel");
    const hardwareMessage = document.getElementById("hardwareMessage");
    const hardwareDefaultPrintModeInput = document.getElementById("hardwareDefaultPrintMode");
    const hardwareScannerSubmitModeInput = document.getElementById("hardwareScannerSubmitMode");
    const hardwareScannerFocusLockInput = document.getElementById("hardwareScannerFocusLock");
    const hardwareCustomerDisplayEnabledInput = document.getElementById("hardwareCustomerDisplayEnabled");
    const hardwareCustomerDisplayAutoOpenInput = document.getElementById("hardwareCustomerDisplayAutoOpen");
    const hardwareCustomerDisplayFullscreenInput = document.getElementById("hardwareCustomerDisplayFullscreen");
    const hardwareCustomerDisplayXInput = document.getElementById("hardwareCustomerDisplayX");
    const hardwareCustomerDisplayYInput = document.getElementById("hardwareCustomerDisplayY");
    const hardwareCustomerDisplayWidthInput = document.getElementById("hardwareCustomerDisplayWidth");
    const hardwareCustomerDisplayHeightInput = document.getElementById("hardwareCustomerDisplayHeight");
    const hardwareCashDrawerCommandInput = document.getElementById("hardwareCashDrawerCommand");
    const hardwareCashDrawerEnabledInput = document.getElementById("hardwareCashDrawerEnabled");
    const hardwareCashDrawerOnCashSaleInput = document.getElementById("hardwareCashDrawerOnCashSale");
    const hardwareDiagSummary = document.getElementById("hardwareDiagSummary");
    const hardwareDisplaysTable = document.getElementById("hardwareDisplaysTable");
    const hardwarePrintersTable = document.getElementById("hardwarePrintersTable");
    const hardwareUiFontSizeInput = document.getElementById("hardwareUiFontSize");
    const userMgmtMessage = document.getElementById("userMgmtMessage");
    const usersTable = document.getElementById("usersTable");
    const newUsernameInput = document.getElementById("newUsername");
    const newUserPasswordInput = document.getElementById("newUserPassword");
    const newUserRoleInput = document.getElementById("newUserRole");
    const purchaseMsg = document.getElementById("purchaseMessage");
    const purchaseSupplierSelect = document.getElementById("purchaseSupplier");
    const purchaseInvoiceNoInput = document.getElementById("purchaseInvoiceNo");
    const purchaseSearchInput = document.getElementById("purchaseSearch");
    const purchaseDateFromInput = document.getElementById("purchaseDateFrom");
    const purchaseProductSearchInput = document.getElementById("purchaseProductSearch");
    const purchaseProductUnitHint = document.getElementById("purchaseProductUnitHint");
    const purchaseProductList = document.getElementById("purchaseProductList");
    const purchaseQtyInput = document.getElementById("purchaseQty");
    const purchaseCostPriceInput = document.getElementById("purchaseCostPrice");
    const purchaseBatchNoInput = document.getElementById("purchaseBatchNo");
    const purchaseNotesInput = document.getElementById("purchaseNotes");
    const purchaseCartTable = document.getElementById("purchaseCartTable");
    const purchaseTotalText = document.getElementById("purchaseTotal");
    const purchaseSaveBtn = document.getElementById("purchaseSaveBtn");
    const purchaseCancelBtn = document.getElementById("purchaseCancelBtn");
    const purchaseGstSummaryTable = document.getElementById("purchaseGstSummaryTable");
    const dashMonthlyChart = document.getElementById("dashMonthlyChart");
    const dashPaymentChart = document.getElementById("dashPaymentChart");
    const productProfitTable = document.getElementById("productProfitTable");
    const stockAdjustmentMsg = document.getElementById("stockAdjustmentMessage");
    const stockAdjustSearchInput = document.getElementById("stockAdjustSearch");
    const stockAdjustFilterTypeInput = document.getElementById("stockAdjustFilterType");
    const stockAdjustDateFromInput = document.getElementById("stockAdjustDateFrom");
    const stockAdjustDateToInput = document.getElementById("stockAdjustDateTo");
    const stockAdjustProductSearchInput = document.getElementById("stockAdjustProductSearch");
    const stockAdjustProductList = document.getElementById("stockAdjustProductList");
    const stockAdjustCurrentStockInput = document.getElementById("stockAdjustCurrentStock");
    const stockAdjustTypeInput = document.getElementById("stockAdjustType");
    const stockAdjustQtyInput = document.getElementById("stockAdjustQty");
    const stockAdjustReasonInput = document.getElementById("stockAdjustReason");
    const stockAdjustmentsTable = document.getElementById("stockAdjustmentsTable");
    const suppliersTable = document.getElementById("suppliersTable");
    const purchasesTable = document.getElementById("purchasesTable");
    const purchaseItemsPanel = document.getElementById("purchaseItemsPanel");
    const purchaseItemsTitle = document.getElementById("purchaseItemsTitle");
    const purchaseItemsTable = document.getElementById("purchaseItemsTable");
    const purchaseReturnPanel = document.getElementById("purchaseReturnPanel");
    const purchaseReturnTitle = document.getElementById("purchaseReturnTitle");
    const purchaseReturnReasonInput = document.getElementById("purchaseReturnReason");
    const purchaseReturnTable = document.getElementById("purchaseReturnTable");
    const purchaseReturnsTable = document.getElementById("purchaseReturnsTable");
    const batchStockTable = document.getElementById("batchStockTable");
    const batchExpiryHistoryTable = document.getElementById("batchExpiryHistoryTable");
    const batchOverrideTitle = document.getElementById("batchOverrideTitle");
    const batchOverrideExpiryDateInput = document.getElementById("batchOverrideExpiryDate");
    const batchOverrideReasonInput = document.getElementById("batchOverrideReason");
    const batchOverrideSaveBtn = document.getElementById("batchOverrideSaveBtn");
    const supplierNameInput = document.getElementById("supplierName");
    const supplierPhoneInput = document.getElementById("supplierPhone");
    const supplierGstinInput = document.getElementById("supplierGstin");
    const supplierCategoryInput = document.getElementById("supplierCategory");
    const supplierHsnInput = document.getElementById("supplierHsn");
    const supplierAddressInput = document.getElementById("supplierAddress");
    const supplierSearchInput = document.getElementById("supplierSearch");
    const supplierSaveBtn = document.getElementById("supplierSaveBtn");
    const supplierCancelBtn = document.getElementById("supplierCancelBtn");
    const supplierStatementPanel = document.getElementById("supplierStatementPanel");
    const supplierStatementTitle = document.getElementById("supplierStatementTitle");
    const supplierStatementSummary = document.getElementById("supplierStatementSummary");
    const supplierStatementTable = document.getElementById("supplierStatementTable");
    let SCANNER_FOCUS_LOCK = false;
    let SCANNER_SUBMIT_MODE = "enter";
    let backupLogsCache = [];
    let backupCurrentPage = 1;
    let backupPageSize = 50;
    let auditLogsCache = [];
    let auditCurrentPage = 1;
    let auditPageSize = 50;
    let allProductsCache = [];
    let categoriesCache = [];
    let customersCache = [];
    let khataAccountsCache = [];
    let khataEntriesCache = [];
    let editingProductId = null;
    let editingCustomerId = null;
    let editingSaleId = null;
    let editingSupplierId = null;
    let editingPurchaseId = null;
    let suppliersCache = [];
    let purchasesCache = [];
    let salesCache = [];
    let saleReturnsCache = [];
    let stockAdjustmentsCache = [];
    let currentCustomerHistoryData = null;
    let currentSupplierStatementData = null;
    let hardwareSettingsCache = {};
    let storeSettingsCache = {};
    let hardwareDiagnosticsCache = null;
    let purchaseCart = [];
    let purchaseReturnsCache = [];
    let batchStockCache = [];
    let batchExpiryHistoryCache = [];
    let expiryAlertsCache = [];
    let reorderSuggestionsCache = [];
    let syncQueueCache = [];
    let syncStatusCache = null;
    let batchOverrideEditingId = null;
    let activePurchaseReturnPurchaseId = null;
    let activePurchaseReturnItems = [];
    let editingSaleOriginalCustomerId = null;
    let editingSaleOriginalEarnedPoints = 0;
    let editingSaleOriginalRedeemedPoints = 0;
    const RECEIPT_PRINT_SILENT = false;
    let currentUser = null;

    discountInput.value = discount ? String(discount) : "";

    function focusBarcode() {
      if (!SCANNER_FOCUS_LOCK) return;
      const billingVisible = document.getElementById("billing").style.display !== "none";
      if (!billingVisible) return;
      barcodeInput.focus();
    }

    function isTypingTarget(target) {
      if (!target) return false;
      const tag = String(target.tagName || "").toLowerCase();
      return tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable;
    }

    function applyPaymentMode(mode) {
      if (!paymentModeInput) return;
      paymentModeInput.value = mode;
      onPaymentModeChange();
      if (mode === "cash") cashInput?.focus();
      if (mode === "upi") upiAmountInput?.focus();
      if (mode === "card") cardAmountInput?.focus();
      if (mode === "split") cashInput?.focus();
    }

    function handleGlobalShortcuts(event) {
      if (!event) return;
      const key = String(event.key || "").toLowerCase();
      const isCtrl = event.ctrlKey || event.metaKey;
      const isShift = event.shiftKey;
      const isAlt = event.altKey;
      const billingVisible = document.getElementById("billing").style.display !== "none";

      if (billingVisible && !isCtrl && !isAlt && !isShift && key === "f1") {
        event.preventDefault();
        clearCurrentSale();
        return;
      }
      if (billingVisible && !isCtrl && !isAlt && !isShift && key === "f6") {
        event.preventDefault();
        holdCurrentSale();
        return;
      }
      if (billingVisible && !isCtrl && !isAlt && !isShift && key === "f7") {
        event.preventDefault();
        showHeldSalesModal();
        return;
      }
      if (billingVisible && !isCtrl && !isAlt && !isShift && key === "f8") {
        event.preventDefault();
        reprintLastBill("thermal");
        return;
      }

      if (isCtrl && key === "f2") {
        event.preventDefault();
        showSection("dashboard");
        return;
      }
      if (isCtrl && key === "f3") {
        event.preventDefault();
        showSection("billing");
        return;
      }
      if (isCtrl && key === "f4") {
        event.preventDefault();
        showSection("products");
        return;
      }
      if (isCtrl && key === "f5") {
        event.preventDefault();
        showSection("reports");
        return;
      }
      if (isCtrl && key === "f6") {
        event.preventDefault();
        showSection("customers");
        return;
      }
      if (isCtrl && key === "f7") {
        event.preventDefault();
        showSection("purchases");
        return;
      }
      if (isCtrl && key === "f8") {
        event.preventDefault();
        showSection("stockAdjustments");
        return;
      }
      if (isCtrl && key === "f9") {
        event.preventDefault();
        showSection("admin");
        return;
      }

      if (isCtrl && key === "f") {
        if (billingVisible) {
          event.preventDefault();
          barcodeInput?.focus();
        }
        return;
      }

      if (!billingVisible) return;

      if (isCtrl && key === "enter") {
        event.preventDefault();
        completeSale();
        return;
      }

      if (isCtrl && key === "p") {
        event.preventDefault();
        if (isShift) {
          printA4Bill();
        } else {
          printThermalBill();
        }
        return;
      }

      if (isCtrl && key === "r") {
        event.preventDefault();
        if (isShift) {
          reprintLastBill("a4");
        } else {
          reprintLastBill("thermal");
        }
        return;
      }

      if (isAlt && ["1", "2", "3", "4"].includes(key)) {
        event.preventDefault();
        if (key === "1") applyPaymentMode("cash");
        if (key === "2") applyPaymentMode("upi");
        if (key === "3") applyPaymentMode("card");
        if (key === "4") applyPaymentMode("split");
        return;
      }

      if (isCtrl && key === "d") {
        event.preventDefault();
        applyDiscount();
        return;
      }

      if (isCtrl && key === "l") {
        if (!isTypingTarget(event.target)) {
          event.preventDefault();
          logoutUser();
        }
      }
    }

    function hasAccess(section) {
      if (!currentUser) return false;
      if (currentUser.role === "admin") return true;
      return section === "billing" || section === "dashboard";
    }

    function setLoginMessage(text = "") {
      loginMessage.textContent = text;
    }

    function setUserMgmtMessage(text = "") {
      userMgmtMessage.textContent = text;
      if (!text) return;
      setTimeout(() => {
        if (userMgmtMessage.textContent === text) userMgmtMessage.textContent = "";
      }, 2200);
    }

    function setPurchaseMessage(text = "") {
      purchaseMsg.textContent = text;
      if (!text) return;
      setTimeout(() => {
        if (purchaseMsg.textContent === text) purchaseMsg.textContent = "";
      }, 2200);
    }

    function setCustomerMessage(text = "") {
      if (customerMsg) {
        customerMsg.textContent = text;
        if (!text) return;
        setTimeout(() => {
          if (customerMsg.textContent === text) customerMsg.textContent = "";
        }, 2200);
      }
    }

    function setStockAdjustmentMessage(text = "") {
      stockAdjustmentMsg.textContent = text;
      if (!text) return;
      setTimeout(() => {
        if (stockAdjustmentMsg.textContent === text) stockAdjustmentMsg.textContent = "";
      }, 2200);
    }

    function esc(text) {
      return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function formatPackSize(value, unit) {
      const num = Number(value || 0);
      const unitText = String(unit || "").trim();
      if (!Number.isFinite(num) || num <= 0 || !unitText) return "";
      const pretty = Number.isInteger(num) ? String(num) : String(Number(num.toFixed(2)));
      return `${pretty} ${unitText}`;
    }

    function getDisplayQtyLabel(item) {
      const qty = Number(item?.qty || 0);
      const packValue = Number(item?.packSizeValue || 0);
      const packUnit = String(item?.packSizeUnit || "").trim();
      if (Number.isFinite(packValue) && packValue > 0 && packUnit) {
        const total = qty * packValue;
        const pretty = Number.isInteger(total) ? String(total) : String(Number(total.toFixed(2)));
        return `${pretty} ${packUnit}`;
      }
      const unitLabel = String(item?.unit || "pcs").trim();
      return unitLabel ? `${qty} ${unitLabel}` : String(qty);
    }

    function getScanStamp() {
      const userLabel = currentUser ? `${currentUser.username} (${currentUser.role})` : "system";
      return {
        scannedBy: userLabel,
        scannedAt: new Date().toLocaleString(),
      };
    }

    function getActorTag() {
      if (!currentUser) return "system";
      return `${currentUser.username} (${currentUser.role})`;
    }

    function getCurrentAppLanguage() {
      const raw = String(
        appLanguageSelect?.value || storeSettingsCache?.appLanguage || localStorage.getItem("appLanguage") || "en",
      )
        .trim()
        .toLowerCase();
      return ["en", "hi", "kn"].includes(raw) ? raw : "en";
    }

    function getVisibleSectionId() {
      const sections = [
        "dashboard",
        "billing",
        "purchases",
        "customers",
        "khata",
        "reports",
        "help",
        "products",
        "stockAdjustments",
        "admin",
      ];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.style.display !== "none") return id;
      }
      return "dashboard";
    }

    function updateWorkspaceHeader(section = "dashboard") {
      const lang = getCurrentAppLanguage();
      const i18n = APP_I18N[lang] || APP_I18N.en;
      const labels = i18n.headerSections || {};
      const fallbackLabels = APP_I18N.en.headerSections || {};
      if (headerSectionName) {
        headerSectionName.textContent =
          labels[section] ||
          fallbackLabels[section] ||
          labels.default ||
          fallbackLabels.default ||
          "Retail POS operations";
      }
      if (headerModePill) {
        headerModePill.textContent = syncStatusCache?.pendingCount ? `Sync Pending: ${syncStatusCache.pendingCount}` : "Offline Ready";
      }
    }

    function updateSidebarToggleLabel() {
      if (!toggleSidebarBtn) return;
      const hidden = document.body.classList.contains("sidebar-hidden");
      const lang = getCurrentAppLanguage();
      const i18n = APP_I18N[lang] || APP_I18N.en;
      const toggleLabels = i18n.toggleMenu || APP_I18N.en.toggleMenu;
      toggleSidebarBtn.textContent = hidden ? toggleLabels.show : toggleLabels.hide;
    }

    function toggleSidebar() {
      document.body.classList.toggle("sidebar-hidden");
      updateSidebarToggleLabel();
    }

    function applyTheme(theme, skipPersist) {
      const key = String(theme || "forest").toLowerCase();
      document.body.dataset.theme = key;
      if (themeSelect) themeSelect.value = key;
      if (!skipPersist) localStorage.setItem("theme", key);
    }

    function applyBackground(style, skipPersist) {
      const key = String(style || "classic").toLowerCase();
      if (key === "classic") {
        document.body.removeAttribute("data-bg");
      } else {
        document.body.dataset.bg = key;
      }
      if (bgSelect) bgSelect.value = key;
      if (!skipPersist) localStorage.setItem("bgStyle", key);
    }

    function switchHelpLanguage(lang) {
      const key = String(lang || "en").toLowerCase();
      const langPanels = document.querySelectorAll(".lang-panel");
      const tabs = document.querySelectorAll(".lang-tab");
      langPanels.forEach((panel) => panel.classList.remove("active"));
      tabs.forEach((tab) => tab.classList.remove("active"));
      const idMap = { en: "helpLangEn", hi: "helpLangHi", kn: "helpLangKn" };
      const targetPanel = document.getElementById(idMap[key] || "helpLangEn");
      const targetTab = document.querySelector(`.lang-tab[data-lang='${key}']`);
      if (targetPanel) targetPanel.classList.add("active");
      if (targetTab) targetTab.classList.add("active");
    }

    function applyRoleUI() {
      if (!currentUser) {
        activeUserLabel.textContent = "Not logged in";
        if (activeUserAvatar) activeUserAvatar.textContent = "--";
        if (activeUserEmail) activeUserEmail.textContent = "";
        if (sidebarUserInitials) sidebarUserInitials.textContent = "BS";
        if (sidebarUserName) sidebarUserName.textContent = "GSM Super Market";
        if (sidebarUserRole) sidebarUserRole.textContent = "Billing POS";
        if (headerUserPill) headerUserPill.textContent = "No active user";
        if (billingUserPill) billingUserPill.textContent = "Cashier";
        [menuDashboard, menuBilling, menuPurchases, menuKhata, menuReports, menuHelp, menuProducts, menuStockAdjustments, menuAdmin]
          .forEach((btn) => btn && btn.classList.remove("is-active"));
        menuDashboard.style.display = "none";
        menuBilling.style.display = "";
        menuPurchases.style.display = "none";
        if (menuCustomers) menuCustomers.style.display = "none";
        menuKhata.style.display = "none";
        menuReports.style.display = "none";
        if (menuAdvancedReports) menuAdvancedReports.style.display = "none";
        menuHelp.style.display = "none";
        menuProducts.style.display = "none";
        menuStockAdjustments.style.display = "none";
        menuAdmin.style.display = "none";
        userMgmtPanel.style.display = "none";
        return;
      }
      const roleText = currentUser.role === "admin" ? "Admin" : "Cashier";
      activeUserLabel.textContent = `${currentUser.username} (${roleText})`;
      const initials = String(currentUser.username || "AD")
        .trim()
        .slice(0, 2)
        .toUpperCase();
      if (activeUserAvatar) activeUserAvatar.textContent = initials || "AD";
      if (activeUserEmail) activeUserEmail.textContent = `${currentUser.username}@billswift.com`;
      if (sidebarUserInitials) sidebarUserInitials.textContent = initials || "AD";
      if (sidebarUserName) sidebarUserName.textContent = currentUser.username;
      if (sidebarUserRole) sidebarUserRole.textContent = roleText;
      if (headerUserPill) headerUserPill.textContent = `${currentUser.username} | ${roleText}`;
      if (billingUserPill) billingUserPill.textContent = `${currentUser.username}`;
      menuDashboard.style.display = "";
      menuBilling.style.display = "";
      menuPurchases.style.display = currentUser.role === "admin" ? "" : "none";
      if (menuCustomers) menuCustomers.style.display = currentUser.role === "admin" ? "" : "none";
      menuKhata.style.display = currentUser.role === "admin" ? "" : "none";
      menuReports.style.display = currentUser.role === "admin" ? "" : "none";
      if (menuAdvancedReports) menuAdvancedReports.style.display = currentUser.role === "admin" ? "" : "none";
      menuHelp.style.display = "";
      menuProducts.style.display = currentUser.role === "admin" ? "" : "none";
      menuStockAdjustments.style.display = "none";
      menuAdmin.style.display = currentUser.role === "admin" ? "" : "none";
      userMgmtPanel.style.display = currentUser.role === "admin" ? "" : "none";
    }

    function openAppForUser(user) {
      currentUser = user;
      setLoginMessage("");
      loginScreen.style.display = "none";
      appShell.style.display = "flex";
      applyRoleUI();
      void loadStoreSettings();
      void loadHardwareSettings();
      void loadSyncCenter();
      showSection("dashboard");
    }

    function logoutUser() {
      currentUser = null;
      appShell.style.display = "none";
      loginScreen.style.display = "flex";
      applyRoleUI();
      loginPassword.value = "";
      setLoginMessage("");
      storeSettingsCache = {};
      hardwareSettingsCache = {};
      if (window.api.closeCustomerDisplay) {
        void window.api.closeCustomerDisplay();
      }
      if (window.api.closeMobileCompanion) {
        void window.api.closeMobileCompanion();
      }
      setTimeout(() => loginUsername.focus(), 0);
    }

    let currentFontSizePercent = 100;

    function setAppFontSize(percent) {
      currentFontSizePercent = Number(percent || 100);
      document.documentElement.style.fontSize = `${currentFontSizePercent}%`;
      localStorage.setItem("app_font_size_percent", String(currentFontSizePercent));
    }

    function adjustAppFontSize(delta) {
      let newPercent = currentFontSizePercent + delta;
      if (newPercent < 70) newPercent = 70;
      if (newPercent > 150) newPercent = 150;
      setAppFontSize(newPercent);
    }

    // Initialize font size on load
    try {
      const savedFontSize = localStorage.getItem("app_font_size_percent");
      if (savedFontSize) {
        setAppFontSize(Number(savedFontSize));
      } else {
        setAppFontSize(100);
      }
    } catch (_err) {}

    let setupComplete = true;
    const USERNAME_PATTERN = /^[a-z0-9._-]{3,30}$/i;

    function normalizeUsername(value) {
      return String(value || "").trim().toLowerCase();
    }

    function isValidUsername(value) {
      return USERNAME_PATTERN.test(String(value || ""));
    }

    function isValidPassword(value) {
      const text = String(value || "");
      return text.length >= 4 && text.length <= 50;
    }

    function updateSetupUI(isComplete) {
      const loginSection = document.getElementById("loginSection");
      const setupSection = document.getElementById("setupSection");
      if (loginSection) loginSection.style.display = isComplete ? "block" : "none";
      if (setupSection) setupSection.style.display = isComplete ? "none" : "block";
      if (!isComplete) {
        setLoginMessage("");
      }
    }

    async function initSetupFlow() {
      if (!window.api || !window.api.getSetupStatus) {
        updateSetupUI(true);
        return;
      }
      try {
        setupComplete = await window.api.getSetupStatus();
      } catch (_err) {
        setupComplete = true;
      }
      updateSetupUI(Boolean(setupComplete));
    }

    function toggleDefaultCreds() {
      const hint = document.getElementById("defaultCredsHint");
      if (hint) hint.style.display = hint.style.display === "none" ? "block" : "none";
    }

    async function loginUser() {
      const username = String(loginUsername.value || "").trim();
      const password = String(loginPassword.value || "").trim();
      if (!username || !password) {
        setLoginMessage("Enter username and password.");
        return;
      }
      if (!isValidUsername(username)) {
        setLoginMessage("Username must be 3-30 letters/numbers (._- allowed).");
        return;
      }
      if (!setupComplete) {
        setLoginMessage("Complete first-time setup before login.");
        return;
      }

      try {
        if (!window.api || !window.api.login) {
          setLoginMessage("Login service not ready. Restart the app.");
          return;
        }
        const user = await window.api.login(username, password);
        openAppForUser(user);
      } catch (err) {
        setLoginMessage(err?.message || "Login failed.");
      }
    }

    async function createLoginUser() {
      const username = normalizeUsername(document.getElementById("createUsername")?.value || "");
      const password = String(document.getElementById("createUserPassword")?.value || "").trim();
      const confirmPassword = String(
        document.getElementById("createUserPasswordConfirm")?.value || "",
      ).trim();
      const role = String(document.getElementById("createUserRole")?.value || "admin").trim().toLowerCase();
      const msg = document.getElementById("createUserMessage");
      if (!username) {
        if (msg) msg.textContent = "Enter a username.";
        return;
      }
      if (!isValidUsername(username)) {
        if (msg) msg.textContent = "Username must be 3-30 letters/numbers (._- allowed).";
        return;
      }
      if (!isValidPassword(password)) {
        if (msg) msg.textContent = "Password must be 4-50 characters.";
        return;
      }
      if (password !== confirmPassword) {
        if (msg) msg.textContent = "Passwords do not match.";
        return;
      }
      if (!["admin", "cashier"].includes(role)) {
        if (msg) msg.textContent = "Select a valid role.";
        return;
      }
      try {
        if (!window.api || !window.api.createUser) {
          if (msg) msg.textContent = "User service not ready. Restart the app.";
          return;
        }
        await window.api.createUser(username, password, role, "setup");
        if (window.api.setSetupComplete) {
          await window.api.setSetupComplete();
        }
        setupComplete = true;
        updateSetupUI(true);
        if (msg) msg.textContent = "User created. You can sign in now.";
        loginUsername.value = username;
        loginPassword.value = "";
        document.getElementById("createUserPassword").value = "";
        document.getElementById("createUserPasswordConfirm").value = "";
        loginUsername.focus();
        setLoginMessage("Setup complete. Please sign in.");
      } catch (err) {
        if (msg) msg.textContent = err?.message || "Unable to create user.";
      }
    }

    function openPurchaseSubPage(pageId, title) {
      document.getElementById("purchasesDashboard").style.display = "none";
      const pages = document.querySelectorAll(".purchases-subpage");
      pages.forEach(p => p.style.display = "none");
      
      const target = document.getElementById(pageId);
      if (target) {
        target.style.display = "block";
      }
      
      document.getElementById("purchaseSubPageTitle").innerText = title || "Purchase Tools";
      document.getElementById("purchaseSubPageHeader").style.display = "flex";
    }

    function closePurchaseSubPage() {
      const pages = document.querySelectorAll(".purchases-subpage");
      pages.forEach(p => p.style.display = "none");
      document.getElementById("purchaseSubPageHeader").style.display = "none";
      document.getElementById("purchasesDashboard").style.display = "block";
    }

    function showSection(section) {
      if (section === "stockAdjustments") {
        section = "products";
      }
      if (!hasAccess(section)) {
        alert("Access denied for current role.");
        return;
      }
      document.body.classList.toggle("billing-active", section === "billing");
      document.getElementById("dashboard").style.display = "none";
      document.getElementById("billing").style.display = "none";
      document.getElementById("purchases").style.display = "none";
      const custElem = document.getElementById("customers");
      if (custElem) custElem.style.display = "none";
      document.getElementById("khata").style.display = "none";
      document.getElementById("products").style.display = "none";
      document.getElementById("reports").style.display = "none";
      const advRep = document.getElementById("advancedReports");
      if (advRep) advRep.style.display = "none";
      document.getElementById("help").style.display = "none";
      document.getElementById("stockAdjustments").style.display = "none";
      document.getElementById("admin").style.display = "none";
      const targetElem = document.getElementById(section);
      if (targetElem) targetElem.style.display = "block";
      if (section === "products") {
        document.getElementById("stockAdjustments").style.display = "block";
      }
      const menuMap = {
        dashboard: menuDashboard,
        billing: menuBilling,
        purchases: menuPurchases,
        customers: menuCustomers,
        khata: menuKhata,
        reports: menuReports,
        advancedReports: menuAdvancedReports,
        help: menuHelp,
        products: menuProducts,
        stockAdjustments: menuStockAdjustments,
        admin: menuAdmin,
      };
      Object.values(menuMap).forEach((btn) => btn && btn.classList.remove("is-active"));
      if (menuMap[section]) menuMap[section].classList.add("is-active");
      updateWorkspaceHeader(section);

      if (section === "dashboard") {
        loadDashboard();
        void syncMobileCompanion();
      }
      if (section === "purchases") {
        loadPurchaseScreen();
      }
      if (section === "products") {
        loadCategories();
        loadProducts();
        loadStockAdjustmentsScreen();
      }
      if (section === "customers") {
        loadCustomers();
      }
      if (section === "khata") {
        loadKhataAccounts();
      }
      if (section === "reports") {
        loadSales();
      }
      if (section === "stockAdjustments") {
        loadStockAdjustmentsScreen();
      }
        if (section === "admin") {
          showAdminTab("security");
          loadStoreSettings();
          loadHardwareSettings();
          loadHardwareDiagnostics();
        loadSyncCenter();
        loadBackupStatus();
        loadBackupFiles();
        loadBackupLogs();
        loadAuditLogs();
        if (currentUser && currentUser.role === "admin") loadUsers();
      }
      if (section === "billing") {
        void refreshBillingCustomers();
        void loadProducts(false).then(renderQuickAddProducts);
        void syncCustomerDisplay(Boolean(hardwareSettingsCache.customerDisplayAutoOpen));
        void syncMobileCompanion();
        setTimeout(() => { if (barcodeInput) barcodeInput.focus(); }, 0);
      }
    }

    function showMessage(text, isProductMsg = false) {
      const el = isProductMsg ? productMsg : msg;
      el.textContent = text;
      setTimeout(() => { el.textContent = ""; }, 1800);
    }

    function showReportMessage(text) {
      const inAdminSection = document.getElementById("admin").style.display !== "none";
      const targetEl = inAdminSection ? adminMsg : reportMsg;
      targetEl.textContent = text;
      setTimeout(() => {
        if (targetEl.textContent === text) targetEl.textContent = "";
      }, 2200);
    }

    function setDashboardMessage(text = "") {
      dashboardMsg.textContent = text;
      if (!text) return;
      setTimeout(() => {
        if (dashboardMsg.textContent === text) dashboardMsg.textContent = "";
      }, 2200);
    }

    function setBillingHint(text = "") {
      if (!billingHint) return;
      billingHint.textContent = text;
    }

    function renderQuickAddProducts() {
      if (!quickAddGrid) return;
      const visible = allProductsCache.filter((p) => Number(p.is_archived || p.isArchived || 0) === 0).slice(0, 6);
      if (!visible.length) {
        quickAddGrid.innerHTML = `<div class="muted">No products available for quick add.</div>`;
        return;
      }
      quickAddGrid.innerHTML = visible
        .map((p) => {
          return `
            <button type="button" class="quick-add-item" onclick="addProductToCartById(${p.id})">
              <div class="qa-name">${esc(p.name)}</div>
              <div class="qa-price">₹${Number(p.price || 0).toFixed(2)}</div>
            </button>
          `;
        })
        .join("");
    }

    function addProductToCartById(id) {
      const product = allProductsCache.find((p) => Number(p.id) === Number(id));
      if (!product) return;
      addToCart(product);
      setTimeout(() => focusBarcode(), 0);
    }

    function getBatchMarkdownPrice(price, markdownPercent) {
      const base = Number(price || 0);
      const percent = Math.max(0, Number(markdownPercent || 0));
      return Math.max(0, Number((base * (100 - percent) / 100).toFixed(2)));
    }

    async function loadProductBatches(productId, includeExpired = false, force = false) {
      const key = `${productId}:${includeExpired ? "all" : "valid"}`;
      if (!force && Array.isArray(productBatchesCache[key])) {
        return productBatchesCache[key];
      }
      if (!window.api.getProductBatches) return [];
      const rows = await window.api.getProductBatches(productId, includeExpired);
      productBatchesCache[key] = Array.isArray(rows) ? rows : [];
      return productBatchesCache[key];
    }

    function getCartBatchQty(productId, batchId, excludeLineId = null) {
      return cart
        .filter(
          (item) =>
            Number(item.id) === Number(productId) &&
            Number(item.preferredBatchId || 0) === Number(batchId || 0) &&
            (excludeLineId === null || Number(item.lineId) !== Number(excludeLineId)),
        )
        .reduce((sum, item) => sum + Number(item.qty || 0), 0);
    }

    function buildCartLineFromBatch(product, batch, qty = 1) {
      const markdownPercent = Number(batch?.markdownPercent || 0);
      const baseOriginalPrice = Number(product.price);
      const batchPrice = getBatchMarkdownPrice(baseOriginalPrice, markdownPercent);
      return {
        lineId: nextCartLineId++,
        id: Number(product.id),
        name: String(product.name || ""),
        price: batchPrice,
        originalPrice: batchPrice,
        discount: 0,
        unit: String(product.unit || "pcs"),
        packSizeValue: Number(product.pack_size_value ?? product.packSizeValue ?? 0),
        packSizeUnit: String(product.pack_size_unit ?? product.packSizeUnit ?? ""),
        qty: Number(qty || 1),
        gstPercent: Number(product.gst_percent ?? product.gstPercent ?? 0),
        hsnCode: String(product.hsn_code ?? product.hsnCode ?? ""),
        preferredBatchId: batch ? Number(batch.id) : null,
        batchNo: String(batch?.batchNo || ""),
        expiryDate: String(batch?.expiryDate || ""),
        markdownPercent,
        hasBatchTracking: Boolean(product.hasBatchTracking),
        batchAvailableQty: Number(batch?.availableQty || 0),
        costPrice: Number(batch?.costPrice || product.cost_price || product.costPrice || 0),
      };
    }

    function cleanIpcError(err, fallbackText) {
      const raw = String((err && err.message) || err || fallbackText || "Operation failed");
      return raw
        .replace("Error invoking remote method 'delete-sale': Error: ", "")
        .replace("Error invoking remote method 'refund-sale': Error: ", "")
        .replace("Error invoking remote method 'return-purchase': Error: ", "")
        .replace("Error invoking remote method 'update-batch-expiry': Error: ", "")
        .replace("Error invoking remote method 'reverse-stock-adjustment': Error: ", "")
        .replace("Error invoking remote method 'update-admin-pin': Error: ", "")
        .replace("Error invoking remote method 'restore-from-backup': Error: ", "");
    }

    function getEffectiveCustomerLoyaltyPoints(customer) {
      if (!customer) return 0;
      let points = Math.max(0, Number(customer.loyaltyPoints || 0));
      if (
        Number.isFinite(Number(editingSaleId)) &&
        Number(editingSaleId) > 0 &&
        Number(editingSaleOriginalCustomerId) === Number(customer.id)
      ) {
        points += Math.max(0, Number(editingSaleOriginalRedeemedPoints || 0));
        points -= Math.max(0, Number(editingSaleOriginalEarnedPoints || 0));
      }
      return Math.max(0, Math.floor(points));
    }

    function getCurrentRedeemAmount() {
      const subtotal = Number(totalText.textContent || 0);
      const afterDiscount = Math.max(0, subtotal - discount);
      return Math.min(Math.max(0, loyaltyRedeemedPoints), afterDiscount);
    }

    function syncLoyaltyState() {
      const customer = getSelectedCustomer();
      const availablePoints = getEffectiveCustomerLoyaltyPoints(customer);
      const maxRedeemAmount = Math.max(0, Number(totalText.textContent || 0) - discount);
      loyaltyRedeemedPoints = Math.min(loyaltyRedeemedPoints, availablePoints, Math.floor(maxRedeemAmount));
      loyaltyAvailableInput.value = String(availablePoints);
      const label = document.getElementById("loyaltyAvailableLabel");
      if (label) label.textContent = String(availablePoints);
      loyaltyRedeemInput.max = String(Math.min(availablePoints, Math.floor(maxRedeemAmount)));
      loyaltyRedeemInput.value = loyaltyRedeemedPoints ? String(loyaltyRedeemedPoints) : "";
      loyaltyRedeemAmountText.textContent = getCurrentRedeemAmount().toFixed(2);
      loyaltyRedeemHint.textContent = customer
        ? `Available points: ${availablePoints} | 1 point = Rs. 1`
        : "Select customer to redeem points. 1 point = Rs. 1";
    }

    function setBackupStatus(text) {
      backupStatusEl.textContent = text;
    }

    function setHardwareMessage(text = "") {
      hardwareMessage.textContent = text;
      if (!text) return;
      setTimeout(() => {
        if (hardwareMessage.textContent === text) hardwareMessage.textContent = "";
      }, 2200);
    }

    function showAdminTab(tabName = "security") {
      const panels = document.querySelectorAll("#admin [data-admin-panel]");
      const tabButtons = document.querySelectorAll("#admin [data-admin-tab]");
      const adminGrid = document.querySelector("#admin .admin-grid");
      const detailPage = document.getElementById("adminDetailPage");
      const safeTab = String(tabName || "security");

      if (detailPage) detailPage.style.display = "none";
      panels.forEach((panel) => {
        panel.hidden = panel.getAttribute("data-admin-panel") !== safeTab;
      });
      tabButtons.forEach((button) => {
        button.classList.toggle("is-active", button.getAttribute("data-admin-tab") === safeTab);
      });

      if (adminGrid) {
        const hasActiveGridPanel = Boolean(adminGrid.querySelector(`[data-admin-panel="${safeTab}"]`));
        adminGrid.hidden = !hasActiveGridPanel;
      }
    }

    function setAdminOverviewVisible(isVisible) {
      const adminBody = document.getElementById("adminBody");
      const detailPage = document.getElementById("adminDetailPage");
      if (!adminBody || !detailPage) return;

      Array.from(adminBody.children).forEach((child) => {
        if (child.id === "adminDetailPage") return;
        child.style.display = isVisible ? "" : "none";
      });

      detailPage.style.display = isVisible ? "none" : "";
    }

    function closeAdminDetail(targetId = "") {
      setAdminOverviewVisible(true);

      if (!targetId) return;
      setTimeout(() => {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        if (typeof target.focus === "function") target.focus();
      }, 80);
    }

    function openAdminDetail(type) {
      const detailPage = document.getElementById("adminDetailPage");
      const iconEl = document.getElementById("adminDetailIcon");
      const titleEl = document.getElementById("adminDetailTitle");
      const contentEl = document.getElementById("adminDetailContent");
      if (!detailPage || !iconEl || !titleEl || !contentEl) return;

      const pages = {
        security: {
          icon: "SE",
          title: "Security",
          html: `
            <div class="admin-list">
              <div class="admin-list-row">
                <span>Admin PIN and delete/restore protection</span>
                <button type="button" onclick="closeAdminDetail('adminPin')">Open PIN Settings</button>
              </div>
              <div class="admin-list-row">
                <span>User accounts and role access</span>
                <button type="button" onclick="closeAdminDetail('userMgmtPanel')">Open User Management</button>
              </div>
              <div class="admin-list-row">
                <span>Audit trail for important activity</span>
                <button type="button" onclick="closeAdminDetail('auditLogsTable')">Open Audit Logs</button>
              </div>
            </div>
          `,
        },
        notifications: {
          icon: "NT",
          title: "Notifications",
          html: `
            <div class="admin-list">
              <div class="admin-list-row">
                <span>Customer display and hardware notification setup</span>
                <button type="button" onclick="closeAdminDetail('hardwarePanel')">Open Hardware Settings</button>
              </div>
              <div class="admin-list-row">
                <span>Low stock and system alert settings</span>
                <button type="button" onclick="showSection('products')">Open Products</button>
              </div>
              <div class="admin-list-row">
                <span>Reports and daily operator alerts</span>
                <button type="button" onclick="showSection('reports')">Open Reports</button>
              </div>
            </div>
          `,
        },
        backup: {
          icon: "BK",
          title: "Backup",
          html: `
            <div class="admin-list">
              <div class="admin-list-row">
                <span>Create a manual database backup now</span>
                <button type="button" onclick="createBackupNow()">Create Backup</button>
              </div>
              <div class="admin-list-row">
                <span>Backup status and restore controls</span>
                <button type="button" onclick="closeAdminDetail('backupStatus')">Open Backup Area</button>
              </div>
              <div class="admin-list-row">
                <span>Backup history and exported backup logs</span>
                <button type="button" onclick="closeAdminDetail('backupLogsTable')">Open Backup History</button>
              </div>
            </div>
          `,
        },
        advanced: {
          icon: "AD",
          title: "Advanced",
          html: `
            <div class="admin-list">
              <div class="admin-list-row">
                <span>Hardware diagnostics, displays and printers</span>
                <button type="button" onclick="closeAdminDetail('hardwareDisplaysTable')">Open Diagnostics</button>
              </div>
              <div class="admin-list-row">
                <span>Sync center and pending offline work</span>
                <button type="button" onclick="closeAdminDetail('syncQueueTable')">Open Sync Center</button>
              </div>
              <div class="admin-list-row">
                <span>Audit logs and system activity records</span>
                <button type="button" onclick="closeAdminDetail('auditLogsTable')">Open Audit Logs</button>
              </div>
            </div>
          `,
        },
      };

      const page = pages[type] || pages.security;
      iconEl.textContent = page.icon;
      titleEl.textContent = page.title;
      contentEl.innerHTML = page.html;
      setAdminOverviewVisible(false);
      detailPage.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function getDefaultPrintMode() {
      return String(hardwareSettingsCache.defaultPrintMode || "thermal").toLowerCase() === "a4" ? "a4" : "thermal";
    }

    function getStoreProfile() {
      return {
        storeName: String(storeSettingsCache.storeName || "GSM SUPER MARKET").trim() || "GSM SUPER MARKET",
        storeAddress: String(storeSettingsCache.storeAddress || "").trim(),
        storePhone: String(storeSettingsCache.storePhone || "").trim(),
        storeGstin: String(storeSettingsCache.storeGstin || "").trim(),
        receiptFooter: String(storeSettingsCache.receiptFooter || "Thank you. Visit again.").trim() || "Thank you. Visit again.",
        logoPath: String(storeSettingsCache.logoPath || "").trim(),
      };
    }

    const APP_I18N = {
      en: {
        headerKicker: "Retail Control Desk",
        menuTitle: "Main Menu",
        toggleMenu: {
          show: "Show Menu",
          hide: "Hide Menu",
        },
        headerSections: {
          khata: "खाता ग्राहकों का क्रेडिट और बकाया",
          dashboard: "Counter overview and operations",
          billing: "Live checkout, payment capture and invoice printing",
          purchases: "Supplier purchases, batches and inward stock",
          customers: "Customer profiles, loyalty and history",
          khata: "Credit (khata) accounts and outstanding balance",
          reports: "Sales, tax, profit and refund analysis",
          help: "Quick operator guide and daily workflows",
          products: "Catalog, pricing, barcode and stock master",
          stockAdjustments: "Manual stock correction and reversal control",
          admin: "System controls, security, hardware and settings",
          default: "Retail POS operations",
        },
        menu: {
          khata: "खाता",
          dashboard: "Dashboard",
          billing: "Billing",
          purchases: "Purchases",
          customers: "Customers",
          khata: "Khata",
          reports: "Reports",
          help: "How To Use",
          products: "Products",
          stockAdjustments: "Stock Adjustments",
          admin: "Admin",
          logout: "Logout",
        },
        sections: {
          khata: "खाता लेजर",
          dashboard: "Dashboard",
          billing: "Billing Screen",
          purchases: "Purchase Management",
          customers: "Customer Management",
          khata: "Khata Ledger",
          reports: "Sales Reports",
          products: "Product Management",
          stockAdjustments: "Stock Adjustments",
          admin: "Admin Panel",
          help: "How To Use This POS",
        },
        subtitles: {
          khata: "क्रेडिट, बकाया और भुगतान का रिकॉर्ड.",
          dashboard: "Daily sales, inventory pressure and owner summary in one place.",
          billing: "Fast barcode billing, quick payment capture and print-ready checkout.",
          purchases: "Suppliers, purchase invoices, returns and batches.",
          customers: "Profiles, loyalty points and purchase history.",
          khata: "Credit customers, dues and payment history.",
          reports: "Sales, GST, profit and refund analysis.",
          products: "Master product list, pricing, GST and barcode.",
          stockAdjustments: "Manual stock changes with audit trail.",
          admin: "Security, users, hardware, backups and system health.",
          help: "Fast steps for billing, inventory and reports.",
        },
      },
      hi: {
        toggleMenu: {
          show: "मेनू दिखाएँ",
          hide: "मेनू छिपाएँ",
        },
        headerSections: {
          dashboard: "काउंटर ओवरव्यू और दैनिक ऑपरेशन",
          billing: "लाइव चेकआउट, पेमेंट और बिल प्रिंट",
          purchases: "सप्लायर खरीद, बैचेस और स्टॉक इनवर्ड",
          customers: "ग्राहक प्रोफाइल, लॉयल्टी और हिस्ट्री",
          reports: "सेल्स, GST, प्रॉफिट रिपोर्ट",
          help: "तेज़ ऑपरेटर गाइड",
          products: "कैटलॉग, प्राइस, GST और बारकोड",
          stockAdjustments: "मैनुअल स्टॉक सुधार",
          admin: "सिस्टम कंट्रोल्स, सिक्योरिटी",
          default: "रिटेल POS ऑपरेशन",
        },
        headerKicker: "रिटेल कंट्रोल डेस्क",
        menuTitle: "मुख्य मेनू",
        menu: {
          dashboard: "डैशबोर्ड",
          billing: "बिलिंग",
          purchases: "खरीद",
          customers: "ग्राहक",
          reports: "रिपोर्ट्स",
          help: "कैसे उपयोग करें",
          products: "प्रोडक्ट्स",
          stockAdjustments: "स्टॉक समायोजन",
          admin: "एडमिन",
          logout: "लॉगआउट",
        },
        sections: {
          dashboard: "डैशबोर्ड",
          billing: "बिलिंग स्क्रीन",
          purchases: "खरीद प्रबंधन",
          customers: "ग्राहक प्रबंधन",
          reports: "सेल्स रिपोर्ट",
          products: "प्रोडक्ट प्रबंधन",
          stockAdjustments: "स्टॉक समायोजन",
          admin: "एडमिन पैनल",
          help: "सॉफ्टवेयर कैसे उपयोग करें",
        },
        subtitles: {
          dashboard: "आज की बिक्री और स्टॉक का सारांश.",
          billing: "तेज़ बारकोड बिलिंग और पेमेंट.",
          purchases: "सप्लायर, खरीद और रिटर्न.",
          customers: "प्रोफ़ाइल, लॉयल्टी और हिस्ट्री.",
          reports: "सेल्स, GST और प्रॉफिट रिपोर्ट.",
          products: "कैटलॉग, GST और बारकोड.",
          stockAdjustments: "मैनुअल स्टॉक बदलाव.",
          admin: "सुरक्षा, यूज़र और बैकअप सेटिंग्स.",
          help: "बिलिंग और रिपोर्ट के तेज़ स्टेप्स.",
        },
      },
      kn: {
        toggleMenu: {
          show: "ಮೆನು ತೋರಿಸಿ",
          hide: "ಮೆನು ಮರೆಮಾಡಿ",
        },
        headerSections: {
          dashboard: "ಕೌಂಟರ್ ಅವಲೋಕನ ಮತ್ತು ದಿನನಿತ್ಯದ ಕಾರ್ಯಗಳು",
          billing: "ಲೈವ್ ಚೆಕ್ಔಟ್, ಪಾವತಿ ಮತ್ತು ಬಿಲ್ ಪ್ರಿಂಟ್",
          purchases: "ಸಪ್ಲೈಯರ್ ಖರೀದಿ, ಬ್ಯಾಚ್ ಮತ್ತು ಸ್ಟಾಕ್",
          customers: "ಗ್ರಾಹಕ ಪ್ರೊಫೈಲ್, ಲಾಯಲ್ಟಿ ಮತ್ತು ಇತಿಹಾಸ",
          reports: "ಮಾರಾಟ, GST, ಲಾಭ ವರದಿ",
          help: "ಶೀಘ್ರ ಬಳಕೆ ಮಾರ್ಗದರ್ಶಿ",
          products: "ಕ್ಯಾಟಲಾಗ್, ಬೆಲೆ, GST ಮತ್ತು ಬಾರ್ಕೋಡ್",
          stockAdjustments: "ಮ್ಯಾನುಯಲ್ ಸ್ಟಾಕ್ ಸರಿಹೊಂದಿಕೆ",
          admin: "ಸಿಸ್ಟಮ್ ಕಂಟ್ರೋಲ್ಸ್, ಸುರಕ್ಷತೆ",
          default: "ರಿಟೇಲ್ POS ಕಾರ್ಯ",
        },
        headerKicker: "ರಿಟೇಲ್ ಕಂಟ್ರೋಲ್ ಡೆಸ್ಕ್",
        menuTitle: "ಮುಖ್ಯ ಮೆನು",
        menu: {
          dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
          billing: "ಬಿಲ್ಲಿಂಗ್",
          purchases: "ಖರೀದಿ",
          customers: "ಗ್ರಾಹಕರು",
          reports: "ವರದಿಗಳು",
          help: "ಬಳಕೆ ಹೇಗೆ",
          products: "ಉತ್ಪನ್ನಗಳು",
          stockAdjustments: "ಸ್ಟಾಕ್ ಸಮಾಯೋಜನೆ",
          admin: "ಆಡ್ಮಿನ್",
          logout: "ಲಾಗ್‌ಔಟ್",
        },
        sections: {
          dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
          billing: "ಬಿಲ್ಲಿಂಗ್ ಸ್ಕ್ರೀನ್",
          purchases: "ಖರೀದಿ ನಿರ್ವಹಣೆ",
          customers: "ಗ್ರಾಹಕ ನಿರ್ವಹಣೆ",
          reports: "ಮಾರಾಟ ವರದಿಗಳು",
          products: "ಉತ್ಪನ್ನ ನಿರ್ವಹಣೆ",
          stockAdjustments: "ಸ್ಟಾಕ್ ಸಮಾಯೋಜನೆ",
          admin: "ಆಡ್ಮಿನ್ ಪ್ಯಾನೆಲ್",
          help: "ಈ POS ಅನ್ನು ಹೇಗೆ ಬಳಸುವುದು",
        },
        subtitles: {
          dashboard: "ದೈನಂದಿನ ಮಾರಾಟ ಮತ್ತು ಸ್ಟಾಕ್ ಸಾರಾಂಶ.",
          billing: "ವೇಗದ ಬಾರ್ಕೋಡ್ ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಪಾವತಿ.",
          purchases: "ಸಪ್ಲೈಯರ್, ಖರೀದಿ ಮತ್ತು ರಿಟರ್ನ್.",
          customers: "ಪ್ರೊಫೈಲ್, ಲಾಯಲ್ಟಿ ಮತ್ತು ಇತಿಹಾಸ.",
          reports: "ಮಾರಾಟ, GST ಮತ್ತು ಲಾಭ ವರದಿ.",
          products: "ಕ್ಯಾಟಲಾಗ್, GST ಮತ್ತು ಬಾರ್ಕೋಡ್.",
          stockAdjustments: "ಮ್ಯಾನುಯಲ್ ಸ್ಟಾಕ್ ಬದಲಾವಣೆಗಳು.",
          admin: "ಭದ್ರತೆ, ಬಳಕೆದಾರರು ಮತ್ತು ಬ್ಯಾಕಪ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು.",
          help: "ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ವರದಿಗೆ ಶೀಘ್ರ ಹಂತಗಳು.",
        },
      },
    };

    function applyAppLanguage(lang) {
      const key = String(lang || "en").toLowerCase();
      const i18n = APP_I18N[key] || APP_I18N.en;
      const fallback = APP_I18N.en;
      const menu = i18n.menu || {};
      const sections = i18n.sections || {};
      const subtitles = i18n.subtitles || {};
      const menuTitle = document.getElementById("menuTitle");
      const dashboardTitle = document.getElementById("dashboardTitle");
      const billingTitle = document.getElementById("billingTitle");
      const purchasesTitle = document.getElementById("purchasesTitle");
      const customersTitle = document.getElementById("customersTitle");
      const khataTitle = document.getElementById("khataTitle");
      const reportsTitle = document.getElementById("reportsTitle");
      const productsTitle = document.getElementById("productsTitle");
      const stockTitle = document.getElementById("stockAdjustmentsTitle");
      const adminTitle = document.getElementById("adminTitle");
      const helpTitle = document.getElementById("helpTitle");
      const dashboardSub = document.getElementById("dashboardSubtitle");
      const billingSub = document.getElementById("billingSubtitle");
      const purchasesSub = document.getElementById("purchasesSubtitle");
      const customersSub = document.getElementById("customersSubtitle");
      const khataSub = document.getElementById("khataSubtitle");
      const reportsSub = document.getElementById("reportsSubtitle");
      const productsSub = document.getElementById("productsSubtitle");
      const stockSub = document.getElementById("stockAdjustmentsSubtitle");
      const adminSub = document.getElementById("adminSubtitle");
      const helpSub = document.getElementById("helpSubtitle");
      const headerKicker = document.getElementById("headerKicker");

      if (menuTitle) menuTitle.textContent = i18n.menuTitle;
      if (headerKicker) headerKicker.textContent = i18n.headerKicker;

      if (menuDashboard) menuDashboard.textContent = menu.dashboard || fallback.menu.dashboard;
      if (menuBilling) menuBilling.textContent = menu.billing || fallback.menu.billing;
      if (menuPurchases) menuPurchases.textContent = menu.purchases || fallback.menu.purchases;
      if (menuCustomers) menuCustomers.textContent = menu.customers || fallback.menu.customers;
      if (menuKhata) menuKhata.textContent = menu.khata || fallback.menu.khata || "Khata";
      if (menuReports) menuReports.textContent = menu.reports || fallback.menu.reports;
      if (menuHelp) menuHelp.textContent = menu.help || fallback.menu.help;
      if (menuProducts) menuProducts.textContent = menu.products || fallback.menu.products;
      if (menuStockAdjustments) menuStockAdjustments.textContent = menu.stockAdjustments || fallback.menu.stockAdjustments;
      if (menuAdmin) menuAdmin.textContent = menu.admin || fallback.menu.admin;
      if (logoutBtn) logoutBtn.textContent = menu.logout || fallback.menu.logout;

      if (dashboardTitle) dashboardTitle.textContent = sections.dashboard || fallback.sections.dashboard;
      if (billingTitle) billingTitle.textContent = sections.billing || fallback.sections.billing;
      if (purchasesTitle) purchasesTitle.textContent = sections.purchases || fallback.sections.purchases;
      if (customersTitle) customersTitle.textContent = sections.customers || fallback.sections.customers;
      if (khataTitle) khataTitle.textContent = sections.khata || fallback.sections.khata || "Khata Ledger";
      if (reportsTitle) reportsTitle.textContent = sections.reports || fallback.sections.reports;
      if (productsTitle) productsTitle.textContent = sections.products || fallback.sections.products;
      if (stockTitle) stockTitle.textContent = sections.stockAdjustments || fallback.sections.stockAdjustments;
      if (adminTitle) adminTitle.textContent = sections.admin || fallback.sections.admin;
      if (helpTitle) helpTitle.textContent = sections.help || fallback.sections.help;

      if (dashboardSub) dashboardSub.textContent = subtitles.dashboard || fallback.subtitles.dashboard;
      if (billingSub) billingSub.textContent = subtitles.billing || fallback.subtitles.billing;
      if (purchasesSub) purchasesSub.textContent = subtitles.purchases || fallback.subtitles.purchases;
      if (customersSub) customersSub.textContent = subtitles.customers || fallback.subtitles.customers;
      if (khataSub) khataSub.textContent = subtitles.khata || fallback.subtitles.khata || "Credit customers and payment history.";
      if (reportsSub) reportsSub.textContent = subtitles.reports || fallback.subtitles.reports;
      if (productsSub) productsSub.textContent = subtitles.products || fallback.subtitles.products;
      if (stockSub) stockSub.textContent = subtitles.stockAdjustments || fallback.subtitles.stockAdjustments;
      if (adminSub) adminSub.textContent = subtitles.admin || fallback.subtitles.admin;
      if (helpSub) helpSub.textContent = subtitles.help || fallback.subtitles.help;

      switchHelpLanguage(key);
      localStorage.setItem("appLanguage", key);
      if (appLanguageSelect) appLanguageSelect.value = key;
      updateWorkspaceHeader(getVisibleSectionId());
      updateSidebarToggleLabel();
    }

    function getCustomerDisplayPayload() {
      const total = Number(finalTotalText.textContent || 0);
      const subtotal = Number(totalText.textContent || 0);
      const itemCount = cart.reduce((sum, item) => sum + Number(item.qty || 0), 0);
      const saved = Math.max(0, subtotal - total);
      const customer = getSelectedCustomer();
      const store = getStoreProfile();
      return {
        storeName: store.storeName,
        headline: customer ? `Hello ${customer.name}` : "Welcome",
        subline: cart.length ? "Please check your bill" : "Ready for checkout",
        totalText: `Rs. ${total.toFixed(2)}`,
        itemsText: `${itemCount} item${itemCount === 1 ? "" : "s"}`,
        savingsText: saved > 0 ? `You saved Rs. ${saved.toFixed(2)}` : "",
      };
    }

    function getMobileCompanionPayload() {
      const store = getStoreProfile();
      const billingVisible = document.getElementById("billing").style.display !== "none";
      const dashboardVisible = document.getElementById("dashboard").style.display !== "none";
      if (billingVisible) {
        const total = Number(finalTotalText.textContent || 0);
        const subtotal = Number(totalText.textContent || 0);
        const itemCount = cart.reduce((sum, item) => sum + Number(item.qty || 0), 0);
        const customer = getSelectedCustomer();
        return {
          title: "BillSwift Mobile",
          storeName: store.storeName,
          headline: customer ? customer.name : "Walk-in Checkout",
          subline: cart.length ? "Live billing in progress" : "Waiting for next customer",
          primaryValue: `Rs. ${total.toFixed(2)}`,
          secondaryValue: `${itemCount} item${itemCount === 1 ? "" : "s"} | Discount Rs. ${Math.max(0, subtotal - total).toFixed(2)}`,
          chips: [
            `Mode: ${String(paymentModeInput.value || "cash").toUpperCase()}`,
            customer ? `Phone: ${customer.phone || "-"}` : "Customer: Walk-in",
            cart.length ? `Top Item: ${cart[0].name}` : "Cart empty",
          ],
        };
      }

      if (dashboardVisible) {
        return {
          title: "BillSwift Mobile",
          storeName: store.storeName,
          headline: "Today Revenue",
          subline: "Owner companion snapshot",
          primaryValue: `Rs. ${Number(document.getElementById("dashTodayRevenue").textContent || 0).toFixed(2)}`,
          secondaryValue: `${document.getElementById("dashTodayBills").textContent || 0} bills`,
          chips: [
            `Month Profit: Rs. ${Number(document.getElementById("dashMonthProfit").textContent || 0).toFixed(2)}`,
            `Customers: ${document.getElementById("dashCustomerCount").textContent || 0}`,
            `Sync Pending: ${syncStatusCache?.pendingCount || 0}`,
          ],
        };
      }

      return {
        title: "BillSwift Mobile",
        storeName: store.storeName,
        headline: "BillSwift POS",
        subline: "Companion preview connected",
        primaryValue: "Ready",
        secondaryValue: "Open Dashboard or Billing for live data",
        chips: [`Sync Pending: ${syncStatusCache?.pendingCount || 0}`],
      };
    }

    async function syncCustomerDisplay(forceShow = false) {
      if (!window.api.updateCustomerDisplay) return;
      try {
        await window.api.updateCustomerDisplay(getCustomerDisplayPayload());
        if (forceShow && window.api.openCustomerDisplay) {
          await window.api.openCustomerDisplay();
          await window.api.updateCustomerDisplay(getCustomerDisplayPayload());
        }
      } catch (_err) {}
    }

    async function syncMobileCompanion(forceShow = false) {
      if (!window.api.updateMobileCompanion) return;
      try {
        await window.api.updateMobileCompanion(getMobileCompanionPayload());
        if (forceShow && window.api.openMobileCompanion) {
          await window.api.openMobileCompanion();
          await window.api.updateMobileCompanion(getMobileCompanionPayload());
        }
      } catch (_err) {}
    }

    async function loadStoreSettings() {
      if (!window.api.getStoreSettings) return;
      try {
        const settings = await window.api.getStoreSettings();
        storeSettingsCache = settings || {};
        storeNameInput.value = String(settings.storeName || "GSM SUPER MARKET");
        storeAddressInput.value = String(settings.storeAddress || "");
        storePhoneInput.value = String(settings.storePhone || "");
        storeGstinInput.value = String(settings.storeGstin || "");
        storeFooterInput.value = String(settings.receiptFooter || "Thank you. Visit again.");
        storeLogoPathInput.value = String(settings.logoPath || "");
        const upiVpaInput = document.getElementById("storeUpiVpaInput");
        if (upiVpaInput) upiVpaInput.value = String(settings.upiVpa || "");
        if (appLanguageSelect) appLanguageSelect.value = String(settings.appLanguage || "en");
        if (legacyInvoiceStoreName) legacyInvoiceStoreName.textContent = String(settings.storeName || "GSM SUPER MARKET");
        if (headerStoreName) headerStoreName.textContent = String(settings.storeName || "GSM Super Market");
        applyAppLanguage(String(settings.appLanguage || localStorage.getItem("appLanguage") || "en"));
      } catch (err) {
        showReportMessage(err?.message || "Unable to load store settings.");
      }
    }

    async function saveStoreSettings() {
      if (!window.api.saveStoreSettings) {
        showReportMessage("Store settings API not available.");
        return;
      }
      try {
        const upiVpaInput = document.getElementById("storeUpiVpaInput");
        await window.api.saveStoreSettings({
          storeName: String(storeNameInput.value || "").trim(),
          storeAddress: String(storeAddressInput.value || "").trim(),
          storePhone: String(storePhoneInput.value || "").trim(),
          storeGstin: String(storeGstinInput.value || "").trim(),
          receiptFooter: String(storeFooterInput.value || "").trim(),
          logoPath: String(storeLogoPathInput.value || "").trim(),
          appLanguage: String(appLanguageSelect?.value || "en").trim(),
          upiVpa: String(upiVpaInput?.value || "").trim().toLowerCase(),
          performedBy: getActorTag(),
        });
        await loadStoreSettings();
        await syncCustomerDisplay();
        await syncMobileCompanion();
        showReportMessage("Store settings saved.");
      } catch (err) {
        showReportMessage(err?.message || "Unable to save store settings.");
      }
    }

    async function loadHardwareSettings() {
      if (!window.api.getHardwareSettings) return;
      try {
        const settings = await window.api.getHardwareSettings();
        hardwareSettingsCache = settings || {};
        hardwareDefaultPrintModeInput.value = String(settings.defaultPrintMode || "thermal");
        hardwareScannerSubmitModeInput.value = String(settings.scannerSubmitMode || "enter");
        hardwareScannerFocusLockInput.value = settings.scannerFocusLock ? "1" : "0";
        hardwareCustomerDisplayEnabledInput.value = settings.customerDisplayEnabled ? "1" : "0";
        hardwareCustomerDisplayAutoOpenInput.value = settings.customerDisplayAutoOpen ? "1" : "0";
        hardwareCustomerDisplayFullscreenInput.value = settings.customerDisplayFullscreen ? "1" : "0";
        hardwareCustomerDisplayXInput.value = String(settings.customerDisplayX || "");
        hardwareCustomerDisplayYInput.value = String(settings.customerDisplayY || "");
        hardwareCustomerDisplayWidthInput.value = String(settings.customerDisplayWidth || "900");
        hardwareCustomerDisplayHeightInput.value = String(settings.customerDisplayHeight || "540");
        hardwareCashDrawerCommandInput.value = String(settings.cashDrawerCommand || "");
        hardwareCashDrawerEnabledInput.value = settings.cashDrawerEnabled ? "1" : "0";
        hardwareCashDrawerOnCashSaleInput.value = settings.cashDrawerOnCashSale ? "1" : "0";
        hardwareUiFontSizeInput.value = String(settings.uiFontSize || "normal");
        applyUiFontSize(String(settings.uiFontSize || "normal"));
        SCANNER_FOCUS_LOCK = Boolean(settings.scannerFocusLock);
        SCANNER_SUBMIT_MODE = String(settings.scannerSubmitMode || "enter");
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to load hardware settings.");
      }
    }

    async function saveHardwareSettings() {
      if (!window.api.saveHardwareSettings) {
        setHardwareMessage("Hardware settings API not available.");
        return;
      }
      try {
        await window.api.saveHardwareSettings({
          defaultPrintMode: String(hardwareDefaultPrintModeInput.value || "thermal"),
          scannerSubmitMode: String(hardwareScannerSubmitModeInput.value || "enter"),
          scannerFocusLock: String(hardwareScannerFocusLockInput.value || "0") === "1",
          customerDisplayEnabled: String(hardwareCustomerDisplayEnabledInput.value || "0") === "1",
          customerDisplayAutoOpen: String(hardwareCustomerDisplayAutoOpenInput.value || "0") === "1",
          customerDisplayFullscreen: String(hardwareCustomerDisplayFullscreenInput.value || "0") === "1",
          customerDisplayX: String(hardwareCustomerDisplayXInput.value || "").trim(),
          customerDisplayY: String(hardwareCustomerDisplayYInput.value || "").trim(),
          customerDisplayWidth: String(hardwareCustomerDisplayWidthInput.value || "900").trim(),
          customerDisplayHeight: String(hardwareCustomerDisplayHeightInput.value || "540").trim(),
          cashDrawerCommand: String(hardwareCashDrawerCommandInput.value || "").trim(),
          cashDrawerEnabled: String(hardwareCashDrawerEnabledInput.value || "0") === "1",
          cashDrawerOnCashSale: String(hardwareCashDrawerOnCashSaleInput.value || "0") === "1",
          uiFontSize: String(hardwareUiFontSizeInput.value || "normal"),
          performedBy: getActorTag(),
        });
        await loadHardwareSettings();
        await loadHardwareDiagnostics();
        setHardwareMessage("Hardware settings saved.");
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to save hardware settings.");
      }
    }

    function applyUiFontSize(size) {
      const scales = {
        small:   { xs: '0.8rem',   sm: '0.9rem',   base: '1rem',    lg: '1.1rem',   xl: '1.2rem',   xl2: '1.45rem', xl3: '1.8rem',  xl4: '2.2rem'  },
        normal:  { xs: '0.875rem', sm: '1rem',     base: '1.125rem',lg: '1.25rem',  xl: '1.375rem', xl2: '1.625rem',xl3: '2rem',    xl4: '2.5rem'  },
        large:   { xs: '1rem',     sm: '1.125rem', base: '1.25rem', lg: '1.4rem',   xl: '1.55rem',  xl2: '1.8rem',  xl3: '2.25rem', xl4: '2.8rem'  },
        xlarge:  { xs: '1.1rem',   sm: '1.25rem',  base: '1.4rem',  lg: '1.55rem',  xl: '1.7rem',   xl2: '2rem',    xl3: '2.5rem',  xl4: '3.1rem'  },
        xxlarge: { xs: '1.2rem',   sm: '1.4rem',   base: '1.55rem', lg: '1.75rem',  xl: '1.9rem',   xl2: '2.25rem', xl3: '2.8rem',  xl4: '3.5rem'  },
      };
      const s = scales[size] || scales.normal;
      const root = document.documentElement.style;
      root.setProperty('--text-xs',   s.xs);
      root.setProperty('--text-sm',   s.sm);
      root.setProperty('--text-base', s.base);
      root.setProperty('--text-lg',   s.lg);
      root.setProperty('--text-xl',   s.xl);
      root.setProperty('--text-2xl',  s.xl2);
      root.setProperty('--text-3xl',  s.xl3);
      root.setProperty('--text-4xl',  s.xl4);
    }

    async function loadHardwareDiagnostics() {
      if (!window.api.getHardwareDiagnostics) return;
      try {
        const data = await window.api.getHardwareDiagnostics();
        hardwareDiagnosticsCache = data || {};
        hardwareDiagSummary.textContent =
          `App ${data.appVersion || "-"} | Electron ${data.electronVersion || "-"} | Node ${data.nodeVersion || "-"} | Backups ${Number(data.backupCount || 0)} | Customer Display ${data.customerDisplayOpen ? "Open" : "Closed"} | Mobile Companion ${data.mobileCompanionOpen ? "Open" : "Closed"}`;

        const displays = Array.isArray(data.displays) ? data.displays : [];
        hardwareDisplaysTable.innerHTML = displays.length
          ? displays
              .map(
                (display) => `
                  <tr>
                    <td>${display.id}</td>
                    <td>${esc(display.label || "-")}${display.internal ? `<div class="muted">Internal</div>` : ""}</td>
                    <td>${display.width}x${display.height} @ (${display.x}, ${display.y})</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="3">No displays detected.</td></tr>`;

        const printers = Array.isArray(data.printers) ? data.printers : [];
        hardwarePrintersTable.innerHTML = printers.length
          ? printers
              .map(
                (printer) => `
                  <tr>
                    <td>${esc(printer.displayName || printer.name || "-")}</td>
                    <td>${printer.isDefault ? "Yes" : "No"}</td>
                    <td>${esc(String(printer.status ?? "-"))}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="3">No printers detected.</td></tr>`;
      } catch (err) {
        hardwareDiagSummary.textContent = "";
        hardwareDisplaysTable.innerHTML = `<tr><td colspan="3">Unable to load displays.</td></tr>`;
        hardwarePrintersTable.innerHTML = `<tr><td colspan="3">Unable to load printers.</td></tr>`;
        setHardwareMessage(err?.message || "Unable to load diagnostics.");
      }
    }

    async function openCustomerDisplayScreen() {
      if (!window.api.openCustomerDisplay) {
        setHardwareMessage("Customer display API not available.");
        return;
      }
      try {
        await window.api.openCustomerDisplay();
        await syncCustomerDisplay();
        setHardwareMessage("Customer display opened.");
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to open customer display.");
      }
    }

    async function testCustomerDisplayScreen() {
      if (!window.api.testCustomerDisplay) {
        setHardwareMessage("Customer display API not available.");
        return;
      }
      try {
        await window.api.testCustomerDisplay();
        setHardwareMessage("Customer display test opened.");
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to test customer display.");
      }
    }

    async function closeCustomerDisplayScreen() {
      if (!window.api.closeCustomerDisplay) {
        setHardwareMessage("Customer display API not available.");
        return;
      }
      try {
        await window.api.closeCustomerDisplay();
        setHardwareMessage("Customer display closed.");
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to close customer display.");
      }
    }

    async function openMobileCompanionScreen() {
      if (!window.api.openMobileCompanion) {
        setHardwareMessage("Mobile companion API not available.");
        return;
      }
      try {
        await window.api.openMobileCompanion();
        await syncMobileCompanion();
        if (mobileCompanionSummary) {
          mobileCompanionSummary.textContent = "Mobile companion opened.";
        }
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to open mobile companion.");
      }
    }

    async function testMobileCompanionScreen() {
      if (!window.api.testMobileCompanion) {
        setHardwareMessage("Mobile companion API not available.");
        return;
      }
      try {
        await window.api.testMobileCompanion();
        if (mobileCompanionSummary) {
          mobileCompanionSummary.textContent = "Mobile companion test opened.";
        }
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to test mobile companion.");
      }
    }

    async function closeMobileCompanionScreen() {
      if (!window.api.closeMobileCompanion) {
        setHardwareMessage("Mobile companion API not available.");
        return;
      }
      try {
        await window.api.closeMobileCompanion();
        if (mobileCompanionSummary) {
          mobileCompanionSummary.textContent = "Mobile companion closed.";
        }
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to close mobile companion.");
      }
    }

    function renderSyncQueueTable() {
      if (!syncQueueTable) return;
      const rows = Array.isArray(syncQueueCache) ? syncQueueCache : [];
      syncQueueTable.innerHTML = rows.length
        ? rows
            .map(
              (row) => `
                <tr>
                  <td>${row.id}</td>
                  <td>${esc(row.entityType || "-")}</td>
                  <td>${esc(row.actionType || "-")}</td>
                  <td>${esc(row.status || "-")}</td>
                  <td>${esc(row.entityId || "-")}</td>
                  <td>${esc(row.updatedAt || row.createdAt || "-")}</td>
                  <td>${esc(row.lastError || "-")}</td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="7">No sync queue rows.</td></tr>`;
    }

    async function loadSyncCenter() {
      if (!window.api.getSyncStatus || !window.api.getSyncQueue) return;
      try {
        const [status, queue] = await Promise.all([
          window.api.getSyncStatus(),
          window.api.getSyncQueue(150),
        ]);
        syncStatusCache = status || null;
        syncQueueCache = Array.isArray(queue) ? queue : [];
        if (syncSummary) {
          syncSummary.textContent =
            `Mode: ${status?.mode || "foundation"} | Pending: ${Number(status?.pendingCount || 0)} | Failed: ${Number(status?.failedCount || 0)} | Completed: ${Number(status?.completedCount || 0)} | Total: ${Number(status?.totalItems || 0)} | Last Update: ${status?.lastUpdatedAt || "-"}`;
        }
        updateWorkspaceHeader(document.getElementById("admin").style.display !== "none" ? "admin" : "dashboard");
        renderSyncQueueTable();
        void syncMobileCompanion();
      } catch (err) {
        if (syncSummary) syncSummary.textContent = "";
        renderSyncQueueTable();
        setHardwareMessage(err?.message || "Unable to load sync center.");
      }
    }

    let autocompleteSelectedIndex = -1;
    let autocompleteResults = [];
    const barcodeAutocomplete = document.getElementById("barcodeAutocomplete");

    barcodeInput.addEventListener("input", (e) => {
      const val = e.target.value.trim().toLowerCase();
      autocompleteSelectedIndex = -1;
      
      if (!val) {
        barcodeAutocomplete.innerHTML = "";
        barcodeAutocomplete.classList.add("hidden");
        return;
      }
      
      autocompleteResults = allProductsCache.filter(p => 
        (p.name && p.name.toLowerCase().includes(val)) || 
        (p.barcode && p.barcode.toLowerCase().includes(val))
      ).slice(0, 20);

      if (autocompleteResults.length === 0) {
        barcodeAutocomplete.innerHTML = `<div style="padding:10px 14px;color:#64748b;font-size:13px;">No products found</div>`;
        barcodeAutocomplete.classList.remove("hidden");
        return;
      }

      renderBarcodeAutocomplete();
    });

    function renderBarcodeAutocomplete() {
      barcodeAutocomplete.innerHTML = autocompleteResults.map((p, idx) => `
        <div class="barcode-autocomplete-item ${idx === autocompleteSelectedIndex ? 'active' : ''}" 
             onclick="selectAutocompleteItem(${idx})">
          <span style="font-weight:500;">${esc(p.name)}</span>
          <span style="opacity:0.9;">₹${Number(p.price||0).toFixed(2)}</span>
        </div>
      `).join("");
      barcodeAutocomplete.classList.remove("hidden");
      
      if (autocompleteSelectedIndex >= 0) {
         const activeEl = barcodeAutocomplete.querySelector('.active');
         if (activeEl) activeEl.scrollIntoView({block: "nearest"});
      }
    }

    window.selectAutocompleteItem = async function(idx) {
      const product = autocompleteResults[idx];
      if (!product) return;
      barcodeInput.value = "";
      barcodeAutocomplete.innerHTML = "";
      barcodeAutocomplete.classList.add("hidden");
      
      await handleBarcodeSubmitProduct(product);
    };

    async function handleBarcodeSubmitProduct(product) {
      if (String(product.blockedReason || "").trim()) {
        showMessage(product.blockedReason);
        setBillingHint("");
        return;
      }
      if (product.hasBatchTracking) {
        const batches = await loadProductBatches(product.id, false, true);
        const nextBatch = batches.find(
          (batch) => Number(batch.availableQty || 0) - getCartBatchQty(product.id, batch.id) > 0,
        );
        if (!nextBatch) {
          showMessage("Out of stock");
          setBillingHint("");
          return;
        }
        addToCart(product, nextBatch);
        if (Number(nextBatch.markdownPercent || 0) > 0) {
          const daysText =
            nextBatch.daysLeft === null || nextBatch.daysLeft === undefined
              ? ""
              : ` | earliest expiry in ${nextBatch.daysLeft} day(s)`;
          setBillingHint(
            `Near-expiry batch detected for ${product.name}. Suggested extra discount: ${Number(
              nextBatch.markdownPercent || 0,
            )}%${daysText}`,
          );
        } else {
          setBillingHint("");
        }
      } else {
        addToCart(product, null);
        if (Number(product.suggestedDiscountPercent || 0) > 0) {
          const daysText =
            product.nearExpiryMinDays === null || product.nearExpiryMinDays === undefined
              ? ""
              : ` | earliest expiry in ${product.nearExpiryMinDays} day(s)`;
          setBillingHint(
            `Near-expiry batch detected for ${product.name}. Suggested extra discount: ${Number(
              product.suggestedDiscountPercent || 0,
            )}%${daysText}`,
          );
        } else {
          setBillingHint("");
        }
      }
      setTimeout(() => { if (barcodeInput) barcodeInput.focus(); }, 10);
    }

    barcodeInput.addEventListener("keydown", async (e) => {
      const scannerAllowsTab = SCANNER_SUBMIT_MODE === "enter_tab";
      const isSubmitKey = e.key === "Enter" || (scannerAllowsTab && e.key === "Tab");
      
      if (!barcodeAutocomplete.classList.contains("hidden") && autocompleteResults.length > 0) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          autocompleteSelectedIndex = (autocompleteSelectedIndex + 1) % autocompleteResults.length;
          renderBarcodeAutocomplete();
          return;
        }
        if (e.key === "ArrowUp") {
          e.preventDefault();
          autocompleteSelectedIndex = autocompleteSelectedIndex <= 0 ? autocompleteResults.length - 1 : autocompleteSelectedIndex - 1;
          renderBarcodeAutocomplete();
          return;
        }
        if (isSubmitKey && autocompleteSelectedIndex >= 0) {
          e.preventDefault();
          selectAutocompleteItem(autocompleteSelectedIndex);
          return;
        }
      }

      if (e.key === "ArrowDown" && (barcodeAutocomplete.classList.contains("hidden") || autocompleteResults.length === 0)) {
        e.preventDefault();
        const firstQty = document.querySelector(".cart-table .qty-input");
        if (firstQty) firstQty.focus();
        return;
      }

      if (!isSubmitKey) return;
      e.preventDefault();

      const barcode = barcodeInput.value.trim();
      if (!barcode) return;

      barcodeAutocomplete.innerHTML = "";
      barcodeAutocomplete.classList.add("hidden");

      const product = await window.api.getProduct(barcode);
      if (!product) {
        showMessage("Product not found");
        setBillingHint("");
        barcodeInput.value = "";
        return;
      }
      
      barcodeInput.value = "";
      await handleBarcodeSubmitProduct(product);
    });

    function exportSyncQueueCsv() {
      const rows = Array.isArray(syncQueueCache) ? syncQueueCache : [];
      if (!rows.length) {
        setHardwareMessage("No sync queue rows to export.");
        return;
      }
      const header = ["ID", "Entity", "Action", "Status", "Entity ID", "Created", "Updated", "Retry Count", "Error"];
      const lines = [header.join(",")];
      rows.forEach((row) => {
        lines.push(
          [
            row.id,
            row.entityType || "",
            row.actionType || "",
            row.status || "",
            row.entityId || "",
            forceExcelText(`${row.createdAt || "-"} IST`),
            forceExcelText(`${row.updatedAt || "-"} IST`),
            row.retryCount || 0,
            row.lastError || "",
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });
      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `sync-queue-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setHardwareMessage("Sync queue exported.");
    }

    async function clearSyncQueue() {
      if (!window.api.clearSyncQueue) {
        setHardwareMessage("Sync clear API not available.");
        return;
      }
      const pin = String(document.getElementById("adminPin").value || "").trim();
      if (!pin) {
        setHardwareMessage("Enter Admin PIN first.");
        return;
      }
      try {
        const result = await window.api.clearSyncQueue(pin, "completed", getActorTag());
        await loadSyncCenter();
        setHardwareMessage(`Cleared ${Number(result?.deleted || 0)} processed sync row(s).`);
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to clear sync queue.");
      }
    }

    async function testCashDrawer() {
      if (!window.api.triggerCashDrawer) {
        setHardwareMessage("Cash drawer API not available.");
        return;
      }
      try {
        const result = await window.api.triggerCashDrawer(getActorTag());
        if (result?.mode === "not_configured") {
          setHardwareMessage("Cash drawer command not configured.");
          return;
        }
        if (result?.mode === "disabled") {
          setHardwareMessage("Cash drawer is disabled in settings.");
          return;
        }
        setHardwareMessage("Cash drawer command executed.");
      } catch (err) {
        setHardwareMessage(err?.message || "Unable to trigger cash drawer.");
      }
    }


    productBarcodeInput?.addEventListener("keydown", async (e) => {
      const scannerAllowsTab = SCANNER_SUBMIT_MODE === "enter_tab";
      const isSubmitKey = e.key === "Enter" || (scannerAllowsTab && e.key === "Tab");
      if (!isSubmitKey) return;
      e.preventDefault();

      const scannedBarcode = String(productBarcodeInput.value || "").trim();
      if (!scannedBarcode) return;

      productBarcodeInput.value = scannedBarcode;

      if (focusNextMissingProductField()) {
        await addProduct();
        return;
      }

      showMessage("Barcode captured. Fill remaining product details to save product.", true);
    });

    function addToCart(product, batch = null) {
      const stamp = getScanStamp();
      const batchId = batch ? Number(batch.id) : null;
      const existing = cart.find(
        (p) => Number(p.id) === Number(product.id) && Number(p.preferredBatchId || 0) === Number(batchId || 0),
      );
      if (existing) {
        existing.qty += 1;
        existing.scannedBy = stamp.scannedBy;
        existing.scannedAt = stamp.scannedAt;
      } else if (batch) {
        const line = buildCartLineFromBatch(product, batch, 1);
        line.scannedBy = stamp.scannedBy;
        line.scannedAt = stamp.scannedAt;
        cart.push(line);
      } else {
        cart.push({
          lineId: nextCartLineId++,
          id: Number(product.id),
          name: String(product.name || ""),
          price: Number(product.price),
          originalPrice: Number(product.price),
          discount: 0,
          unit: String(product.unit || "pcs"),
          packSizeValue: Number(product.pack_size_value ?? product.packSizeValue ?? 0),
          packSizeUnit: String(product.pack_size_unit ?? product.packSizeUnit ?? ""),
          qty: 1,
          gstPercent: Number(product.gst_percent ?? product.gstPercent ?? 0),
          hsnCode: String(product.hsn_code ?? product.hsnCode ?? ""),
          preferredBatchId: null,
          batchNo: "",
          expiryDate: "",
          markdownPercent: 0,
          hasBatchTracking: false,
          batchAvailableQty: 0,
          scannedBy: stamp.scannedBy,
          scannedAt: stamp.scannedAt,
          costPrice: Number(product.cost_price || product.costPrice || 0),
        });
      }
      renderCart();
    }

    // Held Bills State
    let heldBills = [];
    try {
      heldBills = JSON.parse(localStorage.getItem("held_bills") || "[]");
    } catch (_err) {}

    function updateHeldBillsCountBadge() {
      const badge = document.getElementById("heldBillsCount");
      if (badge) badge.textContent = String(heldBills.length);
    }

    function holdCurrentSale() {
      if (!cart.length) {
        showMessage("Cart is empty. Cannot hold.");
        return;
      }
      const customer = getSelectedCustomer();
      const newHeld = {
        id: Date.now(),
        cart: JSON.parse(JSON.stringify(cart)),
        discount: discount,
        loyaltyRedeemedPoints: loyaltyRedeemedPoints,
        customerId: customer ? customer.id : null,
        customerName: customer ? customer.name : "Walk-in Customer",
        timestamp: new Date().toLocaleString(),
        total: Number(finalTotalText.textContent || 0)
      };
      heldBills.push(newHeld);
      localStorage.setItem("held_bills", JSON.stringify(heldBills));
      
      // Clear current bill
      cart = [];
      discount = 0;
      loyaltyRedeemedPoints = 0;
      discountInput.value = "";
      loyaltyRedeemInput.value = "";
      cashInput.value = "";
      upiAmountInput.value = "";
      cardAmountInput.value = "";
      billingCustomerSelect.value = "";
      billingCustomerSearchInput.value = "";
      setBillingHint("");
      localStorage.removeItem("cart");
      localStorage.removeItem("discount");
      resetSaleEditState();
      renderCart();
      
      updateHeldBillsCountBadge();
      showMessage("Bill placed on hold");
    }

    function showHeldSalesModal() {
      const container = document.getElementById("heldBillsListContainer");
      if (!heldBills.length) {
        showMessage("No bills on hold");
        return;
      }
      container.innerHTML = heldBills.map((b) => {
        return `
          <div class="held-bill-item">
            <div class="held-bill-info">
              <div class="held-bill-title">${esc(b.customerName)}</div>
              <div class="held-bill-meta">
                ${b.cart.length} item(s) • ₹${b.total.toFixed(2)} • Held on ${b.timestamp}
              </div>
            </div>
            <div class="held-bill-actions">
              <button type="button" class="held-btn-resume" onclick="resumeHeldSale(${b.id})">Resume</button>
              <button type="button" class="held-btn-delete" onclick="deleteHeldSale(${b.id})">Discard</button>
            </div>
          </div>
        `;
      }).join("");
      document.getElementById("heldBillsModal").classList.remove("hidden");
    }

    function closeHeldSalesModal() {
      document.getElementById("heldBillsModal").classList.add("hidden");
    }

    window.changeCartBatch = function (index, newBatchId) {
      const item = cart[index];
      if (!item) return;

      const batchList = productBatchesCache[`${item.id}:valid`] || [];
      const batch = batchList.find((b) => Number(b.id) === Number(newBatchId));
      if (!batch) return;

      item.preferredBatchId = Number(batch.id);
      item.batchNo = String(batch.batchNo || "");
      item.expiryDate = String(batch.expiryDate || "");
      item.batchAvailableQty = Number(batch.availableQty || 0);

      const markdownPercent = Number(batch.markdownPercent || 0);
      item.markdownPercent = markdownPercent;
      item.price = getBatchMarkdownPrice(item.originalPrice, markdownPercent);

      renderCart();
    };

    function resumeHeldSale(id) {
      const idx = heldBills.findIndex(b => b.id === id);
      if (idx === -1) return;
      const held = heldBills[idx];
      
      cart = held.cart;
      discount = held.discount;
      loyaltyRedeemedPoints = held.loyaltyRedeemedPoints;
      
      discountInput.value = discount ? String(discount) : "";
      loyaltyRedeemInput.value = loyaltyRedeemedPoints ? String(loyaltyRedeemedPoints) : "";
      
      if (held.customerId) {
        billingCustomerSelect.value = String(held.customerId);
      } else {
        billingCustomerSelect.value = "";
      }
      
      heldBills.splice(idx, 1);
      localStorage.setItem("held_bills", JSON.stringify(heldBills));
      updateHeldBillsCountBadge();
      closeHeldSalesModal();
      
      renderCart();
      showMessage("Bill resumed");
      setTimeout(() => focusBarcode(), 0);
    }

    function deleteHeldSale(id) {
      const idx = heldBills.findIndex(b => b.id === id);
      if (idx === -1) return;
      
      const yes = confirm("Discard this held bill?");
      if (!yes) return;
      
      heldBills.splice(idx, 1);
      localStorage.setItem("held_bills", JSON.stringify(heldBills));
      updateHeldBillsCountBadge();
      
      if (heldBills.length === 0) {
        closeHeldSalesModal();
      } else {
        showHeldSalesModal();
      }
      showMessage("Held bill discarded");
    }

    async function changeQty(lineId, delta) {
      const item = cart.find((i) => Number(i.lineId) === Number(lineId));
      if (!item) return;
      const newQty = Math.max(0.001, Number(item.qty || 0) + delta);
      await updateQty(lineId, newQty);
    }

    async function updateQty(lineId, value) {
      const item = cart.find((i) => Number(i.lineId) === Number(lineId));
      if (!item) return;
      const newQty = Number(value);
      if (Number.isNaN(newQty) || newQty <= 0) {
        showMessage("Enter a valid quantity");
        renderCart();
        return;
      }

      // Check stock only for batch-tracked items (Removed entirely per user request)
      if (item.hasBatchTracking && item.preferredBatchId) {
        // Stock logic removed
      }
      // No stock check for regular products (stock not managed)

      item.qty = newQty;
      renderCart();
    }

    function updateItemRate(lineId, value) {
      const item = cart.find((i) => Number(i.lineId) === Number(lineId));
      if (!item) return;
      let val = Number(value);
      if (Number.isNaN(val) || val < 0) {
        showMessage("Enter a valid rate");
        val = item.originalPrice;
      }
      item.originalPrice = val;
      if (item.discount > val) item.discount = 0;
      item.price = item.originalPrice - item.discount;
      renderCart();
      setTimeout(() => { if (barcodeInput) barcodeInput.focus(); }, 10);
    }

    function updateItemDiscount(lineId, value) {
      const item = cart.find((i) => Number(i.lineId) === Number(lineId));
      if (!item) return;
      let val = Number(value);
      if (Number.isNaN(val) || val < 0) {
        showMessage("Enter a valid discount");
        val = 0;
      }
      if (val > item.originalPrice) {
        showMessage("Discount cannot exceed rate");
        val = item.originalPrice;
      }
      item.discount = val;
      item.price = item.originalPrice - val;
      renderCart();
    }

    function removeFromCart(lineId) {
      cart = cart.filter((item) => Number(item.lineId) !== Number(lineId));
      discount = 0;
      if (discountInput) discountInput.value = "";
      renderCart();
      setTimeout(() => { if (barcodeInput) barcodeInput.focus(); }, 10);
    }

    function renderCart() {
      let total = 0;
      let itemsCount = 0;
      let taxTotal = 0;
      const rows = cart.map((item, index) => {
        const itemTotal = item.qty * item.price;
        const batchSelect = item.hasBatchTracking
          ? `<select onchange="changeCartBatch(${index}, this.value)" style="min-width:140px; font-size:11px; padding:2px; margin-top:2px;">${(productBatchesCache[`${item.id}:valid`] || [])
              .map((batch) => {
                const usedByOthers = getCartBatchQty(item.id, batch.id, item.lineId);
                const remaining = Math.max(0, Number(batch.availableQty || 0) - usedByOthers);
                return `<option value="${batch.id}" ${Number(item.preferredBatchId || 0) === Number(batch.id) ? "selected" : ""}>${esc(
                  `${batch.batchNo || "No Batch"}${batch.expiryDate ? ` | ${batch.expiryDate}` : ""} | Avl ${remaining}`,
                )}</option>`;
              })
              .join("")}</select>`
          : "";
        const packLabel = formatPackSize(item.packSizeValue, item.packSizeUnit);
        const scanLabel = item.scannedBy
          ? `Scanned by ${item.scannedBy}${item.scannedAt ? ` | ${item.scannedAt}` : ""}`
          : "";
        total += itemTotal;
        itemsCount += Number(item.qty || 0);
        taxTotal += (itemTotal * Number(item.gstPercent || 0)) / 100;
        const tooltipText = esc(`Product: ${item.name}
Unit: ${item.unit || "pcs"}
${packLabel ? `Pack: ${packLabel}\n` : ""}Price: ₹${Number(item.originalPrice).toFixed(2)}
Cost Price: ₹${Number(item.costPrice || 0).toFixed(2)}
GST: ${item.gstPercent}%
HSN: ${item.hsnCode || "-"}
${item.batchNo ? `Batch: ${item.batchNo}\n` : ""}${item.expiryDate ? `Expiry: ${item.expiryDate}` : ""}`).trim();

        return `
          <tr title="${tooltipText}">
            <td style="padding-left: 14px;">
              <div class="dash-row-title" style="font-weight: 700; color: var(--text);">${esc(item.name)}</div>
              ${packLabel ? `<div class="muted" style="font-size: 11px;">Pack: ${esc(packLabel)}</div>` : ""}
              ${batchSelect ? `<div class="muted" style="font-size: 11px;">Batch: ${batchSelect}</div>` : ""}
              ${scanLabel ? `<div class="muted" style="font-size: 10px; opacity: 0.85;">${esc(scanLabel)}</div>` : ""}
              ${item.markdownPercent > 0 ? `<div class="muted" style="font-size: 11px; color: var(--warning);">${item.markdownPercent}% markdown</div>` : ""}
            </td>
            <td>
              <div class="qty-adjuster">
                <button type="button" class="qty-btn" onclick="changeQty(${item.lineId}, -1)">-</button>
                <input type="number" class="qty-input" value="${item.qty}" min="0.001" step="any" onchange="updateQty(${item.lineId}, this.value)" />
                <button type="button" class="qty-btn" onclick="changeQty(${item.lineId}, 1)">+</button>
              </div>
            </td>
            <td style="text-align: center;">
              <input type="number" class="row-discount-input" value="${Number(item.originalPrice).toFixed(2)}" min="0" step="any" onchange="updateItemRate(${item.lineId}, this.value)" />
            </td>
            <td style="text-align: center;">
              <input type="number" class="row-discount-input" value="${item.discount || 0}" min="0" step="any" onchange="updateItemDiscount(${item.lineId}, this.value)" />
            </td>
            <td style="text-align: center; font-weight: 600; color: var(--muted); display:none;">${item.gstPercent}%</td>
            <td style="text-align: right; font-weight: 700; padding-right: 14px;">₹${itemTotal.toFixed(2)}</td>
            <td style="text-align: center;">
              <button type="button" class="btn-delete" onclick="removeFromCart(${item.lineId})">✕</button>
            </td>
          </tr>
        `;
      });
      cartTable.innerHTML = rows.join("");

      totalText.textContent = total.toFixed(2);
      const posTotalItems = document.getElementById("posTotalItems");
      const posTotalQty = document.getElementById("posTotalQty");
      const posTotalItemsBadge = document.getElementById("posTotalItemsBadge");
      const posTaxTotal = document.getElementById("posTaxTotal");
      const posDiscount = document.getElementById("posDiscount");
      const posTotalDue = document.getElementById("posTotalDue");
      if (posTotalItems) posTotalItems.textContent = String(cart.length);
      if (posTotalQty) posTotalQty.textContent = Number(itemsCount).toFixed(2).replace(/\.00$/, "");
      if (posTotalItemsBadge) posTotalItemsBadge.textContent = String(cart.length);
      if (posTaxTotal) posTaxTotal.textContent = taxTotal.toFixed(2);
      if (posDiscount) posDiscount.textContent = Number(discount || 0).toFixed(2);
      syncLoyaltyState();
      const finalTotal = Math.max(0, total - discount - getCurrentRedeemAmount());
      finalTotalText.textContent = finalTotal.toFixed(2);
      if (posTotalDue) posTotalDue.textContent = finalTotal.toFixed(2);
      if (!cart.length) setBillingHint("");
      
      saveCartsToStorage();
      
      recalcChange();
      void syncCustomerDisplay();
      void syncMobileCompanion();
    }

    function saveCartsToStorage() {
      // Sync active cart state to array
      carts[activeCartIndex] = {
        items: [...cart],
        discount: discount,
        loyaltyRedeemedPoints: loyaltyRedeemedPoints,
        nextCartLineId: nextCartLineId,
        customerSearch: document.getElementById("billingCustomerSearch")?.value || "",
        customerSelect: document.getElementById("billingCustomerSelect")?.value || "",
        paymentMode: document.getElementById("paymentMode")?.value || "cash",
        cashAmount: document.getElementById("cash")?.value || "",
        upiAmount: document.getElementById("upiAmount")?.value || "",
        cardAmount: document.getElementById("cardAmount")?.value || "",
      };
      localStorage.setItem("pos_carts", JSON.stringify(carts));
      localStorage.setItem("pos_activeCartIndex", String(activeCartIndex));
      updateCartTabsUI();
    }

    function updateCartTabsUI() {
      for (let i = 0; i < MAX_CARTS; i++) {
        const tabBtn = document.querySelectorAll(".pos-cart-tab")[i];
        if (!tabBtn) continue;
        const badge = document.getElementById(`cartBadge-${i}`);
        
        // Active styling
        if (i === activeCartIndex) tabBtn.classList.add("active");
        else tabBtn.classList.remove("active");
        
        // Items badge
        const items = carts[i].items || [];
        if (items.length > 0) {
          badge.textContent = items.length;
          badge.classList.add("has-items");
        } else {
          badge.classList.remove("has-items");
        }
      }
    }

    function switchCart(index) {
      if (index === activeCartIndex) return;
      if (index < 0 || index >= MAX_CARTS) return;
      
      // Save current
      saveCartsToStorage();
      
      // Swap index
      activeCartIndex = index;
      const nextCart = carts[activeCartIndex];
      
      // Load into globals
      cart = [...nextCart.items];
      discount = Number(nextCart.discount) || 0;
      loyaltyRedeemedPoints = Number(nextCart.loyaltyRedeemedPoints) || 0;
      nextCartLineId = Number(nextCart.nextCartLineId) || 1;
      
      // Update DOM
      const cSearchInput = document.getElementById("billingCustomerSearch");
      const cSelect = document.getElementById("billingCustomerSelect");
      const pModeInput = document.getElementById("paymentMode");
      const discountInput = document.getElementById("discount");
      const loyaltyRedeemInput = document.getElementById("loyaltyRedeem");
      const cashInput = document.getElementById("cash");
      const upiInput = document.getElementById("upiAmount");
      const cardInput = document.getElementById("cardAmount");
      
      if (cSearchInput) cSearchInput.value = nextCart.customerSearch || "";
      if (cSelect) cSelect.value = nextCart.customerSelect || "";
      if (pModeInput) {
        pModeInput.value = nextCart.paymentMode || "cash";
        onPaymentModeChange();
      }
      if (discountInput) discountInput.value = discount ? String(discount) : "";
      if (loyaltyRedeemInput) loyaltyRedeemInput.value = loyaltyRedeemedPoints ? String(loyaltyRedeemedPoints) : "";
      if (cashInput) cashInput.value = nextCart.cashAmount || "";
      if (upiInput) upiInput.value = nextCart.upiAmount || "";
      if (cardInput) cardInput.value = nextCart.cardAmount || "";
      
      // Clear autocomplete etc
      const barcodeAutocomplete = document.getElementById("barcodeAutocomplete");
      if (barcodeAutocomplete) {
        barcodeAutocomplete.innerHTML = "";
        barcodeAutocomplete.classList.add("hidden");
      }
      if (typeof onBillingCustomerChange === 'function') onBillingCustomerChange();
      
      renderCart();
      updateCartTabsUI();
      localStorage.setItem("pos_activeCartIndex", String(activeCartIndex));
      document.getElementById("barcode")?.focus();
    }

    async function changeCartBatch(index, batchIdRaw) {
      const item = cart[index];
      if (!item || !item.hasBatchTracking) return;
      const batchId = Number(batchIdRaw);
      if (!Number.isFinite(batchId) || batchId <= 0) return;
      const batches = await loadProductBatches(item.id, false, true);
      const batch = batches.find((row) => Number(row.id) === batchId);
      if (!batch) {
        showMessage("Selected batch is not available");
        return;
      }
      const remaining = Math.max(0, Number(batch.availableQty || 0) - getCartBatchQty(item.id, batch.id, item.lineId));
      if (remaining < Number(item.qty || 0)) {
        showMessage("Selected batch does not have enough stock for current qty");
        return;
      }

      const targetPrice = getBatchMarkdownPrice(item.originalPrice, Number(batch.markdownPercent || 0));
      const existing = cart.find(
        (line, lineIndex) =>
          lineIndex !== index &&
          Number(line.id) === Number(item.id) &&
          Number(line.preferredBatchId || 0) === batchId &&
          Number(line.price || 0) === Number(targetPrice),
      );

      if (existing) {
        existing.qty += Number(item.qty || 0);
        cart.splice(index, 1);
      } else {
        item.preferredBatchId = batchId;
        item.batchNo = String(batch.batchNo || "");
        item.expiryDate = String(batch.expiryDate || "");
        item.markdownPercent = Number(batch.markdownPercent || 0);
        item.batchAvailableQty = Number(batch.availableQty || 0);
        item.price = targetPrice;
      }

      if (Number(batch.markdownPercent || 0) > 0) {
        setBillingHint(
          `Batch changed for ${item.name}. Auto markdown ${Number(batch.markdownPercent || 0)}% applied.`,
        );
      } else {
        setBillingHint("");
      }
      renderCart();
    }

    function applyDiscount() {
      const d = Number(discountInput.value || 0);
      const subtotal = Number(totalText.textContent || 0);
      const redeemAmount = getCurrentRedeemAmount();
      const maxDiscount = Math.max(0, subtotal - redeemAmount);

      if (!Number.isFinite(d) || d < 0) {
        showMessage("Enter a valid discount amount");
        discount = 0;
      } else if (d > maxDiscount) {
        showMessage("Discount cannot exceed subtotal");
        discount = maxDiscount;
      } else {
        discount = d;
      }
      renderCart();
    }

    function applyLoyaltyRedeem() {
      const customer = getSelectedCustomer();
      if (!customer) {
        showMessage("Select customer first");
        return;
      }
      const requested = Math.max(0, Math.floor(Number(loyaltyRedeemInput.value || 0)));
      const available = getEffectiveCustomerLoyaltyPoints(customer);
      const maxAllowed = Math.min(
        available,
        Math.floor(Math.max(0, Number(totalText.textContent || 0) - discount)),
      );
      loyaltyRedeemedPoints = Math.min(requested, maxAllowed);
      if (requested > maxAllowed) {
        showMessage("Loyalty redeem exceeds available points");
      }
      renderCart();
    }

    function clearLoyaltyRedeem() {
      loyaltyRedeemedPoints = 0;
      loyaltyRedeemInput.value = "";
      renderCart();
    }

    function getSelectedCustomer() {
      const selectedId = String(billingCustomerSelect.value || "");
      return customersCache.find((c) => String(c.id) === selectedId) || null;
    }

    function getPaymentPayload() {
      const finalTotal = Number(finalTotalText.textContent || 0);
      let cashAmount = Number(cashInput.value || 0);
      let upiAmount = Number(upiAmountInput.value || 0);
      let cardAmount = Number(cardAmountInput.value || 0);
      const paymentMode = String(paymentModeInput.value || "cash").toLowerCase();

      if (paymentMode === "cash" && !String(cashInput.value || "").trim()) cashAmount = finalTotal;
      if (paymentMode === "upi" && !String(upiAmountInput.value || "").trim()) upiAmount = finalTotal;
      if (paymentMode === "card" && !String(cardAmountInput.value || "").trim()) cardAmount = finalTotal;

      return {
        paymentMode,
        cashAmount,
        upiAmount,
        cardAmount,
      };
    }

    function ensureCashAutofill(finalTotal) {
      const mode = String(paymentModeInput.value || "cash").toLowerCase();
      if (mode !== "cash") return;
      const raw = String(cashInput.value || "").trim();
      const auto = cashInput.dataset.auto === "1";
      if (!raw || auto) {
        cashInput.value = Number(finalTotal || 0).toFixed(2);
        cashInput.dataset.auto = "1";
      }
    }

    function onPaymentModeChange() {
      const mode = String(paymentModeInput.value || "cash").toLowerCase();
      if (mode === "cash") {
        upiAmountInput.value = "";
        cardAmountInput.value = "";
        cashInput.dataset.auto = "1";
      } else if (mode === "upi") {
        cashInput.value = "";
        cardAmountInput.value = "";
        cashInput.dataset.auto = "0";
      } else if (mode === "card") {
        cashInput.value = "";
        upiAmountInput.value = "";
        cashInput.dataset.auto = "0";
      }
      
      const cashGrp = document.getElementById("cashInputGroup");
      const upiGrp = document.getElementById("upiInputGroup");
      const cardGrp = document.getElementById("cardInputGroup");
      if (cashGrp && upiGrp && cardGrp) {
        if (mode === "cash") {
          cashGrp.classList.remove("hidden");
          upiGrp.classList.add("hidden");
          cardGrp.classList.add("hidden");
        } else if (mode === "upi") {
          cashGrp.classList.add("hidden");
          upiGrp.classList.remove("hidden");
          cardGrp.classList.add("hidden");
          // Auto-generate UPI QR when UPI mode is selected
          generateAndShowUpiQr();
        } else if (mode === "card") {
          cashGrp.classList.add("hidden");
          upiGrp.classList.add("hidden");
          cardGrp.classList.remove("hidden");
        } else if (mode === "split") {
          cashGrp.classList.remove("hidden");
          upiGrp.classList.remove("hidden");
          cardGrp.classList.remove("hidden");
        }
      }

      // Hide QR if not UPI/split mode
      if (mode !== "upi" && mode !== "split") {
        const qrWrapper = document.getElementById("upiQrWrapper");
        if (qrWrapper) qrWrapper.style.display = "none";
      }

      const targetValue =
        mode === "cash"
          ? cashInput.value
          : mode === "upi"
          ? upiAmountInput.value
          : mode === "card"
          ? cardAmountInput.value
          : cashInput.value;
      updateKeypadDisplay(targetValue || "0");
      document.querySelectorAll(".pay-pill, .pay-pill-btn").forEach((btn) => {
        btn.classList.toggle("active", String(btn.dataset.mode || "") === mode);
      });
      recalcChange();
    }

    function recalcChange() {
      const finalTotal = Number(finalTotalText.textContent || 0);
      ensureCashAutofill(finalTotal);
      const { paymentMode, cashAmount, upiAmount, cardAmount } = getPaymentPayload();
      const received = paymentMode === "cash" ? cashAmount : paymentMode === "upi" ? upiAmount : paymentMode === "card" ? cardAmount : cashAmount + upiAmount + cardAmount;
      const change = paymentMode === "upi" || paymentMode === "card" ? 0 : received - finalTotal;
      changeText.textContent = change >= 0 ? change.toFixed(2) : "0.00";
      
      const posBalance = document.getElementById("posBalance");
      const balanceLabel = document.getElementById("balanceLabel");
      if (posBalance) {
        if (change >= 0) {
          posBalance.textContent = change.toFixed(2);
          if (balanceLabel) {
            balanceLabel.textContent = "Change Return";
            balanceLabel.style.color = "#b45309";
            posBalance.parentElement.style.color = "#b45309";
            posBalance.parentElement.style.background = "#fffbeb";
            posBalance.parentElement.style.borderColor = "#fef3c7";
          }
        } else {
          posBalance.textContent = Math.abs(change).toFixed(2);
          if (balanceLabel) {
            balanceLabel.textContent = "Amount Due";
            balanceLabel.style.color = "var(--danger)";
            posBalance.parentElement.style.color = "var(--danger)";
            posBalance.parentElement.style.background = "#fef2f2";
            posBalance.parentElement.style.borderColor = "#fee2e2";
          }
        }
      }
      void syncCustomerDisplay();
      void syncMobileCompanion();
    }

    function calculateChange() {
      const finalTotal = Number(finalTotalText.textContent || 0);
      const { paymentMode, cashAmount, upiAmount, cardAmount } = getPaymentPayload();
      if (paymentMode === "cash") {
        if (!Number.isFinite(cashAmount)) return showMessage("Enter cash amount");
        if (cashAmount < finalTotal) return showMessage("Not enough cash");
        changeText.textContent = (cashAmount - finalTotal).toFixed(2);
        recalcChange();
        return;
      }
      if (paymentMode === "upi") {
        if (upiAmount < finalTotal) return showMessage("UPI amount is less than total");
        changeText.textContent = "0.00";
        recalcChange();
        return;
      }
      if (paymentMode === "card") {
        if (cardAmount < finalTotal) return showMessage("Card amount is less than total");
        changeText.textContent = "0.00";
        recalcChange();
        return;
      }
      const splitTotal = cashAmount + upiAmount + cardAmount;
      if (splitTotal < finalTotal) return showMessage("Split amount is less than total");
      changeText.textContent = Math.max(0, cashAmount + upiAmount + cardAmount - finalTotal).toFixed(2);
      recalcChange();
    }

    // ── UPI QR Functions ────────────────────────────────────────────────────
    let _lastUpiQrDataUrl = "";  // cache last generated QR

    async function generateAndShowUpiQr() {
      const qrWrapper = document.getElementById("upiQrWrapper");
      const qrImg = document.getElementById("upiQrImg");
      const qrVpaLabel = document.getElementById("upiQrVpaLabel");
      const qrError = document.getElementById("upiQrError");
      if (!qrWrapper || !qrImg) return;

      const upiVpa = String(storeSettingsCache?.upiVpa || "").trim();
      if (!upiVpa) {
        if (qrError) {
          qrError.textContent = "⚠ UPI ID not set. Go to Settings → Business Settings → UPI ID.";
          qrError.style.display = "block";
        }
        qrWrapper.style.display = "none";
        return;
      }

      if (qrError) qrError.style.display = "none";

      const amount = Number(finalTotalText?.textContent || 0);
      const storeName = String(storeSettingsCache?.storeName || "Shop").trim();
      const note = `Invoice-${new Date().toLocaleDateString("en-IN")}`;

      try {
        const result = await window.api.generateUpiQr({ upiVpa, amount, storeName, note });
        _lastUpiQrDataUrl = result.dataUrl;

        qrImg.src = result.dataUrl;
        if (qrVpaLabel) qrVpaLabel.textContent = `UPI: ${result.upiVpa}`;
        qrWrapper.style.display = "block";

        // Pre-fill modal too
        const modalImg = document.getElementById("upiQrModalImg");
        const modalAmount = document.getElementById("upiQrModalAmount");
        const modalVpa = document.getElementById("upiQrModalVpa");
        if (modalImg) modalImg.src = result.dataUrl;
        if (modalAmount) modalAmount.textContent = `₹ ${amount.toFixed(2)}`;
        if (modalVpa) modalVpa.textContent = `UPI: ${result.upiVpa}`;
      } catch (err) {
        if (qrError) {
          qrError.textContent = "⚠ " + (err?.message || "Could not generate QR");
          qrError.style.display = "block";
        }
        qrWrapper.style.display = "none";
      }
    }

    function openUpiQrModal() {
      const modal = document.getElementById("upiQrModal");
      if (!modal) return;
      modal.classList.remove("hidden");
    }

    function closeUpiQrModal() {
      const modal = document.getElementById("upiQrModal");
      if (modal) modal.classList.add("hidden");
    }

    // Close QR modal on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const modal = document.getElementById("upiQrModal");
        if (modal && !modal.classList.contains("hidden")) {
          closeUpiQrModal();
          e.stopPropagation();
        }
      }
    });
    // ── End UPI QR ──────────────────────────────────────────────────────────

    function setPaymentMode(mode) {
      if (!paymentModeInput) return;
      if (typeof applyPaymentMode === "function") {
        applyPaymentMode(mode);
      } else {
        paymentModeInput.value = mode;
        onPaymentModeChange();
      }
      document.querySelectorAll(".pay-pill, .pay-pill-btn").forEach((btn) => {
        btn.classList.toggle("active", String(btn.dataset.mode || "") === mode);
      });
    }

    function getKeypadTargetInput() {
      const active = document.activeElement;
      if (active && active.tagName === "INPUT" && !active.readOnly) {
        return active;
      }
      return cashInput;
    }

    function updateKeypadDisplay(value) {
      const display = document.getElementById("keypadDisplay");
      if (display) display.value = value || "0";
    }

    function clearKeypadInput() {
      const target = getKeypadTargetInput();
      if (target) target.value = "";
      updateKeypadDisplay("0");
      recalcChange();
    }

    function handleKeypadInput(key) {
      const target = getKeypadTargetInput();
      if (!target) return;
      if (key === ".") {
        if (String(target.value).includes(".")) return;
        target.value = target.value ? `${target.value}.` : "0.";
      } else {
        target.value = `${target.value || ""}${key}`;
      }
      updateKeypadDisplay(target.value);
      recalcChange();
    }

    function clearCurrentSale() {
      if (!cart.length) return;
      cart = [];
      discount = 0;
      loyaltyRedeemedPoints = 0;
      discountInput.value = "";
      loyaltyRedeemInput.value = "";
      cashInput.value = "";
      upiAmountInput.value = "";
      cardAmountInput.value = "";
      billingCustomerSelect.value = "";
      renderCart();
      recalcChange();
      showMessage("New order started");
    }

    function holdCurrentSale() {
      localStorage.setItem("heldCart", JSON.stringify(cart || []));
      showMessage("Sale placed on hold");
    }

    function quickAction(label) {
      showMessage(`${label} selected`);
    }

    async function completeSale() {
      if (!cart.length) return showMessage("Cart empty");

      const customer = getSelectedCustomer();
      const payment = getPaymentPayload();
      const total = Number(finalTotalText.textContent || 0);
      const loyaltyRedeemedAmount = getCurrentRedeemAmount();
      const wasEditing = Number.isFinite(Number(editingSaleId)) && Number(editingSaleId) > 0;
      try {
        const payload = {
          items: cart,
          subtotal: Number(totalText.textContent || 0),
          discount,
          total,
          loyaltyRedeemedPoints,
          loyaltyRedeemedAmount,
          customerId: customer ? customer.id : null,
          paymentMode: payment.paymentMode,
          cashAmount: payment.cashAmount,
          upiAmount: payment.upiAmount,
          cardAmount: payment.cardAmount,
          performedBy: getActorTag(),
        };
        if (wasEditing && window.api.updateSale) {
          await window.api.updateSale({ saleId: editingSaleId, ...payload });
        } else {
          await window.api.saveSale(payload);
        }
      } catch (err) {
        showMessage(err?.message || "Sale failed");
        return;
      }

      lastPrintedSale = {
        items: cart.map((i) => ({ ...i })),
        subtotal: Number(totalText.textContent || 0),
        discount,
        total,
        loyaltyRedeemedPoints,
        loyaltyRedeemedAmount,
        customerName: customer ? customer.name : "",
        paymentMode: payment.paymentMode,
        cashAmount: payment.cashAmount,
        upiAmount: payment.upiAmount,
        cardAmount: payment.cardAmount,
      };

      cart = [];
      discount = 0;
      loyaltyRedeemedPoints = 0;
      discountInput.value = "";
      loyaltyRedeemInput.value = "";
      cashInput.value = "";
      upiAmountInput.value = "";
      cardAmountInput.value = "";
      paymentModeInput.value = "cash";
      billingCustomerSelect.value = "";
      billingCustomerSearchInput.value = "";
      setBillingHint("");
      localStorage.removeItem("cart");
      localStorage.removeItem("discount");
      resetSaleEditState();
      renderCart();
      if (customer) {
        await refreshBillingCustomers();
      }
      showMessage(wasEditing ? "Sale updated" : "Sale completed");
      if (
        window.api.triggerCashDrawer &&
        hardwareSettingsCache.cashDrawerEnabled &&
        hardwareSettingsCache.cashDrawerOnCashSale &&
        (payment.paymentMode === "cash" || (payment.paymentMode === "split" && Number(payment.cashAmount || 0) > 0))
      ) {
        try {
          await window.api.triggerCashDrawer(getActorTag());
        } catch (_err) {}
      }
      void syncCustomerDisplay();
      setTimeout(() => focusBarcode(), 0);
    }

    function getInvoiceLabel(options = {}) {
      const isReprint = Boolean(options.isReprint);
      if (options.isRefund) return `REFUND-${options.returnId || options.saleId || ""}`;
      if (isReprint) return `SALE-${options.saleId}`;

      const invoice = Number(localStorage.getItem("invoiceNumber") || 1001);
      localStorage.setItem("invoiceNumber", String(invoice + 1));
      return String(invoice);
    }

    function buildThermalReceiptHtml(source, options = {}) {
      const store = getStoreProfile();
      const invoiceLabel = getInvoiceLabel(options);
      const printDate = options.dateText || new Date().toLocaleString();
      const customerName = String(source.customerName || "").trim();
      const paymentMode = String(source.paymentMode || "cash").toUpperCase();
      const refundReason = String(source.refundReason || "").trim();
      let taxableTotal = 0;
      let cgstTotal = 0;
      let sgstTotal = 0;
      let gstTotal = 0;
      const rows = source.items
        .map((item) => {
          const qty = Number(item.qty || 0);
          const price = Number(item.price || 0);
          const qtyLabel = getDisplayQtyLabel(item);
          const packLabel = formatPackSize(item.packSizeValue, item.packSizeUnit);
          const gstRate = Number(item.gstPercent || 0);
          const hsnCode = String(item.hsnCode || "").trim();
          const batchNo = String(item.batchNo || "").trim();
          const lineTotal = qty * price;
          const taxable = gstRate > 0 ? (lineTotal * 100) / (100 + gstRate) : lineTotal;
          const gstAmount = lineTotal - taxable;
          const cgst = gstAmount / 2;
          const sgst = gstAmount / 2;

          taxableTotal += taxable;
          cgstTotal += cgst;
          sgstTotal += sgst;
          gstTotal += gstAmount;
          return `
            <tr>
              <td class="name">${esc(item.name)}${
                batchNo ? `<div class="hsn">Batch: ${esc(batchNo)}</div>` : ""
              }${
                packLabel ? `<div class="hsn">Pack: ${esc(packLabel)}</div>` : ""
              }${
                hsnCode ? `<div class="hsn">HSN: ${esc(hsnCode)}</div>` : ""
              }</td>
              <td class="qty">${esc(qtyLabel)}</td>
              <td class="amt">${lineTotal.toFixed(2)}</td>
            </tr>
          `;
        })
        .join("");

      return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Receipt</title>
  <style>
    @page { size: 80mm auto; margin: 4mm; }
    html, body { margin: 0; padding: 0; font-family: "Courier New", monospace; }
    body { width: 72mm; color: #000; }
    .c { text-align: center; }
    .b { font-weight: 700; }
    .line { border-top: 1px dashed #000; margin: 6px 0; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { padding: 2px 0; vertical-align: top; }
    th { text-align: left; }
    .qty { width: 20%; text-align: center; }
    .amt { width: 28%; text-align: right; }
    .name { width: 52%; word-break: break-word; }
    .hsn { font-size: 10px; color: #333; }
    .total-row { display: flex; justify-content: space-between; font-size: 12px; margin: 2px 0; }
    .grand { font-size: 14px; font-weight: 700; }
    .foot { margin-top: 8px; font-size: 11px; text-align: center; }
  </style>
</head>
<body>
  <div class="c b">${esc(store.storeName)}</div>
  ${store.storeAddress ? `<div class="c">${esc(store.storeAddress)}</div>` : ""}
  ${store.storePhone ? `<div class="c">Phone: ${esc(store.storePhone)}</div>` : ""}
  ${store.storeGstin ? `<div class="c">GSTIN: ${esc(store.storeGstin)}</div>` : ""}
  ${options.isRefund ? `<div class="c b">REFUND RECEIPT</div>` : ""}
  <div class="c">Invoice: ${esc(invoiceLabel)}</div>
  <div class="c">${esc(printDate)}</div>
  ${customerName ? `<div class="c">Customer: ${esc(customerName)}</div>` : ""}
  ${refundReason ? `<div class="c">Reason: ${esc(refundReason)}</div>` : ""}
  <div class="line"></div>
  <table>
    <thead>
      <tr><th class="name">Item</th><th class="qty">Qty</th><th class="amt">Amt</th></tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <div class="line"></div>
  <div class="total-row"><span>Taxable</span><span>${taxableTotal.toFixed(2)}</span></div>
  <div class="total-row"><span>CGST</span><span>${cgstTotal.toFixed(2)}</span></div>
  <div class="total-row"><span>SGST</span><span>${sgstTotal.toFixed(2)}</span></div>
  <div class="total-row"><span>GST Total</span><span>${gstTotal.toFixed(2)}</span></div>
  <div class="total-row"><span>Subtotal</span><span>${Number(source.subtotal || 0).toFixed(2)}</span></div>
  <div class="total-row"><span>Discount</span><span>${Number(source.discount || 0).toFixed(2)}</span></div>
  ${Number(source.loyaltyRedeemedAmount || 0) > 0 ? `<div class="total-row"><span>Loyalty Redeem</span><span>${Number(source.loyaltyRedeemedAmount || 0).toFixed(2)}</span></div>` : ""}
  <div class="total-row"><span>Payment</span><span>${esc(paymentMode)}</span></div>
  ${Number(source.cashAmount || 0) > 0 ? `<div class="total-row"><span>Cash</span><span>${Number(source.cashAmount || 0).toFixed(2)}</span></div>` : ""}
  ${Number(source.upiAmount || 0) > 0 ? `<div class="total-row"><span>UPI</span><span>${Number(source.upiAmount || 0).toFixed(2)}</span></div>` : ""}
  ${Number(source.cardAmount || 0) > 0 ? `<div class="total-row"><span>Card</span><span>${Number(source.cardAmount || 0).toFixed(2)}</span></div>` : ""}
  <div class="total-row grand"><span>Total</span><span>${Number(source.total || 0).toFixed(2)}</span></div>
  <div class="line"></div>
  ${source.upiQrDataUrl ? `
  <div class="c b" style="margin-top:4px;">Scan to Pay via UPI</div>
  <div class="c"><img src="${source.upiQrDataUrl}" style="width:120px;height:120px;" /></div>
  <div class="c" style="font-size:10px;">${esc(source.upiVpa || "")}</div>
  <div class="line"></div>` : ""}
  <div class="foot">${esc(store.receiptFooter)}</div>
</body>
</html>`;
    }

    function buildA4InvoiceHtml(source, options = {}) {
      const store = getStoreProfile();
      const invoiceLabel = getInvoiceLabel(options);
      const printDate = options.dateText || new Date().toLocaleString();
      const customerName = String(source.customerName || "").trim();
      const paymentMode = String(source.paymentMode || "cash").toUpperCase();
      const refundReason = String(source.refundReason || "").trim();
      let taxableTotal = 0;
      let cgstTotal = 0;
      let sgstTotal = 0;
      let grossTotal = 0;
      const rows = source.items
        .map((item) => {
          const qty = Number(item.qty || 0);
          const unitPrice = Number(item.price || 0);
          const qtyLabel = getDisplayQtyLabel(item);
          const packLabel = formatPackSize(item.packSizeValue, item.packSizeUnit);
          const gstRate = Number(item.gstPercent || 0);
          const hsnCode = String(item.hsnCode || "").trim();
          const batchNo = String(item.batchNo || "").trim();
          const lineTotal = qty * unitPrice; // price is treated as GST-inclusive
          const taxable = gstRate > 0 ? (lineTotal * 100) / (100 + gstRate) : lineTotal;
          const gstAmount = lineTotal - taxable;
          const cgst = gstAmount / 2;
          const sgst = gstAmount / 2;

          taxableTotal += taxable;
          cgstTotal += cgst;
          sgstTotal += sgst;
          grossTotal += lineTotal;
          return `
            <tr>
              <td>${esc(item.name)}${
                batchNo ? `<div style="font-size:11px;color:#5f6f86;">Batch: ${esc(batchNo)}</div>` : ""
              }${
                packLabel ? `<div style="font-size:11px;color:#5f6f86;">Pack: ${esc(packLabel)}</div>` : ""
              }</td>
              <td style="text-align:center;">${esc(hsnCode || "-")}</td>
              <td style="text-align:center;">${esc(qtyLabel)}</td>
              <td style="text-align:center;">${gstRate.toFixed(2)}%</td>
              <td style="text-align:right;">${taxable.toFixed(2)}</td>
              <td style="text-align:right;">${cgst.toFixed(2)}</td>
              <td style="text-align:right;">${sgst.toFixed(2)}</td>
              <td style="text-align:right;">${unitPrice.toFixed(2)}</td>
              <td style="text-align:right;">${lineTotal.toFixed(2)}</td>
            </tr>
          `;
        })
        .join("");

      return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Invoice</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; }
    .top { display:flex; justify-content:space-between; margin-bottom:10px; }
    .brand { font-size:22px; font-weight:700; letter-spacing:0.4px; }
    .meta { font-size:13px; text-align:right; }
    table { width:100%; border-collapse:collapse; margin-top:10px; }
    th, td { border:1px solid #d3d8e0; padding:8px; font-size:13px; }
    th { background:#f2f5fa; text-align:left; }
    .sum { width:280px; margin-left:auto; margin-top:12px; }
    .sum-row { display:flex; justify-content:space-between; padding:4px 0; font-size:13px; }
    .sum-total { font-size:16px; font-weight:700; border-top:2px solid #222; margin-top:4px; padding-top:6px; }
    .note { margin-top:20px; font-size:12px; color:#3b4a64; }
  </style>
</head>
<body>
  <div class="top">
    <div>
      <div class="brand">${esc(store.storeName)}</div>
      ${store.storeAddress ? `<div style="font-size:12px;color:#54627a;">${esc(store.storeAddress)}</div>` : ""}
      ${(store.storePhone || store.storeGstin)
        ? `<div style="font-size:12px;color:#54627a;">${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}${store.storePhone && store.storeGstin ? " | " : ""}${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}</div>`
        : ""}
      <div style="font-size:12px;color:#54627a;">${options.isRefund ? "Refund Invoice" : "Retail Billing Invoice"}</div>
    </div>
    <div class="meta">
      <div><b>Invoice:</b> ${esc(invoiceLabel)}</div>
      <div><b>Date:</b> ${esc(printDate)}</div>
      ${customerName ? `<div><b>Customer:</b> ${esc(customerName)}</div>` : ""}
      <div><b>Payment:</b> ${esc(paymentMode)}</div>
      ${refundReason ? `<div><b>Reason:</b> ${esc(refundReason)}</div>` : ""}
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:24%;">Item</th>
        <th style="width:10%;text-align:center;">HSN</th>
        <th style="width:6%;text-align:center;">Qty</th>
        <th style="width:8%;text-align:center;">GST %</th>
        <th style="width:13%;text-align:right;">Taxable</th>
        <th style="width:10%;text-align:right;">CGST</th>
        <th style="width:10%;text-align:right;">SGST</th>
        <th style="width:9%;text-align:right;">Unit Price</th>
        <th style="width:10%;text-align:right;">Amount</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <div class="sum">
    <div class="sum-row"><span>Taxable Total</span><span>${taxableTotal.toFixed(2)}</span></div>
    <div class="sum-row"><span>CGST Total</span><span>${cgstTotal.toFixed(2)}</span></div>
    <div class="sum-row"><span>SGST Total</span><span>${sgstTotal.toFixed(2)}</span></div>
    <div class="sum-row"><span>Subtotal (Incl. GST)</span><span>${grossTotal.toFixed(2)}</span></div>
    <div class="sum-row"><span>Discount</span><span>${Number(source.discount || 0).toFixed(2)}</span></div>
    ${Number(source.loyaltyRedeemedAmount || 0) > 0 ? `<div class="sum-row"><span>Loyalty Redeem</span><span>${Number(source.loyaltyRedeemedAmount || 0).toFixed(2)}</span></div>` : ""}
    ${Number(source.cashAmount || 0) > 0 ? `<div class="sum-row"><span>Cash</span><span>${Number(source.cashAmount || 0).toFixed(2)}</span></div>` : ""}
    ${Number(source.upiAmount || 0) > 0 ? `<div class="sum-row"><span>UPI</span><span>${Number(source.upiAmount || 0).toFixed(2)}</span></div>` : ""}
    ${Number(source.cardAmount || 0) > 0 ? `<div class="sum-row"><span>Card</span><span>${Number(source.cardAmount || 0).toFixed(2)}</span></div>` : ""}
    <div class="sum-row sum-total"><span>Grand Total</span><span>${Number(source.total || 0).toFixed(2)}</span></div>
  </div>

  <div class="note">${esc(store.receiptFooter)}</div>
</body>
</html>`;
    }

    async function printInvoiceFromSource(source, options = {}) {
      const mode = String(options.mode || "thermal").toLowerCase();
      const silent = typeof options.silent === "boolean" ? options.silent : RECEIPT_PRINT_SILENT;
      const receiptHtml =
        mode === "a4" ? buildA4InvoiceHtml(source, options) : buildThermalReceiptHtml(source, options);

      if (window.api.printReceipt) {
        const result = await window.api.printReceipt(receiptHtml, silent);
        if (result?.mode === "preview_pdf") {
          showMessage("Print preview opened in PDF.");
        }
        return;
      }

      const popupSize = mode === "a4" ? "width=900,height=700" : "width=380,height=680";
      const printWindow = window.open("", "", popupSize);
      if (!printWindow) throw new Error("Print window blocked");
      printWindow.document.write(receiptHtml);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }

    function getCurrentPrintSource() {
      const paymentMode = String(paymentModeInput.value || "cash");
      const isUpi = paymentMode === "upi" || paymentMode === "split";
      return cart.length
        ? {
            items: cart.map((i) => ({ ...i })),
            subtotal: Number(totalText.textContent || 0),
            discount,
            loyaltyRedeemedPoints,
            loyaltyRedeemedAmount: getCurrentRedeemAmount(),
            total: Number(finalTotalText.textContent || 0),
            customerName: getSelectedCustomer()?.name || "",
            paymentMode,
            cashAmount: Number(cashInput.value || 0),
            upiAmount: Number(upiAmountInput.value || 0),
            cardAmount: Number(cardAmountInput.value || 0),
            // Embed QR in receipt if UPI mode and QR was generated
            upiQrDataUrl: isUpi ? (_lastUpiQrDataUrl || "") : "",
            upiVpa: isUpi ? String(storeSettingsCache?.upiVpa || "") : "",
          }
        : lastPrintedSale;
    }

    async function printBill(mode = getDefaultPrintMode()) {
      const source = getCurrentPrintSource();
      if (!source || !source.items.length) return showMessage("No items to print");
      try {
        await printInvoiceFromSource(source, { mode });
      } catch (err) {
        showMessage(err?.message || "Print failed");
      }
    }

    async function printThermalBill() {
      await printBill("thermal");
    }

    async function printA4Bill() {
      await printBill("a4");
    }

    async function reprintLastBill(mode = getDefaultPrintMode()) {
      const lastSale = await window.api.getLastSale();
      if (!lastSale || !Array.isArray(lastSale.items) || lastSale.items.length === 0) {
        return showMessage("No previous sale found");
      }

      const source = {
        items: lastSale.items.map((i) => ({ ...i })),
        subtotal: Number(lastSale.subtotal || lastSale.total || 0),
        discount: Number(lastSale.discount || 0),
        loyaltyRedeemedPoints: Number(lastSale.loyaltyRedeemedPoints || 0),
        loyaltyRedeemedAmount: Number(lastSale.loyaltyRedeemedAmount || 0),
        total: Number(lastSale.total || 0),
        customerName: String(lastSale.customerName || ""),
        paymentMode: String(lastSale.paymentMode || "cash"),
        cashAmount: Number(lastSale.cashAmount || 0),
        upiAmount: Number(lastSale.upiAmount || 0),
        cardAmount: Number(lastSale.cardAmount || 0),
      };
      try {
        await printInvoiceFromSource(source, {
          isReprint: true,
          saleId: lastSale.id,
          dateText: lastSale.date,
          mode,
        });
      } catch (err) {
        showMessage(err?.message || "Reprint failed");
      }
    }

    async function printProductLabelFromData(name, barcode, price, packSizeLabel = "") {
      if (!window.api.printBarcodeLabel) {
        showMessage("Label API not available", true);
        return;
      }

      const copies = Number(labelCopiesInput?.value || 1);
      if (!Number.isFinite(copies) || copies <= 0) {
        showMessage("Invalid label count", true);
        return;
      }

      try {
        const store = getStoreProfile();
        const result = await window.api.printBarcodeLabel({
          name,
          barcode,
          price: Number(price || 0),
          packSizeLabel,
          copies,
          silent: RECEIPT_PRINT_SILENT,
          storeName: store.storeName,
        });
        if (result?.mode === "preview_pdf") {
          showMessage("Label preview opened in PDF.", true);
        }
      } catch (err) {
        showMessage(err?.message || "Label print failed", true);
      }
    }

    async function printProductLabel(productId) {
      try {
        const products = await window.api.getAllProducts();
        const product = (Array.isArray(products) ? products : []).find(
          (p) => Number(p.id) === Number(productId),
        );
        if (!product) {
          showMessage("Product not found for label print", true);
          return;
        }
        const packLabel = formatPackSize(
          product.pack_size_value ?? product.packSizeValue,
          product.pack_size_unit ?? product.packSizeUnit,
        );
        await printProductLabelFromData(
          product.name,
          product.barcode,
          Number(product.price || 0),
          packLabel,
        );
      } catch (err) {
        showMessage(err?.message || "Unable to load product for label", true);
      }
    }

    async function fillAutoBarcode() {
      const next = await window.api.generateBarcode();
      document.getElementById("pBarcode").value = next;
    }

    function applyHsnPreset() {
      const preset = String(document.getElementById("pHsnPreset").value || "").trim();
      if (!preset) return;
      const [hsn, gst] = preset.split("|");
      if (hsn) document.getElementById("pHsn").value = hsn;
      if (gst) document.getElementById("pGst").value = gst;
    }

    function setPackSize(value, unit) {
      document.getElementById("pPackValue").value = String(value ?? "");
      document.getElementById("pPackUnit").value = String(unit ?? "");
      document.getElementById("pGst").focus();
    }

    function scrollToCustomerForm() {
      const form = document.getElementById("customerFormCard");
      if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function scrollToProductForm() {
      const form = document.getElementById("productFormCard");
      if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Auto-calculate selling price from cost price + margin %
    // mode='manual' means user typed directly in selling price – clear margin to avoid conflicts
    function calculateSellingPrice(mode) {
      const costPriceInput = document.getElementById("pCostPrice");
      const labourInput = document.getElementById("pLabourPercent");
      const priceInput = document.getElementById("pPrice");
      const sellDisplay = document.getElementById("pSellPrice");
      if (!costPriceInput || !labourInput || !priceInput) return;

      if (mode === "manual") {
        // User manually editing MRP – clear margin to avoid confusion
        labourInput.value = "";
        
        // Update live amounts even when typing manually
        const costPriceNum = Number(costPriceInput.value || 0);
        const sp = Number(priceInput.value || 0);
        const gst = Number(document.getElementById("pGst")?.value || 0);
        const mrp = Number(document.getElementById("pMrp")?.value || 0);
        const packValRaw = Number(document.getElementById("pPackValue")?.value || 1);
        const packVal = packValRaw > 0 ? packValRaw : 1;

        const elCostTax = document.getElementById("calcCostTax");
        const elMrpTax = document.getElementById("calcMrpTax");
        const elSalesTax = document.getElementById("calcSalesTax");
        const elRatePerUnit = document.getElementById("calcRatePerUnit");

        if (elCostTax) elCostTax.textContent = `₹${(costPriceNum * (1 + gst / 100)).toFixed(2)}`;
        if (elMrpTax) elMrpTax.textContent = `₹${(mrp * (1 + gst / 100)).toFixed(2)}`;
        if (elSalesTax) elSalesTax.textContent = `₹${(sp * (1 + gst / 100)).toFixed(2)}`;
        if (elRatePerUnit) elRatePerUnit.textContent = `₹${(sp / packVal).toFixed(2)}`;
        
        if (sellDisplay) sellDisplay.value = priceInput.value;
        return;
      }

      const costPrice = Number(costPriceInput.value);
      const labourPct = Number(labourInput.value);
      if (costPrice > 0 && labourPct >= 0 && Number.isFinite(labourPct)) {
        const sellingPrice = costPrice + (costPrice * labourPct / 100);
        priceInput.value = sellingPrice.toFixed(2);
      }

      // Live update for Calculated Amounts
      const costPriceNum = Number(costPriceInput.value || 0);
      const sp = Number(priceInput.value || 0);
      const gst = Number(document.getElementById("pGst")?.value || 0);
      const mrp = Number(document.getElementById("pMrp")?.value || 0);
      const packValRaw = Number(document.getElementById("pPackValue")?.value || 1);
      const packVal = packValRaw > 0 ? packValRaw : 1;

      const elCostTax = document.getElementById("calcCostTax");
      const elMrpTax = document.getElementById("calcMrpTax");
      const elSalesTax = document.getElementById("calcSalesTax");
      const elRatePerUnit = document.getElementById("calcRatePerUnit");

      if (elCostTax) elCostTax.value = `${(costPriceNum * (1 + gst / 100)).toFixed(2)}`;
      if (elMrpTax) elMrpTax.value = `${(mrp * (1 + gst / 100)).toFixed(2)}`;
      if (elSalesTax) elSalesTax.value = `${(sp * (1 + gst / 100)).toFixed(2)}`;
      if (elRatePerUnit) elRatePerUnit.value = `${(sp / packVal).toFixed(2)}`;
      if (sellDisplay) sellDisplay.value = priceInput.value;
    }

    function resetProductForm() {
      editingProductId = null;
      document.getElementById("pName").value = "";
      document.getElementById("pCategory").value = "";
      document.getElementById("pBarcode").value = "";
      document.getElementById("pCostPrice").value = "";
      document.getElementById("pMrp").value = "";
      document.getElementById("pLabourPercent").value = "";
      document.getElementById("pPrice").value = "";
      const sd = document.getElementById("pSellPrice"); if (sd) sd.value = "";
      document.getElementById("pUnit").value = "pcs";
      document.getElementById("salesPriceTaxInclusive").value = "Yes";
      document.getElementById("mrpTaxInclusive").value = "Yes";
      calculateSellingPrice();
      document.getElementById("pPackValue").value = "";
      document.getElementById("pPackUnit").value = "";
      document.getElementById("pGst").value = "";
      document.getElementById("pHsn").value = "";
      document.getElementById("pHsnPreset").value = "";
      document.getElementById("pStock").value = "";
      const badge = document.getElementById("imMode");
      if (badge) { badge.textContent = "ADD MODE"; badge.style.background = "rgba(255,255,255,0.25)"; }
      productSaveBtn.textContent = "💾 Save (F10)";
      productCancelBtn.style.display = "none";
    }
    function clearProductForm() { resetProductForm(); }

    function cancelProductEdit() {
      resetProductForm();
      showMessage("Edit cancelled", true);
      document.getElementById("pName").focus();
    }

    async function loadCategories() {
      if (!window.api.getCategories) return;
      const categories = await window.api.getCategories();
      categoriesCache = Array.isArray(categories) ? categories : [];

      categoryList.innerHTML = categoriesCache
        .map((c) => `<option value="${esc(c.name)}"></option>`)
        .join("");

      const selected = String(productCategoryFilter.value || "");
      productCategoryFilter.innerHTML = `<option value="">All Categories</option>${categoriesCache
        .map((c) => `<option value="${esc(c.name)}">${esc(c.name)}</option>`)
        .join("")}`;
      productCategoryFilter.value = categoriesCache.some((c) => String(c.name) === selected) ? selected : "";
    }

    function getFilteredProducts() {
      const searchText = String(productSearchInput.value || "").trim().toLowerCase();
      const categoryFilter = String(productCategoryFilter.value || "").trim().toLowerCase();
      const archiveFilter = String(productArchiveFilter.value || "active").trim().toLowerCase();

      return allProductsCache.filter((p) => {
        const matchesSearch = !searchText || String(p.name || "").toLowerCase().includes(searchText);
        const categoryName = String(p.category_name || "").toLowerCase();
        const matchesCategory = !categoryFilter || categoryName === categoryFilter;
        const isArchived = Number(p.is_archived || p.isArchived || 0) === 1;
        const matchesArchive =
          archiveFilter === "all" ||
          (archiveFilter === "archived" && isArchived) ||
          (archiveFilter === "active" && !isArchived);
        return matchesSearch && matchesCategory && matchesArchive;
      });
    }

    function renderProductsTable() {
      const products = getFilteredProducts();
      const productRows = [];
      if (totalProductsCount) totalProductsCount.textContent = String(products.length || 0);

      const displayProducts = products.slice(0, 100);
      displayProducts.forEach((p) => {
        const cp = Number(p.cost_price || 0);
        const mrp = Number(p.mrp || 0);
        const sp = Number(p.price || 0);
        const gst = Number(p.gst_percent || p.gstPercent || 0);
        const packVal = Number(p.pack_size_value || p.packSizeValue || 1);
        const validPackVal = packVal > 0 ? packVal : 1;
        
        const cpTax = cp * (1 + gst / 100);
        const isSalesInclusive = p.sales_price_tax_inclusive !== 0;
        const isMrpInclusive = p.mrp_tax_inclusive !== 0;
        const spTax = isSalesInclusive ? sp : sp * (1 + gst / 100);
        const rpu = spTax / validPackVal;

        productRows.push(`
          <tr>
            <td>${esc(p.barcode)}</td>
            <td>${esc(p.name)}${formatPackSize(p.pack_size_value ?? p.packSizeValue, p.pack_size_unit ?? p.packSizeUnit)
              ? ` <span class="muted">(${esc(formatPackSize(p.pack_size_value ?? p.packSizeValue, p.pack_size_unit ?? p.packSizeUnit))})</span>`
              : ""}</td>
            <td>${gst}%</td>
            <td>${esc(String(p.unit || "pcs"))}</td>
            <td>₹${cp.toFixed(2)}</td>
            <td>₹${cpTax.toFixed(2)}</td>
            <td>₹${mrp.toFixed(2)}</td>
            <td>${isMrpInclusive ? "Yes" : "No"}</td>
            <td>₹${spTax.toFixed(2)}</td>
            <td>${isSalesInclusive ? "Yes" : "No"}</td>
            <td>₹${rpu.toFixed(2)}</td>
            <td>
              <div class="table-actions">
                <button type="button" onclick="startEditProduct(${p.id})">Edit</button>
                <button type="button" onclick="toggleProductArchived(${p.id}, ${Number(p.is_archived || p.isArchived || 0) === 1 ? 0 : 1})">${
                  Number(p.is_archived || p.isArchived || 0) === 1 ? "Restore" : "Archive"
                }</button>
                <button type="button" onclick="deleteProduct(${p.id})">Delete</button>
                <button type="button" onclick="printProductLabel(${p.id})">Label</button>
              </div>
            </td>
          </tr>
        `);
      });

      if (products.length > 100) {
        productRows.push(`<tr><td colspan="12" style="text-align: center; background: #fff3cd; color: #856404; font-weight: 500; padding: 12px;">Showing top 100 of ${products.length} products. Please search or use filters to find specific items.</td></tr>`);
      }

      productTableBody.innerHTML = productRows.length
        ? productRows.join("")
        : `<tr><td colspan="12">No matching products found.</td></tr>`;
    }

    function startEditProduct(id) {
      const product = allProductsCache.find((p) => Number(p.id) === Number(id));
      if (!product) {
        showMessage("Product not found", true);
        return;
      }

      editingProductId = Number(id);
      document.getElementById("pName").value = String(product.name || "");
      document.getElementById("pCategory").value = String(product.category_name || "");
      document.getElementById("pBarcode").value = String(product.barcode || "");
      document.getElementById("pMrp").value = product.mrp > 0 ? String(product.mrp) : "";
      // Populate cost price and back-calculate labour %
      const loadedCostPrice = Number(product.cost_price ?? product.costPrice ?? 0);
      const loadedSellingPrice = Number(product.price ?? 0);
      document.getElementById("pCostPrice").value = loadedCostPrice > 0 ? String(loadedCostPrice) : "";
      if (loadedCostPrice > 0 && loadedSellingPrice > loadedCostPrice) {
        const impliedMargin = ((loadedSellingPrice - loadedCostPrice) / loadedCostPrice) * 100;
        document.getElementById("pLabourPercent").value = impliedMargin.toFixed(2);
      } else {
        document.getElementById("pLabourPercent").value = "";
      }
      document.getElementById("pPrice").value = String(product.price ?? "");
      document.getElementById("pUnit").value = String(product.unit || "pcs");
      document.getElementById("pPackValue").value = String(product.pack_size_value ?? product.packSizeValue ?? "");
      document.getElementById("pPackUnit").value = String(product.pack_size_unit ?? product.packSizeUnit ?? "");
      document.getElementById("pGst").value = String(product.gst_percent ?? 0);
      document.getElementById("pHsn").value = String(product.hsn_code || "");
      document.getElementById("pStock").value = String(product.stock ?? 0);
      productSaveBtn.textContent = "Update Product";
      productCancelBtn.style.display = "";
      document.getElementById("pName").focus();
    }

    function focusNextMissingProductField() {
      const fieldChecks = [
        { id: "pName", valid: () => document.getElementById("pName").value.trim() },
        { id: "pPrice", valid: () => Number.isFinite(Number(document.getElementById("pPrice").value)) },
      ];

      const nextField = fieldChecks.find((field) => !field.valid());
      if (nextField) {
        document.getElementById(nextField.id)?.focus();
        return false;
      }
      return true;
    }

    async function addProduct() {
      const name = document.getElementById("pName").value.trim();
      const categoryName = document.getElementById("pCategory").value.trim();
      let barcode = document.getElementById("pBarcode").value.trim();
      const costPrice = Number(document.getElementById("pCostPrice").value || 0);
      const mrp = Number(document.getElementById("pMrp").value || 0);
      const price = Number(document.getElementById("pPrice").value);
      const unit = String(document.getElementById("pUnit").value || "").trim() || "pcs";
      const packSizeValueRaw = Number(document.getElementById("pPackValue").value || 0);
      const packSizeValue = Number.isFinite(packSizeValueRaw) ? packSizeValueRaw : NaN;
      const packSizeUnit = String(document.getElementById("pPackUnit").value || "").trim();
      const gstPercent = Number(document.getElementById("pGst").value || 0);
      const hsnCode = String(document.getElementById("pHsn").value || "").trim();
      const stock = Number(document.getElementById("pStock").value) || 0;

      if (!barcode) {
        barcode = await window.api.generateBarcode();
        document.getElementById("pBarcode").value = barcode;
      }

      if (!name || !barcode || !Number.isFinite(price) || !Number.isFinite(stock)) {
        return showMessage("Fill all product fields correctly", true);
      }
      if (price < 0 || stock < 0) {
        return showMessage("Price and stock cannot be negative", true);
      }
      if (!Number.isFinite(gstPercent) || gstPercent < 0 || gstPercent > 100) {
        return showMessage("GST % must be between 0 and 100", true);
      }
      if (gstPercent > 0 && !hsnCode) {
        return showMessage("HSN is required when GST % is greater than 0", true);
      }
      if (hsnCode && !/^\d{4,8}$/.test(hsnCode)) {
        return showMessage("HSN must be 4 to 8 digits", true);
      }
      if (unit.length > 12) {
        return showMessage("Unit is too long", true);
      }
      if (!Number.isFinite(packSizeValue) || packSizeValue < 0) {
        return showMessage("Invalid pack size value", true);
      }
      if (packSizeValue > 0 && !packSizeUnit) {
        return showMessage("Select pack size unit", true);
      }
      if (packSizeUnit && packSizeValue <= 0) {
        return showMessage("Enter pack size value", true);
      }
      if (packSizeUnit && packSizeUnit.length > 12) {
        return showMessage("Pack size unit is too long", true);
      }

      try {
        const payload = {
          name,
          categoryName,
          barcode,
          price,
          unit,
          packSizeValue,
          packSizeUnit,
          gstPercent,
          hsnCode,
          stock,
          costPrice,
          mrp,
          salesPriceTaxInclusive: document.getElementById("salesPriceTaxInclusive").value,
          mrpTaxInclusive: document.getElementById("mrpTaxInclusive").value,
          performedBy: getActorTag(),
        };

        if (editingProductId) {
          await window.api.updateProduct({
            id: editingProductId,
            ...payload,
          });
        } else {
          await window.api.addProduct(payload);
        }
      } catch (err) {
        return showMessage(err?.message || "Unable to save product", true);
      }

      const successText = editingProductId ? "Product updated" : "Product added";
      resetProductForm();
      showMessage(successText, true);
      await loadCategories();
      await loadProducts();
      document.getElementById("pName").focus();
    }

    async function loadProducts(includeArchived = true) {
      const products = await window.api.getAllProducts(includeArchived);
      allProductsCache = Array.isArray(products) ? products : [];
      renderProductsTable();
    }

    function renderStockAdjustmentProductList() {
      const q = String(stockAdjustProductSearchInput?.value || "").trim().toLowerCase();
      const items = allProductsCache.filter((p) => Number(p.isArchived || 0) === 0 && (!q || String(p.name || "").toLowerCase().includes(q) || String(p.barcode || "").toLowerCase().includes(q)));
      stockAdjustProductList.innerHTML = items.slice(0, 100)
        .map(
          (p) =>
            `<option value="${esc(p.name)}" data-id="${p.id}">${esc(p.name)}${p.barcode ? ` - ${esc(p.barcode)}` : ""}</option>`,
        )
        .join("");
    }

    function getSelectedStockAdjustmentProduct() {
      const search = String(stockAdjustProductSearchInput.value || "").trim().toLowerCase();
      if (!search) return null;
      return (
        allProductsCache.find((p) => String(p.name || "").toLowerCase() === search) ||
        allProductsCache.find((p) => String(p.barcode || "").toLowerCase() === search) ||
        allProductsCache.find((p) =>
          `${String(p.name || "").toLowerCase()} - ${String(p.barcode || "").toLowerCase()}` === search,
        ) ||
        allProductsCache.find((p) => String(p.name || "").toLowerCase().includes(search))
      );
    }

    function updateStockAdjustmentSelectedProduct() {
      renderStockAdjustmentProductList();
      const product = getSelectedStockAdjustmentProduct();
      stockAdjustCurrentStockInput.value = product ? String(Number(product.stock || 0)) : "";
    }

    function getFilteredStockAdjustments() {
      const search = String(stockAdjustSearchInput.value || "").trim().toLowerCase();
      const type = String(stockAdjustFilterTypeInput.value || "").trim().toLowerCase();
      const dateFrom = String(stockAdjustDateFromInput.value || "").trim();
      const dateTo = String(stockAdjustDateToInput.value || "").trim();

      return stockAdjustmentsCache.filter((row) => {
        const createdAt = String(row.createdAt || "");
        const rowDate = createdAt.length >= 10 ? createdAt.slice(0, 10) : "";
        const blob = `${row.productName || ""} ${row.barcode || ""} ${row.reason || ""} ${row.performedBy || ""}`.toLowerCase();
        if (search && !blob.includes(search)) return false;
        if (type && String(row.adjustmentType || "").toLowerCase() !== type) return false;
        if (dateFrom && rowDate && rowDate < dateFrom) return false;
        if (dateTo && rowDate && rowDate > dateTo) return false;
        return true;
      });
    }

    function renderStockAdjustmentsTable() {
      const rows = getFilteredStockAdjustments();
      stockAdjustmentsTable.innerHTML = rows.length
        ? rows
            .map(
              (row) => `
                <tr>
                  <td>${row.id}</td>
                  <td>${esc(String(row.productName || "-"))}</td>
                  <td>${esc(String(row.barcode || "-"))}</td>
                  <td>${esc(String(row.adjustmentType || "-").toUpperCase())}</td>
                  <td>${Number(row.qtyBefore || 0)}</td>
                  <td>${Number(row.qtyChange || 0)}</td>
                  <td>${Number(row.qtyAfter || 0)}</td>
                  <td>${esc(String(row.reason || "-"))}</td>
                  <td>${esc(String(row.createdAt || "-"))}</td>
                  <td>${esc(String(row.performedBy || "-"))}</td>
                  <td>${Number(row.isReversed || 0) === 1 ? "Reversed" : "Active"}</td>
                  <td>${esc(String(row.reversedAt || "-"))}</td>
                  <td>${esc(String(row.reversedBy || "-"))}</td>
                  <td>
                    ${
                      Number(row.isReversed || 0) === 1
                        ? `<span class="muted">Reversed</span>`
                        : `<button type="button" class="stock-adjust-reverse-btn" data-adjustment-id="${row.id}">Reverse</button>`
                    }
                  </td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="14">No stock adjustments found.</td></tr>`;
    }

    async function loadStockAdjustments() {
      if (!window.api.getStockAdjustments) return;
      const rows = await window.api.getStockAdjustments();
      stockAdjustmentsCache = Array.isArray(rows) ? rows : [];
      renderStockAdjustmentsTable();
    }

    async function loadStockAdjustmentsScreen() {
      await loadProducts(false);
      renderStockAdjustmentProductList();
      updateStockAdjustmentSelectedProduct();
      await loadStockAdjustments();
    }

    function clearStockAdjustmentFilters() {
      stockAdjustSearchInput.value = "";
      stockAdjustFilterTypeInput.value = "";
      stockAdjustDateFromInput.value = "";
      stockAdjustDateToInput.value = "";
      renderStockAdjustmentsTable();
    }

    function exportStockAdjustmentsCsv() {
      const rows = getFilteredStockAdjustments();
      if (!rows.length) {
        setStockAdjustmentMessage("No stock adjustments to export.");
        return;
      }

      const header = [
        "ID",
        "Product",
        "Barcode",
        "Type",
        "Before",
        "Change",
        "After",
        "Reason",
        "Time",
        "By",
      ];
      const lines = [header.join(",")];

      rows.forEach((row) => {
        lines.push(
          [
            row.id,
            row.productName || "-",
            forceExcelText(row.barcode || "-"),
            String(row.adjustmentType || "").toUpperCase(),
            Number(row.qtyBefore || 0),
            Number(row.qtyChange || 0),
            Number(row.qtyAfter || 0),
            row.reason || "-",
            forceExcelText(`${row.createdAt || "-"} IST`),
            row.performedBy || "-",
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `stock-adjustments-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStockAdjustmentMessage("Stock adjustments exported.");
    }

    async function saveStockAdjustment() {
      if (!window.api.createStockAdjustment) {
        setStockAdjustmentMessage("Stock adjustment API not available.");
        return;
      }
      const product = getSelectedStockAdjustmentProduct();
      if (!product) {
        setStockAdjustmentMessage("Select a valid product.");
        return;
      }

      try {
        await window.api.createStockAdjustment({
          productId: product.id,
          adjustmentType: stockAdjustTypeInput.value,
          quantity: Number(stockAdjustQtyInput.value || 0),
          reason: String(stockAdjustReasonInput.value || "").trim(),
          performedBy: getActorTag(),
        });
        stockAdjustQtyInput.value = "";
        stockAdjustReasonInput.value = "";
        stockAdjustProductSearchInput.value = "";
        stockAdjustCurrentStockInput.value = "";
        await loadStockAdjustmentsScreen();
        setStockAdjustmentMessage("Stock adjusted successfully.");
      } catch (err) {
        setStockAdjustmentMessage(err?.message || "Unable to save stock adjustment.");
      }
    }

    async function reverseStockAdjustment(adjustmentId) {
      if (!window.api.reverseStockAdjustment) {
        setStockAdjustmentMessage("Reverse API not available.");
        return;
      }
      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setStockAdjustmentMessage("Enter Admin PIN in Admin section first.");
        return;
      }
      const yes = confirm(`Reverse stock adjustment #${adjustmentId}?`);
      if (!yes) return;

      try {
        await window.api.reverseStockAdjustment(adjustmentId, pin, getActorTag());
        await loadProducts(false);
        await loadStockAdjustments();
        updateStockAdjustmentSelectedProduct();
        setStockAdjustmentMessage("Stock adjustment reversed successfully.");
      } catch (err) {
        setStockAdjustmentMessage(cleanIpcError(err, "Unable to reverse stock adjustment."));
      }
    }

    async function toggleProductArchived(id, archived) {
      if (!window.api.setProductArchived) {
        showMessage("Archive API not available", true);
        return;
      }
      try {
        await window.api.setProductArchived(id, archived, getActorTag());
        if (Number(editingProductId) === Number(id) && archived) {
          resetProductForm();
        }
        cart = cart.filter((item) => item.id !== id);
        renderCart();
        await loadProducts(true);
        showMessage(archived ? "Product archived" : "Product restored", true);
      } catch (err) {
        showMessage(err?.message || "Unable to update product status", true);
      }
    }

    async function deleteProduct(id) {
      await window.api.deleteProduct(id, getActorTag());
      if (Number(editingProductId) === Number(id)) {
        resetProductForm();
      }
      cart = cart.filter((item) => item.id !== id);
      renderCart();
      await loadCategories();
      await loadProducts();
    }

    function parseCsvLine(line) {
      const values = [];
      let current = "";
      let inQuotes = false;

      for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];
        const next = line[i + 1];
        if (ch === '"') {
          if (inQuotes && next === '"') {
            current += '"';
            i += 1;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (ch === "," && !inQuotes) {
          values.push(current.trim());
          current = "";
        } else {
          current += ch;
        }
      }
      values.push(current.trim());
      return values;
    }

    function mapImportedRows(headers, rows) {
      const cleanStr = (s) => String(s || "").toLowerCase().replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
      const lowerHeaders = headers.map(cleanStr);
      
      const hasName = lowerHeaders.some(h => ["name", "item description", "product name"].includes(h));
      const hasPrice = lowerHeaders.some(h => ["price", "sales price", "selling price"].includes(h));
      if (!hasName || !hasPrice) {
        throw new Error(`Missing required columns: Item Description (or Name) and Sales Price (or Price). Found headers: ${lowerHeaders.join(", ")}`);
      }

      return rows.map((row) => {
        const lowerRow = {};
        for (const [k, v] of Object.entries(row)) {
          lowerRow[cleanStr(k)] = String(v || "").trim();
        }

        const read = (keys, fallback = "") => {
          const keyArr = Array.isArray(keys) ? keys : [keys];
          for (const k of keyArr) {
            if (lowerRow[k] !== undefined && lowerRow[k] !== "") {
              return lowerRow[k];
            }
          }
          return fallback;
        };

        return {
          name: read(["name", "item description", "product name"]),
          barcode: read(["barcode", "sku", "item code"]),
          price: read(["price", "sales price", "selling price"]),
          cost_price: read(["cost price", "cost_price", "cost", "purchase price"]),
          mrp: read(["mrp"]),
          stock: read(["stock", "qty", "quantity"], "0"),
          unit: read(["unit", "uom", "measure"], "pcs"),
          packSizeValue: read(["pack_size_value", "packsize_value", "packsize"]),
          packSizeUnit: read(["pack_size_unit", "packsize_unit"]),
          packSize: read(["pack_size", "packsize", "size"]),
          categoryName: read(["category", "group", "category_name"]),
          gstPercent: read(["gst", "gst %", "gst percent", "gst_percent"], "0"),
          hsnCode: read(["hsn", "hsn code", "hsn_code"]),
        };
      });
    }

    async function importProductsCsv() {
      const file = csvImportFileInput.files && csvImportFileInput.files[0];
      if (!file) {
        showMessage("Choose a file first", true);
        return;
      }
      if (!window.api.importProducts || !window.api.parseExcelFile) {
        showMessage("Import API not available", true);
        return;
      }

      try {
        const parsed = await window.api.parseExcelFile(file.path);
        const mappedRows = mapImportedRows(parsed.headers, parsed.rows);
        const result = await window.api.importProducts(mappedRows, getActorTag());
        await loadCategories();
        await loadProducts();
        csvImportFileInput.value = "";

        if (Array.isArray(result.errors) && result.errors.length) {
          showMessage(
            `Imported ${result.imported} row(s), skipped ${result.skipped}. First issue: ${result.errors[0]}`,
            true,
          );
          return;
        }
        showMessage(`Imported ${result.imported} product(s) successfully`, true);
      } catch (err) {
        showMessage(err?.message || "Unable to import Excel/CSV", true);
      }
    }

    function getFilteredBillingCustomers() {
      const search = String(billingCustomerSearchInput.value || "").trim().toLowerCase();
      const activeCustomers = customersCache.filter((c) => Number(c.isActive ?? 1) === 1);
      if (!search) return activeCustomers;
      return activeCustomers.filter((c) => {
        const name = String(c.name || "").toLowerCase();
        const phone = String(c.phone || "").toLowerCase();
        return name.includes(search) || phone.includes(search);
      });
    }

    function renderBillingCustomers(selectedId = "") {
      const selected = String(selectedId || billingCustomerSelect.value || "");
      const rows = getFilteredBillingCustomers();
      billingCustomerSelect.innerHTML = `<option value="">Walk-in Customer</option>${customersCache
        .filter((c) => rows.some((r) => Number(r.id) === Number(c.id)))
        .map(
          (c) =>
            `<option value="${c.id}">${esc(c.name)}${c.phone ? ` - ${esc(c.phone)}` : ""}</option>`,
        )
        .join("")}`;
      billingCustomerSelect.value = customersCache.some((c) => String(c.id) === selected) ? selected : "";
    }

    function filterBillingCustomers() {
      const selectedBefore = String(billingCustomerSelect.value || "");
      renderBillingCustomers(selectedBefore);
      const search = String(billingCustomerSearchInput.value || "").trim().toLowerCase();
      if (!search) return;
      const exact = customersCache.find((c) => {
        return (
          String(c.phone || "").toLowerCase() === search ||
          String(c.name || "").toLowerCase() === search
        );
      });
      if (exact) {
        billingCustomerSelect.value = String(exact.id);
        onBillingCustomerChange();
      }
    }

    async function refreshBillingCustomers(selectedId = "") {
      if (!window.api.getCustomers) return;
      const customers = await window.api.getCustomers();
      customersCache = Array.isArray(customers) ? customers : [];
      renderBillingCustomers(selectedId);
      syncLoyaltyState();
      const custElem = document.getElementById("customers");
      if (custElem && custElem.style.display !== "none") {
        renderCustomersTable();
      }
    }

    function resetCustomerForm() {
      editingCustomerId = null;
      customerNameInput.value = "";
      customerPhoneInput.value = "";
      customerEmailInput.value = "";
      customerAddressInput.value = "";
      customerDiscountInput.value = "";
      customerSaveBtn.textContent = "Add Customer";
      customerCancelBtn.style.display = "none";
    }

    function cancelCustomerEdit() {
      resetCustomerForm();
      setCustomerMessage("Edit cancelled.");
    }

    function getFilteredCustomers() {
      const search = String(customerSearchInput.value || "").trim().toLowerCase();
      return customersCache.filter((c) => {
        if (!search) return true;
        return (
          String(c.name || "").toLowerCase().includes(search) ||
          String(c.phone || "").toLowerCase().includes(search)
        );
      });
    }

    function renderCustomersTable() {
      const rows = getFilteredCustomers();
      if (totalCustomersCount) totalCustomersCount.textContent = String(rows.length || 0);
      customersTable.innerHTML = rows.length
        ? rows
            .map(
              (c) => `
                <tr>
                  <td>
                    <div class="customer-name">${esc(c.name)}</div>
                    <div class="customer-contact">${esc(c.email || "No email")}</div>
                  </td>
                  <td>
                    <div class="customer-name">${esc(c.phone || "-")}</div>
                    <div class="customer-contact">Loyalty: ${Number(c.loyaltyPoints || 0)} pts</div>
                  </td>
                  <td>Rs. ${Number(c.totalSpend || 0).toFixed(2)}</td>
                  <td>${Number(c.visitCount || 0)} visits</td>
                  <td>
                    <div class="table-actions">
                      <button type="button" onclick="startEditCustomer(${c.id})">Edit</button>
                      <button type="button" onclick="viewCustomerHistory(${c.id})">History</button>
                      <button type="button" onclick="toggleCustomerActive(${c.id}, ${Number(c.isActive ?? 1) === 1 ? 0 : 1})">${
                        Number(c.isActive ?? 1) === 1 ? "Deactivate" : "Activate"
                      }</button>
                      <button type="button" onclick="deleteCustomer(${c.id})">Delete</button>
                    </div>
                  </td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="5">No customers found.</td></tr>`;
    }

    function startEditCustomer(id) {
      const customer = customersCache.find((c) => Number(c.id) === Number(id));
      if (!customer) {
        setCustomerMessage("Customer not found.");
        return;
      }
      editingCustomerId = Number(id);
      customerNameInput.value = String(customer.name || "");
      customerPhoneInput.value = String(customer.phone || "");
      customerEmailInput.value = String(customer.email || "");
      customerAddressInput.value = String(customer.address || "");
      customerDiscountInput.value = String(customer.defaultDiscount || 0);
      customerSaveBtn.textContent = "Update Customer";
      customerCancelBtn.style.display = "";
      customerNameInput.focus();
    }

    async function saveCustomer() {
      const payload = {
        name: String(customerNameInput.value || "").trim(),
        phone: String(customerPhoneInput.value || "").trim(),
        email: String(customerEmailInput.value || "").trim(),
        address: String(customerAddressInput.value || "").trim(),
        defaultDiscount: Number(customerDiscountInput.value || 0),
        performedBy: getActorTag(),
      };

      if (!payload.name) {
        setCustomerMessage("Customer name is required.");
        return;
      }

      try {
        if (editingCustomerId) {
          await window.api.updateCustomer({ id: editingCustomerId, ...payload });
          setCustomerMessage("Customer updated successfully.");
        } else {
          await window.api.createCustomer(payload);
          setCustomerMessage("Customer created successfully.");
        }
        resetCustomerForm();
        await refreshBillingCustomers();
      } catch (err) {
        setCustomerMessage(err?.message || "Unable to save customer.");
      }
    }

    async function loadCustomers() {
      if (!salesCache.length && window.api.getAllSales) {
        try {
          salesCache = await window.api.getAllSales();
        } catch (_err) {
          // ignore if sales not available
        }
      }
      await refreshBillingCustomers();
      customerHistoryPanel.style.display = "none";
      customersCache = customersCache.map((c) => {
        const stats = salesCache
          .filter((s) => Number(s.customer_id || s.customerId || 0) === Number(c.id))
          .reduce(
            (acc, s) => {
              acc.totalSpend += Number(s.total || 0);
              acc.visitCount += 1;
              return acc;
            },
            { totalSpend: 0, visitCount: 0 },
          );
        return { ...c, totalSpend: stats.totalSpend, visitCount: stats.visitCount };
      });
      renderCustomersTable();
    }

    async function viewCustomerHistory(id) {
      if (!window.api.getCustomerHistory) return;
      try {
        const result = await window.api.getCustomerHistory(id);
        currentCustomerHistoryData = result;
        const customer = result?.customer || {};
        const stats = result?.stats || {};
        const sales = Array.isArray(result?.sales) ? result.sales : [];
        customerHistoryPanel.style.display = "";
        customerHistoryTitle.textContent = `Customer History - ${customer.name || "Customer"}`;
        customerHistorySummary.textContent = `Phone: ${customer.phone || "-"} | Visits: ${
          stats.visitCount || 0
        } | Total Spend: Rs. ${Number(stats.totalSpend || 0).toFixed(2)} | Loyalty Points: ${
          customer.loyaltyPoints || 0
        } | Earned: ${Number(stats.totalEarnedPoints || 0)} | Redeemed: ${Number(
          stats.totalRedeemedPoints || 0,
        )} pts / Rs. ${Number(stats.totalRedeemedAmount || 0).toFixed(2)}`;
        customerHistoryTable.innerHTML = sales.length
          ? sales
              .map(
                (sale) => `
                  <tr>
                    <td>${sale.id}</td>
                    <td>Rs. ${Number(sale.total || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(sale.discount || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(sale.loyaltyRedeemedAmount || 0).toFixed(2)}</td>
                    <td>${Number(sale.loyaltyRedeemedPoints || 0)}</td>
                    <td>${esc(String(sale.paymentMode || "-").toUpperCase())}</td>
                    <td>${esc(sale.date || "-")}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="7">No purchase history found.</td></tr>`;
      } catch (err) {
        currentCustomerHistoryData = null;
        setCustomerMessage(err?.message || "Unable to load customer history.");
      }
    }

    async function printCustomerStatement() {
      if (!currentCustomerHistoryData) {
        setCustomerMessage("Open a customer history first.");
        return;
      }
      const customer = currentCustomerHistoryData.customer || {};
      const stats = currentCustomerHistoryData.stats || {};
      const sales = Array.isArray(currentCustomerHistoryData.sales) ? currentCustomerHistoryData.sales : [];

      const rowsHtml = sales.length
        ? sales
            .map(
              (sale) => `
                <tr>
                  <td>${sale.id}</td>
                  <td>Rs. ${Number(sale.total || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(sale.discount || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(sale.loyaltyRedeemedAmount || 0).toFixed(2)}</td>
                  <td>${Number(sale.loyaltyRedeemedPoints || 0)}</td>
                  <td>${esc(String(sale.paymentMode || "-").toUpperCase())}</td>
                  <td>${esc(String(sale.date || "-"))}</td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="7">No purchase history found.</td></tr>`;

      const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Customer Statement</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; }
    h1 { margin: 0 0 4px; font-size: 24px; }
    .muted { color:#5f6f86; margin-bottom: 12px; }
    .cards { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin:14px 0; }
    .card { border:1px solid #d9e2ef; border-radius:10px; padding:10px; }
    .label { font-size:12px; color:#5f6f86; }
    .value { font-size:18px; font-weight:700; margin-top:4px; }
    table { width:100%; border-collapse:collapse; margin-top:12px; }
    th, td { border:1px solid #d3d8e0; padding:8px; font-size:13px; }
    th { background:#f2f5fa; text-align:left; }
  </style>
</head>
<body>
  <h1>Customer Statement</h1>
  <div class="muted">Generated on ${esc(new Date().toLocaleString())}</div>
  <div><b>Name:</b> ${esc(customer.name || "-")}</div>
  <div><b>Phone:</b> ${esc(customer.phone || "-")}</div>
  <div><b>Email:</b> ${esc(customer.email || "-")}</div>
  <div><b>Address:</b> ${esc(customer.address || "-")}</div>
  <div class="cards">
    <div class="card"><div class="label">Visits</div><div class="value">${Number(stats.visitCount || 0)}</div></div>
    <div class="card"><div class="label">Total Spend</div><div class="value">Rs. ${Number(stats.totalSpend || 0).toFixed(2)}</div></div>
    <div class="card"><div class="label">Earned Points</div><div class="value">${Number(stats.totalEarnedPoints || 0)}</div></div>
    <div class="card"><div class="label">Redeemed</div><div class="value">${Number(stats.totalRedeemedPoints || 0)} pts</div></div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Sale ID</th>
        <th>Total</th>
        <th>Discount</th>
        <th>Loyalty Redeem</th>
        <th>Points Used</th>
        <th>Payment</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;

      try {
        if (window.api.printReceipt) {
          const result = await window.api.printReceipt(html, false);
          if (result?.mode === "preview_pdf") {
            setCustomerMessage("Customer statement preview opened in PDF.");
          }
          return;
        }
      } catch (err) {
        setCustomerMessage(err?.message || "Unable to print customer statement.");
        return;
      }
    }

    function exportCustomerStatementCsv() {
      if (!currentCustomerHistoryData) {
        setCustomerMessage("Open a customer history first.");
        return;
      }

      const customer = currentCustomerHistoryData.customer || {};
      const stats = currentCustomerHistoryData.stats || {};
      const sales = Array.isArray(currentCustomerHistoryData.sales) ? currentCustomerHistoryData.sales : [];
      const lines = [];

      lines.push(["Customer Name", customer.name || "-"].map(escapeCsvCell).join(","));
      lines.push(["Phone", forceExcelText(customer.phone || "-")].map(escapeCsvCell).join(","));
      lines.push(["Email", customer.email || "-"].map(escapeCsvCell).join(","));
      lines.push(["Address", customer.address || "-"].map(escapeCsvCell).join(","));
      lines.push(["Visits", Number(stats.visitCount || 0)].map(escapeCsvCell).join(","));
      lines.push(["Total Spend", Number(stats.totalSpend || 0).toFixed(2)].map(escapeCsvCell).join(","));
      lines.push(["Current Loyalty Points", Number(customer.loyaltyPoints || 0)].map(escapeCsvCell).join(","));
      lines.push(["Total Earned Points", Number(stats.totalEarnedPoints || 0)].map(escapeCsvCell).join(","));
      lines.push(["Total Redeemed Points", Number(stats.totalRedeemedPoints || 0)].map(escapeCsvCell).join(","));
      lines.push(["Total Redeemed Amount", Number(stats.totalRedeemedAmount || 0).toFixed(2)].map(escapeCsvCell).join(","));
      lines.push("");
      lines.push(
        [
          "Sale ID",
          "Total",
          "Discount",
          "Loyalty Redeem Amount",
          "Points Used",
          "Payment",
          "Date",
        ].join(","),
      );

      sales.forEach((sale) => {
        lines.push(
          [
            sale.id,
            Number(sale.total || 0).toFixed(2),
            Number(sale.discount || 0).toFixed(2),
            Number(sale.loyaltyRedeemedAmount || 0).toFixed(2),
            Number(sale.loyaltyRedeemedPoints || 0),
            String(sale.paymentMode || "").toUpperCase(),
            forceExcelText(`${sale.date || "-"} IST`),
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const safeName = String(customer.name || "customer").replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "");
      a.href = url;
      a.download = `${safeName || "customer"}-statement.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setCustomerMessage("Customer statement exported.");
    }

    async function deleteCustomer(id) {
      if (!window.api.deleteCustomer) {
        setCustomerMessage("Delete customer API not available.");
        return;
      }

      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setCustomerMessage("Enter Admin PIN in Admin section first.");
        return;
      }

      const yes = confirm("Delete this customer?");
      if (!yes) return;

      try {
        await window.api.deleteCustomer(id, pin, getActorTag());
        if (Number(editingCustomerId) === Number(id)) {
          resetCustomerForm();
        }
        if (String(billingCustomerSelect.value || "") === String(id)) {
          billingCustomerSelect.value = "";
          billingCustomerSearchInput.value = "";
          onBillingCustomerChange();
        }
        customerHistoryPanel.style.display = "none";
        await refreshBillingCustomers();
        setCustomerMessage("Customer deleted successfully.");
      } catch (err) {
        setCustomerMessage(err?.message || "Unable to delete customer.");
      }
    }

    async function toggleCustomerActive(id, nextState) {
      if (!window.api.setCustomerActive) {
        setCustomerMessage("Customer status API not available.");
        return;
      }

      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setCustomerMessage("Enter Admin PIN in Admin section first.");
        return;
      }

      try {
        await window.api.setCustomerActive(id, nextState, pin, getActorTag());
        if (!nextState && String(billingCustomerSelect.value || "") === String(id)) {
          billingCustomerSelect.value = "";
          billingCustomerSearchInput.value = "";
          onBillingCustomerChange();
        }
        await refreshBillingCustomers();
        setCustomerMessage(`Customer ${nextState ? "activated" : "deactivated"} successfully.`);
      } catch (err) {
        setCustomerMessage(err?.message || "Unable to change customer status.");
      }
    }

    function setKhataMessage(text = "") {
      if (!khataMessage) return;
      khataMessage.textContent = text;
      if (!text) return;
      setTimeout(() => {
        if (khataMessage.textContent === text) khataMessage.textContent = "";
      }, 2200);
    }

    function updateKhataBalanceDisplay() {
      if (!khataBalanceText || !khataEntryAccountSelect) return;
      const accountId = Number(khataEntryAccountSelect.value || 0);
      const account = khataAccountsCache.find((acc) => Number(acc.id) === accountId);
      khataBalanceText.textContent = account ? Number(account.currentBalance || 0).toFixed(2) : "0.00";
    }

    function renderKhataAccounts() {
      if (!khataAccountsTable) return;
      if (!Array.isArray(khataAccountsCache) || khataAccountsCache.length === 0) {
        khataAccountsTable.innerHTML = `<tr><td colspan="6">No khata accounts found.</td></tr>`;
        return;
      }
      khataAccountsTable.innerHTML = khataAccountsCache
        .map((acc) => {
          const balance = Number(acc.currentBalance || 0).toFixed(2);
          const statusText = Number(acc.isActive ?? 1) === 1 ? "Active" : "Inactive";
          const toggleLabel = Number(acc.isActive ?? 1) === 1 ? "Disable" : "Enable";
          const nextState = Number(acc.isActive ?? 1) === 1 ? 0 : 1;
          return `
            <tr>
              <td>${acc.id}</td>
              <td>${esc(acc.name || "")}</td>
              <td>${esc(acc.phone || "-")}</td>
              <td>Rs. ${balance}</td>
              <td>${statusText}</td>
              <td>
                <button type="button" onclick="selectKhataAccount(${acc.id})">View</button>
                <button type="button" onclick="toggleKhataAccount(${acc.id}, ${nextState})">${toggleLabel}</button>
              </td>
            </tr>
          `;
        })
        .join("");
    }

    function renderKhataEntries() {
      if (!khataEntriesTable) return;
      if (!Array.isArray(khataEntriesCache) || khataEntriesCache.length === 0) {
        khataEntriesTable.innerHTML = `<tr><td colspan="6">No ledger entries found.</td></tr>`;
        return;
      }
      khataEntriesTable.innerHTML = khataEntriesCache
        .map((entry) => {
          const typeLabel = String(entry.entryType || "").toUpperCase();
          return `
            <tr>
              <td>${entry.id}</td>
              <td>${typeLabel}</td>
              <td>Rs. ${Number(entry.amount || 0).toFixed(2)}</td>
              <td>${esc(entry.note || "-")}</td>
              <td>${entry.saleId ? entry.saleId : "-"}</td>
              <td>${esc(entry.createdAt || "-")}</td>
            </tr>
          `;
        })
        .join("");
    }

    function populateKhataAccountSelect() {
      if (!khataEntryAccountSelect) return;
      const selected = String(khataEntryAccountSelect.value || "");
      const options = khataAccountsCache
        .filter((acc) => Number(acc.isActive ?? 1) === 1)
        .map(
          (acc) =>
            `<option value="${acc.id}">${esc(acc.name || "")}${acc.phone ? ` (${esc(acc.phone)})` : ""}</option>`,
        )
        .join("");
      khataEntryAccountSelect.innerHTML = `<option value="">Select account</option>${options}`;
      if (selected && khataAccountsCache.some((acc) => String(acc.id) === selected)) {
        khataEntryAccountSelect.value = selected;
      }
      updateKhataBalanceDisplay();
    }

    // ─── KHATA TAB SWITCHING ─────────────────────────────────────────────────
    let _currentKhataTab = "customer";
    let _skKhataCurrentId = null;

    function switchKhataTab(tab) {
      _currentKhataTab = tab;
      const custTab  = document.getElementById("customerKhataTab");
      const suppTab  = document.getElementById("supplierKhataTab");
      const btnCust  = document.getElementById("tabCustomerKhata");
      const btnSupp  = document.getElementById("tabSupplierKhata");
      if (!custTab || !suppTab) return;

      if (tab === "customer") {
        custTab.style.display = "";
        suppTab.style.display = "none";
        btnCust.style.borderBottomColor = "#1d4ed8";
        btnCust.style.color = "#1d4ed8";
        btnSupp.style.borderBottomColor = "transparent";
        btnSupp.style.color = "#94a3b8";
      } else {
        custTab.style.display = "none";
        suppTab.style.display = "";
        btnCust.style.borderBottomColor = "transparent";
        btnCust.style.color = "#94a3b8";
        btnSupp.style.borderBottomColor = "#1d4ed8";
        btnSupp.style.color = "#1d4ed8";
        loadSupplierKhataAccounts();
      }
    }

    async function loadSupplierKhataAccounts() {
      const tbody = document.getElementById("skAccountsTable");
      const msg   = document.getElementById("skOverviewMsg");
      if (!tbody) return;
      msg.textContent = "Loading...";
      try {
        const suppliers = await window.api.getAllSupplierBalances();
        if (!suppliers.length) {
          tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;padding:16px;color:#94a3b8;">No suppliers found</td></tr>';
          msg.textContent = "No suppliers yet.";
          return;
        }
        const totalDue = suppliers.reduce((s, r) => s + (r.balance > 0 ? r.balance : 0), 0);
        msg.innerHTML = `${suppliers.length} suppliers &nbsp;|&nbsp; Total Due: <b style="color:#dc2626;">₹${totalDue.toFixed(2)}</b>`;
        tbody.innerHTML = suppliers.map(s => {
          const balColor = s.balance > 0 ? "#dc2626" : s.balance < 0 ? "#16a34a" : "#64748b";
          const balLabel = s.balance > 0 ? "DENA HAI" : s.balance < 0 ? "WAPAS MILEGA" : "CLEAR";
          return `<tr style="border-bottom:1px solid #f1f5f9;cursor:pointer;" onclick="openSupplierKhataInKhata(${s.id})">
            <td style="padding:8px 10px;font-weight:600;">${s.name}</td>
            <td style="padding:8px 10px;color:#64748b;font-size:12px;">${s.phone || "—"}</td>
            <td style="padding:8px 10px;text-align:right;font-weight:700;color:${balColor};">
              ₹${Math.abs(s.balance).toFixed(2)}
              <div style="font-size:10px;">${balLabel}</div>
            </td>
            <td style="padding:8px 10px;">
              <button type="button" onclick="event.stopPropagation();openSupplierKhataInKhata(${s.id})"
                style="background:#1d4ed8;color:#fff;border:none;padding:4px 10px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer;">View</button>
            </td>
          </tr>`;
        }).join("");
      } catch(err) {
        msg.textContent = "Error: " + (err.message || err);
      }
    }

    async function openSupplierKhataInKhata(supplierId) {
      _skKhataCurrentId = supplierId;
      const section = document.getElementById("skPaymentSection");
      const noSel   = document.getElementById("skNoSelection");
      const title   = document.getElementById("skSelectedSupplierTitle");
      const pills   = document.getElementById("skSummaryPills");
      const tbody   = document.getElementById("skKhataLedgerTable");
      if (!section) return;
      section.style.display = "";
      noSel.style.display = "none";
      title.textContent = "⏳ Loading...";
      try {
        const data = await window.api.getSupplierKhata(supplierId);
        const s = data.supplier;
        title.textContent = `📒 ${s.name}`;
        const ob = document.getElementById("skKhataOpeningBal");
        if (ob) ob.value = s.openingBalance > 0 ? s.openingBalance : "";

        // Summary pills
        const bal = data.currentBalance;
        const balColor = bal > 0 ? "#dc2626" : bal < 0 ? "#16a34a" : "#16a34a";
        const totalPurchases = data.ledger.filter(e => e.type === "purchase").reduce((s,e) => s+e.credit, 0);
        const totalPaid      = data.ledger.filter(e => e.type === "payment").reduce((s,e) => s+e.debit, 0);
        pills.innerHTML = `
          <span style="background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;padding:6px 12px;font-size:12px;">
            <b>Total Purchases:</b> ₹${totalPurchases.toFixed(2)}</span>
          <span style="background:#f0fdf4;border:1px solid #dcfce7;border-radius:6px;padding:6px 12px;font-size:12px;color:#15803d;">
            <b>Total Paid:</b> ₹${totalPaid.toFixed(2)}</span>
          <span style="background:${balColor}10;border:1px solid ${balColor}30;border-radius:6px;padding:6px 12px;font-size:13px;font-weight:700;color:${balColor};">
            ${bal >= 0 ? "Balance Due:" : "Advance:"} ₹${Math.abs(bal).toFixed(2)}</span>`;

        // Ledger
        if (!data.ledger.length) {
          tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:12px;color:#94a3b8;">No transactions yet</td></tr>';
        } else {
          tbody.innerHTML = data.ledger.map(row => {
            const rowBg = row.type === "opening" ? "#fef9c315" : row.type === "payment" ? "#f0fdf4" : "#fff";
            const bColor = row.balance > 0 ? "#dc2626" : "#16a34a";
            return `<tr style="border-bottom:1px solid #f1f5f9;background:${rowBg};">
              <td style="padding:7px 8px;font-size:11px;color:#64748b;white-space:nowrap;">${String(row.date||"").replace("T"," ").substring(0,16)}</td>
              <td style="padding:7px 8px;font-size:12px;">${row.desc}</td>
              <td style="padding:7px 8px;text-align:right;color:#dc2626;font-weight:600;">${row.credit>0 ? "₹"+row.credit.toFixed(2) : "—"}</td>
              <td style="padding:7px 8px;text-align:right;color:#16a34a;font-weight:600;">${row.debit>0 ? "₹"+row.debit.toFixed(2) : "—"}</td>
              <td style="padding:7px 8px;text-align:right;font-weight:700;color:${bColor};">₹${Math.abs(row.balance).toFixed(2)}</td>
            </tr>`;
          }).join("");
        }
      } catch(err) {
        title.textContent = "Error: " + (err.message || err);
      }
    }

    async function recordSupplierKhataPayment() {
      if (!_skKhataCurrentId) return;
      const amount = parseFloat(document.getElementById("skKhataPayAmount")?.value || "0");
      const mode   = document.getElementById("skKhataPayMode")?.value || "cash";
      const notes  = document.getElementById("skKhataPayNotes")?.value || "";
      const msg    = document.getElementById("skKhataPayMsg");
      if (!amount || amount <= 0) { msg.innerHTML = '<span style="color:#dc2626;">⚠ Valid amount enter karo</span>'; return; }
      msg.textContent = "Saving...";
      try {
        await window.api.addSupplierPayment({ supplierId: _skKhataCurrentId, amount, paymentMode: mode, notes });
        msg.innerHTML = '<span style="color:#16a34a;">✅ Payment recorded!</span>';
        document.getElementById("skKhataPayAmount").value = "";
        document.getElementById("skKhataPayNotes").value = "";
        await openSupplierKhataInKhata(_skKhataCurrentId);
        await loadSupplierKhataAccounts();
      } catch(err) {
        msg.innerHTML = '<span style="color:#dc2626;">⚠ ' + (err.message || err) + '</span>';
      }
    }

    async function saveSupplierOpeningBalance() {
      // Works for both purchases section and khata section
      const id = _skKhataCurrentId || _skCurrentSupplierId;
      if (!id) return;
      // Try khata input first, then purchases section input
      const balEl = document.getElementById("skKhataOpeningBal") || document.getElementById("skOpeningBalance");
      const balance = parseFloat(balEl?.value || "0");
      try {
        await window.api.setSupplierOpeningBalance({ supplierId: id, balance });
        if (_skKhataCurrentId) {
          await openSupplierKhataInKhata(_skKhataCurrentId);
          await loadSupplierKhataAccounts();
        } else {
          await openSupplierKhataLedger(id);
          await loadSupplierKhataOverview();
        }
      } catch(err) { alert("Error: " + (err.message || err)); }
    }

    async function loadKhataAccounts() {
      if (!window.api.getKhataAccounts) {
        setKhataMessage("Khata API not available.");
        return;
      }
      try {
        const accounts = await window.api.getKhataAccounts();
        khataAccountsCache = Array.isArray(accounts) ? accounts : [];
        renderKhataAccounts();
        populateKhataAccountSelect();
        const selectedId = Number(khataEntryAccountSelect?.value || 0);
        if (selectedId) {
          await loadKhataEntries(selectedId);
        } else {
          khataEntriesCache = [];
          renderKhataEntries();
        }
      } catch (err) {
        setKhataMessage(err?.message || "Unable to load khata accounts.");
      }
    }

    async function loadKhataEntries(accountId) {
      if (!window.api.getKhataEntries) return;
      if (!Number.isFinite(Number(accountId)) || Number(accountId) <= 0) return;
      try {
        const entries = await window.api.getKhataEntries(accountId);
        khataEntriesCache = Array.isArray(entries) ? entries : [];
        renderKhataEntries();
        updateKhataBalanceDisplay();
      } catch (err) {
        setKhataMessage(err?.message || "Unable to load khata ledger.");
      }
    }

    function selectKhataAccount(accountId) {
      if (!khataEntryAccountSelect) return;
      khataEntryAccountSelect.value = String(accountId);
      updateKhataBalanceDisplay();
      void loadKhataEntries(accountId);
    }

    async function createKhataAccount() {
      if (!window.api.createKhataAccount) {
        setKhataMessage("Khata API not available.");
        return;
      }
      const name = String(khataNameInput?.value || "").trim();
      const phone = String(khataPhoneInput?.value || "").trim();
      const address = String(khataAddressInput?.value || "").trim();
      const openingBalance = Number(khataOpeningBalanceInput?.value || 0);

      if (!name) {
        setKhataMessage("Account name is required.");
        return;
      }
      if (!Number.isFinite(openingBalance) || openingBalance < 0) {
        setKhataMessage("Opening balance must be 0 or more.");
        return;
      }

      try {
        await window.api.createKhataAccount({
          name,
          phone,
          address,
          openingBalance,
          performedBy: getActorTag(),
        });
        if (khataNameInput) khataNameInput.value = "";
        if (khataPhoneInput) khataPhoneInput.value = "";
        if (khataAddressInput) khataAddressInput.value = "";
        if (khataOpeningBalanceInput) khataOpeningBalanceInput.value = "";
        setKhataMessage("Khata account created.");
        await loadKhataAccounts();
      } catch (err) {
        setKhataMessage(err?.message || "Unable to create khata account.");
      }
    }

    async function addKhataEntry() {
      if (!window.api.addKhataEntry) {
        setKhataMessage("Khata API not available.");
        return;
      }
      const accountId = Number(khataEntryAccountSelect?.value || 0);
      const entryType = String(khataEntryTypeSelect?.value || "").trim();
      const amount = Number(khataEntryAmountInput?.value || 0);
      const note = String(khataEntryNoteInput?.value || "").trim();

      if (!accountId) {
        setKhataMessage("Select a khata account.");
        return;
      }
      if (!Number.isFinite(amount) || amount <= 0) {
        setKhataMessage("Enter a valid amount.");
        return;
      }

      try {
        await window.api.addKhataEntry({
          accountId,
          entryType,
          amount,
          note,
          performedBy: getActorTag(),
        });
        if (khataEntryAmountInput) khataEntryAmountInput.value = "";
        if (khataEntryNoteInput) khataEntryNoteInput.value = "";
        setKhataMessage("Khata entry added.");
        await loadKhataAccounts();
        await loadKhataEntries(accountId);
      } catch (err) {
        setKhataMessage(err?.message || "Unable to add khata entry.");
      }
    }

    async function toggleKhataAccount(accountId, nextState) {
      if (!window.api.setKhataActive) {
        setKhataMessage("Khata API not available.");
        return;
      }
      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setKhataMessage("Enter Admin PIN in Admin section first.");
        return;
      }
      const yes = confirm(`Change khata status?`);
      if (!yes) return;
      try {
        await window.api.setKhataActive(accountId, Boolean(nextState), pin, getActorTag());
        setKhataMessage("Khata account status updated.");
        await loadKhataAccounts();
      } catch (err) {
        setKhataMessage(err?.message || "Unable to update khata status.");
      }
    }

    function onBillingCustomerChange() {
      const selectedId = String(billingCustomerSelect.value || "");
      const customer = customersCache.find((c) => String(c.id) === selectedId);
      if (!customer) {
        loyaltyRedeemedPoints = 0;
        discount = 0;
        discountInput.value = "";
        renderCart();
        return;
      }
      discount = Math.max(0, Number(customer.defaultDiscount || 0));
      discountInput.value = discount ? String(discount) : "";
      loyaltyRedeemedPoints = Math.min(loyaltyRedeemedPoints, getEffectiveCustomerLoyaltyPoints(customer));
      renderCart();
    }

    function resetSaleEditState() {
      editingSaleId = null;
      editingSaleOriginalCustomerId = null;
      editingSaleOriginalEarnedPoints = 0;
      editingSaleOriginalRedeemedPoints = 0;
      saleSaveBtn.textContent = "Complete Sale";
      saleEditCancelBtn.style.display = "none";
    }

    async function startSaleEdit(saleId) {
      if (!window.api.getSaleDetails) {
        showReportMessage("Sale detail API not available.");
        return;
      }

      try {
        const sale = await window.api.getSaleDetails(saleId);
        editingSaleId = Number(sale.id);
        editingSaleOriginalCustomerId = sale.customerId ? Number(sale.customerId) : null;
        editingSaleOriginalRedeemedPoints = Number(sale.loyaltyRedeemedPoints || 0);
        editingSaleOriginalEarnedPoints = Math.max(0, Math.floor(Number(sale.total || 0) / 100));
        cart = Array.isArray(sale.items)
          ? sale.items.map((item) => ({
              ...item,
              lineId: Number(item.lineId || nextCartLineId++),
              originalPrice: Number(item.originalPrice ?? item.price ?? 0),
              preferredBatchId:
                item.preferredBatchId === null || item.preferredBatchId === undefined || item.preferredBatchId === ""
                  ? null
                  : Number(item.preferredBatchId),
              batchNo: String(item.batchNo || ""),
              expiryDate: String(item.expiryDate || ""),
              markdownPercent: Number(item.markdownPercent || 0),
              hasBatchTracking: Boolean(item.hasBatchTracking),
              batchAvailableQty: Number(item.batchAvailableQty || item.qty || 0),
            }))
          : [];
        nextCartLineId = cart.reduce((maxId, item) => Math.max(maxId, Number(item.lineId || 0)), 0) + 1;
        const batchProductIds = [...new Set(
          cart.filter((item) => item.hasBatchTracking || item.preferredBatchId).map((item) => Number(item.id)),
        )];
        await Promise.all(batchProductIds.map((productId) => loadProductBatches(productId, false, true)));
        discount = Number(sale.discount || 0);
        loyaltyRedeemedPoints = Number(sale.loyaltyRedeemedPoints || 0);
        discountInput.value = discount ? String(discount) : "";
        loyaltyRedeemInput.value = loyaltyRedeemedPoints ? String(loyaltyRedeemedPoints) : "";
        paymentModeInput.value = String(sale.paymentMode || "cash");
        cashInput.value = sale.cashAmount ? String(sale.cashAmount) : "";
        upiAmountInput.value = sale.upiAmount ? String(sale.upiAmount) : "";
        cardAmountInput.value = sale.cardAmount ? String(sale.cardAmount) : "";
        billingCustomerSearchInput.value = "";
        await refreshBillingCustomers(sale.customerId ? String(sale.customerId) : "");
        billingCustomerSelect.value = sale.customerId ? String(sale.customerId) : "";
        renderCart();
        saleSaveBtn.textContent = "Update Sale";
        saleEditCancelBtn.style.display = "";
        showSection("billing");
        showMessage(`Editing sale #${saleId}`);
      } catch (err) {
        showReportMessage(err?.message || "Unable to load sale for edit.");
      }
    }

    function cancelSaleEdit() {
      cart = [];
      discount = 0;
      loyaltyRedeemedPoints = 0;
      discountInput.value = "";
      loyaltyRedeemInput.value = "";
      cashInput.value = "";
      upiAmountInput.value = "";
      cardAmountInput.value = "";
      paymentModeInput.value = "cash";
      billingCustomerSelect.value = "";
      billingCustomerSearchInput.value = "";
      localStorage.removeItem("cart");
      localStorage.removeItem("discount");
      resetSaleEditState();
      renderCart();
      onPaymentModeChange();
      showMessage("Sale edit cancelled");
    }

    function renderPurchaseProductList() {
      const q = String(purchaseProductSearchInput?.value || "").trim().toLowerCase();
      const items = allProductsCache.filter((p) => !q || String(p.name || "").toLowerCase().includes(q) || String(p.barcode || "").toLowerCase().includes(q));
      purchaseProductList.innerHTML = items.slice(0, 100)
        .map((p) => {
          const packLabel = formatPackSize(p.pack_size_value ?? p.packSizeValue, p.pack_size_unit ?? p.packSizeUnit);
          const unitLabel = String(p.unit || "pcs").trim();
          const meta = packLabel || unitLabel || "pcs";
          return `<option value="${esc(p.name)}">${esc(meta)}</option>`;
        })
        .join("");
    }

    function updatePurchaseProductUnitHint() {
      renderPurchaseProductList();
      if (!purchaseProductUnitHint) return;
      const productName = String(purchaseProductSearchInput?.value || "").trim().toLowerCase();
      const product = allProductsCache.find((p) => String(p.name || "").trim().toLowerCase() === productName);
      if (!product) {
        purchaseProductUnitHint.textContent = "Unit: -";
        return;
      }
      const packLabel = formatPackSize(product.pack_size_value ?? product.packSizeValue, product.pack_size_unit ?? product.packSizeUnit);
      const unitLabel = String(product.unit || "pcs").trim() || "pcs";
      purchaseProductUnitHint.textContent = `Unit: ${packLabel || unitLabel}`;
    }

    function renderSuppliersTable() {
      const searchText = String(supplierSearchInput.value || "").trim().toLowerCase();
      const rows = suppliersCache.filter((s) =>
        !searchText || String(s.name || "").toLowerCase().includes(searchText),
      );

      suppliersTable.innerHTML = rows.length
        ? rows
            .map(
              (s) => `
                <tr>
                  <td>${s.id}</td>
                  <td>${esc(s.name)}</td>
                  <td>${esc(s.phone || "-")}</td>
                  <td>${esc(s.gstin || "-")}</td>
                  <td>${esc(s.category || "-")}</td>
                  <td>${esc(s.hsnCode || s.hsn_code || "-")}</td>
                  <td>${esc(s.address || "-")}</td>
                  <td>${Number(s.isActive ?? 1) === 1 ? "Active" : "Inactive"}</td>
                  <td>
                    <button type="button" onclick="viewSupplierStatement(${s.id})">Statement</button>
                    <button type="button" onclick="startSupplierEdit(${s.id})">Edit</button>
                    <button type="button" onclick="toggleSupplierActive(${s.id}, ${Number(s.isActive ?? 1) === 1 ? 0 : 1})">${
                      Number(s.isActive ?? 1) === 1 ? "Deactivate" : "Activate"
                    }</button>
                  </td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="9">No suppliers found.</td></tr>`;
    }

    function renderSupplierDropdown() {
      purchaseSupplierSelect.innerHTML = `<option value="">Select Supplier</option>${suppliersCache
        .filter((s) => Number(s.isActive ?? 1) === 1)
        .map((s) => `<option value="${s.id}">${esc(s.name)}</option>`)
        .join("")}`;
    }

    function renderPurchaseCart() {
      let basicTotal = 0;
      let gstTotal = 0;
      let lineTotal = 0;
      purchaseCartTable.innerHTML = purchaseCart.length
        ? purchaseCart
            .map((item) => {
              const qty = Number(item.qty);
              const freeUnits = Number(item.freeUnits || 0);
              const costPrice = Number(item.costPrice);
              const gstPct = Number(item.gstPct || 0);
              const basicAmt = Number(item.basicAmount || 0);
              const itemLineTotal = qty * costPrice;
              basicTotal += basicAmt;
              const gstOnLine = itemLineTotal - basicAmt;
              gstTotal += gstOnLine;
              lineTotal += itemLineTotal;
              const tooltipText = esc(`Product: ${item.productName}
Qty: ${qty}${freeUnits > 0 ? ` (+${freeUnits} Free)` : ""}
Cost Price: ₹${costPrice.toFixed(2)}
MRP: ${item.mrp > 0 ? `₹${Number(item.mrp).toFixed(2)}` : "-"}
Rate Type: ${item.rateType === "inclusive" ? "Inclusive" : "Exclusive"}
GST: ${gstPct}%
HSN: ${item.hsnCode || "-"}
${item.batchNo ? `Batch: ${item.batchNo}\n` : ""}${item.expiryDate ? `Expiry: ${item.expiryDate}` : ""}`).trim();

              return `
                <tr title="${tooltipText}">
                  <td style="text-align:left;">
                    ${esc(item.productName)}
                  </td>
                  <td style="text-align:center;">${qty}</td>
                  <td style="text-align:center;">${freeUnits > 0 ? `<span style="color:#16a34a;font-weight:600;">+${freeUnits}</span>` : "–"}</td>
                  <td style="text-align:center;">${item.mrp > 0 ? "₹" + Number(item.mrp).toFixed(2) : "–"}</td>
                  <td style="text-align:center;font-size:11px;">${item.rateType === "inclusive" ? "Incl." : "Excl."}</td>
                  <td style="text-align:right;">₹${costPrice.toFixed(2)}</td>
                  <td style="text-align:center;">${gstPct > 0 ? gstPct + "%" : "–"}</td>
                  <td style="text-align:right;">₹${basicAmt.toFixed(2)}</td>
                  <td style="text-align:right;">₹${itemLineTotal.toFixed(2)}</td>
                  <td style="text-align:center;">${esc(item.batchNo || "–")}</td>
                  <td><button type="button" onclick="removePurchaseItem(${item.productId})">✕</button></td>
                </tr>
              `;
            })
            .join("")
        : `<tr><td colspan="11" style="text-align:center;color:#888;">No purchase items added.</td></tr>`;
      recalcPurchaseSummary();
      const summaryPanel = document.getElementById("purchaseSummaryPanel");
      if (summaryPanel) summaryPanel.style.display = purchaseCart.length ? "block" : "none";
    }

    function recalcPurchaseSummary() {
      let basicTotal = 0;
      let gstTotal = 0;
      let lineTotal = 0;
      let discountTotal = 0;
      for (const item of purchaseCart) {
        const qty = Number(item.qty);
        const costPrice = Number(item.costPrice);
        const basicAmt = Number(item.basicAmount || (qty * costPrice));
        const discAmt = Number(item.discAmt || 0);
        const gstPct = Number(item.gstPct || 0);
        const itemLineTotal = basicAmt - discAmt;
        const gstOnLine = itemLineTotal * gstPct / 100;
        
        basicTotal += basicAmt;
        discountTotal += discAmt;
        gstTotal += gstOnLine;
        lineTotal += itemLineTotal + gstOnLine;
      }
      const cgst = gstTotal / 2;
      const sgst = gstTotal / 2;
      const tcsPct = Number(document.getElementById("purchaseTcsPct")?.value || 0);
      const crDr = Number(document.getElementById("purchaseCrDrNote")?.value || 0);
      const tcs = lineTotal * tcsPct / 100;
      const grandTotal = lineTotal + tcs - crDr;

      const el = (id) => document.getElementById(id);
      if (el("purchBasicTotal")) el("purchBasicTotal").textContent = basicTotal.toFixed(2);
      if (el("purchTotalDiscount")) el("purchTotalDiscount").textContent = discountTotal.toFixed(2);
      if (el("purchCgst")) el("purchCgst").textContent = cgst.toFixed(2);
      if (el("purchSgst")) el("purchSgst").textContent = sgst.toFixed(2);
      if (el("purchTcs")) el("purchTcs").textContent = tcs.toFixed(2);
      if (el("purchaseTotal")) el("purchaseTotal").textContent = grandTotal.toFixed(2);
    }

    function clearPurchaseCart() {
      purchaseCart = [];
      const el = (id) => document.getElementById(id);
      if (el("purchaseNotes")) el("purchaseNotes").value = "";
      if (el("purchaseProductSearch")) el("purchaseProductSearch").value = "";
      if (el("purchaseItemDesc")) el("purchaseItemDesc").value = "";
      if (el("purchaseMrp")) el("purchaseMrp").value = "";
      if (el("purchaseQty")) el("purchaseQty").value = "";
      if (el("purchasePer")) el("purchasePer").value = "";
      if (el("purchaseCostPrice")) el("purchaseCostPrice").value = "";
      if (el("purchaseBasicAmt")) el("purchaseBasicAmt").value = "";
      if (el("purchaseFreeUnits")) el("purchaseFreeUnits").value = "";
      if (el("purchaseDiscPct")) el("purchaseDiscPct").value = "";
      if (el("purchaseDiscAmt")) el("purchaseDiscAmt").value = "";
      if (el("purchaseLineTotal")) el("purchaseLineTotal").value = "";
      if (el("purchaseGstPct")) el("purchaseGstPct").value = "";
      if (el("purchaseBatchNo")) el("purchaseBatchNo").value = "";
      if (el("purchaseRefNo")) el("purchaseRefNo").value = "";
      if (el("purchaseDocNetValue")) el("purchaseDocNetValue").value = "";
      if (el("purchaseInvoiceNo")) el("purchaseInvoiceNo").value = "";
      
      editingPurchaseId = null;
      if (el("purchaseSaveBtn")) el("purchaseSaveBtn").innerHTML = "<span class=\"icon\">💾</span>Save";
      cancelPurchaseReturn();
      renderPurchaseCart();
    }

    function removePurchaseItem(productId) {
      purchaseCart = purchaseCart.filter((item) => Number(item.productId) !== Number(productId));
      renderPurchaseCart();
    }

    async function loadSuppliers() {
      if (!window.api.getSuppliers) return;
      const suppliers = await window.api.getSuppliers(true);
      suppliersCache = Array.isArray(suppliers) ? suppliers : [];
      renderSuppliersTable();
      renderSupplierDropdown();
    }

    async function toggleSupplierActive(id, nextState) {
      if (!window.api.setSupplierActive) {
        setPurchaseMessage("Supplier status API not available.");
        return;
      }
      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setPurchaseMessage("Enter Admin PIN in Admin section first.");
        return;
      }
      try {
        await window.api.setSupplierActive(id, nextState, pin, getActorTag());
        if (!nextState && String(purchaseSupplierSelect.value || "") === String(id)) {
          purchaseSupplierSelect.value = "";
        }
        await loadSuppliers();
        setPurchaseMessage(`Supplier ${nextState ? "activated" : "deactivated"} successfully.`);
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to change supplier status.");
      }
    }

    function resetSupplierForm() {
      editingSupplierId = null;
      document.getElementById("supplierName").value = "";
      document.getElementById("supplierShortName").value = "";
      document.getElementById("supplierGroupName").value = "";
      document.getElementById("supplierGroup").value = "";
      document.getElementById("supplierDealerType").value = "";
      document.getElementById("supplierMaintainRef").value = "";
      document.getElementById("supplierGstin").value = "";
      document.getElementById("supplierGstDate").value = "";
      document.getElementById("supplierCategory").value = "";
      document.getElementById("supplierHsn").value = "";
      document.getElementById("supplierCreditDays").value = "0";
      document.getElementById("supplierCreditLimit").value = "0";
      document.getElementById("supplierPhone").value = "";
      document.getElementById("supplierMobile").value = "";
      document.getElementById("supplierEmail").value = "";
      document.getElementById("supplierWebsite").value = "";
      document.getElementById("supplierMailingName").value = "";
      document.getElementById("supplierAddress").value = "";
      document.getElementById("supplierAddress2").value = "";
      document.getElementById("supplierAddress3").value = "";
      document.getElementById("supplierPincode").value = "";
      document.getElementById("supplierArea").value = "";
      document.getElementById("supplierCity").value = "";
      document.getElementById("supplierState").value = "";
      document.getElementById("supplierCountry").value = "";
      document.getElementById("supplierLandmark").value = "";
      document.getElementById("supplierRoute").value = "";
      document.getElementById("supplierMsmeNo").value = "";
      document.getElementById("supplierMsmeType").value = "";
      document.getElementById("supplierMsmeDate").value = "";

      const supplierSaveBtn = document.getElementById("supplierSaveBtn");
      const supplierCancelBtn = document.getElementById("supplierCancelBtn");
      if (supplierSaveBtn) supplierSaveBtn.textContent = "Add Supplier";
      if (supplierCancelBtn) supplierCancelBtn.style.display = "none";
    }

    function cancelSupplierEdit() {
      resetSupplierForm();
      setPurchaseMessage("Supplier edit cancelled.");
    }

    function startSupplierEdit(id) {
      const supplier = suppliersCache.find((s) => Number(s.id) === Number(id));
      if (!supplier) {
        setPurchaseMessage("Supplier not found.");
        return;
      }
      editingSupplierId = Number(id);
      
      document.getElementById("supplierName").value = String(supplier.name || "");
      document.getElementById("supplierShortName").value = String(supplier.short_name || "");
      document.getElementById("supplierGroupName").value = String(supplier.group_name || "");
      document.getElementById("supplierGroup").value = String(supplier.supplier_group || "");
      document.getElementById("supplierDealerType").value = String(supplier.dealer_type || "");
      document.getElementById("supplierMaintainRef").value = String(supplier.maintain_ref || "");
      document.getElementById("supplierGstin").value = String(supplier.gstin || "");
      document.getElementById("supplierGstDate").value = String(supplier.gst_effective_date || "");
      document.getElementById("supplierCategory").value = String(supplier.category || "");
      document.getElementById("supplierHsn").value = String(supplier.hsnCode || supplier.hsn_code || "");
      document.getElementById("supplierCreditDays").value = String(supplier.credit_days || "0");
      document.getElementById("supplierCreditLimit").value = String(supplier.credit_limit || "0");
      document.getElementById("supplierPhone").value = String(supplier.phone || "");
      document.getElementById("supplierMobile").value = String(supplier.mobile_no || "");
      document.getElementById("supplierEmail").value = String(supplier.email_id || "");
      document.getElementById("supplierWebsite").value = String(supplier.website_address || "");
      document.getElementById("supplierMailingName").value = String(supplier.mailing_name || "");
      document.getElementById("supplierAddress").value = String(supplier.address || "");
      document.getElementById("supplierAddress2").value = String(supplier.address2 || "");
      document.getElementById("supplierAddress3").value = String(supplier.address3 || "");
      document.getElementById("supplierPincode").value = String(supplier.pincode || "");
      document.getElementById("supplierArea").value = String(supplier.area || "");
      document.getElementById("supplierCity").value = String(supplier.city || "");
      document.getElementById("supplierState").value = String(supplier.state || "");
      document.getElementById("supplierCountry").value = String(supplier.country || "");
      document.getElementById("supplierLandmark").value = String(supplier.landmark || "");
      document.getElementById("supplierRoute").value = String(supplier.route_no_name || "");
      document.getElementById("supplierMsmeNo").value = String(supplier.msme_no || "");
      document.getElementById("supplierMsmeType").value = String(supplier.msme_type || "");
      document.getElementById("supplierMsmeDate").value = String(supplier.msme_eff_date || "");

      const supplierSaveBtn = document.getElementById("supplierSaveBtn");
      const supplierCancelBtn = document.getElementById("supplierCancelBtn");
      if (supplierSaveBtn) supplierSaveBtn.textContent = "Update Supplier";
      if (supplierCancelBtn) supplierCancelBtn.style.display = "";
      document.getElementById("supplierName").focus();
    }

    async function createSupplier() {
      const name = String(supplierNameInput.value || "").trim();
      const phone = String(supplierPhoneInput.value || "").trim();
      const gstin = String(supplierGstinInput.value || "")
        .trim()
        .toUpperCase();
      const category = String(supplierCategoryInput.value || "").trim();
      const hsn = String(supplierHsnInput.value || "").trim();
      const address = String(supplierAddressInput.value || "").trim();

      if (!name) {
        setPurchaseMessage("Supplier name is required.");
        return;
      }

      try {
        const wasEditing = Boolean(editingSupplierId);
        if (editingSupplierId) {
          await window.api.updateSupplier(editingSupplierId, name, phone, gstin, address, getActorTag(), category, hsn);
        } else {
          await window.api.createSupplier(name, phone, gstin, address, getActorTag(), category, hsn);
        }
        resetSupplierForm();
        await loadSuppliers();
        setPurchaseMessage(wasEditing ? "Supplier updated successfully." : "Supplier added successfully.");
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to save supplier.");
      }
    }

    async function viewSupplierStatement(id) {
      if (!window.api.getSupplierStatement) {
        setPurchaseMessage("Supplier statement API not available.");
        return;
      }
      try {
        const result = await window.api.getSupplierStatement(id);
        currentSupplierStatementData = result;
        const supplier = result?.supplier || {};
        const stats = result?.stats || {};
        const purchases = Array.isArray(result?.purchases) ? result.purchases : [];
        supplierStatementPanel.style.display = "";
        supplierStatementTitle.textContent = `Supplier Statement - ${supplier.name || "Supplier"}`;
        supplierStatementSummary.textContent = `Phone: ${supplier.phone || "-"} | GSTIN: ${
          supplier.gstin || "-"
        } | Address: ${supplier.address || "-"} | Purchases: ${Number(stats.purchaseCount || 0)} | Gross: Rs. ${Number(
          stats.grossSpend || 0,
        ).toFixed(2)} | Returns: Rs. ${Number(stats.returnedAmount || 0).toFixed(2)} | Net: Rs. ${Number(
          stats.netSpend || 0,
        ).toFixed(2)}`;
        supplierStatementTable.innerHTML = purchases.length
          ? purchases
              .map(
                (row) => `
                  <tr>
                    <td>${row.id}</td>
                    <td>${esc(row.invoiceNo || "-")}</td>
                    <td>Rs. ${Number(row.total || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(row.returnedTotal || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(row.netTotal || 0).toFixed(2)}</td>
                    <td>${esc(row.createdAt || "-")}</td>
                    <td>${esc(row.notes || "-")}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="7">No supplier purchase history found.</td></tr>`;
      } catch (err) {
        currentSupplierStatementData = null;
        supplierStatementPanel.style.display = "none";
        setPurchaseMessage(err?.message || "Unable to load supplier statement.");
      }
    }

    async function printSupplierStatement() {
      if (!currentSupplierStatementData) {
        setPurchaseMessage("Open a supplier statement first.");
        return;
      }
      const supplier = currentSupplierStatementData.supplier || {};
      const stats = currentSupplierStatementData.stats || {};
      const purchases = Array.isArray(currentSupplierStatementData.purchases)
        ? currentSupplierStatementData.purchases
        : [];
      const rowsHtml = purchases.length
        ? purchases
            .map(
              (row) => `
                <tr>
                  <td>${row.id}</td>
                  <td>${esc(row.invoiceNo || "-")}</td>
                  <td>Rs. ${Number(row.total || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(row.returnedTotal || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(row.netTotal || 0).toFixed(2)}</td>
                  <td>${esc(row.createdAt || "-")}</td>
                  <td>${esc(row.notes || "-")}</td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="7">No supplier purchase history found.</td></tr>`;

      const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Supplier Statement</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; }
    h1 { margin: 0 0 4px; font-size: 24px; }
    .muted { color:#5f6f86; margin-bottom: 12px; }
    .cards { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin:14px 0; }
    .card { border:1px solid #d9e2ef; border-radius:10px; padding:10px; }
    .label { font-size:12px; color:#5f6f86; }
    .value { font-size:18px; font-weight:700; margin-top:4px; }
    table { width:100%; border-collapse:collapse; margin-top:12px; }
    th, td { border:1px solid #d3d8e0; padding:8px; font-size:13px; }
    th { background:#f2f5fa; text-align:left; }
  </style>
</head>
<body>
  <h1>Supplier Statement</h1>
  <div class="muted">Generated on ${esc(new Date().toLocaleString())}</div>
  <div><b>Name:</b> ${esc(supplier.name || "-")}</div>
  <div><b>Phone:</b> ${esc(supplier.phone || "-")}</div>
  <div><b>GSTIN:</b> ${esc(supplier.gstin || "-")}</div>
  <div><b>Address:</b> ${esc(supplier.address || "-")}</div>
  <div><b>Status:</b> ${Number(supplier.isActive ?? 1) === 1 ? "Active" : "Inactive"}</div>
  <div class="cards">
    <div class="card"><div class="label">Purchases</div><div class="value">${Number(stats.purchaseCount || 0)}</div></div>
    <div class="card"><div class="label">Gross Spend</div><div class="value">Rs. ${Number(stats.grossSpend || 0).toFixed(2)}</div></div>
    <div class="card"><div class="label">Returns</div><div class="value">Rs. ${Number(stats.returnedAmount || 0).toFixed(2)}</div></div>
    <div class="card"><div class="label">Net Spend</div><div class="value">Rs. ${Number(stats.netSpend || 0).toFixed(2)}</div></div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Purchase ID</th>
        <th>Invoice No</th>
        <th>Gross</th>
        <th>Returned</th>
        <th>Net</th>
        <th>Date</th>
        <th>Notes</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;

      try {
        if (window.api.printReceipt) {
          const result = await window.api.printReceipt(html, false);
          if (result?.mode === "preview_pdf") {
            setPurchaseMessage("Supplier statement preview opened in PDF.");
          }
        }
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to print supplier statement.");
      }
    }

    function exportSupplierStatementCsv() {
      if (!currentSupplierStatementData) {
        setPurchaseMessage("Open a supplier statement first.");
        return;
      }

      const supplier = currentSupplierStatementData.supplier || {};
      const stats = currentSupplierStatementData.stats || {};
      const purchases = Array.isArray(currentSupplierStatementData.purchases)
        ? currentSupplierStatementData.purchases
        : [];
      const lines = [];

      lines.push(["Supplier Name", supplier.name || "-"].map(escapeCsvCell).join(","));
      lines.push(["Phone", forceExcelText(supplier.phone || "-")].map(escapeCsvCell).join(","));
      lines.push(["GSTIN", supplier.gstin || "-"].map(escapeCsvCell).join(","));
      lines.push(["Address", supplier.address || "-"].map(escapeCsvCell).join(","));
      lines.push(["Status", Number(supplier.isActive ?? 1) === 1 ? "Active" : "Inactive"].map(escapeCsvCell).join(","));
      lines.push(["Purchases", Number(stats.purchaseCount || 0)].map(escapeCsvCell).join(","));
      lines.push(["Gross Spend", Number(stats.grossSpend || 0).toFixed(2)].map(escapeCsvCell).join(","));
      lines.push(["Returned Amount", Number(stats.returnedAmount || 0).toFixed(2)].map(escapeCsvCell).join(","));
      lines.push(["Net Spend", Number(stats.netSpend || 0).toFixed(2)].map(escapeCsvCell).join(","));
      lines.push("");
      lines.push(["Purchase ID", "Invoice No", "Gross", "Returned", "Net", "Date", "Notes"].join(","));

      purchases.forEach((row) => {
        lines.push(
          [
            row.id,
            row.invoiceNo || "-",
            Number(row.total || 0).toFixed(2),
            Number(row.returnedTotal || 0).toFixed(2),
            Number(row.netTotal || 0).toFixed(2),
            forceExcelText(`${row.createdAt || "-"} IST`),
            row.notes || "-",
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const safeName = String(supplier.name || "supplier").replace(/[^a-z0-9]+/gi, "-").replace(/^-+|-+$/g, "");
      a.href = url;
      a.download = `${safeName || "supplier"}-statement.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setPurchaseMessage("Supplier statement exported.");
    }

    // ─── SUPPLIER KHATA FUNCTIONS ─────────────────────────────────────────────

    let _skCurrentSupplierId = null;

    async function loadSupplierKhataOverview() {
      const tbody = document.getElementById("supplierKhataOverviewTable");
      const msg = document.getElementById("supplierKhataOverviewMsg");
      if (!tbody) return;
      msg.textContent = "Loading...";
      try {
        const suppliers = await window.api.getAllSupplierBalances();
        if (!suppliers.length) {
          tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:16px;color:#94a3b8;">No suppliers found</td></tr>';
          msg.textContent = "";
          return;
        }
        const totalDue = suppliers.reduce((s, r) => s + (r.balance > 0 ? r.balance : 0), 0);
        msg.innerHTML = `<b>${suppliers.length}</b> suppliers | Total Due: <b style="color:#dc2626;">₹${totalDue.toFixed(2)}</b>`;
        tbody.innerHTML = suppliers.map(s => {
          const balColor = s.balance > 0 ? "#dc2626" : s.balance < 0 ? "#16a34a" : "#64748b";
          const balLabel = s.balance > 0 ? "DENA HAI" : s.balance < 0 ? "WAPAS MILEGA" : "CLEAR";
          return `<tr style="border-bottom:1px solid #f1f5f9;">
            <td style="padding:9px 12px;font-weight:600;">${s.name}</td>
            <td style="padding:9px 12px;color:#64748b;">${s.phone || "—"}</td>
            <td style="padding:9px 12px;text-align:right;">₹${s.totalPurchases.toFixed(2)}</td>
            <td style="padding:9px 12px;text-align:right;color:#16a34a;">₹${s.totalPaid.toFixed(2)}</td>
            <td style="padding:9px 12px;text-align:right;font-weight:700;color:${balColor};">
              ₹${Math.abs(s.balance).toFixed(2)}
              <span style="font-size:10px;font-weight:600;margin-left:4px;padding:1px 5px;border-radius:4px;background:${balColor}15;">${balLabel}</span>
            </td>
            <td style="padding:9px 12px;text-align:center;">
              <button type="button" onclick="openSupplierKhataLedger(${s.id})" style="background:#1d4ed8;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;">📒 Khata</button>
            </td>
          </tr>`;
        }).join("");
      } catch(err) {
        msg.textContent = "Error: " + (err.message || err);
      }
    }

    async function openSupplierKhataLedger(supplierId) {
      _skCurrentSupplierId = supplierId;
      const panel = document.getElementById("supplierKhataLedgerPanel");
      const tbody = document.getElementById("supplierKhataLedgerTable");
      const title = document.getElementById("supplierKhataLedgerTitle");
      const sub   = document.getElementById("supplierKhataLedgerSub");
      const summary = document.getElementById("supplierKhataBalanceSummary");
      if (!panel) return;
      title.textContent = "⏳ Loading...";
      panel.style.display = "";
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
      try {
        const data = await window.api.getSupplierKhata(supplierId);
        const s = data.supplier;
        title.textContent = `📒 ${s.name} — Khata Ledger`;
        sub.textContent = s.phone ? `📞 ${s.phone}` : "";
        document.getElementById("skOpeningBalance").value = s.openingBalance || "";

        // Balance summary bar
        const bal = data.currentBalance;
        const balColor = bal > 0 ? "#dc2626" : bal < 0 ? "#16a34a" : "#64748b";
        summary.innerHTML = `
          <div style="flex:1;padding:14px 20px;border-right:1px solid #e2e8f0;text-align:center;">
            <div style="font-size:11px;color:#64748b;margin-bottom:2px;">Total Purchases</div>
            <div style="font-size:18px;font-weight:700;color:#1e293b;">₹${(data.ledger.filter(e=>e.type==='purchase').reduce((s,e)=>s+e.credit,0)).toFixed(2)}</div>
          </div>
          <div style="flex:1;padding:14px 20px;border-right:1px solid #e2e8f0;text-align:center;">
            <div style="font-size:11px;color:#64748b;margin-bottom:2px;">Total Paid</div>
            <div style="font-size:18px;font-weight:700;color:#16a34a;">₹${(data.ledger.filter(e=>e.type==='payment').reduce((s,e)=>s+e.debit,0)).toFixed(2)}</div>
          </div>
          <div style="flex:1;padding:14px 20px;text-align:center;background:${balColor}08;">
            <div style="font-size:11px;color:#64748b;margin-bottom:2px;">${bal >= 0 ? "Balance Due (Dena Hai)" : "Advance (Wapas Milega)"}</div>
            <div style="font-size:22px;font-weight:800;color:${balColor};">₹${Math.abs(bal).toFixed(2)}</div>
          </div>`;

        // Ledger rows
        if (!data.ledger.length) {
          tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:16px;color:#94a3b8;">No transactions yet</td></tr>';
        } else {
          tbody.innerHTML = data.ledger.map(row => {
            const rowBg = row.type === "opening" ? "#fef9c3"
              : row.type === "payment" ? "#f0fdf4" : "#fff";
            const balColor2 = row.balance > 0 ? "#dc2626" : row.balance < 0 ? "#16a34a" : "#64748b";
            return `<tr style="border-bottom:1px solid #f1f5f9;background:${rowBg};">
              <td style="padding:8px 12px;white-space:nowrap;color:#64748b;font-size:12px;">${String(row.date||"").replace("T"," ").substring(0,16)}</td>
              <td style="padding:8px 12px;">${row.desc}</td>
              <td style="padding:8px 12px;text-align:right;color:#dc2626;font-weight:600;">${row.credit > 0 ? "₹"+row.credit.toFixed(2) : "—"}</td>
              <td style="padding:8px 12px;text-align:right;color:#16a34a;font-weight:600;">${row.debit > 0 ? "₹"+row.debit.toFixed(2) : "—"}</td>
              <td style="padding:8px 12px;text-align:right;font-weight:700;color:${balColor2};">₹${Math.abs(row.balance).toFixed(2)}</td>
            </tr>`;
          }).join("");
        }
      } catch(err) {
        title.textContent = "Error: " + (err.message || err);
      }
    }

    function closeSupplierKhataLedger() {
      const panel = document.getElementById("supplierKhataLedgerPanel");
      if (panel) panel.style.display = "none";
      _skCurrentSupplierId = null;
    }

    async function recordSupplierPayment() {
      if (!_skCurrentSupplierId) return;
      const amount = parseFloat(document.getElementById("skPayAmount")?.value || "0");
      const mode = document.getElementById("skPayMode")?.value || "cash";
      const notes = document.getElementById("skPayNotes")?.value || "";
      const msg = document.getElementById("skPayMsg");
      if (!amount || amount <= 0) { msg.innerHTML = '<span style="color:#dc2626;">⚠ Enter a valid amount</span>'; return; }
      msg.textContent = "Saving...";
      try {
        await window.api.addSupplierPayment({ supplierId: _skCurrentSupplierId, amount, paymentMode: mode, notes });
        msg.innerHTML = '<span style="color:#16a34a;">✅ Payment recorded!</span>';
        document.getElementById("skPayAmount").value = "";
        document.getElementById("skPayNotes").value = "";
        // Refresh ledger and overview
        await openSupplierKhataLedger(_skCurrentSupplierId);
        await loadSupplierKhataOverview();
      } catch(err) {
        msg.innerHTML = '<span style="color:#dc2626;">⚠ ' + (err.message || err) + '</span>';
      }
    }

    async function saveSupplierOpeningBalance() {
      if (!_skCurrentSupplierId) return;
      const balance = parseFloat(document.getElementById("skOpeningBalance")?.value || "0");
      try {
        await window.api.setSupplierOpeningBalance({ supplierId: _skCurrentSupplierId, balance });
        await openSupplierKhataLedger(_skCurrentSupplierId);
        await loadSupplierKhataOverview();
      } catch(err) {
        alert("Error: " + (err.message || err));
      }
    }

    function onPurchaseRateTypeChange() {
      onPurchasePriceInput();
    }

    function handleErpInput(event, nextId) {
      if (event.key === "Enter") {
        event.preventDefault();
        const el = document.getElementById(nextId);
        if (el) el.focus();
        
        if (event.target.id === "purchaseProductSearch") {
          const val = event.target.value.trim();
          const prod = allProductsCache.find((p) => p.name.toLowerCase() === val.toLowerCase() || p.barcode === val);
          if (prod) {
            event.target.value = prod.barcode || "";
            document.getElementById("purchaseItemDesc").value = prod.name;
            document.getElementById("purchasePer").value = prod.unit || "pcs";
            document.getElementById("purchaseCostPrice").value = prod.purchase_price || 0;
            document.getElementById("purchaseGstPct").value = prod.tax_rate || 0;
            onPurchasePriceInput();
          }
        }
      }
    }

    function handleErpInputEnterAdd(event) {
      if (event.key === "Enter") {
        event.preventDefault();
        addPurchaseItem();
      }
    }

    function onPurchasePriceInput() {
      const costPrice = Number(document.getElementById("purchaseCostPrice")?.value || 0);
      const gstPct = Number(document.getElementById("purchaseGstPct")?.value || 0);
      const qty = Number(document.getElementById("purchaseQty")?.value || 1);
      const discPct = Number(document.getElementById("purchaseDiscPct")?.value || 0);
      let discAmt = Number(document.getElementById("purchaseDiscAmt")?.value || 0);
      
      const basicAmt = qty * costPrice;
      if (document.activeElement?.id === "purchaseDiscPct" && discPct > 0) {
        discAmt = (basicAmt * discPct) / 100;
        document.getElementById("purchaseDiscAmt").value = discAmt.toFixed(2);
      }
      
      const itemLineTotal = basicAmt - discAmt;
      const gstOnLine = itemLineTotal * gstPct / 100;
      
      const basicAmtEl = document.getElementById("purchaseBasicAmt");
      if (basicAmtEl) basicAmtEl.value = basicAmt > 0 ? basicAmt.toFixed(2) : "";
      
      const lineTotalEl = document.getElementById("purchaseLineTotal");
      if (lineTotalEl) lineTotalEl.value = (itemLineTotal + gstOnLine).toFixed(2);
    }

    function addPurchaseItem() {
      const barcode = String(document.getElementById("purchaseProductSearch")?.value || "").trim();
      const productName = String(document.getElementById("purchaseItemDesc")?.value || "").trim();
      if (!productName) { setPurchaseMessage("Select a valid product first."); return; }
      
      const qty = Number(document.getElementById("purchaseQty")?.value || 0);
      const freeUnits = Math.max(0, Number(document.getElementById("purchaseFreeUnits")?.value || 0));
      const costPrice = Number(document.getElementById("purchaseCostPrice")?.value || 0);
      const mrp = Number(document.getElementById("purchaseMrp")?.value || 0);
      const gstPct = Number(document.getElementById("purchaseGstPct")?.value || 0);
      const per = String(document.getElementById("purchasePer")?.value || "pcs").trim();
      const discPct = Number(document.getElementById("purchaseDiscPct")?.value || 0);
      const discAmt = Number(document.getElementById("purchaseDiscAmt")?.value || 0);
      const batchNo = String(document.getElementById("purchaseBatchNo")?.value || "").trim();
      
      const product = allProductsCache.find((p) => p.name.toLowerCase() === productName.toLowerCase());
      if (!product) { setPurchaseMessage("Product not found in cache."); return; }
      if (qty <= 0) { setPurchaseMessage("Purchase quantity must be > 0."); return; }

      const basicAmount = qty * costPrice;
      const lineTotal = basicAmount - discAmt;

      const existing = purchaseCart.find((item) => Number(item.productId) === Number(product.id));
      if (existing) {
        existing.qty += qty;
        existing.freeUnits = freeUnits;
        existing.costPrice = costPrice;
        existing.mrp = mrp;
        existing.gstPct = gstPct;
        existing.unit = per;
        existing.discPct = discPct;
        existing.discAmt = discAmt;
        existing.basicAmount = existing.qty * costPrice;
        existing.lineTotal = existing.basicAmount - existing.discAmt;
        existing.batchNo = batchNo;
      } else {
        purchaseCart.push({
          productId: Number(product.id),
          productName: String(product.name),
          unit: per,
          qty,
          freeUnits,
          costPrice,
          mrp,
          gstPct,
          discPct,
          discAmt,
          basicAmount,
          lineTotal,
          batchNo,
          expiryDate: ""
        });
      }

      document.getElementById("purchaseProductSearch").value = "";
      document.getElementById("purchaseItemDesc").value = "";
      document.getElementById("purchaseMrp").value = "";
      document.getElementById("purchaseQty").value = "";
      document.getElementById("purchasePer").value = "";
      document.getElementById("purchaseCostPrice").value = "";
      document.getElementById("purchaseBasicAmt").value = "";
      document.getElementById("purchaseFreeUnits").value = "";
      document.getElementById("purchaseDiscPct").value = "";
      document.getElementById("purchaseDiscAmt").value = "";
      document.getElementById("purchaseLineTotal").value = "";
      document.getElementById("purchaseGstPct").value = "";
      document.getElementById("purchaseBatchNo").value = "";
      
      renderPurchaseCart();
      document.getElementById("purchaseProductSearch").focus();
    }

    async function loadPurchaseSummary() {
      if (!window.api.getPurchaseSummary) return;
      const summary = await window.api.getPurchaseSummary();
      document.getElementById("todayPurchases").textContent = Number(summary.todayPurchases || 0);
      document.getElementById("todayPurchaseSpend").textContent = Number(summary.todaySpend || 0).toFixed(2);
      document.getElementById("todayPurchaseReturns").textContent = Number(summary.todayReturned || 0).toFixed(2);
      document.getElementById("todayNetPurchaseSpend").textContent = Number(summary.todayNetSpend || 0).toFixed(2);
      document.getElementById("allPurchaseSpend").textContent = Number(summary.totalSpend || 0).toFixed(2);
      document.getElementById("allPurchaseReturns").textContent = Number(summary.totalReturned || 0).toFixed(2);
      const reportTodayPurchases = document.getElementById("reportTodayPurchases");
      const reportTodayPurchaseSpend = document.getElementById("reportTodayPurchaseSpend");
      const reportAllPurchaseSpend = document.getElementById("reportAllPurchaseSpend");
      if (reportTodayPurchases) reportTodayPurchases.textContent = Number(summary.todayPurchases || 0);
      if (reportTodayPurchaseSpend) {
        reportTodayPurchaseSpend.textContent = Number(summary.todaySpend || 0).toFixed(2);
      }
      if (reportAllPurchaseSpend) {
        reportAllPurchaseSpend.textContent = Number(summary.totalSpend || 0).toFixed(2);
      }
    }

    async function loadPurchaseGstSummary() {
      if (!window.api.getPurchaseGstReport) {
        purchaseGstSummaryTable.innerHTML = `<tr><td colspan="7">Purchase GST API not available.</td></tr>`;
        return;
      }
      try {
        const rows = await window.api.getPurchaseGstReport();
        purchaseGstSummaryTable.innerHTML = Array.isArray(rows) && rows.length
          ? rows
              .map(
                (row) => `
                  <tr>
                    <td>${Number(row.gstPercent || 0).toFixed(2)}%</td>
                    <td>${Number(row.qtyPurchased || 0)}</td>
                    <td>Rs. ${Number(row.taxableAmount || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(row.cgstAmount || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(row.sgstAmount || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(row.gstAmount || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(row.grossAmount || 0).toFixed(2)}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="7">No purchase GST data found.</td></tr>`;
      } catch (err) {
        purchaseGstSummaryTable.innerHTML = `<tr><td colspan="7">Unable to load purchase GST report.</td></tr>`;
        setPurchaseMessage(err?.message || "Unable to load purchase GST report.");
      }
    }

    async function exportPurchaseGstReportCsv() {
      if (!window.api.getPurchaseGstReport) {
        setPurchaseMessage("Purchase GST export API not available.");
        return;
      }
      try {
        const rows = await window.api.getPurchaseGstReport();
        if (!Array.isArray(rows) || rows.length === 0) {
          setPurchaseMessage("No purchase GST rows to export.");
          return;
        }
        const header = [
          "GST %",
          "Qty Purchased",
          "Taxable Amount",
          "CGST",
          "SGST",
          "GST Total",
          "Gross Amount",
        ];
        const lines = [header.join(",")];
        rows.forEach((row) => {
          lines.push(
            [
              `${Number(row.gstPercent || 0).toFixed(2)}%`,
              Number(row.qtyPurchased || 0),
              Number(row.taxableAmount || 0).toFixed(2),
              Number(row.cgstAmount || 0).toFixed(2),
              Number(row.sgstAmount || 0).toFixed(2),
              Number(row.gstAmount || 0).toFixed(2),
              Number(row.grossAmount || 0).toFixed(2),
            ]
              .map(escapeCsvCell)
              .join(","),
          );
        });
        const csv = `\uFEFF${lines.join("\r\n")}`;
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const stamp = new Date().toISOString().replace(/[:.]/g, "-");
        a.href = url;
        a.download = `purchase-gst-summary-${stamp}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setPurchaseMessage("Purchase GST report exported.");
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to export purchase GST report.");
      }
    }

    function getFilteredPurchases() {
      const searchText = String(purchaseSearchInput.value || "").trim().toLowerCase();
      const dateFrom = String(purchaseDateFromInput.value || "").trim();
      const dateTo = "";

      return purchasesCache.filter((p) => {
        const blob = `${p.invoiceNo || ""} ${p.supplierName || ""} ${p.createdAt || ""}`.toLowerCase();
        const purchaseDate = String(p.createdAt || "").slice(0, 10);
        if (searchText && !blob.includes(searchText)) return false;
        if (dateFrom && purchaseDate && purchaseDate < dateFrom) return false;
        if (dateTo && purchaseDate && purchaseDate > dateTo) return false;
        return true;
      });
    }

    function renderPurchasesTable() {
      const rows = getFilteredPurchases();
      purchasesTable.innerHTML = rows.length
        ? rows
            .map(
              (p) => `
                <tr>
                  <td>${p.id}</td>
                  <td>${esc(p.invoiceNo || "-")}</td>
                  <td>${esc(p.supplierName || "-")}</td>
                  <td>Rs. ${Number(p.total || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(p.returnedTotal || 0).toFixed(2)}</td>
                  <td>${esc(p.createdAt || "-")}</td>
                  <td>
                    <button type="button" onclick="viewPurchaseItems(${p.id})">View Items</button>
                    <button type="button" onclick="startPurchaseEdit(${p.id})">Edit</button>
                    <button type="button" onclick="startPurchaseReturn(${p.id})">Return</button>
                    <button type="button" onclick="deletePurchase(${p.id})">Delete</button>
                  </td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="7">No purchases found.</td></tr>`;
    }

    async function loadPurchases() {
      if (!window.api.getPurchases) return;
      const rows = await window.api.getPurchases();
      purchasesCache = Array.isArray(rows) ? rows : [];
      renderPurchasesTable();
      // Auto-load Supplier Khata overview
      loadSupplierKhataOverview().catch(() => {});
    }

    async function viewPurchaseItems(purchaseId) {
      try {
        const items = await window.api.getPurchaseItems(purchaseId);
        const purchase = purchasesCache.find((p) => Number(p.id) === Number(purchaseId));
        purchaseItemsTitle.textContent = `Purchase Items - ${purchase ? purchase.invoiceNo : purchaseId}`;
        purchaseItemsTable.innerHTML = Array.isArray(items) && items.length
          ? items
              .map(
                (item) => `
                  <tr>
                    <td>${esc(item.productName)}</td>
                    <td>${esc(getDisplayQtyLabel(item))}</td>
                    <td>${Number(item.returnedQty || 0)}</td>
                    <td>${esc(
                      getDisplayQtyLabel({
                        qty: Math.max(0, Number(item.qty || 0) - Number(item.returnedQty || 0)),
                        unit: item.unit,
                        packSizeValue: item.packSizeValue,
                        packSizeUnit: item.packSizeUnit,
                      }),
                    )}</td>
                    <td>${esc(item.batchNo || "-")}</td>
                    <td>${esc(item.expiryDate || "-")}</td>
                    <td>Rs. ${Number(item.costPrice || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(item.lineTotal || 0).toFixed(2)}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="8">No purchase items found.</td></tr>`;
        purchaseItemsPanel.style.display = "";
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to load purchase items.");
      }
    }

    function renderPurchaseReturnsTable() {
      purchaseReturnsTable.innerHTML = purchaseReturnsCache.length
        ? purchaseReturnsCache
            .map(
              (row) => `
                <tr>
                  <td>${row.id}</td>
                  <td>${esc(row.invoiceNo || `#${row.purchaseId}`)}</td>
                  <td>${esc(row.supplierName || "-")}</td>
                  <td>Rs. ${Number(row.returnTotal || 0).toFixed(2)}</td>
                  <td>${esc(row.reason || "-")}</td>
                  <td>${esc(row.returnedAt || "-")}</td>
                  <td><button type="button" onclick="printPurchaseReturnInvoice(${row.id})">Print</button></td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="7">No purchase returns found.</td></tr>`;
    }

    async function loadPurchaseReturns() {
      if (!window.api.getPurchaseReturns) return;
      try {
        const rows = await window.api.getPurchaseReturns();
        purchaseReturnsCache = Array.isArray(rows) ? rows : [];
        renderPurchaseReturnsTable();
      } catch (err) {
        purchaseReturnsCache = [];
        renderPurchaseReturnsTable();
        setPurchaseMessage(err?.message || "Unable to load purchase returns.");
      }
    }

    async function printPurchaseReturnInvoice(purchaseReturnId) {
      if (!window.api.getPurchaseReturnDetails) {
        setPurchaseMessage("Purchase return print API not available.");
        return;
      }
      try {
        const store = getStoreProfile();
        const data = await window.api.getPurchaseReturnDetails(purchaseReturnId);
        const items = Array.isArray(data.items) ? data.items : [];
        const rowsHtml = items.length
          ? items
              .map(
                (item) => `
                  <tr>
                    <td>${esc(item.name || "-")}</td>
                    <td>${esc(item.batchNo || "-")}</td>
                    <td>${esc(item.expiryDate || "-")}</td>
                    <td>${Number(item.qty || 0)}</td>
                    <td>Rs. ${Number(item.costPrice || 0).toFixed(2)}</td>
                    <td>Rs. ${Number(item.lineTotal || 0).toFixed(2)}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="6">No return items found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Purchase Return</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; }
    .top { display:flex; justify-content:space-between; margin-bottom:10px; }
    .brand { font-size:22px; font-weight:700; }
    .meta { font-size:13px; text-align:right; }
    table { width:100%; border-collapse:collapse; margin-top:10px; }
    th, td { border:1px solid #d3d8e0; padding:8px; font-size:13px; }
    th { background:#f2f5fa; text-align:left; }
    .sum { width:260px; margin-left:auto; margin-top:12px; }
    .sum-row { display:flex; justify-content:space-between; padding:4px 0; }
    .sum-total { font-weight:700; border-top:2px solid #222; padding-top:6px; margin-top:4px; }
  </style>
</head>
<body>
  <div class="top">
    <div>
      <div class="brand">${esc(store.storeName)}</div>
      ${store.storeAddress ? `<div style="font-size:12px;color:#54627a;">${esc(store.storeAddress)}</div>` : ""}
      ${(store.storePhone || store.storeGstin)
        ? `<div style="font-size:12px;color:#54627a;">${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}${store.storePhone && store.storeGstin ? " | " : ""}${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}</div>`
        : ""}
      <div>Purchase Return Invoice</div>
    </div>
    <div class="meta">
      <div><b>Return ID:</b> PRN-${String(data.id).padStart(5, "0")}</div>
      <div><b>Purchase:</b> ${esc(data.invoiceNo || `#${data.purchaseId}`)}</div>
      <div><b>Date:</b> ${esc(data.returnedAt || new Date().toLocaleString())}</div>
      <div><b>Supplier:</b> ${esc(data.supplierName || "-")}</div>
    </div>
  </div>
  <div><b>Reason:</b> ${esc(data.reason || "-")}</div>
  <table>
    <thead>
      <tr>
        <th>Item</th>
        <th>Batch</th>
        <th>Expiry</th>
        <th>Qty</th>
        <th>Cost Price</th>
        <th>Amount</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="sum">
    <div class="sum-row sum-total"><span>Return Total</span><span>Rs. ${Number(data.returnTotal || 0).toFixed(2)}</span></div>
  </div>
</body>
</html>`;
        if (window.api.printReceipt) {
          const result = await window.api.printReceipt(html, false);
          if (result?.mode === "preview_pdf") {
            setPurchaseMessage("Purchase return preview opened in PDF.");
          }
        }
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to print purchase return.");
      }
    }

    async function loadBatchStockReport() {
      if (!window.api.getBatchStockReport) return;
      try {
        const rows = await window.api.getBatchStockReport();
        batchStockCache = Array.isArray(rows) ? rows : [];
        batchStockTable.innerHTML = batchStockCache.length
          ? batchStockCache
              .map(
                (row) => `
                  <tr>
                    <td>${esc(row.productName || "-")}</td>
                    <td>${esc(row.barcode || "-")}</td>
                    <td>${esc(row.supplierName || "-")}</td>
                    <td>${esc(row.batchNo || "-")}</td>
                    <td>${esc(row.expiryDate || "-")}</td>
                    <td>${Number(row.qtyReceived || 0)}</td>
                    <td>${Number(row.qtySold || 0)}</td>
                    <td>${Number(row.qtyReturned || 0)}</td>
                    <td>${Number(row.availableQty || 0)}</td>
                    <td>Rs. ${Number(row.costPrice || 0).toFixed(2)}</td>
                    <td><button type="button" onclick="startBatchExpiryOverride(${row.id})">Edit Expiry</button></td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="11">No batch stock rows found.</td></tr>`;
      } catch (err) {
        batchStockCache = [];
        batchStockTable.innerHTML = `<tr><td colspan="11">Unable to load batch stock report.</td></tr>`;
        setPurchaseMessage(err?.message || "Unable to load batch stock report.");
      }
    }

    async function loadBatchExpiryHistory() {
      if (!window.api.getBatchExpiryHistory || !batchExpiryHistoryTable) return;
      try {
        const rows = await window.api.getBatchExpiryHistory();
        batchExpiryHistoryCache = Array.isArray(rows) ? rows : [];
        batchExpiryHistoryTable.innerHTML = batchExpiryHistoryCache.length
          ? batchExpiryHistoryCache
              .map(
                (row) => `
                  <tr>
                    <td>${row.id}</td>
                    <td>${esc(String(row.status || "-"))}</td>
                    <td>${esc(String(row.actor || "-"))}</td>
                    <td>${esc(String(row.target || "-"))}</td>
                    <td>${esc(String(row.message || "-"))}</td>
                    <td>${esc(String(row.createdAt || "-"))}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="6">No batch expiry overrides found.</td></tr>`;
      } catch (err) {
        batchExpiryHistoryCache = [];
        batchExpiryHistoryTable.innerHTML = `<tr><td colspan="6">Unable to load batch expiry history.</td></tr>`;
        setPurchaseMessage(cleanIpcError(err, "Unable to load batch expiry history."));
      }
    }

    function startBatchExpiryOverride(batchId) {
      const row = batchStockCache.find((item) => Number(item.id) === Number(batchId));
      if (!row) {
        setPurchaseMessage("Batch not found.");
        return;
      }
      batchOverrideEditingId = Number(batchId);
      batchOverrideTitle.textContent = `Batch Expiry Override - ${row.productName} / ${row.batchNo || "No Batch"}`;
      batchOverrideExpiryDateInput.value = String(row.expiryDate || "");
      batchOverrideReasonInput.value = "";
      batchOverrideSaveBtn.disabled = false;
      batchOverrideExpiryDateInput.focus();
    }

    function cancelBatchExpiryOverride() {
      batchOverrideEditingId = null;
      batchOverrideTitle.textContent = "Batch Expiry Override";
      batchOverrideExpiryDateInput.value = "";
      batchOverrideReasonInput.value = "";
      batchOverrideSaveBtn.disabled = true;
    }

    async function saveBatchExpiryOverride() {
      if (!batchOverrideEditingId) {
        setPurchaseMessage("Select a batch first.");
        return;
      }
      if (!window.api.updateBatchExpiry) {
        setPurchaseMessage("Batch expiry override API not available.");
        return;
      }
      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setPurchaseMessage("Enter Admin PIN in Admin section first.");
        return;
      }
      const expiryDate = String(batchOverrideExpiryDateInput.value || "").trim();
      const reason = String(batchOverrideReasonInput.value || "").trim();
      if (!expiryDate) {
        setPurchaseMessage("Select new expiry date.");
        return;
      }
      try {
        await window.api.updateBatchExpiry(batchOverrideEditingId, expiryDate, pin, reason, getActorTag());
        cancelBatchExpiryOverride();
        await loadBatchStockReport();
        if (window.api.getExpiryAlerts) {
          expiryAlertsCache = await window.api.getExpiryAlerts();
          renderExpiryAlerts(expiryAlertsCache);
        }
        await loadBatchExpiryHistory();
        setPurchaseMessage("Batch expiry updated successfully.");
      } catch (err) {
        setPurchaseMessage(cleanIpcError(err, "Unable to update batch expiry."));
      }
    }

    function exportBatchStockCsv() {
      if (!Array.isArray(batchStockCache) || batchStockCache.length === 0) {
        setPurchaseMessage("No batch stock rows to export.");
        return;
      }
      const lines = [[
        "Product",
        "Barcode",
        "Supplier",
        "Batch No",
        "Expiry Date",
        "Qty Received",
        "Qty Sold",
        "Qty Returned",
        "Qty Available",
        "Cost Price",
      ].join(",")];
      batchStockCache.forEach((row) => {
        lines.push([
          row.productName || "-",
          forceExcelText(row.barcode || "-"),
          row.supplierName || "-",
          row.batchNo || "-",
          row.expiryDate || "-",
          Number(row.qtyReceived || 0),
          Number(row.qtySold || 0),
          Number(row.qtyReturned || 0),
          Number(row.availableQty || 0),
          Number(row.costPrice || 0).toFixed(2),
        ].map(escapeCsvCell).join(","));
      });
      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `batch-stock-report-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setPurchaseMessage("Batch stock report exported.");
    }

    function exportBatchExpiryHistoryCsv() {
      if (!Array.isArray(batchExpiryHistoryCache) || batchExpiryHistoryCache.length === 0) {
        setPurchaseMessage("No batch expiry history to export.");
        return;
      }
      const lines = [[
        "ID",
        "Status",
        "Actor",
        "Batch",
        "Message",
        "Time",
      ].join(",")];
      batchExpiryHistoryCache.forEach((row) => {
        lines.push([
          row.id,
          row.status || "-",
          row.actor || "-",
          row.target || "-",
          row.message || "-",
          forceExcelText(`${row.createdAt || "-"} IST`),
        ].map(escapeCsvCell).join(","));
      });
      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `batch-expiry-history-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setPurchaseMessage("Batch expiry history exported.");
    }

    async function startPurchaseReturn(purchaseId) {
      if (!window.api.getPurchaseItems) return;
      try {
        const purchase = purchasesCache.find((p) => Number(p.id) === Number(purchaseId));
        if (!purchase) {
          setPurchaseMessage("Purchase not found.");
          return;
        }
        const items = await window.api.getPurchaseItems(purchaseId);
        activePurchaseReturnPurchaseId = Number(purchaseId);
        activePurchaseReturnItems = (Array.isArray(items) ? items : []).map((item) => ({
          purchaseItemId: Number(item.id),
          productId: Number(item.productId),
          productName: String(item.productName || ""),
          qty: Number(item.qty || 0),
          returnedQty: Number(item.returnedQty || 0),
          returnQty: 0,
          costPrice: Number(item.costPrice || 0),
          batchNo: String(item.batchNo || ""),
          expiryDate: String(item.expiryDate || ""),
        }));
        purchaseReturnReasonInput.value = "";
        purchaseReturnTitle.textContent = `Purchase Return - ${purchase.invoiceNo || purchaseId}`;
        purchaseReturnTable.innerHTML = activePurchaseReturnItems.length
          ? activePurchaseReturnItems
              .map((item) => {
                const returnableQty = Math.max(0, Number(item.qty || 0) - Number(item.returnedQty || 0));
                return `
                  <tr>
                    <td>${esc(item.productName)}</td>
                    <td>${item.qty}</td>
                    <td>${item.returnedQty}</td>
                    <td>${returnableQty}</td>
                    <td>${esc(item.batchNo || "-")}</td>
                    <td>${esc(item.expiryDate || "-")}</td>
                    <td>Rs. ${Number(item.costPrice || 0).toFixed(2)}</td>
                    <td><input type="number" min="0" max="${returnableQty}" value="0" onchange="setPurchaseReturnQty(${item.purchaseItemId}, this.value)" style="width:90px;" /></td>
                  </tr>
                `;
              })
              .join("")
          : `<tr><td colspan="8">No returnable items found.</td></tr>`;
        purchaseReturnPanel.style.display = "";
        purchaseItemsPanel.style.display = "none";
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to start purchase return.");
      }
    }

    function setPurchaseReturnQty(purchaseItemId, value) {
      const line = activePurchaseReturnItems.find((item) => Number(item.purchaseItemId) === Number(purchaseItemId));
      if (!line) return;
      const requested = Math.max(0, Math.floor(Number(value || 0)));
      const returnableQty = Math.max(0, Number(line.qty || 0) - Number(line.returnedQty || 0));
      line.returnQty = Math.min(returnableQty, requested);
    }

    function cancelPurchaseReturn() {
      activePurchaseReturnPurchaseId = null;
      activePurchaseReturnItems = [];
      purchaseReturnReasonInput.value = "";
      purchaseReturnPanel.style.display = "none";
    }

    async function submitPurchaseReturn() {
      if (!activePurchaseReturnPurchaseId) {
        setPurchaseMessage("Select a purchase to return.");
        return;
      }
      const pin = String(document.getElementById("adminPin")?.value || "").trim();
      if (!pin) {
        setPurchaseMessage("Enter Admin PIN in Admin section before saving purchase return.");
        return;
      }
      const lines = activePurchaseReturnItems
        .filter((item) => Number(item.returnQty || 0) > 0)
        .map((item) => ({
          purchaseItemId: item.purchaseItemId,
          qty: Number(item.returnQty || 0),
        }));
      if (!lines.length) {
        setPurchaseMessage("Enter at least one return quantity.");
        return;
      }

      try {
        const reason = String(purchaseReturnReasonInput.value || "").trim();
        await window.api.returnPurchase({
          purchaseId: activePurchaseReturnPurchaseId,
          pin,
          reason,
          items: lines,
          performedBy: getActorTag(),
        });
        cancelPurchaseReturn();
        await loadPurchases();
        await loadPurchaseReturns();
        await loadBatchStockReport();
        await loadPurchaseSummary();
        await loadProducts();
        renderPurchaseProductList();
        setPurchaseMessage("Purchase return saved and stock reduced.");
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to save purchase return.");
      }
    }

    async function setNextPurchaseInvoice() {
      if (!window.api.getNextPurchaseInvoice) return;
      purchaseInvoiceNoInput.value = await window.api.getNextPurchaseInvoice();
    }

    async function startPurchaseEdit(purchaseId) {
      try {
        const purchase = purchasesCache.find((p) => Number(p.id) === Number(purchaseId));
        if (!purchase) {
          setPurchaseMessage("Purchase not found.");
          return;
        }
        const items = await window.api.getPurchaseItems(purchaseId);
        if (!Array.isArray(items)) {
          setPurchaseMessage("Unable to load purchase items.");
          return;
        }

        editingPurchaseId = Number(purchaseId);
        purchaseSupplierSelect.value = String(purchase.supplierId || "");
        purchaseInvoiceNoInput.value = String(purchase.invoiceNo || "");
        purchaseNotesInput.value = String(purchase.notes || "");
        purchaseCart = items.map((item) => ({
          productId: Number(item.productId),
          productName: String(item.productName),
          unit: String(item.unit || "pcs"),
          packSizeValue: Number(item.packSizeValue || 0),
          packSizeUnit: String(item.packSizeUnit || ""),
          qty: Number(item.qty),
          costPrice: Number(item.costPrice),
          batchNo: String(item.batchNo || ""),
          expiryDate: String(item.expiryDate || ""),
        }));
        purchaseSaveBtn.textContent = "Update Purchase";
        purchaseCancelBtn.style.display = "";
        renderPurchaseCart();
        purchaseItemsPanel.style.display = "none";
        cancelPurchaseReturn();
        setPurchaseMessage(`Editing purchase #${purchaseId}`);
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to edit purchase.");
      }
    }

    async function cancelPurchaseEdit() {
      clearPurchaseCart();
      purchaseItemsPanel.style.display = "none";
      await setNextPurchaseInvoice();
      setPurchaseMessage("Purchase edit cancelled.");
    }

    async function savePurchase() {
      const supplierId = Number(purchaseSupplierSelect.value);
      const invoiceNo = String(purchaseInvoiceNoInput.value || "").trim();
      const notes = String(purchaseNotesInput.value || "").trim();
      const el = (id) => document.getElementById(id);
      const paymentMode = String(el("purchasePaymentMode")?.value || "cash");
      const tcsPercent = Number(el("purchaseTcsPct")?.value || 0);
      const crDrNote = Number(el("purchaseCrDrNote")?.value || 0);
      const vehicleNo = String(el("purchaseVehicleNo")?.value || "").trim();
      const ewayBillNo = String(el("purchaseEwayBill")?.value || "").trim();

      if (!Number.isFinite(supplierId) || supplierId <= 0) { setPurchaseMessage("Select a supplier."); return; }
      if (!invoiceNo) { setPurchaseMessage("Purchase invoice number is required."); return; }
      if (!purchaseCart.length) { setPurchaseMessage("Add at least one purchase item."); return; }

      try {
        const payload = {
          supplierId, invoiceNo, notes,
          paymentMode, tcsPercent, crDrNote, vehicleNo, ewayBillNo,
          items: purchaseCart,
          performedBy: getActorTag(),
        };
        if (editingPurchaseId) {
          await window.api.updatePurchase({ ...payload, purchaseId: editingPurchaseId });
        } else {
          await window.api.createPurchase(payload);
        }
        const wasEditing = Boolean(editingPurchaseId);
        clearPurchaseCart();
        purchaseItemsPanel.style.display = "none";
        purchaseReturnPanel.style.display = "none";
        await setNextPurchaseInvoice();
        await loadPurchases();
        await loadPurchaseReturns();
        await loadBatchStockReport();
        await loadPurchaseSummary();
        await loadProducts();
        renderPurchaseProductList();
        setPurchaseMessage(wasEditing ? "Purchase updated and stock rebalanced." : "Purchase saved and stock updated.");
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to save purchase.");
      }
    }

    async function deletePurchase(purchaseId) {
      const pinInput = document.getElementById("adminPin");
      const pin = pinInput ? String(pinInput.value || "").trim() : "";
      if (!pin) {
        setPurchaseMessage("Enter Admin PIN in Admin section before deleting purchase.");
        return;
      }

      const yes = confirm("Delete purchase? Stock will be reversed.");
      if (!yes) return;

      try {
        await window.api.deletePurchase(purchaseId, pin, getActorTag());
        if (Number(editingPurchaseId) === Number(purchaseId)) {
          await cancelPurchaseEdit();
        }
        purchaseItemsPanel.style.display = "none";
        purchaseReturnPanel.style.display = "none";
        await loadPurchases();
        await loadPurchaseReturns();
        await loadBatchStockReport();
        await loadPurchaseSummary();
        await loadProducts();
        renderPurchaseProductList();
        setPurchaseMessage(`Purchase #${purchaseId} deleted successfully.`);
      } catch (err) {
        setPurchaseMessage(err?.message || "Unable to delete purchase.");
      }
    }

    async function loadPurchaseScreen() {
      if (typeof closePurchaseSubPage === 'function') closePurchaseSubPage();
      await loadProducts(false);
      renderPurchaseProductList();
      purchaseProductSearchInput?.addEventListener("input", updatePurchaseProductUnitHint);
      await loadSuppliers();
      await setNextPurchaseInvoice();
      await loadPurchases();
      await loadPurchaseReturns();
      await loadBatchStockReport();
      await loadBatchExpiryHistory();
      await loadPurchaseSummary();
      await loadPurchaseGstSummary();
      renderPurchaseCart();
    }

    async function loadUsers() {
      if (!currentUser || currentUser.role !== "admin") {
        usersTable.innerHTML = `<tr><td colspan="5">Only admin can view users.</td></tr>`;
        return;
      }
      if (!window.api.getUsers) {
        usersTable.innerHTML = `<tr><td colspan="5">User API not available.</td></tr>`;
        return;
      }

      try {
        const users = await window.api.getUsers();
        if (!Array.isArray(users) || users.length === 0) {
          usersTable.innerHTML = `<tr><td colspan="5">No users found.</td></tr>`;
          return;
        }

        const rows = users.map((u) => {
          const role = String(u.role || "");
          const roleLabel = role === "admin" ? "Admin" : "Cashier";
          const isCurrent = Number(u.id) === Number(currentUser.id);
          const actionCell = isCurrent
            ? `<span class="muted">Current</span>`
            : `<button type="button" class="user-delete-btn" data-user-id="${u.id}">Delete</button>`;
          return `
            <tr>
              <td>${u.id}</td>
              <td>${esc(u.username)}</td>
              <td>${roleLabel}</td>
              <td>${esc(u.createdAt || "-")}</td>
              <td>${actionCell}</td>
            </tr>
          `;
        });
        usersTable.innerHTML = rows.join("");
      } catch (err) {
        usersTable.innerHTML = `<tr><td colspan="5">Unable to load users.</td></tr>`;
        setUserMgmtMessage(err?.message || "Unable to load users.");
      }
    }

    async function createUser() {
      if (!currentUser || currentUser.role !== "admin") {
        setUserMgmtMessage("Only admin can create users.");
        return;
      }
      if (!window.api.createUser) {
        setUserMgmtMessage("Create user API not loaded.");
        return;
      }

      const username = normalizeUsername(newUsernameInput.value || "");
      const password = String(newUserPasswordInput.value || "").trim();
      const role = String(newUserRoleInput.value || "cashier").trim().toLowerCase();

      if (!username || !password) {
        setUserMgmtMessage("Username and password are required.");
        return;
      }
      if (!isValidUsername(username)) {
        setUserMgmtMessage("Username must be 3-30 letters/numbers (._- allowed).");
        return;
      }
      if (!isValidPassword(password)) {
        setUserMgmtMessage("Password must be 4-50 characters.");
        return;
      }
      if (!["admin", "cashier"].includes(role)) {
        setUserMgmtMessage("Select a valid role.");
        return;
      }

      try {
        await window.api.createUser(username, password, role, getActorTag());
        newUsernameInput.value = "";
        newUserPasswordInput.value = "";
        newUserRoleInput.value = "cashier";
        setUserMgmtMessage("User created successfully.");
        await loadUsers();
      } catch (err) {
        setUserMgmtMessage(err?.message || "Unable to create user.");
      }
    }

    async function deleteUser(userId) {
      if (!currentUser || currentUser.role !== "admin") {
        setUserMgmtMessage("Only admin can delete users.");
        return;
      }
      if (!window.api.deleteUser) {
        setUserMgmtMessage("Delete user API not loaded.");
        return;
      }

      const yes = confirm(`Delete user #${userId}?`);
      if (!yes) return;

      try {
        await window.api.deleteUser(userId, getActorTag());
        setUserMgmtMessage("User deleted successfully.");
        await loadUsers();
      } catch (err) {
        setUserMgmtMessage(err?.message || "Unable to delete user.");
      }
    }

    function getFilteredSales() {
      const search = String(salesSearchInput.value || "").trim().toLowerCase();
      const dateFrom = String(salesDateFromInput.value || "").trim();
      const dateTo = String(salesDateToInput.value || "").trim();
      const payment = String(salesPaymentFilter.value || "").trim().toLowerCase();

      return salesCache.filter((sale) => {
        const saleDate = String(sale.date || "").slice(0, 10);
        const paymentMode = String(sale.payment_mode || sale.paymentMode || "").toLowerCase();
        const blob = `${sale.id || ""} ${sale.customerName || ""} ${sale.customerPhone || ""}`.toLowerCase();
        if (search && !blob.includes(search)) return false;
        if (payment && paymentMode !== payment) return false;
        if (dateFrom && saleDate && saleDate < dateFrom) return false;
        if (dateTo && saleDate && saleDate > dateTo) return false;
        return true;
      });
    }

    function renderSalesTable() {
      const table = document.getElementById("salesTable");
      const rows = getFilteredSales().map((s) => {
        return `
          <tr>
            <td>${s.id}</td>
            <td>Rs. ${Number(s.total).toFixed(2)}</td>
            <td>${esc(String(s.customerName || "Walk-in"))}</td>
            <td>${esc(String(s.payment_mode || s.paymentMode || "cash").toUpperCase())}</td>
            <td>${esc(s.date)}</td>
            <td>
              <button type="button" class="sale-invoice-btn" data-sale-id="${s.id}">Invoice</button>
              <button type="button" class="sale-edit-btn" data-sale-id="${s.id}">Edit</button>
              <button type="button" class="sale-return-items-btn" data-sale-id="${s.id}">Return Items</button>
              <button type="button" class="sale-refund-btn" data-sale-id="${s.id}">Refund</button>
              <button type="button" class="sale-delete-btn" data-sale-id="${s.id}">Delete</button>
            </td>
          </tr>
        `;
      });
      table.innerHTML = rows.length ? rows.join("") : `<tr><td colspan="6">No sales found.</td></tr>`;
    }

    async function loadSales() {
      if (salesSearchInput) salesSearchInput.value = "";
      if (salesDateFromInput) salesDateFromInput.value = "";
      if (salesDateToInput) salesDateToInput.value = "";
      if (salesPaymentFilter) salesPaymentFilter.value = "";

      let sales = [];
      let summary = {
        todayRevenue: 0,
        todayBills: 0,
        todayItems: 0,
        totalRevenue: 0,
        monthRevenue: 0,
        monthBills: 0,
      };
      let advanced = null;
      let gstReport = [];
      let saleReturns = [];

      try {
        sales = await window.api.getAllSales();
      } catch (_err) {
        showReportMessage("Sales load failed. Please restart app.");
      }

      try {
        if (window.api.getSalesSummary) {
          summary = await window.api.getSalesSummary();
        }
      } catch (_err) {
        // Summary optional fallback
      }

      try {
        if (window.api.getAdvancedReports) {
          advanced = await window.api.getAdvancedReports();
        }
      } catch (_err) {
        // Advanced reports optional fallback
      }

      try {
        if (window.api.getGstReport) {
          gstReport = await window.api.getGstReport();
        }
      } catch (_err) {
        // GST report optional fallback
      }

      try {
        if (window.api.getSaleReturns) {
          saleReturns = await window.api.getSaleReturns();
        }
      } catch (_err) {
        // Refund history optional fallback
      }

      salesCache = Array.isArray(sales) ? sales : [];
      saleReturnsCache = Array.isArray(saleReturns) ? saleReturns : [];
      renderSalesTable();
      renderSaleReturnsTable();

      document.getElementById("todayRevenue").textContent = Number(summary.todayRevenue || 0).toFixed(2);
      document.getElementById("todayBills").textContent = String(summary.todayBills || 0);
      document.getElementById("todayItems").textContent = String(summary.todayItems || 0);
      document.getElementById("allRevenue").textContent = Number(summary.totalRevenue || 0).toFixed(2);
      document.getElementById("reportMonthRevenue").textContent = Number(summary.monthRevenue || 0).toFixed(2);
      document.getElementById("reportMonthBills").textContent = String(summary.monthBills || 0);

      const todayStamp = new Date().toISOString().slice(0, 10);
      const monthStamp = new Date().toISOString().slice(0, 7);
      const refundTotals = saleReturnsCache.reduce(
        (acc, row) => {
          const refundedAt = String(row.refundedAt || "");
          const value = Number(row.refundTotal || 0);
          acc.total += value;
          if (refundedAt.slice(0, 10) === todayStamp) acc.today += value;
          if (refundedAt.slice(0, 7) === monthStamp) acc.month += value;
          return acc;
        },
        { today: 0, month: 0, total: 0 },
      );

      const todayRefundsEl = document.getElementById("reportTodayRefunds");
      const monthRefundsEl = document.getElementById("reportMonthRefunds");
      const totalRefundsEl = document.getElementById("reportTotalRefunds");
      if (todayRefundsEl) todayRefundsEl.textContent = refundTotals.today.toFixed(2);
      if (monthRefundsEl) monthRefundsEl.textContent = refundTotals.month.toFixed(2);
      if (totalRefundsEl) totalRefundsEl.textContent = refundTotals.total.toFixed(2);

      renderAdvancedReports(advanced);
      renderGstSummary(gstReport);
      await loadPurchaseSummary();
    }

    function renderSaleReturnsTable() {
      const search = String(refundSearchInput.value || "").trim().toLowerCase();
      const payment = String(refundPaymentFilter.value || "").trim().toLowerCase();
      const dateFrom = String(refundDateFromInput.value || "").trim();
      const dateTo = String(refundDateToInput.value || "").trim();
      const rows = saleReturnsCache.filter((row) => {
        const refundedDate = String(row.refundedAt || "").slice(0, 10);
        const blob = `${row.originalSaleId || ""} ${row.customerName || ""} ${row.reason || ""}`.toLowerCase();
        if (search && !blob.includes(search)) return false;
        if (payment && String(row.paymentMode || "").toLowerCase() !== payment) return false;
        if (dateFrom && refundedDate && refundedDate < dateFrom) return false;
        if (dateTo && refundedDate && refundedDate > dateTo) return false;
        return true;
      });

      saleReturnsTable.innerHTML = rows.length
        ? rows
            .map(
              (row) => `
                <tr>
                  <td>${row.id}</td>
                  <td>${row.originalSaleId}</td>
                  <td>${esc(String(row.customerName || "Walk-in"))}</td>
                  <td>${esc(String(row.paymentMode || "cash").toUpperCase())}</td>
                  <td>Rs. ${Number(row.refundTotal || 0).toFixed(2)}</td>
                  <td>${esc(String(row.reason || "-"))}</td>
                  <td>${esc(String(row.refundedAt || "-"))}</td>
                  <td>${esc(String(row.performedBy || "-"))}</td>
                  <td><button type="button" class="sale-return-invoice-btn" data-return-id="${row.id}">Print</button></td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="9">No refunds found.</td></tr>`;
    }

    function renderReorderSuggestions(rows = []) {
      const list = Array.isArray(rows) ? rows : [];
      if (!dashReorderTable) return;
      dashReorderTable.innerHTML = rows.length
        ? list
            .map(
              (row) => `
                <tr>
                  <td>${esc(row.name)}</td>
                  <td>${row.stock}</td>
                  <td>${Number(row.avgDailySales || 0).toFixed(2)}</td>
                  <td>${row.daysOfCover === null || row.daysOfCover === undefined ? "-" : Number(row.daysOfCover).toFixed(1)}</td>
                  <td>${row.suggestedOrder}</td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="5">No reorder suggestions.</td></tr>`;
    }

    function exportReorderSuggestionsCsv() {
      const rows = Array.isArray(reorderSuggestionsCache) ? reorderSuggestionsCache : [];
      if (!rows.length) {
        setDashboardMessage("No reorder suggestions to export.");
        return;
      }

      const header = ["Product", "Current Stock", "Avg Daily Sales", "Cover Days", "Reorder Level", "Suggested Order"];
      const lines = [header.join(",")];
      rows.forEach((row) => {
        lines.push(
          [
            row.name,
            row.stock,
            Number(row.avgDailySales || 0).toFixed(2),
            row.daysOfCover === null || row.daysOfCover === undefined ? "-" : Number(row.daysOfCover).toFixed(1),
            row.reorderLevel || 0,
            row.suggestedOrder,
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `reorder-suggestions-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDashboardMessage("Reorder suggestions exported.");
    }

    function renderExpiryAlerts(rows = []) {
      const alerts = Array.isArray(rows) ? rows.slice(0, 8) : [];
      if (!dashExpiryTable) return;
      dashExpiryTable.innerHTML = alerts.length
        ? alerts
            .map(
              (row) => `
                <tr>
                  <td>${esc(row.productName || "-")}</td>
                  <td>${esc(row.batchNo || "-")}</td>
                  <td>${esc(row.expiryDate || "-")}</td>
                  <td>${Number(row.availableQty || 0)}</td>
                  <td>${esc(row.status || "-")}</td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="5">No expiry alerts.</td></tr>`;
    }

    function clearRefundFilters() {
      refundSearchInput.value = "";
      refundPaymentFilter.value = "";
      refundDateFromInput.value = "";
      refundDateToInput.value = "";
      renderSaleReturnsTable();
    }

    function exportRefundsCsv() {
      const search = String(refundSearchInput.value || "").trim().toLowerCase();
      const payment = String(refundPaymentFilter.value || "").trim().toLowerCase();
      const dateFrom = String(refundDateFromInput.value || "").trim();
      const dateTo = String(refundDateToInput.value || "").trim();
      const rows = saleReturnsCache.filter((row) => {
        const refundedDate = String(row.refundedAt || "").slice(0, 10);
        const blob = `${row.originalSaleId || ""} ${row.customerName || ""} ${row.reason || ""}`.toLowerCase();
        if (search && !blob.includes(search)) return false;
        if (payment && String(row.paymentMode || "").toLowerCase() !== payment) return false;
        if (dateFrom && refundedDate && refundedDate < dateFrom) return false;
        if (dateTo && refundedDate && refundedDate > dateTo) return false;
        return true;
      });

      if (!rows.length) {
        showReportMessage("No refund rows to export.");
        return;
      }

      const header = [
        "Refund ID",
        "Sale ID",
        "Customer",
        "Payment",
        "Subtotal",
        "Discount",
        "Loyalty Redeem",
        "Refund Total",
        "Reason",
        "Refunded At",
        "By",
      ];
      const lines = [header.join(",")];

      rows.forEach((row) => {
        lines.push(
          [
            row.id,
            row.originalSaleId,
            row.customerName || "Walk-in",
            String(row.paymentMode || "").toUpperCase(),
            Number(row.subtotal || 0).toFixed(2),
            Number(row.discount || 0).toFixed(2),
            Number(row.loyaltyRedeemedAmount || 0).toFixed(2),
            Number(row.refundTotal || 0).toFixed(2),
            row.reason || "-",
            forceExcelText(`${row.refundedAt || "-"} IST`),
            row.performedBy || "-",
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `refund-history-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showReportMessage("Refund history exported.");
    }

    async function viewSaleReturnInvoice(returnId, mode = "a4", silent = false) {
      if (!window.api.getSaleReturnDetails) {
        showReportMessage("Refund detail API not available.");
        return;
      }
      try {
        const refund = await window.api.getSaleReturnDetails(returnId);
        await printInvoiceFromSource(
          {
            items: refund.items,
            subtotal: Number(refund.subtotal || 0),
            discount: Number(refund.discount || 0),
            loyaltyRedeemedPoints: Number(refund.loyaltyRedeemedPoints || 0),
            loyaltyRedeemedAmount: Number(refund.loyaltyRedeemedAmount || 0),
            total: Number(refund.refundTotal || 0),
            customerName: String(refund.customerName || ""),
            paymentMode: String(refund.paymentMode || "cash"),
            refundReason: String(refund.reason || ""),
            isRefund: true,
          },
          {
            isRefund: true,
            returnId: refund.id,
            saleId: refund.originalSaleId,
            dateText: refund.refundedAt,
            mode,
            silent,
          },
        );
      } catch (err) {
        showReportMessage(err?.message || "Unable to open refund invoice.");
      }
    }

    async function loadDashboard() {
      try {
        const [
          salesSummary,
          purchaseSummary,
          advancedReports,
          products,
          customers,
          expiryAlerts,
          reorderRows,
          syncStatus,
          allSales,
        ] = await Promise.all([
          window.api.getSalesSummary ? window.api.getSalesSummary() : Promise.resolve({}),
          window.api.getPurchaseSummary ? window.api.getPurchaseSummary() : Promise.resolve({}),
          window.api.getAdvancedReports ? window.api.getAdvancedReports() : Promise.resolve(null),
          window.api.getAllProducts ? window.api.getAllProducts() : Promise.resolve([]),
          window.api.getCustomers ? window.api.getCustomers() : Promise.resolve([]),
          window.api.getExpiryAlerts ? window.api.getExpiryAlerts() : Promise.resolve([]),
          window.api.getReorderSuggestions ? window.api.getReorderSuggestions(14, 10) : Promise.resolve([]),
          window.api.getSyncStatus ? window.api.getSyncStatus() : Promise.resolve(null),
          window.api.getAllSales ? window.api.getAllSales() : Promise.resolve([]),
        ]);

        const todayRevenue = Number(salesSummary?.todayRevenue || 0);
        const todayBills = Number(salesSummary?.todayBills || 0);
        const todayItems = Number(salesSummary?.todayItems || 0);
        const monthlySeries = Array.isArray(advancedReports?.monthlySales) ? advancedReports.monthlySales : [];
        const monthRevenue = Number(
          salesSummary?.monthRevenue ||
            monthlySeries.reduce((sum, row) => sum + Number(row.revenue || 0), 0) ||
            0,
        );
        const pendingOrders = Number(
          purchaseSummary?.pendingCount || purchaseSummary?.pendingOrders || 0,
        );
        const lowStockCount = Number(advancedReports?.stockSummary?.lowStockCount || 0);
        const totalProducts = Number(
          advancedReports?.stockSummary?.totalProducts || (Array.isArray(products) ? products.length : 0),
        );
        const activeCustomers = Number(Array.isArray(customers) ? customers.length : 0);
        const activeUsers = currentUser ? 1 : 0;

        const setText = (id, value) => {
          const el = document.getElementById(id);
          if (el) el.textContent = value;
        };

        setText("dashTodayRevenue", todayRevenue.toFixed(2));
        setText("dashTodayRevenueMini", todayRevenue.toFixed(2));
        setText("dashTodayBills", String(todayBills));
        setText("dashTodayItems", String(todayItems));
        setText("dashActiveCustomers", String(activeCustomers));
        setText("dashMonthRevenue", monthRevenue.toFixed(2));
        setText("dashPendingOrders", String(pendingOrders));
        setText("dashLowStockCount", String(lowStockCount));
        setText("dashTotalProducts", String(totalProducts));
        setText("dashActiveUsers", String(activeUsers));

        const topList = Array.isArray(advancedReports?.topProducts)
          ? advancedReports.topProducts.slice(0, 4)
          : [];
        const topContainer = document.getElementById("dashTopProducts");
        const topTable = document.getElementById("dashTopProductsTable");
        if (topContainer) {
          topContainer.innerHTML = topList.length
            ? topList
                .map(
                  (row) => `
                    <div class="dash-row">
                      <div>
                        <div class="dash-row-title">${esc(row.name || "-")}</div>
                        <div class="dash-row-sub">${Number(row.qtySold || 0)} units sold</div>
                      </div>
                      <div class="dash-row-amount">₹${Number(row.revenue || 0).toFixed(2)}</div>
                    </div>
                  `,
                )
                .join("")
            : `<div class="muted">No sales data found.</div>`;
        } else if (topTable) {
          const topRows = topList
            .map(
              (row) => `
                <tr>
                  <td>${esc(row.name || "-")}</td>
                  <td>${Number(row.qtySold || 0)}</td>
                  <td>Rs. ${Number(row.revenue || 0).toFixed(2)}</td>
                </tr>
              `,
            )
            .join("");
          topTable.innerHTML = topRows || `<tr><td colspan="3">No sales data found.</td></tr>`;
        }

        const recentContainer = document.getElementById("dashRecentOrders");
        if (recentContainer) {
          const salesRows = Array.isArray(allSales) ? [...allSales] : [];
          salesRows.sort((a, b) => {
            const da = new Date(a.date || a.createdAt || 0).getTime();
            const db = new Date(b.date || b.createdAt || 0).getTime();
            return db - da;
          });
          const recentRows = salesRows.slice(0, 4);
          recentContainer.innerHTML = recentRows.length
            ? recentRows
                .map((sale) => {
                  const amount = Number(sale.total || 0).toFixed(2);
                  return `
                    <div class="dash-row">
                      <div>
                        <div class="dash-row-title">Order #${esc(String(sale.id || sale.saleId || "-"))}</div>
                        <div class="dash-row-sub">${esc(String(sale.date || "Recently"))}</div>
                      </div>
                      <div class="dash-row-right">
                        <div class="dash-row-amount">₹${amount}</div>
                        <span class="status-pill">Completed</span>
                      </div>
                    </div>
                  `;
                })
                .join("")
            : `<div class="muted">No recent orders.</div>`;
        }


        reorderSuggestionsCache = Array.isArray(reorderRows) ? reorderRows : [];
        syncStatusCache = syncStatus || syncStatusCache;
        updateWorkspaceHeader("dashboard");
        renderReorderSuggestions(reorderSuggestionsCache);
        expiryAlertsCache = Array.isArray(expiryAlerts) ? expiryAlerts : [];
        renderExpiryAlerts(expiryAlertsCache);

        if (dashMonthlyChart) {
          const monthlyMax = Math.max(1, ...monthlySeries.map((row) => Number(row.revenue || 0)));
          dashMonthlyChart.innerHTML = monthlySeries.length
            ? monthlySeries
                .map((row) => {
                  const value = Number(row.revenue || 0);
                  const width = Math.max(8, Math.round((value / monthlyMax) * 100));
                  return `
                    <div style="margin-bottom:10px;">
                      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                        <span>${esc(row.monthKey || "-")}</span>
                        <span>Rs. ${value.toFixed(2)}</span>
                      </div>
                      <div style="height:12px;background:#e8eef7;border-radius:999px;overflow:hidden;">
                        <div style="width:${width}%;height:100%;background:linear-gradient(90deg,var(--primary),var(--primary-2));"></div>
                      </div>
                    </div>
                  `;
                })
                .join("")
            : `<div class="muted">No monthly sales data.</div>`;
        }

        if (dashPaymentChart) {
          const paymentRows = [
            { label: "Cash", value: Number(advancedReports?.paymentSummary?.cashTotal || 0), color: "#2f6f3e" },
            { label: "UPI", value: Number(advancedReports?.paymentSummary?.upiTotal || 0), color: "#1f8b24" },
            { label: "Card", value: Number(advancedReports?.paymentSummary?.cardTotal || 0), color: "#ef8b12" },
          ];
          const paymentMax = Math.max(1, ...paymentRows.map((row) => row.value));
          dashPaymentChart.innerHTML = paymentRows
            .map((row) => {
              const width = row.value <= 0 ? 0 : Math.max(8, Math.round((row.value / paymentMax) * 100));
              return `
                <div style="margin-bottom:10px;">
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                    <span>${row.label}</span>
                    <span>Rs. ${row.value.toFixed(2)}</span>
                  </div>
                  <div style="height:12px;background:#e8eef7;border-radius:999px;overflow:hidden;">
                    <div style="width:${width}%;height:100%;background:${row.color};"></div>
                  </div>
                </div>
              `;
            })
            .join("");
        }
        setDashboardMessage("");
        void syncMobileCompanion();
      } catch (err) {
        setDashboardMessage(err?.message || "Unable to load dashboard.");
      }
    }

    function renderAdvancedReports(data) {
      const monthlySalesTable = document.getElementById("monthlySalesTable");
      const topProductsTable = document.getElementById("topProductsTable");
      if (!data) {
        monthlySalesTable.innerHTML = `<tr><td colspan="3">No monthly report data.</td></tr>`;
        topProductsTable.innerHTML = `<tr><td colspan="3">No product report data.</td></tr>`;
        productProfitTable.innerHTML = `<tr><td colspan="3">No profit data.</td></tr>`;
        return;
      }

      const monthlyRows = Array.isArray(data.monthlySales)
        ? data.monthlySales
            .map(
              (row) => `
                <tr>
                  <td>${esc(row.monthKey || "-")}</td>
                  <td>${Number(row.bills || 0)}</td>
                  <td>Rs. ${Number(row.revenue || 0).toFixed(2)}</td>
                </tr>
              `,
            )
            .join("")
        : "";
      monthlySalesTable.innerHTML =
        monthlyRows || `<tr><td colspan="3">No monthly sales found.</td></tr>`;

      const topRows = Array.isArray(data.topProducts)
        ? data.topProducts
            .map(
              (row) => `
                <tr>
                  <td>${esc(row.name || "-")}</td>
                  <td>${Number(row.qtySold || 0)}</td>
                  <td>Rs. ${Number(row.revenue || 0).toFixed(2)}</td>
                </tr>
              `,
            )
            .join("")
        : "";
      topProductsTable.innerHTML = topRows || `<tr><td colspan="3">No sales data found.</td></tr>`;

      const profitRows = Array.isArray(data.productProfitRows)
        ? data.productProfitRows
            .map(
              (row) => `
                <tr>
                  <td>${esc(row.name || "-")}</td>
                  <td>${Number(row.qtySold || 0)}</td>
                  <td>Rs. ${Number(row.profit || 0).toFixed(2)}</td>
                </tr>
              `,
            )
            .join("")
        : "";
      productProfitTable.innerHTML = profitRows || `<tr><td colspan="3">No profit data found.</td></tr>`;

      document.getElementById("reportTodayProfit").textContent = Number(
        data.profitSummary?.todayProfit || 0,
      ).toFixed(2);
      document.getElementById("reportMonthProfit").textContent = Number(
        data.profitSummary?.monthProfit || 0,
      ).toFixed(2);
      document.getElementById("reportOutOfStockCount").textContent = String(
        data.stockSummary?.outOfStockCount || 0,
      );
      document.getElementById("reportCashTotal").textContent = Number(
        data.paymentSummary?.cashTotal || 0,
      ).toFixed(2);
      document.getElementById("reportUpiTotal").textContent = Number(
        data.paymentSummary?.upiTotal || 0,
      ).toFixed(2);
      document.getElementById("reportCardTotal").textContent = Number(
        data.paymentSummary?.cardTotal || 0,
      ).toFixed(2);
      document.getElementById("stockTotalProducts").textContent = String(
        data.stockSummary?.totalProducts || 0,
      );
      document.getElementById("stockTotalUnits").textContent = String(
        data.stockSummary?.totalUnits || 0,
      );
      document.getElementById("stockValue").textContent = `Rs. ${Number(
        data.stockSummary?.stockValue || 0,
      ).toFixed(2)}`;
    }

    async function printDailySummaryReport() {
      try {
        const store = getStoreProfile();
        const salesSummary = window.api.getSalesSummary ? await window.api.getSalesSummary() : {};
        const purchaseSummary = window.api.getPurchaseSummary ? await window.api.getPurchaseSummary() : {};
        const advancedReports = window.api.getAdvancedReports ? await window.api.getAdvancedReports() : null;
        const todayRows = salesCache.filter((sale) => String(sale.date || "").slice(0, 10) === new Date().toISOString().slice(0, 10));

        const rowsHtml = todayRows.length
          ? todayRows
              .map(
                (sale) => `
                  <tr>
                    <td>${sale.id}</td>
                    <td>${esc(String(sale.customerName || "Walk-in"))}</td>
                    <td>${esc(String(sale.payment_mode || sale.paymentMode || "cash").toUpperCase())}</td>
                    <td style="text-align:right;">${Number(sale.total || 0).toFixed(2)}</td>
                    <td>${esc(sale.date || "-")}</td>
                  </tr>
                `,
              )
              .join("")
          : `<tr><td colspan="5">No sales for today.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Daily Summary</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; }
    h1 { margin: 0 0 4px; font-size: 26px; }
    .muted { color:#5f6f86; margin-bottom: 12px; }
    .cards { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:16px; }
    .card { border:1px solid #d9e2ef; border-radius:10px; padding:10px; }
    .label { font-size:12px; color:#5f6f86; }
    .value { font-size:22px; font-weight:700; margin-top:4px; }
    table { width:100%; border-collapse:collapse; margin-top:10px; }
    th, td { border:1px solid #d3d8e0; padding:8px; font-size:13px; }
    th { background:#f2f5fa; text-align:left; }
  </style>
</head>
<body>
  <h1>${esc(store.storeName)} Daily Summary</h1>
  ${store.storeAddress ? `<div class="muted" style="margin-bottom:6px;">${esc(store.storeAddress)}</div>` : ""}
  ${(store.storePhone || store.storeGstin)
    ? `<div class="muted" style="margin-bottom:6px;">${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}${store.storePhone && store.storeGstin ? " | " : ""}${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}</div>`
    : ""}
  <div class="muted">Generated on ${esc(new Date().toLocaleString())}</div>
  <div class="cards">
    <div class="card"><div class="label">Today Revenue</div><div class="value">Rs. ${Number(salesSummary?.todayRevenue || 0).toFixed(2)}</div></div>
    <div class="card"><div class="label">Today Bills</div><div class="value">${Number(salesSummary?.todayBills || 0)}</div></div>
    <div class="card"><div class="label">Today Items</div><div class="value">${Number(salesSummary?.todayItems || 0)}</div></div>
    <div class="card"><div class="label">Today Purchases</div><div class="value">${Number(purchaseSummary?.todayPurchases || 0)}</div></div>
    <div class="card"><div class="label">Today Purchase Spend</div><div class="value">Rs. ${Number(purchaseSummary?.todaySpend || 0).toFixed(2)}</div></div>
    <div class="card"><div class="label">Today Profit</div><div class="value">Rs. ${Number(advancedReports?.profitSummary?.todayProfit || 0).toFixed(2)}</div></div>
  </div>
  <h3>Today's Sales</h3>
  <table>
    <thead>
      <tr>
        <th>Sale ID</th>
        <th>Customer</th>
        <th>Payment</th>
        <th>Total</th>
        <th>Date</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;

        if (window.api.printReceipt) {
          const result = await window.api.printReceipt(html, false);
          if (result?.mode === "preview_pdf") showReportMessage("Daily summary preview opened in PDF.");
          return;
        }
        const printWindow = window.open("", "", "width=900,height=700");
        if (!printWindow) throw new Error("Print window blocked");
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
      } catch (err) {
        showReportMessage(err?.message || "Unable to print daily summary.");
      }
    }

    async function printReceiptHTML(html, reportName) {
      if (window.api.printReceipt) {
        const result = await window.api.printReceipt(html, false);
        if (result?.mode === "preview_pdf") {
          showReportMessage(`${reportName} PDF preview opened.`);
        }
        return;
      }
      const printWindow = window.open("", "", "width=900,height=700");
      if (!printWindow) throw new Error("Print window blocked");
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }

    let currentAdvReportType = "";
    let currentAdvReportData = [];
    
    async function loadAdvancedReport(type, btn) {
      currentAdvReportType = type;
      document.querySelectorAll('#advancedReports .report-list .nav-item').forEach(b => b.classList.remove('is-active'));
      if (btn) {
        btn.classList.add('is-active');
      } else {
        const targetBtn = Array.from(document.querySelectorAll('#advancedReports .report-list .nav-item')).find(b => b.getAttribute('onclick') && b.getAttribute('onclick').includes(type));
        if (targetBtn) targetBtn.classList.add('is-active');
      }
      
      const titles = {
        'sales_report': 'Sales Report',
        'purchase_report': 'Purchase Report',
        'gstr1': 'GSTR-1 (Outward Supplies)',
        'gstr2': 'GSTR-2 (Inward Supplies)',
        'gstr3b': 'GSTR-3B (Summary Return)'
      };
      document.getElementById('currentReportTitle').textContent = titles[type] || "Report";
      
      const fromInput = document.getElementById('advRepDateFrom');
      const toInput = document.getElementById('advRepDateTo');
      if (!fromInput.value) {
        const d = new Date(); d.setDate(1); fromInput.value = d.toISOString().split('T')[0];
      }
      if (!toInput.value) {
        toInput.value = new Date().toISOString().split('T')[0];
      }
      
      await refreshCurrentReport();
    }

    async function refreshCurrentReport() {
      if (!currentAdvReportType) {
        showReportMessage("Please select a report type first.");
        return;
      }
      const type = currentAdvReportType;
      const payload = {
        fromDate: document.getElementById('advRepDateFrom').value,
        toDate: document.getElementById('advRepDateTo').value
      };
      
      const thead = document.getElementById('advRepTableHead');
      const tbody = document.getElementById('advRepTableBody');
      tbody.innerHTML = '<tr><td colspan="8">Loading...</td></tr>';
      
      try {
        let rows = [];
        let htmlHead = '';
        let htmlBody = '';
        
        if (type === 'sales_report') {
          rows = await window.api.getReportSalesList(payload);
          htmlHead = '<tr><th>Date</th><th>Bill No</th><th>Customer</th><th style="text-align:center">Items</th><th style="text-align:right">Subtotal</th><th style="text-align:right">Discount</th><th style="text-align:right">Total</th></tr>';
          htmlBody = rows.length ? rows.map(r => `<tr><td>${r.date.split(' ')[0]}</td><td>${r.billNo}</td><td>${esc(r.customerName || 'Walk-in')}</td><td style="text-align:center">${r.itemsCount}</td><td style="text-align:right">₹${Number(r.subtotal).toFixed(2)}</td><td style="text-align:right">₹${Number(r.discount).toFixed(2)}</td><td style="text-align:right">₹${Number(r.total).toFixed(2)}</td></tr>`).join('') : '<tr><td colspan="7">No sales found</td></tr>';
        } else if (type === 'purchase_report') {
          rows = await window.api.getReportPurchasesList(payload);
          htmlHead = '<tr><th>Date</th><th>Invoice No</th><th>Supplier</th><th style="text-align:center">Items</th><th style="text-align:right">Subtotal</th><th style="text-align:right">Discount</th><th style="text-align:right">Total</th></tr>';
          htmlBody = rows.length ? rows.map(r => `<tr><td>${r.date.split(' ')[0]}</td><td>${r.invoiceNo}</td><td>${esc(r.supplierName)}</td><td style="text-align:center">${r.itemsCount}</td><td style="text-align:right">₹${Number(r.subtotal).toFixed(2)}</td><td style="text-align:right">₹${Number(r.discount).toFixed(2)}</td><td style="text-align:right">₹${Number(r.total).toFixed(2)}</td></tr>`).join('') : '<tr><td colspan="7">No purchases found</td></tr>';
        } else if (type === 'gstr1') {
          rows = await window.api.getReportGstr1(payload);
          htmlHead = '<tr><th>Date</th><th>Invoice No</th><th>Customer</th><th>GST %</th><th style="text-align:right">Taxable Val</th><th style="text-align:right">CGST</th><th style="text-align:right">SGST</th><th style="text-align:right">Invoice Val</th></tr>';
          htmlBody = rows.length ? rows.map(r => `<tr><td>${r.date.split(' ')[0]}</td><td>${r.invoiceNo}</td><td>${esc(r.customerName || 'Walk-in')}</td><td>${r.gstPercent}%</td><td style="text-align:right">₹${Number(r.taxableAmount).toFixed(2)}</td><td style="text-align:right">₹${(Number(r.gstAmount)/2).toFixed(2)}</td><td style="text-align:right">₹${(Number(r.gstAmount)/2).toFixed(2)}</td><td style="text-align:right">₹${Number(r.invoiceValue).toFixed(2)}</td></tr>`).join('') : '<tr><td colspan="8">No outward supplies found</td></tr>';
        } else if (type === 'gstr2') {
          rows = await window.api.getReportGstr2(payload);
          htmlHead = '<tr><th>Date</th><th>Invoice No</th><th>Supplier</th><th>GSTIN</th><th>GST %</th><th style="text-align:right">Taxable Val</th><th style="text-align:right">CGST</th><th style="text-align:right">SGST</th><th style="text-align:right">Invoice Val</th></tr>';
          htmlBody = rows.length ? rows.map(r => `<tr><td>${r.date.split(' ')[0]}</td><td>${r.invoiceNo}</td><td>${esc(r.supplierName)}</td><td>${esc(r.supplierGstin)}</td><td>${r.gstPercent}%</td><td style="text-align:right">₹${Number(r.taxableAmount).toFixed(2)}</td><td style="text-align:right">₹${(Number(r.gstAmount)/2).toFixed(2)}</td><td style="text-align:right">₹${(Number(r.gstAmount)/2).toFixed(2)}</td><td style="text-align:right">₹${Number(r.invoiceValue).toFixed(2)}</td></tr>`).join('') : '<tr><td colspan="9">No inward supplies found</td></tr>';
        } else if (type === 'gstr3b') {
          const gstr1 = await window.api.getReportGstr1(payload);
          const gstr2 = await window.api.getReportGstr2(payload);
          
          let totalSalesTaxable = 0, totalSalesGst = 0;
          gstr1.forEach(r => { totalSalesTaxable += Number(r.taxableAmount); totalSalesGst += Number(r.gstAmount); });
          
          let totalPurchasesTaxable = 0, totalPurchasesGst = 0;
          gstr2.forEach(r => { totalPurchasesTaxable += Number(r.taxableAmount); totalPurchasesGst += Number(r.gstAmount); });
          
          let netPayable = totalSalesGst - totalPurchasesGst;
          
          rows = [
            { description: 'Outward Supplies (Total Sales)', taxable: totalSalesTaxable, cgst: totalSalesGst/2, sgst: totalSalesGst/2, totalGst: totalSalesGst },
            { description: 'Eligible ITC (Total Purchases)', taxable: totalPurchasesTaxable, cgst: totalPurchasesGst/2, sgst: totalPurchasesGst/2, totalGst: totalPurchasesGst },
            { description: 'Net GST Payable / (Refundable)', taxable: 0, cgst: netPayable/2, sgst: netPayable/2, totalGst: netPayable }
          ];
          
          htmlHead = '<tr><th>Description</th><th style="text-align:right">Total Taxable Value</th><th style="text-align:right">CGST</th><th style="text-align:right">SGST</th><th style="text-align:right">Total Tax</th></tr>';
          htmlBody = `
            <tr><td><b>Outward Supplies (Total Sales)</b></td><td style="text-align:right">₹${totalSalesTaxable.toFixed(2)}</td><td style="text-align:right">₹${(totalSalesGst/2).toFixed(2)}</td><td style="text-align:right">₹${(totalSalesGst/2).toFixed(2)}</td><td style="text-align:right"><b>₹${totalSalesGst.toFixed(2)}</b></td></tr>
            <tr><td><b>Eligible ITC (Total Purchases)</b></td><td style="text-align:right">₹${totalPurchasesTaxable.toFixed(2)}</td><td style="text-align:right">₹${(totalPurchasesGst/2).toFixed(2)}</td><td style="text-align:right">₹${(totalPurchasesGst/2).toFixed(2)}</td><td style="text-align:right"><b>₹${totalPurchasesGst.toFixed(2)}</b></td></tr>
            <tr style="background:#f4f6f8"><td><b>Net GST Payable / (Refundable)</b></td><td style="text-align:right">-</td><td style="text-align:right">₹${(netPayable/2).toFixed(2)}</td><td style="text-align:right">₹${(netPayable/2).toFixed(2)}</td><td style="text-align:right; font-size:16px;"><b>₹${netPayable.toFixed(2)}</b></td></tr>
          `;
        }
        
        thead.innerHTML = htmlHead;
        tbody.innerHTML = htmlBody;
        currentAdvReportData = rows;
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="8" class="red">Error loading report: ${err.message}</td></tr>`;
      }
    }
    
    function exportCurrentReport() {
       if(!currentAdvReportData || currentAdvReportData.length === 0) return alert("No data to export.");
       const keys = Object.keys(currentAdvReportData[0]);
       let csv = keys.join(",") + "\n";
       currentAdvReportData.forEach(row => {
           csv += keys.map(k => `"${String(row[k] || '').replace(/"/g, '""')}"`).join(",") + "\n";
       });
       const blob = new Blob([csv], { type: 'text/csv' });
       const url = URL.createObjectURL(blob);
       const a = document.createElement('a');
       a.href = url;
       a.download = currentAdvReportType + "_report.csv";
       a.click();
    }
    
    function printCurrentReport() {
       const printContents = document.getElementById("advancedReports").querySelector(".table-responsive").innerHTML;
       const win = window.open("", "", "width=800,height=600");
       win.document.write("<html><head><title>Print Report</title>");
       win.document.write('<style>table { width:100%; border-collapse:collapse; } th, td { border:1px solid #ccc; padding:8px; text-align:left; font-family:sans-serif; }</style>');
       win.document.write("</head><body><h2>" + document.getElementById('currentReportTitle').textContent + "</h2>");
       win.document.write(printContents);
       win.document.write("</body></html>");
       win.document.close();
       win.print();
    }

    async function printSalesReport() {
      try {
        const store = getStoreProfile();
        const dateFrom = document.getElementById("salesDateFrom")?.value || "";
        const dateTo = document.getElementById("salesDateTo")?.value || "";
        const paymentMode = document.getElementById("salesPaymentFilter")?.value || "";
        const search = document.getElementById("salesSearch")?.value?.trim()?.toLowerCase() || "";

        const allSales = window.api.getAllSales ? await window.api.getAllSales() : [];
        const filteredSales = allSales.filter((sale) => {
          const saleDate = String(sale.date || "").slice(0, 10);
          const paymentModeVal = String(sale.payment_mode || sale.paymentMode || "").toLowerCase();
          const blob = `${sale.id || ""} ${sale.customerName || ""} ${sale.customerPhone || ""}`.toLowerCase();
          if (search && !blob.includes(search)) return false;
          if (paymentMode && paymentModeVal !== paymentMode.toLowerCase()) return false;
          if (dateFrom && saleDate && saleDate < dateFrom) return false;
          if (dateTo && saleDate && saleDate > dateTo) return false;
          return true;
        });

        const totalRevenue = filteredSales.reduce((sum, s) => sum + Number(s.total || 0), 0);
        const totalBills = filteredSales.length;
        const avgBill = totalBills > 0 ? (totalRevenue / totalBills) : 0;
        
        let cashTotal = 0, upiTotal = 0, cardTotal = 0, splitTotal = 0;
        filteredSales.forEach(s => {
          const pm = String(s.payment_mode || s.paymentMode || "").toLowerCase();
          if (pm === "cash") cashTotal += Number(s.total || 0);
          else if (pm === "upi") upiTotal += Number(s.total || 0);
          else if (pm === "card") cardTotal += Number(s.total || 0);
          else if (pm === "split") splitTotal += Number(s.total || 0);
        });

        const periodText = (dateFrom || dateTo)
          ? `Period: ${dateFrom || "All"} to ${dateTo || "Present"}`
          : "Period: All-Time";

        const rowsHtml = filteredSales.length
          ? filteredSales.map(s => `
              <tr>
                <td>${s.id}</td>
                <td>${esc(s.date || "-")}</td>
                <td>${esc(String(s.customerName || "Walk-in"))}</td>
                <td>${esc(String(s.payment_mode || s.paymentMode || "cash").toUpperCase())}</td>
                <td style="text-align:right;">₹${Number(s.subtotal || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(s.discount || 0).toFixed(2)}</td>
                <td style="text-align:right;font-weight:bold;">₹${Number(s.total || 0).toFixed(2)}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="7" style="text-align:center;">No matching sales records found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Sales Report</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; margin: 0; padding: 0; }
    .header { margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h1 { margin: 0 0 4px; font-size: 24px; color: #1e293b; }
    .store-address { font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .store-contact { font-size: 13px; color: #64748b; margin-bottom: 8px; }
    .report-meta { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
    .report-title { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 15px; text-transform: uppercase; letter-spacing: 0.5px; }
    .summary-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    .pm-breakdown { font-size: 10px; color: #64748b; margin-top: 6px; border-top: 1px dashed #cbd5e1; padding-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px; font-size: 12px; text-align: left; }
    th { background: #f1f5f9; color: #334155; font-weight: 600; }
    tr:nth-child(even) { background: #f8fafc; }
    .footer { font-size: 11px; text-align: center; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(store.storeName)}</h1>
    ${store.storeAddress ? `<div class="store-address">${esc(store.storeAddress)}</div>` : ""}
    <div class="store-contact">
      ${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}
      ${store.storePhone && store.storeGstin ? " | " : ""}
      ${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}
    </div>
    <div class="report-meta">
      <div><b>Sales Report</b> | ${esc(periodText)}</div>
      <div>Generated on: ${esc(new Date().toLocaleString())}</div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card">
      <div class="card-label">Total Revenue</div>
      <div class="card-value">₹${totalRevenue.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Total Invoices</div>
      <div class="card-value">${totalBills}</div>
    </div>
    <div class="card">
      <div class="card-label">Average Ticket</div>
      <div class="card-value">₹${avgBill.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">By Payment Mode</div>
      <div class="pm-breakdown">
        Cash: ₹${cashTotal.toFixed(1)} | UPI: ₹${upiTotal.toFixed(1)}<br/>
        Card: ₹${cardTotal.toFixed(1)} ${splitTotal > 0 ? `| Split: ₹${splitTotal.toFixed(1)}` : ""}
      </div>
    </div>
  </div>

  <div class="report-title">Transaction List</div>
  <table>
    <thead>
      <tr>
        <th style="width: 8%;">ID</th>
        <th style="width: 22%;">Date & Time</th>
        <th style="width: 28%;">Customer</th>
        <th style="width: 12%;">Payment</th>
        <th style="width: 10%; text-align:right;">Subtotal</th>
        <th style="width: 10%; text-align:right;">Discount</th>
        <th style="width: 10%; text-align:right;">Total</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="footer">
    ${esc(store.storeReceiptFooter || "Thank you for shopping with us.")}
  </div>
</body>
</html>`;

        await printReceiptHTML(html, "Sales Report");
      } catch (err) {
        showReportMessage(err?.message || "Unable to print sales report.");
      }
    }

    async function printInventoryReport() {
      try {
        const store = getStoreProfile();
        const products = window.api.getAllProducts ? await window.api.getAllProducts(false) : [];

        const totalItems = products.length;
        const totalUnits = products.reduce((sum, p) => sum + Math.max(0, Number(p.stock || 0)), 0);
        const totalCostValue = products.reduce((sum, p) => sum + (Math.max(0, Number(p.stock || 0)) * Number(p.cost_price || p.costPrice || 0)), 0);
        const totalSellingValue = products.reduce((sum, p) => sum + (Math.max(0, Number(p.stock || 0)) * Number(p.price || 0)), 0);
        const potentialProfit = totalSellingValue - totalCostValue;
        const rowsHtml = products.length
          ? products.map(p => {
              const stock = Number(p.stock || 0);
              const cost = Number(p.cost_price || p.costPrice || 0);
              const price = Number(p.price || 0);
              const costVal = stock * cost;
              const sellVal = stock * price;
              
              let statusText = "Normal";
              let statusColor = "#1e293b";
              if (stock <= 0) {
                statusText = "Out of Stock";
                statusColor = "#dc2626";
              }

              return `
                <tr>
                  <td>${esc(p.barcode || "-")}</td>
                  <td>${esc(p.name || "-")}</td>
                  <td style="text-align:center;font-weight:bold;color:${statusColor};">${stock} ${esc(p.unit || 'pcs')}</td>
                  <td style="text-align:right;">₹${cost.toFixed(2)}</td>
                  <td style="text-align:right;">₹${price.toFixed(2)}</td>
                  <td style="text-align:right;">₹${costVal.toFixed(2)}</td>
                  <td style="text-align:right;">₹${sellVal.toFixed(2)}</td>
                  <td style="text-align:center;font-weight:600;color:${statusColor};">${statusText}</td>
                </tr>
              `;
            }).join("")
          : `<tr><td colspan="8" style="text-align:center;">No inventory records found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Inventory Stock Report</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; margin: 0; padding: 0; }
    .header { margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h1 { margin: 0 0 4px; font-size: 24px; color: #1e293b; }
    .store-address { font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .store-contact { font-size: 13px; color: #64748b; margin-bottom: 8px; }
    .report-meta { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
    .report-title { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 15px; text-transform: uppercase; letter-spacing: 0.5px; }
    .summary-cards { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px; font-size: 11px; text-align: left; }
    th { background: #f1f5f9; color: #334155; font-weight: 600; }
    tr:nth-child(even) { background: #f8fafc; }
    .footer { font-size: 11px; text-align: center; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(store.storeName)}</h1>
    ${store.storeAddress ? `<div class="store-address">${esc(store.storeAddress)}</div>` : ""}
    <div class="store-contact">
      ${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}
      ${store.storePhone && store.storeGstin ? " | " : ""}
      ${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}
    </div>
    <div class="report-meta">
      <div><b>Inventory Stock Report</b></div>
      <div>Generated on: ${esc(new Date().toLocaleString())}</div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card">
      <div class="card-label">Unique Products</div>
      <div class="card-value">${totalItems}</div>
    </div>
    <div class="card">
      <div class="card-label">Total Units Stock</div>
      <div class="card-value">${totalUnits}</div>
    </div>
    <div class="card">
      <div class="card-label">Stock Cost Value</div>
      <div class="card-value">₹${totalCostValue.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Stock Selling Value</div>
      <div class="card-value">₹${totalSellingValue.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Expected Profit</div>
      <div class="card-value">₹${potentialProfit.toFixed(2)}</div>
    </div>
  </div>

  <div class="report-title">Product Catalog & Stock Status</div>
  <table>
    <thead>
      <tr>
        <th style="width: 14%;">Barcode</th>
        <th style="width: 30%;">Product Name</th>
        <th style="width: 10%; text-align:center;">Stock Qty</th>
        <th style="width: 10%; text-align:right;">Cost Price</th>
        <th style="width: 10%; text-align:right;">Selling Price</th>
        <th style="width: 10%; text-align:right;">Cost Val</th>
        <th style="width: 10%; text-align:right;">Selling Val</th>
        <th style="width: 11%; text-align:center;">Status</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="footer">
    ${esc(store.storeReceiptFooter || "Thank you for shopping with us.")}
  </div>
</body>
</html>`;

        await printReceiptHTML(html, "Inventory Report");
      } catch (err) {
        showReportMessage(err?.message || "Unable to print inventory report.");
      }
    }

    async function printPurchaseReport() {
      try {
        const store = getStoreProfile();
        const dateFrom = document.getElementById("salesDateFrom")?.value || "";
        const dateTo = document.getElementById("salesDateTo")?.value || "";
        const search = document.getElementById("salesSearch")?.value?.trim()?.toLowerCase() || "";

        const allPurchases = window.api.getPurchases ? await window.api.getPurchases() : [];
        const filteredPurchases = allPurchases.filter((p) => {
          const blob = `${p.invoiceNo || ""} ${p.supplierName || ""} ${p.createdAt || ""}`.toLowerCase();
          const purchaseDate = String(p.createdAt || p.created_at || "").slice(0, 10);
          if (search && !blob.includes(search)) return false;
          if (dateFrom && purchaseDate && purchaseDate < dateFrom) return false;
          if (dateTo && purchaseDate && purchaseDate > dateTo) return false;
          return true;
        });

        const totalGrossSpend = filteredPurchases.reduce((sum, p) => sum + Number(p.total || 0), 0);
        const totalReturns = filteredPurchases.reduce((sum, p) => sum + Number(p.returnedTotal || p.returned_total || 0), 0);
        const totalNetSpend = totalGrossSpend - totalReturns;
        const totalBills = filteredPurchases.length;

        const periodText = (dateFrom || dateTo)
          ? `Period: ${dateFrom || "All"} to ${dateTo || "Present"}`
          : "Period: All-Time";

        const rowsHtml = filteredPurchases.length
          ? filteredPurchases.map(p => `
              <tr>
                <td>${p.id}</td>
                <td>${esc(p.invoiceNo || "-")}</td>
                <td>${esc(p.supplierName || p.supplier_name || "-")}</td>
                <td style="text-align:right;">₹${Number(p.total || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(p.returnedTotal || p.returned_total || 0).toFixed(2)}</td>
                <td style="text-align:right;font-weight:bold;">₹${(Number(p.total || 0) - Number(p.returnedTotal || p.returned_total || 0)).toFixed(2)}</td>
                <td>${esc(p.createdAt || p.created_at || "-")}</td>
                <td>${esc(p.notes || "-")}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="8" style="text-align:center;">No matching purchase records found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Purchase Spend Report</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; margin: 0; padding: 0; }
    .header { margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h1 { margin: 0 0 4px; font-size: 24px; color: #1e293b; }
    .store-address { font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .store-contact { font-size: 13px; color: #64748b; margin-bottom: 8px; }
    .report-meta { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
    .report-title { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 15px; text-transform: uppercase; letter-spacing: 0.5px; }
    .summary-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px; font-size: 12px; text-align: left; }
    th { background: #f1f5f9; color: #334155; font-weight: 600; }
    tr:nth-child(even) { background: #f8fafc; }
    .footer { font-size: 11px; text-align: center; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(store.storeName)}</h1>
    ${store.storeAddress ? `<div class="store-address">${esc(store.storeAddress)}</div>` : ""}
    <div class="store-contact">
      ${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}
      ${store.storePhone && store.storeGstin ? " | " : ""}
      ${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}
    </div>
    <div class="report-meta">
      <div><b>Purchase Spend Report</b> | ${esc(periodText)}</div>
      <div>Generated on: ${esc(new Date().toLocaleString())}</div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card">
      <div class="card-label">Total Purchases</div>
      <div class="card-value">${totalBills}</div>
    </div>
    <div class="card">
      <div class="card-label">Gross Spend</div>
      <div class="card-value">₹${totalGrossSpend.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Returned Amount</div>
      <div class="card-value">₹${totalReturns.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Net Purchase Spend</div>
      <div class="card-value">₹${totalNetSpend.toFixed(2)}</div>
    </div>
  </div>

  <div class="report-title">Purchase Order Logs</div>
  <table>
    <thead>
      <tr>
        <th style="width: 8%;">ID</th>
        <th style="width: 14%;">Invoice No</th>
        <th style="width: 24%;">Supplier</th>
        <th style="width: 12%; text-align:right;">Gross Amount</th>
        <th style="width: 12%; text-align:right;">Returned</th>
        <th style="width: 12%; text-align:right;">Net Total</th>
        <th style="width: 18%;">Created Date</th>
        <th style="width: 10%;">Notes</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="footer">
    ${esc(store.storeReceiptFooter || "Thank you for shopping with us.")}
  </div>
</body>
</html>`;

        await printPurchaseReportHelper(html);
      } catch (err) {
        showReportMessage(err?.message || "Unable to print purchase report.");
      }
    }

    // Wrap the printReceiptHTML wrapper to ensure compatibility with Purchase Return templates
    async function printPurchaseReportHelper(html) {
      await printReceiptHTML(html, "Purchase Report");
    }

    async function printCustomerReport() {
      try {
        const store = getStoreProfile();
        const customers = window.api.getCustomers ? await window.api.getCustomers() : [];

        const totalCustomers = customers.length;
        const totalLoyaltyPoints = customers.reduce((sum, c) => sum + Math.max(0, Number(c.loyalty_points || c.loyaltyPoints || 0)), 0);
        const activeCustomers = customers.filter(c => Number(c.is_active ?? c.isActive ?? 1) === 1).length;

        const rowsHtml = customers.length
          ? customers.map(c => `
              <tr>
                <td>${c.id}</td>
                <td>${esc(c.name || "-")}</td>
                <td>${esc(c.phone || "-")}</td>
                <td>${esc(c.email || "-")}</td>
                <td>${esc(c.address || "-")}</td>
                <td style="text-align:center;font-weight:bold;">${Number(c.loyalty_points || c.loyaltyPoints || 0)}</td>
                <td style="text-align:center;">${Number(c.default_discount || c.defaultDiscount || 0).toFixed(1)}%</td>
                <td style="text-align:center;font-weight:600;color:${Number(c.is_active ?? c.isActive ?? 1) === 1 ? '#1f8b24' : '#dc2626'}">${Number(c.is_active ?? c.isActive ?? 1) === 1 ? 'Active' : 'Inactive'}</td>
                <td>${esc(c.created_at || c.createdAt || "-")}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="9" style="text-align:center;">No customer records found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Customer Loyalty Report</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; margin: 0; padding: 0; }
    .header { margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h1 { margin: 0 0 4px; font-size: 24px; color: #1e293b; }
    .store-address { font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .store-contact { font-size: 13px; color: #64748b; margin-bottom: 8px; }
    .report-meta { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
    .report-title { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 15px; text-transform: uppercase; letter-spacing: 0.5px; }
    .summary-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px; font-size: 11px; text-align: left; }
    th { background: #f1f5f9; color: #334155; font-weight: 600; }
    tr:nth-child(even) { background: #f8fafc; }
    .footer { font-size: 11px; text-align: center; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(store.storeName)}</h1>
    ${store.storeAddress ? `<div class="store-address">${esc(store.storeAddress)}</div>` : ""}
    <div class="store-contact">
      ${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}
      ${store.storePhone && store.storeGstin ? " | " : ""}
      ${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}
    </div>
    <div class="report-meta">
      <div><b>Customer Loyalty Report</b></div>
      <div>Generated on: ${esc(new Date().toLocaleString())}</div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card">
      <div class="card-label">Total Customers</div>
      <div class="card-value">${totalCustomers}</div>
    </div>
    <div class="card">
      <div class="card-label">Active Customers</div>
      <div class="card-value">${activeCustomers}</div>
    </div>
    <div class="card">
      <div class="card-label">Loyalty Points Balance</div>
      <div class="card-value">${totalLoyaltyPoints} pts</div>
    </div>
  </div>

  <div class="report-title">Customer Database & Points Ledger</div>
  <table>
    <thead>
      <tr>
        <th style="width: 6%;">ID</th>
        <th style="width: 20%;">Name</th>
        <th style="width: 12%;">Phone</th>
        <th style="width: 15%;">Email</th>
        <th style="width: 15%;">Address</th>
        <th style="width: 10%; text-align:center;">Points</th>
        <th style="width: 8%; text-align:center;">Discount</th>
        <th style="width: 8%; text-align:center;">Status</th>
        <th style="width: 6%;">Created At</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="footer">
    ${esc(store.storeReceiptFooter || "Thank you for shopping with us.")}
  </div>
</body>
</html>`;

        await printReceiptHTML(html, "Customer Report");
      } catch (err) {
        showReportMessage(err?.message || "Unable to print customer report.");
      }
    }

    async function printFinancialReport() {
      try {
        const store = getStoreProfile();
        const salesSummary = window.api.getSalesSummary ? await window.api.getSalesSummary() : {};
        const purchaseSummary = window.api.getPurchaseSummary ? await window.api.getPurchaseSummary() : {};
        const advanced = window.api.getAdvancedReports ? await window.api.getAdvancedReports() : null;

        const todayProfit = Number(advanced?.profitSummary?.todayProfit || 0);
        const monthProfit = Number(advanced?.profitSummary?.monthProfit || 0);

        const monthlySales = Array.isArray(advanced?.monthlySales) ? advanced.monthlySales : [];
        const topProducts = Array.isArray(advanced?.topProducts) ? advanced.topProducts : [];
        const productProfitRows = Array.isArray(advanced?.productProfitRows) ? advanced.productProfitRows : [];

        const monthlyRowsHtml = monthlySales.length
          ? monthlySales.map(m => `
              <tr>
                <td>${esc(m.monthKey || "-")}</td>
                <td style="text-align:center;">${Number(m.bills || 0)}</td>
                <td style="text-align:right;font-weight:bold;">₹${Number(m.revenue || 0).toFixed(2)}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="3" style="text-align:center;">No monthly sales data found.</td></tr>`;

        const topProductsHtml = topProducts.length
          ? topProducts.map(tp => `
              <tr>
                <td>${esc(tp.name || "-")}</td>
                <td style="text-align:center;font-weight:bold;">${Number(tp.qtySold || 0)}</td>
                <td style="text-align:right;">₹${Number(tp.revenue || 0).toFixed(2)}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="3" style="text-align:center;">No top products sold.</td></tr>`;

        const profitabilityRowsHtml = productProfitRows.length
          ? productProfitRows.map(p => `
              <tr>
                <td>${esc(p.name || "-")}</td>
                <td style="text-align:center;">${Number(p.qtySold || 0)}</td>
                <td style="text-align:right;font-weight:bold;color:#1f8b24;">₹${Number(p.profit || 0).toFixed(2)}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="3" style="text-align:center;">No profitability data found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Financial Performance Report</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; margin: 0; padding: 0; }
    .header { margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h1 { margin: 0 0 4px; font-size: 24px; color: #1e293b; }
    .store-address { font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .store-contact { font-size: 13px; color: #64748b; margin-bottom: 8px; }
    .report-meta { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
    .report-title { font-size: 14px; font-weight: 700; color: #0f172a; margin-top: 20px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }
    .summary-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 15px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; font-size: 11px; text-align: left; }
    th { background: #f1f5f9; color: #334155; font-weight: 600; }
    tr:nth-child(even) { background: #f8fafc; }
    .footer { font-size: 11px; text-align: center; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(store.storeName)}</h1>
    ${store.storeAddress ? `<div class="store-address">${esc(store.storeAddress)}</div>` : ""}
    <div class="store-contact">
      ${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}
      ${store.storePhone && store.storeGstin ? " | " : ""}
      ${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}
    </div>
    <div class="report-meta">
      <div><b>Financial Revenue & Profit Analysis</b></div>
      <div>Generated on: ${esc(new Date().toLocaleString())}</div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card" style="border-top: 4px solid #3b82f6;">
      <div class="card-label">Today Sales Revenue</div>
      <div class="card-value">₹${Number(salesSummary?.todayRevenue || 0).toFixed(2)}</div>
    </div>
    <div class="card" style="border-top: 4px solid #ef4444;">
      <div class="card-label">Today Purchase Spend</div>
      <div class="card-value">₹${Number(purchaseSummary?.todaySpend || 0).toFixed(2)}</div>
    </div>
    <div class="card" style="border-top: 4px solid #10b981;">
      <div class="card-label">Today Net Profit</div>
      <div class="card-value">₹${todayProfit.toFixed(2)}</div>
    </div>
    <div class="card" style="border-top: 4px solid #3b82f6;">
      <div class="card-label">This Month Sales Revenue</div>
      <div class="card-value">₹${Number(salesSummary?.monthRevenue || 0).toFixed(2)}</div>
    </div>
    <div class="card" style="border-top: 4px solid #ef4444;">
      <div class="card-label">This Month Purchase Spend</div>
      <div class="card-value">₹${Number(purchaseSummary?.totalSpend || 0).toFixed(2)}</div>
    </div>
    <div class="card" style="border-top: 4px solid #10b981;">
      <div class="card-label">This Month Net Profit</div>
      <div class="card-value">₹${monthProfit.toFixed(2)}</div>
    </div>
  </div>

  <div class="report-title">Monthly Revenue Trends</div>
  <table>
    <thead>
      <tr>
        <th>Month</th>
        <th style="text-align:center;">Transactions Count</th>
        <th style="text-align:right;">Sales Revenue</th>
      </tr>
    </thead>
    <tbody>${monthlyRowsHtml}</tbody>
  </table>

  <div class="grid-2">
    <div>
      <div class="report-title">Top Products by Revenue</div>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th style="text-align:center;">Qty Sold</th>
            <th style="text-align:right;">Revenue</th>
          </tr>
        </thead>
        <tbody>${topProductsHtml}</tbody>
      </table>
    </div>
    
    <div>
      <div class="report-title">Product Profit Margin (Profitability)</div>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th style="text-align:center;">Qty Sold</th>
            <th style="text-align:right;">Net Profit</th>
          </tr>
        </thead>
        <tbody>${profitabilityRowsHtml}</tbody>
      </table>
    </div>
  </div>

  <div class="footer">
    ${esc(store.storeReceiptFooter || "Thank you for shopping with us.")}
  </div>
</body>
</html>`;

        await printReceiptHTML(html, "Financial Report");
      } catch (err) {
        showReportMessage(err?.message || "Unable to print financial report.");
      }
    }

    async function printTaxReport() {
      try {
        const store = getStoreProfile();
        const salesGst = window.api.getGstReport ? await window.api.getGstReport() : [];
        const purchaseGst = window.api.getPurchaseGstReport ? await window.api.getPurchaseGstReport() : [];

        const totalSalesTaxable = salesGst.reduce((sum, r) => sum + Number(r.taxableAmount || r.taxable_amount || 0), 0);
        const totalSalesCgst = salesGst.reduce((sum, r) => sum + Number(r.cgstAmount || r.cgst_amount || 0), 0);
        const totalSalesSgst = salesGst.reduce((sum, r) => sum + Number(r.sgstAmount || r.sgst_amount || 0), 0);
        const totalSalesGst = salesGst.reduce((sum, r) => sum + Number(r.gstAmount || r.gst_amount || 0), 0);
        const totalSalesGross = salesGst.reduce((sum, r) => sum + Number(r.grossAmount || r.gross_amount || 0), 0);

        const totalPurchasesTaxable = purchaseGst.reduce((sum, r) => sum + Number(r.taxableAmount || r.taxable_amount || 0), 0);
        const totalPurchasesCgst = purchaseGst.reduce((sum, r) => sum + Number(r.cgstAmount || r.cgst_amount || 0), 0);
        const totalPurchasesSgst = purchaseGst.reduce((sum, r) => sum + Number(r.sgstAmount || r.sgst_amount || 0), 0);
        const totalPurchasesGst = purchaseGst.reduce((sum, r) => sum + Number(r.gstAmount || r.gst_amount || 0), 0);
        const totalPurchasesGross = purchaseGst.reduce((sum, r) => sum + Number(r.grossAmount || r.gross_amount || 0), 0);

        const netGstPayable = totalSalesGst - totalPurchasesGst;

        const salesGstRowsHtml = salesGst.length
          ? salesGst.map(r => `
              <tr>
                <td>${Number(r.gstPercent || r.gst_percent || 0).toFixed(2)}%</td>
                <td style="text-align:center;">${Number(r.qtySold || 0)}</td>
                <td style="text-align:right;">₹${Number(r.taxableAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(r.cgstAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(r.sgstAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;font-weight:bold;">₹${Number(r.gstAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(r.grossAmount || 0).toFixed(2)}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="7" style="text-align:center;">No Output Tax (Sales GST) data found.</td></tr>`;

        const purchaseGstRowsHtml = purchaseGst.length
          ? purchaseGst.map(r => `
              <tr>
                <td>${Number(r.gstPercent || r.gst_percent || 0).toFixed(2)}%</td>
                <td style="text-align:center;">${Number(r.qtyPurchased || 0)}</td>
                <td style="text-align:right;">₹${Number(r.taxableAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(r.cgstAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(r.sgstAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;font-weight:bold;">₹${Number(r.gstAmount || 0).toFixed(2)}</td>
                <td style="text-align:right;">₹${Number(r.grossAmount || 0).toFixed(2)}</td>
              </tr>
            `).join("")
          : `<tr><td colspan="7" style="text-align:center;">No Input Tax Credit (Purchase GST) data found.</td></tr>`;

        const html = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>GST Tax Calculation Report</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { font-family: "Segoe UI", Arial, sans-serif; color:#111; margin: 0; padding: 0; }
    .header { margin-bottom: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; }
    h1 { margin: 0 0 4px; font-size: 24px; color: #1e293b; }
    .store-address { font-size: 13px; color: #64748b; margin-bottom: 4px; }
    .store-contact { font-size: 13px; color: #64748b; margin-bottom: 8px; }
    .report-meta { display: flex; justify-content: space-between; font-size: 12px; color: #64748b; }
    .report-title { font-size: 14px; font-weight: 700; color: #0f172a; margin-top: 20px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }
    .summary-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 20px 0; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .card-label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 600; }
    .card-value { font-size: 18px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 8px; font-size: 11px; text-align: left; }
    th { background: #f1f5f9; color: #334155; font-weight: 600; }
    tr:nth-child(even) { background: #f8fafc; }
    .total-row { font-weight: 700; background: #f8fafc; }
    .footer { font-size: 11px; text-align: center; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 10px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(store.storeName)}</h1>
    ${store.storeAddress ? `<div class="store-address">${esc(store.storeAddress)}</div>` : ""}
    <div class="store-contact">
      ${store.storePhone ? `Phone: ${esc(store.storePhone)}` : ""}
      ${store.storePhone && store.storeGstin ? " | " : ""}
      ${store.storeGstin ? `GSTIN: ${esc(store.storeGstin)}` : ""}
    </div>
    <div class="report-meta">
      <div><b>GST Tax slab & Calculation Summary</b></div>
      <div>Generated on: ${esc(new Date().toLocaleString())}</div>
    </div>
  </div>

  <div class="summary-cards">
    <div class="card">
      <div class="card-label">Output GST (Sales)</div>
      <div class="card-value">₹${totalSalesGst.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Input GST (Purchases)</div>
      <div class="card-value">₹${totalPurchasesGst.toFixed(2)}</div>
    </div>
    <div class="card" style="border-left: 4px solid ${netGstPayable >= 0 ? '#ea580c' : '#1f8b24'};">
      <div class="card-label" style="color: ${netGstPayable >= 0 ? '#ea580c' : '#1f8b24'};">Net GST Payable</div>
      <div class="card-value" style="color: ${netGstPayable >= 0 ? '#ea580c' : '#1f8b24'};">₹${netGstPayable.toFixed(2)}</div>
    </div>
    <div class="card">
      <div class="card-label">Net Sales Taxable</div>
      <div class="card-value">₹${totalSalesTaxable.toFixed(2)}</div>
    </div>
  </div>

  <div class="report-title">Output GST (Sales Taxes Collected)</div>
  <table>
    <thead>
      <tr>
        <th>GST Slab</th>
        <th style="text-align:center;">Qty Sold</th>
        <th style="text-align:right;">Taxable Amt</th>
        <th style="text-align:right;">CGST (Central)</th>
        <th style="text-align:right;">SGST (State)</th>
        <th style="text-align:right;">Total GST</th>
        <th style="text-align:right;">Gross Amt</th>
      </tr>
    </thead>
    <tbody>
      ${salesGstRowsHtml}
      <tr class="total-row">
        <td>Total Output</td>
        <td style="text-align:center;">-</td>
        <td style="text-align:right;">₹${totalSalesTaxable.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalSalesCgst.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalSalesSgst.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalSalesGst.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalSalesGross.toFixed(2)}</td>
      </tr>
    </tbody>
  </table>

  <div class="report-title">Input Tax Credit (ITC - Purchases GST Paid)</div>
  <table>
    <thead>
      <tr>
        <th>GST Slab</th>
        <th style="text-align:center;">Qty Purchased</th>
        <th style="text-align:right;">Taxable Amt</th>
        <th style="text-align:right;">CGST (Central)</th>
        <th style="text-align:right;">SGST (State)</th>
        <th style="text-align:right;">Total GST</th>
        <th style="text-align:right;">Gross Amt</th>
      </tr>
    </thead>
    <tbody>
      ${purchaseGstRowsHtml}
      <tr class="total-row">
        <td>Total Input (ITC)</td>
        <td style="text-align:center;">-</td>
        <td style="text-align:right;">₹${totalPurchasesTaxable.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalPurchasesCgst.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalPurchasesSgst.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalPurchasesGst.toFixed(2)}</td>
        <td style="text-align:right;">₹${totalPurchasesGross.toFixed(2)}</td>
      </tr>
    </tbody>
  </table>

  <div class="footer">
    ${esc(store.storeReceiptFooter || "Thank you for shopping with us.")}
  </div>
</body>
</html>`;

        await printReceiptHTML(html, "Tax Report");
      } catch (err) {
        showReportMessage(err?.message || "Unable to print tax report.");
      }
    }

    async function viewSaleInvoice(saleId, mode = "a4") {
      if (!window.api.getSaleDetails) {
        showReportMessage("Sale detail API not available.");
        return;
      }
      try {
        const sale = await window.api.getSaleDetails(saleId);
        await printInvoiceFromSource(
          {
            items: sale.items,
            subtotal: Number(sale.subtotal || 0),
            discount: Number(sale.discount || 0),
            loyaltyRedeemedPoints: Number(sale.loyaltyRedeemedPoints || 0),
            loyaltyRedeemedAmount: Number(sale.loyaltyRedeemedAmount || 0),
            total: Number(sale.total || 0),
            customerName: String(sale.customerName || ""),
            paymentMode: String(sale.paymentMode || "cash"),
            cashAmount: Number(sale.cashAmount || 0),
            upiAmount: Number(sale.upiAmount || 0),
            cardAmount: Number(sale.cardAmount || 0),
          },
          {
            isReprint: true,
            saleId: sale.id,
            dateText: sale.date,
            mode,
          },
        );
      } catch (err) {
        showReportMessage(err?.message || "Unable to open sale invoice.");
      }
    }

    function renderGstSummary(rows) {
      const safeRows = Array.isArray(rows) ? rows : [];
      gstSummaryTable.innerHTML = safeRows.length
        ? safeRows
            .map(
              (row) => `
                <tr>
                  <td>${Number(row.gstPercent || 0).toFixed(2)}%</td>
                  <td>${Number(row.qtySold || 0)}</td>
                  <td>Rs. ${Number(row.taxableAmount || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(row.cgstAmount || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(row.sgstAmount || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(row.gstAmount || 0).toFixed(2)}</td>
                  <td>Rs. ${Number(row.grossAmount || 0).toFixed(2)}</td>
                </tr>
              `,
            )
            .join("")
        : `<tr><td colspan="7">No GST sales data found.</td></tr>`;
    }

    async function exportGstReportCsv() {
      if (!window.api.getGstReport) {
        showReportMessage("GST report API not available.");
        return;
      }

      try {
        const rows = await window.api.getGstReport();
        if (!Array.isArray(rows) || rows.length === 0) {
          showReportMessage("No GST rows to export.");
          return;
        }

        const header = [
          "GST %",
          "Qty Sold",
          "Taxable Amount",
          "CGST",
          "SGST",
          "GST Total",
          "Gross Amount",
        ];
        const lines = [header.join(",")];

        rows.forEach((row) => {
          lines.push(
            [
              `${Number(row.gstPercent || 0).toFixed(2)}%`,
              Number(row.qtySold || 0),
              Number(row.taxableAmount || 0).toFixed(2),
              Number(row.cgstAmount || 0).toFixed(2),
              Number(row.sgstAmount || 0).toFixed(2),
              Number(row.gstAmount || 0).toFixed(2),
              Number(row.grossAmount || 0).toFixed(2),
            ]
              .map(escapeCsvCell)
              .join(","),
          );
        });

        const csv = `\uFEFF${lines.join("\r\n")}`;
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const stamp = new Date().toISOString().replace(/[:.]/g, "-");
        a.href = url;
        a.download = `gst-summary-${stamp}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showReportMessage("GST report exported.");
      } catch (err) {
        showReportMessage(err?.message || "Unable to export GST report.");
      }
    }

    async function loadBackupStatus() {
      try {
        if (!window.api.getBackupStatus) {
          setBackupStatus("Backup API not available.");
          return;
        }
        const status = await window.api.getBackupStatus();
        const todayText = status.todayExists ? "Yes" : "No";
        const latestText = status.latestFile ? status.latestFile : "No backup yet";
        setBackupStatus(
          `Today backup: ${todayText} | Total backups: ${status.totalBackups} | Retention: ${status.retentionDays} days | Latest: ${latestText}`,
        );
      } catch (err) {
        setBackupStatus(cleanIpcError(err, "Unable to read backup status."));
      }
    }

    async function loadBackupFiles() {
      try {
        if (!window.api.getBackupFiles) {
          backupFileSelect.innerHTML = `<option value="">Backup API not available</option>`;
          return;
        }

        const backups = await window.api.getBackupFiles();
        backupFileSelect.innerHTML = "";

        if (!Array.isArray(backups) || backups.length === 0) {
          backupFileSelect.innerHTML = `<option value="">No backup files found</option>`;
          return;
        }

        backups.forEach((b) => {
          const opt = document.createElement("option");
          opt.value = b.path;
          opt.textContent = b.name;
          backupFileSelect.appendChild(opt);
        });
      } catch (err) {
        backupFileSelect.innerHTML = `<option value="">Unable to load backups</option>`;
        showReportMessage(cleanIpcError(err, "Unable to load backup files."));
      }
    }

    function prettyAction(action) {
      const map = {
        auto_backup: "Auto Backup",
        manual_backup: "Manual Backup",
        restore_backup: "Restore Backup",
        backup_cleanup: "Backup Cleanup",
      };
      return map[action] || action || "-";
    }

    function renderBackupLogs() {
      if (!Array.isArray(backupLogsCache) || backupLogsCache.length === 0) {
        backupLogsTable.innerHTML = `<tr><td colspan="6">No backup history found.</td></tr>`;
        if (backupPageInfo) backupPageInfo.textContent = "Page 1 / 1 | Rows 0-0 of 0";
        if (backupPrevBtn) backupPrevBtn.disabled = true;
        if (backupNextBtn) backupNextBtn.disabled = true;
        return;
      }

      const rows = getFilteredBackupLogs();

      if (rows.length === 0) {
        backupLogsTable.innerHTML = `<tr><td colspan="6">No matching logs found.</td></tr>`;
        if (backupPageInfo) backupPageInfo.textContent = "Page 1 / 1 | Rows 0-0 of 0";
        if (backupPrevBtn) backupPrevBtn.disabled = true;
        if (backupNextBtn) backupNextBtn.disabled = true;
        return;
      }

      const selectedPageSize = Number(backupPageSizeSelect?.value || backupPageSize);
      if (Number.isFinite(selectedPageSize) && selectedPageSize > 0) {
        backupPageSize = selectedPageSize;
      }
      const totalRows = rows.length;
      const totalPages = Math.max(1, Math.ceil(totalRows / backupPageSize));
      if (backupCurrentPage > totalPages) backupCurrentPage = totalPages;
      if (backupCurrentPage < 1) backupCurrentPage = 1;

      const startIndex = (backupCurrentPage - 1) * backupPageSize;
      const pageRows = rows.slice(startIndex, startIndex + backupPageSize);

      const rowHtml = pageRows
        .map((log) => {
        const status = String(log.status || "").toLowerCase();
        const statusStyle =
          status === "success"
            ? "color:#1f8b24;font-weight:700;"
            : "color:#c62828;font-weight:700;";
        const safePathRaw = log.backupPath ? String(log.backupPath) : "-";
        const safePath = esc(safePathRaw);
        return `
          <tr>
            <td>${log.id}</td>
            <td>${esc(prettyAction(log.action))}</td>
            <td style="${statusStyle}">${esc(log.status || "-")}</td>
            <td>${esc(log.createdAt || "-")}</td>
            <td>${esc(log.message || "-")}</td>
            <td title="${safePath}">${safePath}</td>
          </tr>
        `;
      })
        .join("");
      backupLogsTable.innerHTML = rowHtml;

      if (backupPageInfo) {
        const from = totalRows === 0 ? 0 : startIndex + 1;
        const to = Math.min(startIndex + pageRows.length, totalRows);
        backupPageInfo.textContent = `Page ${backupCurrentPage} / ${totalPages} | Rows ${from}-${to} of ${totalRows}`;
      }
      if (backupPrevBtn) backupPrevBtn.disabled = backupCurrentPage <= 1;
      if (backupNextBtn) backupNextBtn.disabled = backupCurrentPage >= totalPages;
    }

    function onBackupFiltersChanged() {
      backupCurrentPage = 1;
      renderBackupLogs();
    }

    function setBackupPageSize() {
      backupCurrentPage = 1;
      renderBackupLogs();
    }

    function prevBackupPage() {
      if (backupCurrentPage <= 1) return;
      backupCurrentPage -= 1;
      renderBackupLogs();
    }

    function nextBackupPage() {
      const totalRows = getFilteredBackupLogs().length;
      const totalPages = Math.max(1, Math.ceil(totalRows / backupPageSize));
      if (backupCurrentPage >= totalPages) return;
      backupCurrentPage += 1;
      renderBackupLogs();
    }

    function getFilteredBackupLogs() {
      const statusFilter = String(backupStatusFilter?.value || "all").toLowerCase();
      const actionFilter = String(backupActionFilter?.value || "all").toLowerCase();
      const dateFrom = String(backupDateFrom?.value || "").trim();
      const dateTo = String(backupDateTo?.value || "").trim();
      const search = String(backupLogSearch?.value || "").trim().toLowerCase();

      return (Array.isArray(backupLogsCache) ? backupLogsCache : []).filter((log) => {
        const status = String(log.status || "").toLowerCase();
        const action = String(log.action || "").toLowerCase();
        const createdAt = String(log.createdAt || "");
        const logDate = createdAt.length >= 10 ? createdAt.slice(0, 10) : "";
        const blob = `${log.message || ""} ${log.backupPath || ""} ${log.createdAt || ""} ${prettyAction(
          log.action,
        )}`.toLowerCase();

        if (statusFilter !== "all" && status !== statusFilter) return false;
        if (actionFilter !== "all" && action !== actionFilter) return false;
        if (dateFrom && logDate && logDate < dateFrom) return false;
        if (dateTo && logDate && logDate > dateTo) return false;
        if (search && !blob.includes(search)) return false;
        return true;
      });
    }

    function escapeCsvCell(value) {
      const str = String(value ?? "");
      if (str.includes('"') || str.includes(",") || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }

    // Prefix with zero-width space so Excel keeps value as text (avoids #### for time columns).
    function forceExcelText(value) {
      return `\u200B${String(value ?? "")}`;
    }

    function exportBackupLogsCsv() {
      const rows = getFilteredBackupLogs();
      if (!rows.length) {
        showReportMessage("No rows to export.");
        return;
      }

      const header = ["ID", "Action", "Status", "Time", "Message", "File Name", "File Path"];
      const lines = [header.join(",")];

      rows.forEach((log) => {
        const filePath = String(log.backupPath || "-");
        const fileName =
          filePath && filePath !== "-" ? filePath.split(/[/\\\\]/).pop() || filePath : "-";
        lines.push(
          [
            log.id,
            prettyAction(log.action),
            log.status || "-",
            forceExcelText(`${log.createdAt || "-"} IST`),
            log.message || "-",
            fileName,
            forceExcelText(filePath),
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `backup-history-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showReportMessage("Backup history exported.");
    }

    function clearBackupLogFilters() {
      if (backupStatusFilter) backupStatusFilter.value = "all";
      if (backupActionFilter) backupActionFilter.value = "all";
      if (backupDateFrom) backupDateFrom.value = "";
      if (backupDateTo) backupDateTo.value = "";
      if (backupLogSearch) backupLogSearch.value = "";
      if (backupPageSizeSelect) backupPageSizeSelect.value = "50";
      backupPageSize = 50;
      backupCurrentPage = 1;
      renderBackupLogs();
    }

    function prettyAuditAction(action) {
      const map = {
        login: "Login",
        user_create: "User Create",
        user_delete: "User Delete",
        product_create: "Product Create",
        product_update: "Product Update",
        product_archive: "Product Archive",
        product_delete: "Product Delete",
        product_import: "Product Import",
        supplier_create: "Supplier Create",
        supplier_update: "Supplier Update",
        supplier_status: "Supplier Status",
        customer_create: "Customer Create",
        customer_update: "Customer Update",
        customer_delete: "Customer Delete",
        customer_status: "Customer Status",
        khata_account_create: "Khata Account Create",
        khata_status: "Khata Status",
        khata_entry: "Khata Entry",
        purchase_create: "Purchase Create",
        purchase_update: "Purchase Update",
        purchase_return: "Purchase Return",
        purchase_delete: "Purchase Delete",
        batch_expiry_override: "Batch Expiry Override",
        sale_create: "Sale Create",
        sale_update: "Sale Update",
        sale_delete: "Sale Delete",
        sale_refund: "Sale Refund",
        stock_adjustment: "Stock Adjustment",
        stock_adjustment_reverse: "Stock Adjustment Reverse",
        admin_pin_update: "PIN Update",
        store_settings: "Store Settings",
        hardware_settings: "Hardware Settings",
        sync_queue_clear: "Sync Queue Clear",
        cash_drawer_trigger: "Cash Drawer Trigger",
        backup_manual: "Manual Backup",
        backup_restore: "Backup Restore",
        backup_auto: "Auto Backup",
        backup_cleanup: "Backup Cleanup",
      };
      return map[action] || action || "-";
    }

    function getFilteredAuditLogs() {
      const statusFilter = String(auditStatusFilter?.value || "all").toLowerCase();
      const actionFilter = String(auditActionFilter?.value || "all").toLowerCase();
      const dateFrom = String(auditDateFrom?.value || "").trim();
      const dateTo = String(auditDateTo?.value || "").trim();
      const search = String(auditSearch?.value || "").trim().toLowerCase();

      return (Array.isArray(auditLogsCache) ? auditLogsCache : []).filter((log) => {
        const status = String(log.status || "").toLowerCase();
        const action = String(log.action || "").toLowerCase();
        const createdAt = String(log.createdAt || "");
        const logDate = createdAt.length >= 10 ? createdAt.slice(0, 10) : "";
        const blob = `${log.actor || ""} ${log.target || ""} ${log.message || ""} ${
          log.createdAt || ""
        } ${prettyAuditAction(log.action)}`.toLowerCase();

        if (statusFilter !== "all" && status !== statusFilter) return false;
        if (actionFilter !== "all" && action !== actionFilter) return false;
        if (dateFrom && logDate && logDate < dateFrom) return false;
        if (dateTo && logDate && logDate > dateTo) return false;
        if (search && !blob.includes(search)) return false;
        return true;
      });
    }

    function renderAuditLogs() {
      if (!auditLogsTable) return;

      if (!Array.isArray(auditLogsCache) || auditLogsCache.length === 0) {
        auditLogsTable.innerHTML = `<tr><td colspan="7">No audit logs found.</td></tr>`;
        if (auditPageInfo) auditPageInfo.textContent = "Page 1 / 1 | Rows 0-0 of 0";
        if (auditPrevBtn) auditPrevBtn.disabled = true;
        if (auditNextBtn) auditNextBtn.disabled = true;
        return;
      }

      const rows = getFilteredAuditLogs();
      if (rows.length === 0) {
        auditLogsTable.innerHTML = `<tr><td colspan="7">No matching audit logs found.</td></tr>`;
        if (auditPageInfo) auditPageInfo.textContent = "Page 1 / 1 | Rows 0-0 of 0";
        if (auditPrevBtn) auditPrevBtn.disabled = true;
        if (auditNextBtn) auditNextBtn.disabled = true;
        return;
      }

      const selectedPageSize = Number(auditPageSizeSelect?.value || auditPageSize);
      if (Number.isFinite(selectedPageSize) && selectedPageSize > 0) {
        auditPageSize = selectedPageSize;
      }
      const totalRows = rows.length;
      const totalPages = Math.max(1, Math.ceil(totalRows / auditPageSize));
      if (auditCurrentPage > totalPages) auditCurrentPage = totalPages;
      if (auditCurrentPage < 1) auditCurrentPage = 1;

      const startIndex = (auditCurrentPage - 1) * auditPageSize;
      const pageRows = rows.slice(startIndex, startIndex + auditPageSize);

      const rowHtml = pageRows
        .map((log) => {
        const status = String(log.status || "").toLowerCase();
        const statusStyle =
          status === "success"
            ? "color:#1f8b24;font-weight:700;"
            : "color:#c62828;font-weight:700;";
        return `
          <tr>
            <td>${log.id}</td>
            <td>${esc(prettyAuditAction(log.action))}</td>
            <td style="${statusStyle}">${esc(log.status || "-")}</td>
            <td>${esc(log.actor || "-")}</td>
            <td>${esc(log.target || "-")}</td>
            <td>${esc(log.message || "-")}</td>
            <td>${esc(log.createdAt || "-")}</td>
          </tr>
        `;
      })
        .join("");
      auditLogsTable.innerHTML = rowHtml;

      if (auditPageInfo) {
        const from = totalRows === 0 ? 0 : startIndex + 1;
        const to = Math.min(startIndex + pageRows.length, totalRows);
        auditPageInfo.textContent = `Page ${auditCurrentPage} / ${totalPages} | Rows ${from}-${to} of ${totalRows}`;
      }
      if (auditPrevBtn) auditPrevBtn.disabled = auditCurrentPage <= 1;
      if (auditNextBtn) auditNextBtn.disabled = auditCurrentPage >= totalPages;
    }

    function onAuditFiltersChanged() {
      auditCurrentPage = 1;
      renderAuditLogs();
    }

    function setAuditPageSize() {
      auditCurrentPage = 1;
      renderAuditLogs();
    }

    function prevAuditPage() {
      if (auditCurrentPage <= 1) return;
      auditCurrentPage -= 1;
      renderAuditLogs();
    }

    function nextAuditPage() {
      const totalRows = getFilteredAuditLogs().length;
      const totalPages = Math.max(1, Math.ceil(totalRows / auditPageSize));
      if (auditCurrentPage >= totalPages) return;
      auditCurrentPage += 1;
      renderAuditLogs();
    }

    function clearAuditFilters() {
      if (auditStatusFilter) auditStatusFilter.value = "all";
      if (auditActionFilter) auditActionFilter.value = "all";
      if (auditDateFrom) auditDateFrom.value = "";
      if (auditDateTo) auditDateTo.value = "";
      if (auditSearch) auditSearch.value = "";
      if (auditPageSizeSelect) auditPageSizeSelect.value = "50";
      auditPageSize = 50;
      auditCurrentPage = 1;
      renderAuditLogs();
    }

    function exportAuditLogsCsv() {
      const rows = getFilteredAuditLogs();
      if (!rows.length) {
        showReportMessage("No audit rows to export.");
        return;
      }

      const header = ["ID", "Action", "Status", "Actor", "Target", "Message", "Time"];
      const lines = [header.join(",")];

      rows.forEach((log) => {
        lines.push(
          [
            log.id,
            prettyAuditAction(log.action),
            log.status || "-",
            log.actor || "-",
            log.target || "-",
            log.message || "-",
            forceExcelText(`${log.createdAt || "-"} IST`),
          ]
            .map(escapeCsvCell)
            .join(","),
        );
      });

      const csv = `\uFEFF${lines.join("\r\n")}`;
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      a.href = url;
      a.download = `audit-history-${stamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showReportMessage("Audit history exported.");
    }

    async function loadBackupLogs() {
      try {
        if (!window.api.getBackupLogs) {
          backupLogsCache = [];
          backupLogsTable.innerHTML = `<tr><td colspan="6">Backup logs API not available.</td></tr>`;
          return;
        }
        const logs = await window.api.getBackupLogs();
        backupLogsCache = Array.isArray(logs) ? logs : [];
        backupCurrentPage = 1;

        renderBackupLogs();
      } catch (err) {
        backupLogsCache = [];
        backupLogsTable.innerHTML = `<tr><td colspan="6">Unable to load backup history.</td></tr>`;
        if (backupPageInfo) backupPageInfo.textContent = "Page 1 / 1 | Rows 0-0 of 0";
        if (backupPrevBtn) backupPrevBtn.disabled = true;
        if (backupNextBtn) backupNextBtn.disabled = true;
      }
    }

    async function loadAuditLogs() {
      try {
        if (!window.api.getAuditLogs) {
          auditLogsCache = [];
          auditLogsTable.innerHTML = `<tr><td colspan="7">Audit logs API not available.</td></tr>`;
          return;
        }
        const logs = await window.api.getAuditLogs();
        auditLogsCache = Array.isArray(logs) ? logs : [];
        auditCurrentPage = 1;
        renderAuditLogs();
      } catch (_err) {
        auditLogsCache = [];
        auditLogsTable.innerHTML = `<tr><td colspan="7">Unable to load audit logs.</td></tr>`;
        if (auditPageInfo) auditPageInfo.textContent = "Page 1 / 1 | Rows 0-0 of 0";
        if (auditPrevBtn) auditPrevBtn.disabled = true;
        if (auditNextBtn) auditNextBtn.disabled = true;
      }
    }

    async function createBackupNow() {
      try {
        if (!window.api.createBackupNow) {
          showReportMessage("Backup API not loaded.");
          return;
        }
        const result = await window.api.createBackupNow(getActorTag());
        const cleanupText =
          result && Number(result.deletedOldBackups) > 0
            ? ` Old backups removed: ${result.deletedOldBackups}.`
            : "";
        showReportMessage(`Backup created successfully.${cleanupText}`);
        if (result?.backupPath) {
          setBackupStatus(`Latest backup: ${result.backupPath}`);
        }
        await loadBackupStatus();
        await loadBackupFiles();
        await loadBackupLogs();
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Backup failed."));
      }
    }

    async function restoreSelectedBackup() {
      const selectedBackup = backupFileSelect ? backupFileSelect.value : "";
      const pinInput = document.getElementById("adminPin");
      const pin = pinInput ? pinInput.value.trim() : "";

      if (!selectedBackup) {
        showReportMessage("Select a backup file first.");
        return;
      }
      if (!pin) {
        showReportMessage("Enter Admin PIN before restore.");
        return;
      }
      const yes = confirm("Restore backup? Current data will be replaced.");
      if (!yes) return;

      try {
        if (!window.api.restoreFromBackup) {
          showReportMessage("Restore API not loaded. Restart app.");
          return;
        }
        const restoreResult = await window.api.restoreFromBackup(selectedBackup, pin, getActorTag());
        showReportMessage(
          restoreResult && restoreResult.restarting
            ? "Backup restored. App restarting..."
            : "Backup restored successfully.",
        );
        cart = [];
        discount = 0;
        loyaltyRedeemedPoints = 0;
        lastPrintedSale = null;
        discountInput.value = "";
        loyaltyRedeemInput.value = "";
        cashInput.value = "";
        localStorage.removeItem("cart");
        localStorage.removeItem("discount");
        renderCart();
        // Main process relaunches app after restore.
        return;
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Backup restore failed."));
      }
    }

    async function deleteSale(saleId) {
      const pinInput = document.getElementById("adminPin");
      const pin = pinInput ? pinInput.value.trim() : "";
      if (!pin) {
        showReportMessage("Enter Admin PIN in Admin section, then try delete.");
        return;
      }

      try {
        if (!window.api.deleteSale) {
          showReportMessage("Delete API not loaded. Restart app.");
          return;
        }
        await window.api.deleteSale(saleId, pin, getActorTag());
        showReportMessage(`Sale #${saleId} deleted successfully.`);
        await loadSales();
        await loadProducts();
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Unable to delete sale"));
      }
    }

    async function refundSale(saleId) {
      const pinInput = document.getElementById("adminPin");
      const pin = pinInput ? pinInput.value.trim() : "";
      if (!pin) {
        showReportMessage("Enter Admin PIN in Admin section, then try refund.");
        return;
      }
      if (!window.api.refundSale) {
        showReportMessage("Refund API not loaded. Restart app.");
        return;
      }

      const reason = String(saleRefundReasonInput.value || "").trim() || "Sale refund";
      const yes = confirm(`Refund sale #${saleId}?`);
      if (!yes) return;

      try {
        await window.api.refundSale(saleId, pin, reason, getActorTag());
        saleRefundReasonInput.value = "";
        showReportMessage(`Sale #${saleId} refunded successfully.`);
        await loadSales();
        await loadProducts();
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Unable to refund sale"));
      }
    }

    async function openSaleReturnPanel(saleId) {
      if (!saleReturnPanel) return;
      if (!window.api.getSaleDetails) {
        showReportMessage("Sale details API not loaded. Restart app.");
        return;
      }
      try {
        const sale = await window.api.getSaleDetails(saleId);
        if (!sale) {
          showReportMessage("Sale not found.");
          return;
        }
        saleReturnDraft = {
          saleId: Number(sale.id),
          customerName: String(sale.customerName || "Walk-in"),
          paymentMode: String(sale.paymentMode || "cash").toUpperCase(),
          subtotal: Number(sale.subtotal || 0),
          discount: Number(sale.discount || 0),
          loyaltyRedeemedAmount: Number(sale.loyaltyRedeemedAmount || 0),
          loyaltyRedeemedPoints: Number(sale.loyaltyRedeemedPoints || 0),
          total: Number(sale.total || 0),
          items: Array.isArray(sale.items)
            ? sale.items.map((item) => ({
                lineId: Number(item.lineId || 0),
                id: Number(item.id || 0),
                name: String(item.name || ""),
                price: Number(item.price || 0),
                qty: Number(item.qty || 0),
                gstPercent: Number(item.gstPercent || 0),
                hsnCode: String(item.hsnCode || ""),
                preferredBatchId: item.preferredBatchId ? Number(item.preferredBatchId) : null,
                batchNo: String(item.batchNo || ""),
                expiryDate: String(item.expiryDate || ""),
                markdownPercent: Number(item.markdownPercent || 0),
                hasBatchTracking: Boolean(item.hasBatchTracking),
                returnQty: 0,
              }))
            : [],
        };
        saleReturnPanel.style.display = "block";
        if (saleReturnSaleIdInput) saleReturnSaleIdInput.value = String(saleReturnDraft.saleId || "");
        if (saleReturnCustomerInput) saleReturnCustomerInput.value = saleReturnDraft.customerName;
        if (saleReturnPaymentInput) saleReturnPaymentInput.value = saleReturnDraft.paymentMode;
        if (saleReturnReasonInput) saleReturnReasonInput.value = "";
        if (saleReturnInfo) {
          saleReturnInfo.textContent = `Returning items for Sale #${saleReturnDraft.saleId}`;
        }
        renderSaleReturnTable();
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Unable to load sale details."));
      }
    }

    function closeSaleReturnPanel() {
      if (!saleReturnPanel) return;
      saleReturnPanel.style.display = "none";
      saleReturnDraft = null;
      if (saleReturnItemsTable) saleReturnItemsTable.innerHTML = "";
      if (saleReturnSubtotalText) saleReturnSubtotalText.textContent = "0.00";
      if (saleReturnDiscountText) saleReturnDiscountText.textContent = "0.00";
      if (saleReturnLoyaltyText) saleReturnLoyaltyText.textContent = "0.00";
      if (saleReturnTotalText) saleReturnTotalText.textContent = "0.00";
    }

    function resetSaleReturn() {
      if (!saleReturnDraft) return;
      saleReturnDraft.items = saleReturnDraft.items.map((item) => ({
        ...item,
        returnQty: 0,
      }));
      renderSaleReturnTable();
    }

    function updateSaleReturnQty(lineId, rawValue) {
      if (!saleReturnDraft) return;
      const value = Math.max(0, Math.floor(Number(rawValue || 0)));
      saleReturnDraft.items = saleReturnDraft.items.map((item) => {
        if (Number(item.lineId || 0) !== Number(lineId)) return item;
        const safeValue = Math.min(value, Number(item.qty || 0));
        return { ...item, returnQty: safeValue };
      });
      renderSaleReturnTable();
    }

    function getSaleReturnTotals() {
      if (!saleReturnDraft) return { subtotal: 0, discount: 0, loyalty: 0, total: 0 };
      const baseSubtotal = Math.max(0, Number(saleReturnDraft.subtotal || 0));
      const refundSubtotal = saleReturnDraft.items.reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.returnQty || 0),
        0,
      );
      const ratio = baseSubtotal > 0 ? refundSubtotal / baseSubtotal : 0;
      const refundDiscount = Math.max(0, Number(saleReturnDraft.discount || 0) * ratio);
      const refundLoyalty = Math.max(0, Number(saleReturnDraft.loyaltyRedeemedAmount || 0) * ratio);
      const refundTotal = Math.max(0, refundSubtotal - refundDiscount - refundLoyalty);
      return { subtotal: refundSubtotal, discount: refundDiscount, loyalty: refundLoyalty, total: refundTotal };
    }

    function renderSaleReturnTable() {
      if (!saleReturnItemsTable || !saleReturnDraft) return;
      const rows = saleReturnDraft.items.map((item) => {
        const lineTotal = Number(item.price || 0) * Number(item.returnQty || 0);
        return `
          <tr>
            <td>${esc(item.name || "-")}</td>
            <td>${Number(item.qty || 0)}</td>
            <td>
              <input type="number" min="0" max="${Number(item.qty || 0)}" value="${Number(
                item.returnQty || 0,
              )}" oninput="updateSaleReturnQty(${Number(item.lineId || 0)}, this.value)" style="width:90px;" />
            </td>
            <td>Rs. ${Number(item.price || 0).toFixed(2)}</td>
            <td>Rs. ${lineTotal.toFixed(2)}</td>
          </tr>
        `;
      });
      saleReturnItemsTable.innerHTML =
        rows.length > 0 ? rows.join("") : `<tr><td colspan="5">No items found.</td></tr>`;
      const totals = getSaleReturnTotals();
      if (saleReturnSubtotalText) saleReturnSubtotalText.textContent = totals.subtotal.toFixed(2);
      if (saleReturnDiscountText) saleReturnDiscountText.textContent = totals.discount.toFixed(2);
      if (saleReturnLoyaltyText) saleReturnLoyaltyText.textContent = totals.loyalty.toFixed(2);
      if (saleReturnTotalText) saleReturnTotalText.textContent = totals.total.toFixed(2);
    }

    async function saveSaleReturn() {
      if (!saleReturnDraft) return;
      const pinInput = document.getElementById("adminPin");
      const pin = pinInput ? pinInput.value.trim() : "";
      if (!pin) {
        showReportMessage("Enter Admin PIN in Admin section, then try sale return.");
        return;
      }
      const items = saleReturnDraft.items
        .filter((item) => Number(item.returnQty || 0) > 0)
        .map((item) => ({
          lineId: Number(item.lineId || 0),
          productId: Number(item.id || 0),
          name: String(item.name || ""),
          price: Number(item.price || 0),
          qty: Number(item.returnQty || 0),
          gstPercent: Number(item.gstPercent || 0),
          hsnCode: String(item.hsnCode || ""),
          preferredBatchId: item.preferredBatchId ? Number(item.preferredBatchId) : null,
          batchNo: String(item.batchNo || ""),
          expiryDate: String(item.expiryDate || ""),
          markdownPercent: Number(item.markdownPercent || 0),
          hasBatchTracking: Boolean(item.hasBatchTracking),
        }));
      if (!items.length) {
        showReportMessage("Enter at least one return quantity.");
        return;
      }
      if (!window.api.refundSaleItems) {
        showReportMessage("Sale return API not loaded. Restart app.");
        return;
      }
      const reason = String(saleReturnReasonInput?.value || "").trim() || "Sale return";
      const yes = confirm(`Save return for Sale #${saleReturnDraft.saleId}?`);
      if (!yes) return;

      try {
        const result = await window.api.refundSaleItems(
          {
            saleId: saleReturnDraft.saleId,
            items,
            reason,
          },
          pin,
          getActorTag(),
        );
        showReportMessage(`Sale #${saleReturnDraft.saleId} return saved.`);
        closeSaleReturnPanel();
        if (result && result.returnId) {
          await viewSaleReturnInvoice(result.returnId, getDefaultPrintMode(), true);
        }
        await loadSales();
        await loadProducts();
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Unable to save sale return."));
      }
    }

    function setAiToolsMessage(text = "") {
      const msg = document.getElementById("aiToolsMessage");
      if (msg) msg.textContent = text;
    }

    function getAiSeedText() {
      const aiInput = document.getElementById("aiProductText");
      const nameInput = document.getElementById("pName");
      return String(aiInput?.value || nameInput?.value || "").trim();
    }

    function syncAiName(value) {
      const aiInput = document.getElementById("aiProductText");
      const nameInput = document.getElementById("pName");
      if (aiInput) aiInput.value = value;
      if (nameInput) nameInput.value = value;
    }

    function aiCleanProductName() {
      const raw = getAiSeedText();
      if (!raw) {
        setAiToolsMessage("Enter product text first.");
        return;
      }
      const cleaned = raw.replace(/\s+/g, " ").trim();
      const keepLower = new Set(["kg", "g", "ml", "l", "pcs", "pc", "ltr", "litre", "liter", "pack", "box"]);
      const result = cleaned
        .split(" ")
        .map((token) => {
          const lower = token.toLowerCase();
          if (keepLower.has(lower)) return lower;
          if (/^\d/.test(lower)) return lower;
          return lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join(" ");
      syncAiName(result);
      setAiToolsMessage("Product name cleaned.");
    }

    function aiExtractPack() {
      const raw = getAiSeedText().toLowerCase();
      if (!raw) {
        setAiToolsMessage("Enter product text first.");
        return;
      }
      let value = "";
      let unit = "";
      const match = raw.match(/(\d+(?:\.\d+)?)\s*(kg|g|ml|l|ltr|litre|liter|pcs|pc|pack|box|bottle)/i);
      if (match) {
        value = match[1];
        unit = match[2].toLowerCase();
      } else {
        const packOf = raw.match(/pack\s*of\s*(\d+)/i);
        if (packOf) {
          value = packOf[1];
          unit = "pack";
        }
      }
      if (!value) {
        setAiToolsMessage("No pack size found in product name.");
        return;
      }
      const unitMap = { ltr: "l", litre: "l", liter: "l", pc: "pcs" };
      unit = unitMap[unit] || unit;
      const packValueInput = document.getElementById("pPackValue");
      const packUnitInput = document.getElementById("pPackUnit");
      const unitInput = document.getElementById("pUnit");
      if (packValueInput) packValueInput.value = value;
      if (packUnitInput) packUnitInput.value = unit;
      if (unitInput && !unitInput.value) {
        unitInput.value = unit === "pack" ? "pack" : unit;
      }
      setAiToolsMessage(`Pack size set to ${value}${unit}.`);
    }

    function aiSuggestCategory() {
      const raw = getAiSeedText().toLowerCase();
      if (!raw) {
        setAiToolsMessage("Enter product text first.");
        return;
      }
      const hints = [
        { keys: ["rice", "basmati", "sona", "wheat", "atta", "flour"], category: "Grains", hsn: "1006|5" },
        { keys: ["milk", "dairy", "curd", "paneer", "cheese"], category: "Dairy", hsn: "0401|5" },
        { keys: ["dal", "lentil", "pulses", "moong", "masoor", "chana"], category: "Pulses", hsn: "0713|5" },
        { keys: ["bread", "bakery", "biscuit", "cookie", "cake"], category: "Bakery", hsn: "1905|5" },
        { keys: ["tea"], category: "Beverages", hsn: "0902|5" },
        { keys: ["coffee"], category: "Beverages", hsn: "0901|5" },
        { keys: ["soap", "detergent", "washing"], category: "Home Care", hsn: "3401|18" },
        { keys: ["shampoo", "facewash", "cream", "lotion"], category: "Personal Care", hsn: "3305|18" },
        { keys: ["soft drink", "soda", "cola", "coke"], category: "Soft Drinks", hsn: "2202|28" },
      ];
      const hit = hints.find((item) => item.keys.some((key) => raw.includes(key)));
      if (!hit) {
        setAiToolsMessage("No category match found. Try adding keywords.");
        return;
      }
      const categoryInput = document.getElementById("pCategory");
      const hsnPresetInput = document.getElementById("pHsnPreset");
      if (categoryInput) categoryInput.value = hit.category;
      if (hsnPresetInput) {
        hsnPresetInput.value = hit.hsn;
        if (typeof applyHsnPreset === "function") applyHsnPreset();
      }
      setAiToolsMessage(`Suggested category: ${hit.category}.`);
    }

    function aiSuggestPrice() {
      const costInput = document.getElementById("aiCostPrice");
      const markupInput = document.getElementById("aiMarkup");
      const priceInput = document.getElementById("pPrice");
      const cost = Number(costInput?.value || 0);
      const markup = Number(markupInput?.value || 0);
      if (!cost || cost <= 0) {
        setAiToolsMessage("Enter cost price to suggest selling price.");
        return;
      }
      const price = cost * (1 + markup / 100);
      if (priceInput) priceInput.value = price.toFixed(2);
      setAiToolsMessage(`Suggested price: Rs. ${price.toFixed(2)} (+${markup}%).`);
    }

    function aiGenerateSku() {
      const name = getAiSeedText();
      const barcodeInput = document.getElementById("pBarcode");
      if (!name) {
        setAiToolsMessage("Enter product name first.");
        return;
      }
      const words = name
        .replace(/[^a-z0-9\s]/gi, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      let sku = words.slice(0, 2).map((w) => w.slice(0, 3).toUpperCase()).join("");
      const packValue = String(document.getElementById("pPackValue")?.value || "").trim();
      const packUnit = String(document.getElementById("pPackUnit")?.value || "").trim();
      if (packValue) sku += packValue;
      if (packUnit) sku += packUnit.toUpperCase();
      if (sku.length < 6) {
        sku += String(Date.now()).slice(-4);
      }
      sku = sku.slice(0, 12);
      if (barcodeInput) barcodeInput.value = sku;
      setAiToolsMessage(`SKU generated: ${sku}`);
    }

    function aiGenerateLabelText() {
      const name = String(document.getElementById("pName")?.value || "").trim();
      if (!name) {
        setAiToolsMessage("Enter product name to create label.");
        return;
      }
      const storeName = String(storeSettingsCache?.storeName || "Store").trim() || "Store";
      const packValue = String(document.getElementById("pPackValue")?.value || "").trim();
      const packUnit = String(document.getElementById("pPackUnit")?.value || "").trim();
      const unit = String(document.getElementById("pUnit")?.value || "").trim();
      const price = String(document.getElementById("pPrice")?.value || "").trim();
      const barcode = String(document.getElementById("pBarcode")?.value || "").trim();
      const pack = packValue && packUnit ? `${packValue}${packUnit}` : unit;
      const lines = [
        storeName,
        pack ? `${name} (${pack})` : name,
        price ? `Rs. ${Number(price || 0).toFixed(2)}` : "Price:",
        barcode ? `SKU: ${barcode}` : "",
      ].filter(Boolean);
      const output = document.getElementById("aiLabelOutput");
      if (output) output.value = lines.join("\n");
      setAiToolsMessage("Label text generated.");
    }

    function aiCopyLabel() {
      const output = document.getElementById("aiLabelOutput");
      if (!output || !output.value.trim()) {
        setAiToolsMessage("Generate label text first.");
        return;
      }
      const text = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => setAiToolsMessage("Label copied."))
          .catch(() => {
            output.select();
            document.execCommand("copy");
            setAiToolsMessage("Label copied.");
          });
        return;
      }
      output.select();
      document.execCommand("copy");
      setAiToolsMessage("Label copied.");
    }

    async function aiGenerateDailySummary() {
      const output = document.getElementById("aiSummaryOutput");
      if (!output) return;
      output.value = "Generating summary...";
      let sales = salesCache;
      if (!sales.length && window.api.getAllSales) {
        try {
          sales = await window.api.getAllSales();
          salesCache = Array.isArray(sales) ? sales : [];
        } catch (_err) {
          sales = [];
        }
      }
      const todayKey = new Date().toISOString().slice(0, 10);
      const todaySales = (sales || []).filter(
        (sale) => String(sale.date || "").slice(0, 10) === todayKey,
      );
      const total = todaySales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
      const bills = todaySales.length;
      const avg = bills ? total / bills : 0;
      const storeName = String(storeSettingsCache?.storeName || "Store").trim() || "Store";
      const when = new Date().toLocaleString();
      output.value = `${storeName} Daily Summary (${when})\nSales: Rs. ${total.toFixed(
        2,
      )}\nBills: ${bills}\nAvg Bill: Rs. ${avg.toFixed(
        2,
      )}\nGenerated by BillSwift POS`;
      setAiToolsMessage("Summary generated.");
    }

    function aiCopySummary() {
      const output = document.getElementById("aiSummaryOutput");
      if (!output || !output.value.trim()) {
        setAiToolsMessage("Generate summary first.");
        return;
      }
      const text = output.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => setAiToolsMessage("Summary copied."))
          .catch(() => {
            output.select();
            document.execCommand("copy");
            setAiToolsMessage("Summary copied.");
          });
        return;
      }
      output.select();
      document.execCommand("copy");
      setAiToolsMessage("Summary copied.");
    }

    async function changeAdminPin() {
      const currentPin = (document.getElementById("adminPin").value || "").trim();
      const newPin = (document.getElementById("newAdminPin").value || "").trim();
      const confirmPin = (document.getElementById("confirmAdminPin").value || "").trim();

      if (!currentPin || !newPin || !confirmPin) {
        showReportMessage("Please fill Current PIN, New PIN, and Confirm PIN.");
        return;
      }
      if (newPin !== confirmPin) {
        showReportMessage("New PIN and Confirm PIN do not match.");
        return;
      }
      if (!/^\d{4,10}$/.test(newPin)) {
        showReportMessage("New PIN must be 4 to 10 digits.");
        return;
      }
      if (!window.api.updateAdminPin) {
        showReportMessage("Update PIN API not loaded. Restart app.");
        return;
      }

      try {
        await window.api.updateAdminPin(currentPin, newPin, getActorTag());
        showReportMessage("Admin PIN updated successfully.");
        document.getElementById("adminPin").value = newPin;
        document.getElementById("newAdminPin").value = "";
        document.getElementById("confirmAdminPin").value = "";
      } catch (err) {
        showReportMessage(cleanIpcError(err, "Unable to update PIN."));
      }
    }

    document.getElementById("salesTable").addEventListener("click", async (evt) => {
      const rawTarget = evt && evt.target ? evt.target : null;
      if (!rawTarget) return;

      const target = rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
      if (!target || typeof target.closest !== "function") return;

      const invoiceBtn = target.closest("button.sale-invoice-btn[data-sale-id]");
      if (invoiceBtn) {
        const saleId = Number(invoiceBtn.getAttribute("data-sale-id"));
        if (!Number.isFinite(saleId)) return;
        await viewSaleInvoice(saleId, "a4");
        return;
      }

      const editBtn = target.closest("button.sale-edit-btn[data-sale-id]");
      if (editBtn) {
        const saleId = Number(editBtn.getAttribute("data-sale-id"));
        if (!Number.isFinite(saleId)) return;
        await startSaleEdit(saleId);
        return;
      }

      const returnBtn = target.closest("button.sale-return-items-btn[data-sale-id]");
      if (returnBtn) {
        const saleId = Number(returnBtn.getAttribute("data-sale-id"));
        if (!Number.isFinite(saleId)) return;
        await openSaleReturnPanel(saleId);
        return;
      }

      const refundBtn = target.closest("button.sale-refund-btn[data-sale-id]");
      if (refundBtn) {
        const saleId = Number(refundBtn.getAttribute("data-sale-id"));
        if (!Number.isFinite(saleId)) return;
        await refundSale(saleId);
        return;
      }

      const btn = target.closest("button.sale-delete-btn[data-sale-id]");
      if (!btn) return;

      const saleId = Number(btn.getAttribute("data-sale-id"));
      if (!Number.isFinite(saleId)) return;
      await deleteSale(saleId);
    });

    saleReturnsTable.addEventListener("click", async (evt) => {
      const rawTarget = evt && evt.target ? evt.target : null;
      if (!rawTarget) return;
      const target = rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
      if (!target || typeof target.closest !== "function") return;

      const btn = target.closest("button.sale-return-invoice-btn[data-return-id]");
      if (!btn) return;

      const returnId = Number(btn.getAttribute("data-return-id"));
      if (!Number.isFinite(returnId)) return;
      await viewSaleReturnInvoice(returnId, "a4");
    });

    stockAdjustmentsTable.addEventListener("click", async (evt) => {
      const rawTarget = evt && evt.target ? evt.target : null;
      if (!rawTarget) return;
      const target = rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
      if (!target || typeof target.closest !== "function") return;

      const btn = target.closest("button.stock-adjust-reverse-btn[data-adjustment-id]");
      if (!btn) return;

      const adjustmentId = Number(btn.getAttribute("data-adjustment-id"));
      if (!Number.isFinite(adjustmentId)) return;
      await reverseStockAdjustment(adjustmentId);
    });

    usersTable.addEventListener("click", async (evt) => {
      const rawTarget = evt && evt.target ? evt.target : null;
      if (!rawTarget) return;
      const target = rawTarget.nodeType === 3 ? rawTarget.parentElement : rawTarget;
      if (!target || typeof target.closest !== "function") return;

      const btn = target.closest("button.user-delete-btn[data-user-id]");
      if (!btn) return;

      const userId = Number(btn.getAttribute("data-user-id"));
      if (!Number.isFinite(userId)) return;
      await deleteUser(userId);
    });

    renderCart();
    syncLoyaltyState();
    applyRoleUI();
    updateSidebarToggleLabel();
    updateHeldBillsCountBadge();
    if (toggleSidebarBtn) toggleSidebarBtn.addEventListener("click", toggleSidebar);
    document.addEventListener("keydown", (event) => {
      if (!event) return;

      const active = document.activeElement;
      if (active && active.classList.contains("qty-input")) {
        const qtyInputs = Array.from(document.querySelectorAll(".cart-table .qty-input"));
        const idx = qtyInputs.indexOf(active);
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (idx < qtyInputs.length - 1) qtyInputs[idx + 1].focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          if (idx > 0) qtyInputs[idx - 1].focus();
          else {
            const barcode = document.getElementById("barcode");
            if (barcode) barcode.focus();
          }
        }
      }

      const key = String(event.key || "").toLowerCase();
      if (!event.ctrlKey && !event.metaKey && !event.altKey && !key.startsWith("f")) {
        return;
      }
      handleGlobalShortcuts(event);
    });
    document.querySelectorAll(".keypad-grid button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = String(btn.dataset.key || "");
        if (key) handleKeypadInput(key);
      });
    });
    cashInput.addEventListener("input", () => {
      cashInput.dataset.auto = "0";
      updateKeypadDisplay(cashInput.value || "0");
      recalcChange();
    });
    upiAmountInput.addEventListener("input", recalcChange);
    cardAmountInput.addEventListener("input", recalcChange);
    paymentModeInput.addEventListener("change", onPaymentModeChange);
    discountInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyDiscount();
    });
    loyaltyRedeemInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyLoyaltyRedeem();
    });
    stockAdjustProductSearchInput.addEventListener("input", updateStockAdjustmentSelectedProduct);
    loginBtn.addEventListener("click", loginUser);
    if (loginPassword) {
      loginPassword.addEventListener("keydown", (e) => {
        if (e.key === "Enter") loginUser();
      });
    }
    loginUsername.addEventListener("keydown", (e) => {
      if (e.key === "Enter") loginUser();
    });
    logoutBtn.addEventListener("click", logoutUser);
    if (appLanguageSelect) {
      appLanguageSelect.addEventListener("change", (event) => {
        applyAppLanguage(event.target.value);
      });
    }
    if (khataEntryAccountSelect) {
      khataEntryAccountSelect.addEventListener("change", () => {
        const id = Number(khataEntryAccountSelect.value || 0);
        updateKhataBalanceDisplay();
        if (id) {
          void loadKhataEntries(id);
        } else {
          khataEntriesCache = [];
          renderKhataEntries();
        }
      });
    }
    onPaymentModeChange();
    setPaymentMode(String(paymentModeInput.value || "cash").toLowerCase());
    logoutUser();
    initSetupFlow();
  
