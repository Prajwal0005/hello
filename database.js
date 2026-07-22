const sqlite3 = require("sqlite3").verbose();

const dbPath = process.env.BILLSWIFT_DB_PATH || "./billing.db";
require("fs").writeFileSync("db_debug.log", "DB PATH: " + dbPath);
const db = new sqlite3.Database(dbPath);
db.on('error', (err) => {
  console.error('SQLite Database Error:', err);
});
// Ensure schema + seed statements run in deterministic order
db.serialize();
// CRITICAL FIX: Ensure SQLite uses DELETE mode and high busy_timeout for safe multi-PC network sharing
db.run("PRAGMA busy_timeout = 15000;", (err) => { if (err) console.error("busy_timeout err:", err); });
db.run("PRAGMA journal_mode = DELETE;", (err) => { if (err) console.error("journal_mode err:", err); });
db.run("PRAGMA mmap_size = 0;", (err) => { if (err) console.error("mmap_size err:", err); });

// PRODUCTS
db.run(`
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  barcode TEXT UNIQUE,
  price REAL,
  stock INTEGER,
  unit TEXT DEFAULT 'pcs',
  pack_size_value REAL DEFAULT 0,
  pack_size_unit TEXT DEFAULT '',
  mrp REAL DEFAULT 0
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL
)
`);

db.all("PRAGMA table_info(products)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasStock = cols.some((c) => c.name === "stock");
  const hasGstPercent = cols.some((c) => c.name === "gst_percent");
  const hasHsnCode = cols.some((c) => c.name === "hsn_code");
  const hasCategoryId = cols.some((c) => c.name === "category_id");
  const hasCostPrice = cols.some((c) => c.name === "cost_price");
  const hasIsArchived = cols.some((c) => c.name === "is_archived");
  const hasUnit = cols.some((c) => c.name === "unit");
  const hasPackSizeValue = cols.some((c) => c.name === "pack_size_value");
  const hasPackSizeUnit = cols.some((c) => c.name === "pack_size_unit");
  const hasMrp = cols.some((c) => c.name === "mrp");
  const hasSalesPriceTaxInclusive = cols.some((c) => c.name === "sales_price_tax_inclusive");
  const hasMrpTaxInclusive = cols.some((c) => c.name === "mrp_tax_inclusive");

  if (!hasStock) {
    db.run("ALTER TABLE products ADD COLUMN stock INTEGER DEFAULT 0");
  }
  if (!hasGstPercent) {
    db.run("ALTER TABLE products ADD COLUMN gst_percent REAL DEFAULT 0");
  }
  if (!hasHsnCode) {
    db.run("ALTER TABLE products ADD COLUMN hsn_code TEXT DEFAULT ''");
  }
  if (!hasCategoryId) {
    db.run("ALTER TABLE products ADD COLUMN category_id INTEGER");
  }
  if (!hasCostPrice) {
    db.run("ALTER TABLE products ADD COLUMN cost_price REAL DEFAULT 0");
  }
  if (!hasIsArchived) {
    db.run("ALTER TABLE products ADD COLUMN is_archived INTEGER DEFAULT 0");
  }
  if (!hasUnit) {
    db.run("ALTER TABLE products ADD COLUMN unit TEXT DEFAULT 'pcs'");
  }
  if (!hasPackSizeValue) {
    db.run("ALTER TABLE products ADD COLUMN pack_size_value REAL DEFAULT 0");
  }
  if (!hasPackSizeUnit) {
    db.run("ALTER TABLE products ADD COLUMN pack_size_unit TEXT DEFAULT ''");
  }
  if (!hasMrp) {
    db.run("ALTER TABLE products ADD COLUMN mrp REAL DEFAULT 0");
  }
  if (!hasSalesPriceTaxInclusive) {
    db.run("ALTER TABLE products ADD COLUMN sales_price_tax_inclusive INTEGER DEFAULT 1");
  }
  if (!hasMrpTaxInclusive) {
    db.run("ALTER TABLE products ADD COLUMN mrp_tax_inclusive INTEGER DEFAULT 1");
  }
});

// SALES
db.run(`
CREATE TABLE IF NOT EXISTS sales (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  total REAL,
  date TEXT
)
`);

db.all("PRAGMA table_info(sales)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasSubtotal = cols.some((c) => c.name === "subtotal");
  const hasDiscount = cols.some((c) => c.name === "discount");
  const hasPaymentMode = cols.some((c) => c.name === "payment_mode");
  const hasCashAmount = cols.some((c) => c.name === "cash_amount");
  const hasUpiAmount = cols.some((c) => c.name === "upi_amount");
  const hasCardAmount = cols.some((c) => c.name === "card_amount");
  const hasCustomerId = cols.some((c) => c.name === "customer_id");
  const hasLoyaltyRedeemedPoints = cols.some((c) => c.name === "loyalty_redeemed_points");
  const hasLoyaltyRedeemedAmount = cols.some((c) => c.name === "loyalty_redeemed_amount");

  if (!hasSubtotal) db.run("ALTER TABLE sales ADD COLUMN subtotal REAL DEFAULT 0");
  if (!hasDiscount) db.run("ALTER TABLE sales ADD COLUMN discount REAL DEFAULT 0");
  if (!hasPaymentMode) db.run("ALTER TABLE sales ADD COLUMN payment_mode TEXT DEFAULT 'cash'");
  if (!hasCashAmount) db.run("ALTER TABLE sales ADD COLUMN cash_amount REAL DEFAULT 0");
  if (!hasUpiAmount) db.run("ALTER TABLE sales ADD COLUMN upi_amount REAL DEFAULT 0");
  if (!hasCardAmount) db.run("ALTER TABLE sales ADD COLUMN card_amount REAL DEFAULT 0");
  if (!hasCustomerId) db.run("ALTER TABLE sales ADD COLUMN customer_id INTEGER");
  if (!hasLoyaltyRedeemedPoints) {
    db.run("ALTER TABLE sales ADD COLUMN loyalty_redeemed_points INTEGER DEFAULT 0");
  }
  if (!hasLoyaltyRedeemedAmount) {
    db.run("ALTER TABLE sales ADD COLUMN loyalty_redeemed_amount REAL DEFAULT 0");
  }
});

// SALE ITEMS
db.run(`
CREATE TABLE IF NOT EXISTS sale_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sale_id INTEGER,
  product_id INTEGER,
  product_name TEXT,
  price REAL,
  qty INTEGER,
  gst_percent REAL DEFAULT 0,
  hsn_code TEXT DEFAULT '',
  mrp REAL DEFAULT 0
)
`);

db.all("PRAGMA table_info(sale_items)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasGstPercent = cols.some((c) => c.name === "gst_percent");
  const hasHsnCode = cols.some((c) => c.name === "hsn_code");
  const hasSaleItemMrp = cols.some((c) => c.name === "mrp");
  if (!hasGstPercent) {
    db.run("ALTER TABLE sale_items ADD COLUMN gst_percent REAL DEFAULT 0");
  }
  if (!hasHsnCode) {
    db.run("ALTER TABLE sale_items ADD COLUMN hsn_code TEXT DEFAULT ''");
  }
  if (!hasSaleItemMrp) {
    db.run("ALTER TABLE sale_items ADD COLUMN mrp REAL DEFAULT 0");
  }
});

// SETTINGS
db.run(`
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT
)
`);

// USERS
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin', 'cashier')),
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

// CUSTOMERS
db.run(`
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  email TEXT DEFAULT '',
  address TEXT DEFAULT '',
  default_discount REAL DEFAULT 0,
  loyalty_points INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

db.all("PRAGMA table_info(customers)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasPhone = cols.some((c) => c.name === "phone");
  const hasEmail = cols.some((c) => c.name === "email");
  const hasAddress = cols.some((c) => c.name === "address");
  const hasDefaultDiscount = cols.some((c) => c.name === "default_discount");
  const hasLoyaltyPoints = cols.some((c) => c.name === "loyalty_points");
  const hasIsActive = cols.some((c) => c.name === "is_active");

  if (!hasPhone) db.run("ALTER TABLE customers ADD COLUMN phone TEXT DEFAULT ''");
  if (!hasEmail) db.run("ALTER TABLE customers ADD COLUMN email TEXT DEFAULT ''");
  if (!hasAddress) db.run("ALTER TABLE customers ADD COLUMN address TEXT DEFAULT ''");
  if (!hasDefaultDiscount) db.run("ALTER TABLE customers ADD COLUMN default_discount REAL DEFAULT 0");
  if (!hasLoyaltyPoints) db.run("ALTER TABLE customers ADD COLUMN loyalty_points INTEGER DEFAULT 0");
  if (!hasIsActive) db.run("ALTER TABLE customers ADD COLUMN is_active INTEGER DEFAULT 1");
});

// KHATA (CREDIT LEDGER)
db.run(`
CREATE TABLE IF NOT EXISTS khata_accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER,
  name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  address TEXT DEFAULT '',
  opening_balance REAL DEFAULT 0,
  current_balance REAL DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

db.all("PRAGMA table_info(khata_accounts)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasCustomerId = cols.some((c) => c.name === "customer_id");
  const hasPhone = cols.some((c) => c.name === "phone");
  const hasAddress = cols.some((c) => c.name === "address");
  const hasOpeningBalance = cols.some((c) => c.name === "opening_balance");
  const hasCurrentBalance = cols.some((c) => c.name === "current_balance");
  const hasIsActive = cols.some((c) => c.name === "is_active");
  if (!hasCustomerId) db.run("ALTER TABLE khata_accounts ADD COLUMN customer_id INTEGER");
  if (!hasPhone) db.run("ALTER TABLE khata_accounts ADD COLUMN phone TEXT DEFAULT ''");
  if (!hasAddress) db.run("ALTER TABLE khata_accounts ADD COLUMN address TEXT DEFAULT ''");
  if (!hasOpeningBalance) db.run("ALTER TABLE khata_accounts ADD COLUMN opening_balance REAL DEFAULT 0");
  if (!hasCurrentBalance) db.run("ALTER TABLE khata_accounts ADD COLUMN current_balance REAL DEFAULT 0");
  if (!hasIsActive) db.run("ALTER TABLE khata_accounts ADD COLUMN is_active INTEGER DEFAULT 1");
});

db.run(`
CREATE TABLE IF NOT EXISTS khata_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL,
  entry_type TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  note TEXT DEFAULT '',
  sale_id INTEGER,
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

// Default users (change later from DB if needed)
db.run(
  "INSERT OR IGNORE INTO users(username, password, role) VALUES('admin', 'admin123', 'admin')",
);
db.run(
  "INSERT OR IGNORE INTO users(username, password, role) VALUES('cashier', 'cash123', 'cashier')",
);

// BACKUP LOGS
db.run(`
CREATE TABLE IF NOT EXISTS backup_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT NOT NULL,
  status TEXT NOT NULL,
  message TEXT,
  backup_path TEXT,
  created_at TEXT NOT NULL
)
`);

// AUDIT LOGS
db.run(`
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  action TEXT NOT NULL,
  status TEXT NOT NULL,
  actor TEXT,
  target TEXT,
  message TEXT,
  created_at TEXT NOT NULL
)
`);

// SYNC QUEUE (online sync foundation)
db.run(`
CREATE TABLE IF NOT EXISTS sync_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entity_type TEXT NOT NULL,
  action_type TEXT NOT NULL,
  entity_id TEXT DEFAULT '',
  payload_json TEXT DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'pending',
  retry_count INTEGER NOT NULL DEFAULT 0,
  last_error TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)
`);

// SUPPLIERS
db.run(`
  CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    short_name TEXT DEFAULT '',
    group_name TEXT DEFAULT '',
    supplier_group TEXT DEFAULT '',
    dealer_type TEXT DEFAULT '',
    maintain_ref TEXT DEFAULT '',
    gstin TEXT DEFAULT '',
    gst_effective_date TEXT DEFAULT '',
    credit_days INTEGER DEFAULT 0,
    credit_limit REAL DEFAULT 0,
    mailing_name TEXT DEFAULT '',
    address TEXT DEFAULT '',
    address2 TEXT DEFAULT '',
    address3 TEXT DEFAULT '',
    pincode TEXT DEFAULT '',
    area TEXT DEFAULT '',
    city TEXT DEFAULT '',
    state TEXT DEFAULT '',
    country TEXT DEFAULT '',
    landmark TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    mobile_no TEXT DEFAULT '',
    email_id TEXT DEFAULT '',
    website_address TEXT DEFAULT '',
    route_no_name TEXT DEFAULT '',
    msme_no TEXT DEFAULT '',
    msme_type TEXT DEFAULT '',
    msme_eff_date TEXT DEFAULT '',
    category TEXT DEFAULT '',
    hsn_code TEXT DEFAULT '',
    opening_balance REAL DEFAULT 0,
    is_active INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now','localtime'))
  )
`);

db.all("PRAGMA table_info(suppliers)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
    const hasCol = (colName) => cols.some((c) => c.name === colName);
    
    if (!hasCol("short_name")) db.run("ALTER TABLE suppliers ADD COLUMN short_name TEXT DEFAULT ''");
    if (!hasCol("group_name")) db.run("ALTER TABLE suppliers ADD COLUMN group_name TEXT DEFAULT ''");
    if (!hasCol("supplier_group")) db.run("ALTER TABLE suppliers ADD COLUMN supplier_group TEXT DEFAULT ''");
    if (!hasCol("dealer_type")) db.run("ALTER TABLE suppliers ADD COLUMN dealer_type TEXT DEFAULT ''");
    if (!hasCol("maintain_ref")) db.run("ALTER TABLE suppliers ADD COLUMN maintain_ref TEXT DEFAULT ''");
    if (!hasCol("gstin")) db.run("ALTER TABLE suppliers ADD COLUMN gstin TEXT DEFAULT ''");
    if (!hasCol("gst_effective_date")) db.run("ALTER TABLE suppliers ADD COLUMN gst_effective_date TEXT DEFAULT ''");
    if (!hasCol("credit_days")) db.run("ALTER TABLE suppliers ADD COLUMN credit_days INTEGER DEFAULT 0");
    if (!hasCol("credit_limit")) db.run("ALTER TABLE suppliers ADD COLUMN credit_limit REAL DEFAULT 0");
    if (!hasCol("mailing_name")) db.run("ALTER TABLE suppliers ADD COLUMN mailing_name TEXT DEFAULT ''");
    if (!hasCol("address2")) db.run("ALTER TABLE suppliers ADD COLUMN address2 TEXT DEFAULT ''");
    if (!hasCol("address3")) db.run("ALTER TABLE suppliers ADD COLUMN address3 TEXT DEFAULT ''");
    if (!hasCol("pincode")) db.run("ALTER TABLE suppliers ADD COLUMN pincode TEXT DEFAULT ''");
    if (!hasCol("area")) db.run("ALTER TABLE suppliers ADD COLUMN area TEXT DEFAULT ''");
    if (!hasCol("city")) db.run("ALTER TABLE suppliers ADD COLUMN city TEXT DEFAULT ''");
    if (!hasCol("state")) db.run("ALTER TABLE suppliers ADD COLUMN state TEXT DEFAULT ''");
    if (!hasCol("country")) db.run("ALTER TABLE suppliers ADD COLUMN country TEXT DEFAULT ''");
    if (!hasCol("landmark")) db.run("ALTER TABLE suppliers ADD COLUMN landmark TEXT DEFAULT ''");
    if (!hasCol("mobile_no")) db.run("ALTER TABLE suppliers ADD COLUMN mobile_no TEXT DEFAULT ''");
    if (!hasCol("email_id")) db.run("ALTER TABLE suppliers ADD COLUMN email_id TEXT DEFAULT ''");
    if (!hasCol("website_address")) db.run("ALTER TABLE suppliers ADD COLUMN website_address TEXT DEFAULT ''");
    if (!hasCol("route_no_name")) db.run("ALTER TABLE suppliers ADD COLUMN route_no_name TEXT DEFAULT ''");
    if (!hasCol("msme_no")) db.run("ALTER TABLE suppliers ADD COLUMN msme_no TEXT DEFAULT ''");
    if (!hasCol("msme_type")) db.run("ALTER TABLE suppliers ADD COLUMN msme_type TEXT DEFAULT ''");
    if (!hasCol("msme_eff_date")) db.run("ALTER TABLE suppliers ADD COLUMN msme_eff_date TEXT DEFAULT ''");
    if (!hasCol("category")) db.run("ALTER TABLE suppliers ADD COLUMN category TEXT DEFAULT ''");
    if (!hasCol("hsn_code")) db.run("ALTER TABLE suppliers ADD COLUMN hsn_code TEXT DEFAULT ''");
    if (!hasCol("opening_balance")) db.run("ALTER TABLE suppliers ADD COLUMN opening_balance REAL DEFAULT 0");
    if (!hasCol("is_active")) db.run("ALTER TABLE suppliers ADD COLUMN is_active INTEGER DEFAULT 1");
});

// SUPPLIER PAYMENTS (Supplier Khata)
db.run(`
CREATE TABLE IF NOT EXISTS supplier_payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supplier_id INTEGER NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  payment_mode TEXT DEFAULT 'cash',
  notes TEXT DEFAULT '',
  performed_by TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

// PURCHASES
db.run(`
CREATE TABLE IF NOT EXISTS purchases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  supplier_id INTEGER,
  invoice_no TEXT,
  total REAL NOT NULL DEFAULT 0,
  notes TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

// PURCHASE ITEMS
db.run(`
CREATE TABLE IF NOT EXISTS purchase_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  purchase_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  unit TEXT DEFAULT 'pcs',
  pack_size_value REAL DEFAULT 0,
  pack_size_unit TEXT DEFAULT '',
  qty INTEGER NOT NULL DEFAULT 0,
  returned_qty INTEGER NOT NULL DEFAULT 0,
  cost_price REAL NOT NULL DEFAULT 0,
  batch_no TEXT DEFAULT '',
  expiry_date TEXT DEFAULT '',
  line_total REAL NOT NULL DEFAULT 0
)
`);

db.all("PRAGMA table_info(purchase_items)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasUnit = cols.some((c) => c.name === "unit");
  const hasPackSizeValue = cols.some((c) => c.name === "pack_size_value");
  const hasPackSizeUnit = cols.some((c) => c.name === "pack_size_unit");
  const hasReturnedQty = cols.some((c) => c.name === "returned_qty");
  const hasBatchNo = cols.some((c) => c.name === "batch_no");
  const hasExpiryDate = cols.some((c) => c.name === "expiry_date");
  const hasMrp = cols.some((c) => c.name === "mrp");
  const hasFreeUnits = cols.some((c) => c.name === "free_units");
  const hasGstPct = cols.some((c) => c.name === "gst_pct");
  const hasRateType = cols.some((c) => c.name === "rate_type");
  const hasBasicAmount = cols.some((c) => c.name === "basic_amount");
  if (!hasUnit) {
    db.run("ALTER TABLE purchase_items ADD COLUMN unit TEXT DEFAULT 'pcs'");
  }
  if (!hasPackSizeValue) {
    db.run("ALTER TABLE purchase_items ADD COLUMN pack_size_value REAL DEFAULT 0");
  }
  if (!hasPackSizeUnit) {
    db.run("ALTER TABLE purchase_items ADD COLUMN pack_size_unit TEXT DEFAULT ''");
  }
  if (!hasReturnedQty) {
    db.run("ALTER TABLE purchase_items ADD COLUMN returned_qty INTEGER NOT NULL DEFAULT 0");
  }
  if (!hasBatchNo) {
    db.run("ALTER TABLE purchase_items ADD COLUMN batch_no TEXT DEFAULT ''");
  }
  if (!hasExpiryDate) {
    db.run("ALTER TABLE purchase_items ADD COLUMN expiry_date TEXT DEFAULT ''");
  }
  if (!hasMrp) {
    db.run("ALTER TABLE purchase_items ADD COLUMN mrp REAL DEFAULT 0");
  }
  if (!hasFreeUnits) {
    db.run("ALTER TABLE purchase_items ADD COLUMN free_units INTEGER DEFAULT 0");
  }
  if (!hasGstPct) {
    db.run("ALTER TABLE purchase_items ADD COLUMN gst_pct REAL DEFAULT 0");
  }
  if (!hasRateType) {
    db.run("ALTER TABLE purchase_items ADD COLUMN rate_type TEXT DEFAULT 'exclusive'");
  }
  if (!hasBasicAmount) {
    db.run("ALTER TABLE purchase_items ADD COLUMN basic_amount REAL DEFAULT 0");
  }
});

db.all("PRAGMA table_info(purchases)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasPaymentMode = cols.some((c) => c.name === "payment_mode");
  const hasTcsPct = cols.some((c) => c.name === "tcs_percent");
  const hasTcsAmt = cols.some((c) => c.name === "tcs_amount");
  const hasCrDr = cols.some((c) => c.name === "cr_dr_note");
  const hasVehicle = cols.some((c) => c.name === "vehicle_no");
  const hasEway = cols.some((c) => c.name === "ewaybill_no");
  if (!hasPaymentMode) {
    db.run("ALTER TABLE purchases ADD COLUMN payment_mode TEXT DEFAULT 'cash'");
  }
  if (!hasTcsPct) {
    db.run("ALTER TABLE purchases ADD COLUMN tcs_percent REAL DEFAULT 0");
  }
  if (!hasTcsAmt) {
    db.run("ALTER TABLE purchases ADD COLUMN tcs_amount REAL DEFAULT 0");
  }
  if (!hasCrDr) {
    db.run("ALTER TABLE purchases ADD COLUMN cr_dr_note REAL DEFAULT 0");
  }
  if (!hasVehicle) {
    db.run("ALTER TABLE purchases ADD COLUMN vehicle_no TEXT DEFAULT ''");
  }
  if (!hasEway) {
    db.run("ALTER TABLE purchases ADD COLUMN ewaybill_no TEXT DEFAULT ''");
  }
});


// PURCHASE RETURNS
db.run(`
CREATE TABLE IF NOT EXISTS purchase_returns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  original_purchase_id INTEGER NOT NULL,
  supplier_id INTEGER,
  supplier_name TEXT DEFAULT '',
  invoice_no TEXT DEFAULT '',
  return_total REAL NOT NULL DEFAULT 0,
  reason TEXT DEFAULT '',
  items_json TEXT NOT NULL DEFAULT '[]',
  returned_at TEXT DEFAULT (datetime('now','localtime')),
  performed_by TEXT DEFAULT ''
)
`);

// INVENTORY BATCHES (foundation for future FEFO / expiry flows)
db.run(`
CREATE TABLE IF NOT EXISTS inventory_batches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  purchase_id INTEGER,
  purchase_item_id INTEGER,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  barcode TEXT DEFAULT '',
  supplier_id INTEGER,
  batch_no TEXT DEFAULT '',
  expiry_date TEXT DEFAULT '',
  qty_received INTEGER NOT NULL DEFAULT 0,
  qty_returned INTEGER NOT NULL DEFAULT 0,
  qty_sold INTEGER NOT NULL DEFAULT 0,
  cost_price REAL NOT NULL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime')),
  updated_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

db.all("PRAGMA table_info(inventory_batches)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasQtySold = cols.some((c) => c.name === "qty_sold");
  if (!hasQtySold) {
    db.run("ALTER TABLE inventory_batches ADD COLUMN qty_sold INTEGER NOT NULL DEFAULT 0");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS sale_item_batches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sale_id INTEGER NOT NULL,
  sale_item_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  inventory_batch_id INTEGER NOT NULL,
  qty INTEGER NOT NULL DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime'))
)
`);

// SALE RETURNS
db.run(`
CREATE TABLE IF NOT EXISTS sale_returns (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  original_sale_id INTEGER NOT NULL,
  customer_id INTEGER,
  customer_name TEXT DEFAULT '',
  payment_mode TEXT DEFAULT 'cash',
  subtotal REAL NOT NULL DEFAULT 0,
  discount REAL NOT NULL DEFAULT 0,
  loyalty_redeemed_points INTEGER NOT NULL DEFAULT 0,
  loyalty_redeemed_amount REAL NOT NULL DEFAULT 0,
  refund_total REAL NOT NULL DEFAULT 0,
  reason TEXT DEFAULT '',
  items_json TEXT NOT NULL DEFAULT '[]',
  refunded_at TEXT DEFAULT (datetime('now','localtime')),
  performed_by TEXT DEFAULT ''
)
`);

// STOCK ADJUSTMENTS

db.run(`
CREATE TABLE IF NOT EXISTS drafts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  draft_id TEXT UNIQUE NOT NULL,
  date_time TEXT DEFAULT (datetime('now','localtime')),
  cart_data TEXT,
  last_modified TEXT DEFAULT (datetime('now','localtime'))
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS stock_adjustments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  barcode TEXT DEFAULT '',
  adjustment_type TEXT NOT NULL,
  qty_before INTEGER NOT NULL DEFAULT 0,
  qty_change INTEGER NOT NULL DEFAULT 0,
  qty_after INTEGER NOT NULL DEFAULT 0,
  reason TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now','localtime')),
  performed_by TEXT DEFAULT ''
)
`);

db.all("PRAGMA table_info(stock_adjustments)", (err, cols) => {
  if (err || !Array.isArray(cols)) return;
  const hasIsReversed = cols.some((c) => c.name === "is_reversed");
  const hasReversedAt = cols.some((c) => c.name === "reversed_at");
  const hasReversedBy = cols.some((c) => c.name === "reversed_by");
  if (!hasIsReversed) db.run("ALTER TABLE stock_adjustments ADD COLUMN is_reversed INTEGER DEFAULT 0");
  if (!hasReversedAt) db.run("ALTER TABLE stock_adjustments ADD COLUMN reversed_at TEXT DEFAULT ''");
  if (!hasReversedBy) db.run("ALTER TABLE stock_adjustments ADD COLUMN reversed_by TEXT DEFAULT ''");
});

// Default admin PIN
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('admin_pin', '1234')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('store_name', 'GSM SUPER MARKET')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('store_address', '')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('store_phone', '')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('store_gstin', '')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('store_receipt_footer', 'Thank you. Visit again.')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('store_logo_path', '')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('app_language', 'en')",
);
db.run(
  "INSERT OR IGNORE INTO settings(key, value) VALUES('gemini_api_key', '')",
);

module.exports = db;
