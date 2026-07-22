const fs = require('fs');

const htmlPath = 'index.html';
const html = fs.readFileSync(htmlPath, 'utf8');

const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/g;
let styles = '';
let match;
while ((match = styleRegex.exec(html)) !== null) {
  styles += match[1] + '\n';
}

const inlineStyleRegex = /style="([^"]+)"/g;
let inlineStyles = '';
while ((match = inlineStyleRegex.exec(html)) !== null) {
  inlineStyles += match[1] + '\n';
}

const allStyles = styles + '\n' + inlineStyles;

const hardcodedRegex = /(background|color|border-color|fill|stroke|box-shadow):\s*(#[0-9a-fA-F]{3,6}|rgba?\([^)]+\)|red|blue|green|white|black)/gi;
let hardcodedCount = 0;
let hardcodedExamples = new Set();
while ((match = hardcodedRegex.exec(allStyles)) !== null) {
  hardcodedCount++;
  if (hardcodedExamples.size < 15) {
    hardcodedExamples.add(match[0].trim());
  }
}

const themeAwareRegex = /var\(--[a-zA-Z0-9-]+\)/gi;
let themeAwareCount = 0;
let themeAwareExamples = new Set();
while ((match = themeAwareRegex.exec(allStyles)) !== null) {
  themeAwareCount++;
  if (themeAwareExamples.size < 10) {
    themeAwareExamples.add(match[0]);
  }
}

console.log('--- Theme Architecture Analysis ---');
console.log(`Hardcoded CSS Properties Found: ${hardcodedCount}`);
console.log('Examples of hardcoded colors:');
hardcodedExamples.forEach(ex => console.log('  ' + ex));

console.log(`\nTheme-Aware CSS Variables Found: ${themeAwareCount}`);
console.log('Examples of theme variables:');
themeAwareExamples.forEach(ex => console.log('  ' + ex));
