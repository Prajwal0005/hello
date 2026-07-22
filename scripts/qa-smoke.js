const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const rootDir = path.resolve(__dirname, '..');
const tempDir = path.join(rootDir, 'scripts', '.qa');
const dbPath = path.join(tempDir, 'qa-smoke.db');
const backupPath = path.join(tempDir, 'backup-smoke.db');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function cleanupFile(filePath) {
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeDbHelpers(db) {
  const run = (sql, params = []) =>
    new Promise((resolve, reject) => {
      db.run(sql, params, function (err) {
        if (err) reject(err);
        else resolve(this);
      });
    });
  const get = (sql, params = []) =>
    new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  const all = (sql, params = []) =>
    new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  return { run, get, all };
}

async function waitForTable(get, name, attempts = 30) {
  for (let i = 0; i < attempts; i += 1) {
    const row = await get(
      "SELECT name FROM sqlite_master WHERE type='table' AND name = ?",
      [name]
    );
    if (row) return;
    await delay(50);
  }
  throw new Error(`Table not ready: ${name}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function main() {
  ensureDir(tempDir);
  cleanupFile(dbPath);
  cleanupFile(backupPath);

  process.env.BILLSWIFT_DB_PATH = dbPath;
  const db = require(path.join(rootDir, 'database.js'));
  const { run, get, all } = makeDbHelpers(db);

  await waitForTable(get, 'products');
  await waitForTable(get, 'users');
  await waitForTable(get, 'sales');

  const tables = await all("SELECT name FROM sqlite_master WHERE type='table'");
  assert(tables.some((t) => t.name === 'products'), 'Products table missing');
  assert(tables.some((t) => t.name === 'sales'), 'Sales table missing');

  const admin = await get(
    "SELECT id FROM users WHERE LOWER(username) = 'admin' AND password = 'admin123'"
  );
  assert(admin && admin.id, 'Default admin login not found');

  const productInsert = await run(
    'INSERT INTO products(name, barcode, price, stock, unit) VALUES(?,?,?,?,?)',
    ['Test Item', 'TEST123', 50, 5, 'pcs']
  );
  assert(productInsert.lastID, 'Product insert failed');

  let duplicateOk = false;
  try {
    await run(
      'INSERT INTO products(name, barcode, price, stock, unit) VALUES(?,?,?,?,?)',
      ['Test Item 2', 'TEST123', 20, 2, 'pcs']
    );
  } catch (_err) {
    duplicateOk = true;
  }
  assert(duplicateOk, 'Duplicate barcode was not blocked');

  const saleInsert = await run(
    "INSERT INTO sales(total, date, subtotal, discount, payment_mode, cash_amount) VALUES(?, datetime('now','localtime'), ?, ?, ?, ?)",
    [100, 100, 0, 'cash', 100]
  );
  assert(saleInsert.lastID, 'Sale insert failed');

  await run(
    'INSERT INTO sale_items(sale_id, product_id, product_name, price, qty) VALUES(?,?,?,?,?)',
    [saleInsert.lastID, productInsert.lastID, 'Test Item', 50, 2]
  );

  const stockReduce = await run(
    'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
    [2, productInsert.lastID, 2]
  );
  assert(stockReduce.changes === 1, 'Stock reduce failed');

  const stockRow = await get('SELECT stock FROM products WHERE id = ?', [productInsert.lastID]);
  assert(Number(stockRow.stock) === 3, 'Stock not updated correctly');

  const failReduce = await run(
    'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
    [10, productInsert.lastID, 10]
  );
  assert(failReduce.changes === 0, 'Negative stock protection failed');

  fs.copyFileSync(dbPath, backupPath);
  assert(fs.existsSync(backupPath), 'Backup file not created');

  db.close();
  console.log('QA smoke checks: OK');
}

main().catch((err) => {
  console.error('QA smoke checks failed:', err.message || err);
  process.exit(1);
});
