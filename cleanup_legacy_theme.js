const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Remove old global-button-theme style
const styleRegex = /<style id="global-button-theme">[\s\S]*?<\/style>/g;
html = html.replace(styleRegex, '');

// Remove old global-button-theme-script
const scriptRegex = /<script id="global-button-theme-script">[\s\S]*?<\/script>/g;
html = html.replace(scriptRegex, '');

fs.writeFileSync('index.html', html);
console.log("Removed legacy injected CSS/JS to fix clashing themes.");
