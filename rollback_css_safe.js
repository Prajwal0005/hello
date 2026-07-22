const fs = require('fs');

const backupPath = 'patch_files/index.html';
const currentPath = 'index.html';

const backupHtml = fs.readFileSync(backupPath, 'utf8');
let currentHtml = fs.readFileSync(currentPath, 'utf8');

// Extract everything from <head> to </head> from the backup
const headRegex = /<head>([\s\S]*?)<\/head>/i;
const backupHeadMatch = backupHtml.match(headRegex);

if (backupHeadMatch) {
    const backupHead = backupHeadMatch[1];
    
    // Replace the current <head> with the backup <head>
    // This perfectly restores all original CSS <style> blocks and theme definitions!
    currentHtml = currentHtml.replace(headRegex, '<head>' + backupHead + '</head>');
    
    fs.writeFileSync(currentPath, currentHtml);
    console.log("CSS / Theme Engine successfully rolled back to the last stable version from patch_files!");
} else {
    console.log("Error: Could not extract <head> from backup.");
}
