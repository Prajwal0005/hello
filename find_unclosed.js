const fs = require('fs');
const code = fs.readFileSync('temp_script_2.js', 'utf8');
let inString = false;
let line = 1;
for(let i = 0; i < code.length; i++) {
  if (code[i] 
=== '\n') line++;
  if (code[i] 
=== '`' && code[i-1] !== '\\') {
    inString = !inString;
    console.log('Bac{tick at line ' + line + ' (inString = ' + inString + ')');
  }
}
console.log('Ends in string:', inString);
