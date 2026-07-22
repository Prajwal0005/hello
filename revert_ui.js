const fs = require('fs');

try {
  // 1. Extract original CSS from index.css
  const cssLines = fs.readFileSync('index.css', 'utf8').split('\n');
  const originalCss = cssLines.slice(32, 4282).join('\n'); // Adjusting slightly for indices

  // 2. Read index.html
  let html = fs.readFileSync('index.html', 'utf8');

  // 3. Replace <link> with <style>
  html = html.replace('  <link rel="stylesheet" href="index.css">\n', `<style>\n${originalCss}\n  </style>\n`);

  // 4. Inverse icon replacements
  const inverseReplacements = {
    '<i data-lucide="shopping-cart" class="nav-icon"></i>': '<span class="nav-icon">B</span>',
    '<i data-lucide="layout-dashboard" class="nav-icon"></i>': '<span class="nav-icon">D</span>',
    '<i data-lucide="truck" class="nav-icon"></i>': '<span class="nav-icon">P</span>',
    '<i data-lucide="package" class="nav-icon"></i>': '<span class="nav-icon">Pr</span>',
    '<i data-lucide="book-open" class="nav-icon"></i>': '<span class="nav-icon">K</span>',
    '<i data-lucide="save" class="nav-icon"></i>': '<span class="nav-icon">SB</span>',
    '<i data-lucide="history" class="nav-icon"></i>': '<span class="nav-icon">R</span>',
    '<i data-lucide="bar-chart-2" class="nav-icon"></i>': '<span class="nav-icon">dY"S</span>',
    '<i data-lucide="help-circle" class="nav-icon"></i>': '<span class="nav-icon">H</span>',
    '<i data-lucide="sliders" class="nav-icon"></i>': '<span class="nav-icon">S</span>',
    '<i data-lucide="settings" class="nav-icon"></i>': '<span class="nav-icon">A</span>'
  };

  for (const [newIcon, oldSpan] of Object.entries(inverseReplacements)) {
    html = html.replace(newIcon, oldSpan);
  }

  // 5. Remove Lucide script
  html = html.replace('  <script src="https://unpkg.com/lucide@latest"></script>\n', '');

  // 6. Remove lucide.createIcons() init
  html = html.replace('\n<script>document.addEventListener("DOMContentLoaded", () => { setTimeout(() => { if(window.lucide) lucide.createIcons(); }, 500); });</script>', '');

  fs.writeFileSync('index.html', html);
  console.log('Successfully reverted index.html to its original state.');
} catch (e) {
  console.error('Error during revert:', e);
}
