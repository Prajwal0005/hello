const fs = require('fs'); const lines = fs.readFileSync('temp_script_2.js', 'utf8').split('\n'); console.log(lines[9183]); console.log(lines[9183].charCodeAt(19));
