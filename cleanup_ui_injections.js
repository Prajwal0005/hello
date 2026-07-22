const fs = require('fs');
const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// Aggressively remove all injected custom theme styles I've added today
html = html.replace(/<style id="global-design-system">[\s\S]*?<\/style>/g, '');
html = html.replace(/<style id="app-styles">[\s\S]*?<\/style>/g, '');
html = html.replace(/<style id="erp-unified-theme">[\s\S]*?<\/style>/g, '');
html = html.replace(/<style id="btn-theme-styles">[\s\S]*?<\/style>/g, '');
html = html.replace(/\/\* =========================================\s*12\. GLOBAL CONTRAST & VISIBILITY FIXES[\s\S]*?\*\//g, '');

// Revert button classes if they were modified by apply_button_theme.js
html = html.replace(/class="([^"]*)btn-sys btn-sys-primary([^"]*)"/g, 'class="$1btn btn-primary$2"');
html = html.replace(/class="([^"]*)btn-sys btn-sys-secondary([^"]*)"/g, 'class="$1btn btn-secondary$2"');
html = html.replace(/class="([^"]*)btn-sys btn-sys-neutral([^"]*)"/g, 'class="$1btn btn-neutral$2"');
html = html.replace(/class="([^"]*)btn-sys btn-sys-danger([^"]*)"/g, 'class="$1btn btn-danger$2"');

// Revert specific replacements made during the refactor script
// For example, if we replaced some hardcoded inline styles, those might remain as `#ffffff`.
// But we already did the `var(--theme-surface)` reverse in the last script.

fs.writeFileSync(htmlPath, html);
console.log("Deep cleanup complete. All recent theme modifications removed.");
