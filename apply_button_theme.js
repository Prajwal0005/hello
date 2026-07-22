const fs = require('fs');

const htmlPath = 'index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

const styleBlock = `
  <style id="btn-theme-styles">
    /* Universal Button Theme */
    .btn-sys {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 8px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease-in-out;
      box-shadow: 0 1px 2px rgba(0,0,0,0.05);
      border: 1px solid transparent;
      outline: none;
      white-space: nowrap;
    }
    .btn-sys:active {
      transform: translateY(1px);
    }
    
    /* Primary */
    .btn-sys-primary {
      background: #1E5A8A;
      color: #ffffff !important;
      border-color: #1E5A8A;
    }
    .btn-sys-primary:hover {
      background: #16466F;
      box-shadow: 0 4px 6px rgba(30,90,138,0.2);
    }
    
    /* Secondary */
    .btn-sys-secondary {
      background: #ffffff;
      color: #1E5A8A !important;
      border-color: #D6E2F0;
    }
    .btn-sys-secondary:hover {
      background: #F5F8FC;
      border-color: #2F6FA3;
    }
    
    /* Danger */
    .btn-sys-danger {
      background: #ffffff;
      color: #EF4444 !important;
      border-color: #FECACA;
    }
    .btn-sys-danger:hover {
      background: #FEF2F2;
      border-color: #EF4444;
    }
    
    /* Neutral */
    .btn-sys-neutral {
      background: #ffffff;
      color: #1F2937 !important;
      border-color: #E5E7EB;
    }
    .btn-sys-neutral:hover {
      background: #F9FAFB;
      border-color: #D1D5DB;
    }
    
    .btn-sys svg {
      width: 16px;
      height: 16px;
      fill: currentColor;
    }
  </style>
`;

if (!html.includes('id="btn-theme-styles"')) {
    html = html.replace('</head>', styleBlock + '\n</head>');
}

const buttonRegex = /<button\s([^>]*)>([\s\S]*?)<\/button>/g;

let count = 0;
html = html.replace(buttonRegex, (match, attributes, content) => {
    if (attributes.includes('nav-item') || attributes.includes('class="close-btn"') || attributes.includes('id="sidebarToggle"')) {
        return match; 
    }
    
    const textLower = content.toLowerCase();
    const attrLower = attributes.toLowerCase();
    
    let btnType = 'btn-sys-neutral'; 
    
    if (textLower.includes('save') || textLower.includes('update') || textLower.includes('add') || 
        textLower.includes('create') || textLower.includes('submit') || textLower.includes('finish') ||
        textLower.includes('checkout') || textLower.includes('pay') ||
        attrLower.includes('primary') || attrLower.includes('background:#1e5a8a') || attrLower.includes('background:#2563eb')) {
        btnType = 'btn-sys-primary';
    } 
    else if (textLower.includes('search') || textLower.includes('refresh') || textLower.includes('print') || 
             textLower.includes('export') || textLower.includes('import') || textLower.includes('preview') ||
             textLower.includes('view') || textLower.includes('download') || textLower.includes('upload') ||
             textLower.includes('edit')) {
        btnType = 'btn-sys-secondary';
    } 
    else if (textLower.includes('delete') || textLower.includes('remove') || textLower.includes('cancel') ||
             attrLower.includes('background:#ef4444') || attrLower.includes('btn-danger') || textLower.includes('clear')) {
        btnType = 'btn-sys-danger';
    }

    if (textLower.includes('edit')) btnType = 'btn-sys-secondary';
    if (textLower.includes('delete') || textLower.includes('remove')) btnType = 'btn-sys-danger';

    let newAttributes = attributes.replace(/\s*class="[^"]*"/g, '');
    newAttributes = newAttributes.replace(/\s*style="[^"]*"/g, '');
    newAttributes = newAttributes.replace(/\s*class='[^']*'/g, '');
    newAttributes = newAttributes.replace(/\s*style='[^']*'/g, '');

    newAttributes = newAttributes.trim();
    
    count++;
    return "<button " + newAttributes + " class=\"btn-sys " + btnType + "\">" + content + "</button>";
});

fs.writeFileSync('index.html', html);
console.log("Successfully updated " + count + " buttons!");
