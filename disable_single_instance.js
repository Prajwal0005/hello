const fs = require('fs');

function patchSingleInstance(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Disable requestSingleInstanceLock
  content = content.replace(
    /const gotTheLock = app\.requestSingleInstanceLock\(\);\s+if \(!gotTheLock\) \{\s+app\.quit\(\);\s+\} else \{/s,
    `// const gotTheLock = app.requestSingleInstanceLock();\nconst gotTheLock = true;\nif (!gotTheLock) {\n  app.quit();\n} else {`
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Patched', filePath);
}

patchSingleInstance('main.js');
if (fs.existsSync('patch_files/main.js')) {
    patchSingleInstance('patch_files/main.js');
}
