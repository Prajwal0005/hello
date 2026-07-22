const fs = require('fs');
const index = fs.readFileSync('index.html', 'utf8');
const logo = fs.readFileSync('logo.js', 'utf8');
const newIndex = index.replace('<script src="./logo.js"></script>', '<script>\n' + logo + '\n</script>');
fs.writeFileSync('index.html', newIndex);
