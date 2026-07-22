const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// Paths
const distDir = path.join(__dirname, 'dist', 'win-unpacked', 'resources');
const inputPath = path.join(distDir, 'app.asar');
const outputGzPath = path.join(__dirname, 'app.asar.tmp.gz');
const updateJsonPath = path.join(__dirname, 'update.json');
const pkgPath = path.join(__dirname, 'package.json');

if (!fs.existsSync(inputPath)) {
  console.error("Error: app.asar not found in dist/win-unpacked/resources. Did you run 'npm run build:win'?");
  process.exit(1);
}

// 1. Read package.json to get version
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const version = pkg.version;

// 2. Compress app.asar to app.asar.tmp.gz
console.log('Compressing app.asar...');
const input = fs.createReadStream(inputPath);
const output = fs.createWriteStream(outputGzPath);
const gzip = zlib.createGzip();

input.pipe(gzip).pipe(output);

output.on('finish', () => {
  console.log(`Successfully created ${outputGzPath}`);
  
  // 3. Create update.json
  const updateInfo = {
    version: version,
    baseUrl: "https://raw.githubusercontent.com/gsmsupermarket-updates/billing-updates/main/",
    file: "app.asar.tmp.gz",
    files: "app.asar.tmp.gz",
    releaseNotes: "Fixed barcode page size, hardware printer compatibility, and graceful exit."
  };
  
  fs.writeFileSync(updateJsonPath, JSON.stringify(updateInfo, null, 2), 'utf8');
  console.log(`Successfully created ${updateJsonPath}`);
  console.log('\\n--- CLOUD UPDATE READY ---');
  console.log('Please upload the following two files to your GitHub repository:');
  console.log('1. update.json');
  console.log('2. app.asar.tmp.gz');
});

output.on('error', (err) => {
  console.error("Compression failed:", err);
});
