const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('id="sidebar"') || lines[i].includes('class="sidebar"')) {
    console.log('Line ' + i + ': ' + lines[i].trim());
    for (let j = 1; j <= 20; j++) {
      if (i + j < lines.length) console.log('Line ' + (i + j) + ': ' + lines[i + j].trim());
    }
    break;
  }
}
