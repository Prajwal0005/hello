const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// 1. Remove the injected global components style block
html = html.replace(/<style id="global-components">[\s\S]*?<\/style>/g, '');

// 2. Remove the injected Semantic Tokens from all theme blocks
html = html.replace(/\/\* ThemeProvider Semantic Tokens \*\/[\s\S]*?--theme-sidebar-active:\s*#ffffff;/g, '');
html = html.replace(/--theme-shadow:[^;]+;/g, '');

// 3. Reverse the semantic variables back to hardcoded hex values across the CSS and inline JS
html = html.replace(/var\(--theme-surface\)/g, '#ffffff');
html = html.replace(/var\(--theme-background\)/g, '#141724');
html = html.replace(/var\(--theme-surface-hover\)/g, '#f1f5f9');
html = html.replace(/var\(--theme-primary\)/g, '#1E5A8A');
html = html.replace(/var\(--theme-primary-hover\)/g, '#174A73');
html = html.replace(/var\(--theme-text-primary\)/g, '#333333');
html = html.replace(/var\(--theme-text-secondary\)/g, '#666666');
html = html.replace(/var\(--theme-text-on-primary\)/g, '#ffffff');
html = html.replace(/var\(--theme-border\)/g, '#cccccc');
html = html.replace(/var\(--theme-shadow\)/g, '0 2px 4px rgba(0,0,0,0.1)');

// Reverse JS inline background updates
html = html.replace(/\w+\.style\.background\s*=\s*['"]var\(--theme-primary\)['"]/g, match => {
    return match.split('.')[0] + `.style.background = '#1E5A8A'`;
});
html = html.replace(/\w+\.style\.color\s*=\s*['"]var\(--theme-text-on-primary\)['"]/g, match => {
    return match.split('.')[0] + `.style.color = '#ffffff'`;
});

// Remove any lingering global classes that were added dynamically (if any)
html = html.replace(/btn\.classList\.add\("btn-sys-neutral"\)/g, 'btn.classList.add("btn-neutral")');
html = html.replace(/btn\.classList\.remove\("btn-sys-neutral"\)/g, 'btn.classList.remove("btn-neutral")');

fs.writeFileSync(htmlPath, html);
console.log("UI rolled back to the original hardcoded state (last stable version).");
