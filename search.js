const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');
const idx = lines.findIndex(l => l.includes('id="billing"'));
if (idx !== -1) {
  console.log(lines.slice(idx+50, idx+150).join('\n'));
}
