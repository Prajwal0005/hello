const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

// Update Sign In / Login buttons to Primary
html = html.replace(/<button([^>]*)class="btn-sys btn-sys-neutral"([^>]*)>(.*?Sign In.*?)<\/button>/gi, '<button$1class="btn-sys btn-sys-primary"$2>$3</button>');
html = html.replace(/<button([^>]*)class="btn-sys btn-sys-neutral"([^>]*)>(.*?Login.*?)<\/button>/gi, '<button$1class="btn-sys btn-sys-primary"$2>$3</button>');

// Some other common buttons that should be primary
html = html.replace(/<button([^>]*)class="btn-sys btn-sys-neutral"([^>]*)>(.*?Save.*?)<\/button>/gi, '<button$1class="btn-sys btn-sys-primary"$2>$3</button>');

fs.writeFileSync('index.html', html);
console.log("Applied final tweaks to button classes.");
