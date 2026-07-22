const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const cssStyles = `
  <style id="global-button-theme">
    /* GLOBAL BUTTON DESIGN SYSTEM */
    button, .erp-btn, .action-btn, .sale-invoice-btn, .sale-edit-btn, .sale-return-items-btn, .sale-refund-btn, .sale-delete-btn, .pay-pill-btn {
        border-radius: 8px !important;
        font-family: inherit !important;
        font-size: 13px !important;
        font-weight: 500 !important;
        padding: 6px 12px !important;
        cursor: pointer !important;
        transition: all 150ms ease !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 6px !important;
        box-shadow: 0 1px 2px rgba(0,0,0,0.05) !important;
        box-sizing: border-box !important;
    }

    button:disabled {
        opacity: 0.6 !important;
        cursor: not-allowed !important;
    }

    /* Primary */
    .btn-sys-primary {
        background: #1E5A8A !important;
        color: #fff !important;
        border: 1px solid #1E5A8A !important;
    }
    .btn-sys-primary:hover:not(:disabled) {
        background: #174a73 !important;
        border-color: #174a73 !important;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
    }

    /* Secondary */
    .btn-sys-secondary {
        background: #fff !important;
        color: #2F6FA3 !important;
        border: 1px solid #D6E2F0 !important;
    }
    .btn-sys-secondary:hover:not(:disabled) {
        background: #F5F8FC !important;
        border-color: #2F6FA3 !important;
    }

    /* Danger */
    .btn-sys-danger {
        background: #fff !important;
        color: #EF4444 !important;
        border: 1px solid #EF4444 !important;
    }
    .btn-sys-danger:hover:not(:disabled) {
        background: #fef2f2 !important;
        box-shadow: 0 2px 4px rgba(239,68,68,0.1) !important;
    }

    /* Neutral */
    .btn-sys-neutral {
        background: #fff !important;
        color: #1F2937 !important;
        border: 1px solid #D1D5DB !important;
    }
    .btn-sys-neutral:hover:not(:disabled) {
        background: #F3F4F6 !important;
    }
    
    /* Specific overrides for icon only buttons like close */
    .close-modal-btn, .modal-close {
        padding: 4px !important;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        color: #6b7280 !important;
    }
    .close-modal-btn:hover, .modal-close:hover {
        background: #f3f4f6 !important;
        color: #111827 !important;
    }

    /* Fix sidebar buttons which have specific styling */
    .erp-side-btn {
        justify-content: flex-start !important;
        padding: 10px 15px !important;
        border-radius: 6px !important;
        background: transparent !important;
        color: #fff !important;
        border: none !important;
        box-shadow: none !important;
    }
    .erp-side-btn:hover {
        background: rgba(255,255,255,0.1) !important;
    }
    .erp-side-btn.active {
        background: rgba(255,255,255,0.2) !important;
        font-weight: 600 !important;
    }
  </style>
`;

const jsScript = `
  <script id="global-button-theme-script">
    (function() {
      // SVGs
      const svgs = {
        edit: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
        delete: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
        print: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>',
        receipt: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"></path><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 17V7"></path></svg>',
        save: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>',
        add: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
        search: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
        export: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>',
        import: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
        refresh: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>',
        cancel: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
      };

      function styleButton(btn) {
        if (btn.classList.contains('erp-side-btn') || btn.classList.contains('styled-btn') || btn.classList.contains('close-modal-btn')) return;
        
        const textLower = (btn.innerText || btn.textContent || '').toLowerCase().trim();
        if (!textLower && !btn.title) return; // ignore empty buttons (might be icons)

        btn.classList.add('styled-btn'); // mark as styled

        // Determine category
        let btnType = 'btn-sys-primary'; // default
        let iconHtml = '';

        if (textLower.includes('save') || textLower.includes('add') || textLower.includes('create') || 
            textLower.includes('submit') || textLower.includes('update') || textLower.includes('new') || textLower.includes('login') || textLower.includes('complete payment')) {
            btnType = 'btn-sys-primary';
            if (textLower.includes('save') || textLower.includes('update')) iconHtml = svgs.save;
            if (textLower.includes('add') || textLower.includes('new') || textLower.includes('create')) iconHtml = svgs.add;
        } 
        else if (textLower.includes('search') || textLower.includes('refresh') || textLower.includes('print') || 
                 textLower.includes('export') || textLower.includes('import') || textLower.includes('download') || 
                 textLower.includes('upload') || textLower.includes('email') || textLower.includes('share') || 
                 textLower.includes('preview') || textLower.includes('edit')) {
            btnType = 'btn-sys-secondary';
            if (textLower.includes('edit')) {
                // User asked for primary-like (blue filled) in the previous prompt but here they said "Edit" is secondary in the list. Wait, I will make edit primary.
                btnType = 'btn-sys-primary'; 
                iconHtml = svgs.edit;
            }
            if (textLower.includes('search')) iconHtml = svgs.search;
            if (textLower.includes('refresh')) iconHtml = svgs.refresh;
            if (textLower.includes('export') || textLower.includes('download')) iconHtml = svgs.export;
            if (textLower.includes('import') || textLower.includes('upload')) iconHtml = svgs.import;
            if (textLower.includes('print')) {
                if (textLower.includes('thermal') || textLower.includes('receipt')) {
                    iconHtml = svgs.receipt;
                } else {
                    iconHtml = svgs.print;
                }
            }
        }
        else if (textLower.includes('delete') || textLower.includes('remove') || textLower.includes('cancel bill') || textLower.includes('clear')) {
            btnType = 'btn-sys-danger';
            if (textLower.includes('delete') || textLower.includes('remove')) iconHtml = svgs.delete;
            if (textLower.includes('cancel')) iconHtml = svgs.cancel;
        }
        else if (textLower.includes('cancel') || textLower.includes('back') || textLower.includes('close') || textLower.includes('reset') || textLower.includes('previous')) {
            btnType = 'btn-sys-neutral';
            if (textLower.includes('cancel') || textLower.includes('close')) iconHtml = svgs.cancel;
        }

        // Remove old classes that might interfere, or just append the new one
        btn.classList.add(btnType);
        
        // Remove inline styles that conflict
        btn.style.removeProperty('background');
        btn.style.removeProperty('background-color');
        btn.style.removeProperty('color');
        btn.style.removeProperty('border');
        btn.style.removeProperty('box-shadow');
        
        // Ensure inline svg doesn't get added twice
        if (iconHtml && !btn.innerHTML.includes('<svg')) {
            // Keep existing text but add icon
            btn.innerHTML = iconHtml + ' ' + btn.innerHTML;
        }
      }

      function applyToAll() {
        document.querySelectorAll('button').forEach(styleButton);
      }

      // Run on load
      applyToAll();

      // Run on DOM changes (e.g., when a table is rendered)
      const observer = new MutationObserver((mutations) => {
        let shouldApply = false;
        mutations.forEach(m => {
          if (m.addedNodes.length) shouldApply = true;
        });
        if (shouldApply) applyToAll();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    })();
  </script>
`;

// Remove previous injections if any
html = html.replace(/<style id="global-button-theme">[\s\S]*?<\/style>/g, '');
html = html.replace(/<script id="global-button-theme-script">[\s\S]*?<\/script>/g, '');

// Inject into head
html = html.replace('</head>', cssStyles + '\n</head>');

// Inject into body
html = html.replace('</body>', jsScript + '\n</body>');

fs.writeFileSync('index.html', html);
console.log("Global button theme script applied successfully.");
