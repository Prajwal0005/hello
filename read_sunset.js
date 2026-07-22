const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const match = content.match(/\[data-theme="sunset"\][\s\S]*?\}/);
if (match) console.log(match[0]);
