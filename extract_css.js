const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const startIndex = content.indexOf('<style>');
const endIndex = content.indexOf('</style>', startIndex) + '</style>'.length;

if (startIndex !== -1 && endIndex !== -1) {
  const styleBlock = content.substring(startIndex + '<style>'.length, endIndex - '</style>'.length);
  fs.writeFileSync('index.css', styleBlock);
  
  const linkTag = '  <link rel="stylesheet" href="index.css">\n';
  const newContent = content.substring(0, startIndex) + linkTag + content.substring(endIndex);
  fs.writeFileSync('index.html', newContent);
  console.log('Extracted CSS to index.css and updated index.html');
} else {
  console.log('Could not find main style block');
}
