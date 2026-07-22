const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const classRegex = /class="([^"]+)"/g;
let match;
const allClasses = new Set();
while ((match = classRegex.exec(html)) !== null) {
  match[1].split(' ').forEach(c => {
    if (c.trim()) allClasses.add(c.trim());
  });
}

const btnClasses = Array.from(allClasses).filter(c => c.toLowerCase().includes('btn') || c.toLowerCase().includes('button'));
console.log("Button related classes in index.html:");
console.log(btnClasses.sort().join('\n'));
