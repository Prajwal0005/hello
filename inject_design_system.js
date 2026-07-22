const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Inject CSS
if (!html.includes('assets/css/design-system.css')) {
    html = html.replace('</head>', '    <link rel="stylesheet" href="assets/css/design-system.css">\n</head>');
}

// Inject JS
if (!html.includes('assets/js/theme-engine.js')) {
    const lastBodyIndex = html.lastIndexOf('</body>');
    if (lastBodyIndex !== -1) {
        html = html.substring(0, lastBodyIndex) + '    <script src="assets/js/theme-engine.js"></script>\n' + html.substring(lastBodyIndex);
    }
}

fs.writeFileSync('index.html', html);
console.log("Injected design system links into index.html");
