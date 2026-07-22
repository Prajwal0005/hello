@echo off
echo ====================================================
echo        CLOUD UPDATE GENERATOR (GSM BILLING)
echo ====================================================
echo.
echo Make sure you have already run 'npm run build:win' 
echo or have the latest version built!
echo.

node -e "const fs = require('fs'); const path = require('path'); const zlib = require('zlib'); const pkg = require('./package.json'); const patchDir = path.join(process.env.USERPROFILE, 'OneDrive', 'Desktop', 'GSM_Update_Patch', 'github_update_files'); if (!fs.existsSync(patchDir)) fs.mkdirSync(patchDir, {recursive:true}); const asarPath = path.join(process.cwd(), 'dist', 'win-unpacked', 'resources', 'app.asar'); if (!fs.existsSync(asarPath)) { console.error('ERROR: app.asar not found! Please run npm run build:win first.'); process.exit(1); } const asarData = fs.readFileSync(asarPath); const zipped = zlib.gzipSync(asarData); fs.writeFileSync(path.join(patchDir, 'app.asar.tmp.gz'), zipped); const updateJson = { version: pkg.version, baseUrl: 'https://raw.githubusercontent.com/gsmsupermarket-updates/billing-updates/main/', file: 'app.asar.tmp.gz', files: ['app.asar.tmp.gz'] }; fs.writeFileSync(path.join(patchDir, 'update.json'), JSON.stringify(updateJson, null, 2)); if(fs.existsSync(path.join(patchDir, 'app.asar'))) { fs.rmSync(path.join(patchDir, 'app.asar'), {force:true}); } console.log('SUCCESS: Generated app.asar.tmp.gz and update.json for version ' + pkg.version + ' inside GSM_Update_Patch\\github_update_files!');"

echo.
pause
