// BillSwift Premium Theme Engine
// Upgrades legacy HTML elements into the modern design system at runtime

(function() {
    const svgs = {
        edit: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
        delete: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
        print: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>',
        receipt: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:8px"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"></path><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><path d="M12 17V7"></path></svg>',
        dots: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>'
    };

    function upgradeForms() {
        const inputs = document.querySelectorAll('input[type="text"]:not(.ds-upgraded), input[type="number"]:not(.ds-upgraded), input[type="password"]:not(.ds-upgraded), select:not(.ds-upgraded)');
        
        inputs.forEach(input => {
            if (input.closest('.ds-toolbar')) return;
            
            input.classList.add('ds-upgraded');
            
            let parent = input.parentElement;
            let label = null;
            
            if (parent && parent.tagName === 'LABEL') {
                label = parent;
            } else if (parent) {
                let prev = input.previousElementSibling;
                if (prev && prev.tagName === 'LABEL') {
                    label = prev;
                }
            }
            
            if (label) {
                const text = label.innerText || input.placeholder || '';
                
                if (!input.closest('.form-group')) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'form-group';
                    input.parentNode.insertBefore(wrapper, input);
                    wrapper.appendChild(input);
                }
                
                const parentGroup = input.closest('.form-group');
                
                if (label.parentElement === parentGroup) {
                    label.style.display = 'none';
                }
                
                const floatLabel = document.createElement('label');
                floatLabel.className = 'ds-floating-label';
                floatLabel.innerText = text;
                parentGroup.appendChild(floatLabel);
                
                input.placeholder = ' ';
            }
        });
    }

    function upgradeButtons() {
        const selector = 'button:not(.ds-btn-upgraded), input[type="button"]:not(.ds-btn-upgraded), input[type="submit"]:not(.ds-btn-upgraded), a[class*="btn"]:not(.ds-btn-upgraded)';
        
        let buttons = [];
        try {
            buttons = document.querySelectorAll(selector);
        } catch (e) {
            console.error("Invalid selector", e);
            alert("Theme Engine Error: Invalid selector - " + e.message);
            return;
        }
        
        buttons.forEach(btn => {
            try {
                if (btn.classList.contains('ds-tab') || 
                    btn.classList.contains('sidebar-btn') || 
                    btn.classList.contains('erp-side-btn') || 
                    btn.classList.contains('nav-item') || 
                    btn.closest('.admin-sidebar')) {
                    return;
                }
                
                btn.classList.add('ds-btn-upgraded');
                btn.classList.add('btn-sys');
                
                if (btn.style && btn.style.removeProperty) {
                    btn.style.removeProperty('background');
                    btn.style.removeProperty('background-color');
                    btn.style.removeProperty('color');
                    btn.style.removeProperty('border');
                    btn.style.removeProperty('box-shadow');
                    btn.style.removeProperty('padding');
                    btn.style.removeProperty('font-size');
                    btn.style.removeProperty('border-radius');
                }

                const textLower = (btn.value || btn.innerText || btn.textContent || '').toLowerCase().trim();
                const originalClasses = (btn.className || typeof btn.className === 'string' ? btn.className : '').toLowerCase();
                
                // Icon button (no text)
                if (!textLower && !originalClasses.includes('save') && !originalClasses.includes('add')) {
                    btn.classList.add('btn-sys-icon');
                    return;
                }
                
                const combinedContext = textLower + ' ' + originalClasses;
                
                if (combinedContext.includes('add item') || combinedContext.includes('qty +') || combinedContext.includes('qty -') || combinedContext.includes('remove item')) {
                    btn.classList.add('btn-sys-small');
                }
                
                if (combinedContext.includes('complete payment') || combinedContext.includes('generate bill') || combinedContext.includes('print invoice') || combinedContext.includes('save bill') || combinedContext.includes('checkout')) {
                    btn.classList.add('btn-sys-large');
                    btn.classList.add('btn-sys-primary');
                    return;
                }
                
                if (['save', 'add', 'create', 'update', 'submit', 'generate', 'print', 'checkout', 'continue', 'login', 'search', 'apply', 'sync', 'primary', 'sign in'].some(word => combinedContext.includes(word))) {
                    btn.classList.add('btn-sys-primary');
                } else if (['cancel', 'back', 'close', 'reset', 'view', 'preview', 'export', 'import', 'reprint', 'secondary'].some(word => combinedContext.includes(word))) {
                    btn.classList.add('btn-sys-secondary');
                } else if (['complete', 'paid', 'approve', 'confirm', 'success', 'cart', 'cash', 'upi', 'card'].some(word => combinedContext.includes(word))) {
                    btn.classList.add('btn-sys-primary'); 
                } else if (['edit', 'change', 'retry', 'warning'].some(word => combinedContext.includes(word))) {
                    btn.classList.add('btn-sys-warning');
                } else if (['delete', 'remove', 'void bill', 'clear', 'reset database', 'danger'].some(word => combinedContext.includes(word))) {
                    btn.classList.add('btn-sys-danger');
                } else {
                    btn.classList.add('btn-sys-primary'); 
                }
            } catch (err) {
                console.error("Error upgrading button", btn, err);
            }
        });
    }

    function upgradeTables() {
        const actionCells = document.querySelectorAll('td');
        
        actionCells.forEach(td => {
            if (td.classList.contains('ds-upgraded')) return;
            
            const buttons = td.querySelectorAll('button');
            if (buttons.length >= 2) {
                const text = td.innerText.toLowerCase();
                if (text.includes('edit') && text.includes('delete')) {
                    td.classList.add('ds-upgraded');
                    td.style.minWidth = '60px';
                    
                    const menuWrapper = document.createElement('div');
                    menuWrapper.className = 'ds-action-menu';
                    
                    const triggerBtn = document.createElement('button');
                    triggerBtn.className = 'ds-action-btn';
                    triggerBtn.innerHTML = svgs.dots;
                    
                    const dropdown = document.createElement('div');
                    dropdown.className = 'ds-dropdown-content';
                    
                    Array.from(buttons).forEach(btn => {
                        const btnText = btn.innerText.trim();
                        btn.style.cssText = '';
                        btn.className = '';
                        
                        if (btnText.includes('Edit')) {
                            btn.innerHTML = svgs.edit + ' Edit';
                        } else if (btnText.includes('Delete')) {
                            btn.innerHTML = svgs.delete + ' Delete';
                            btn.classList.add('ds-text-danger');
                        } else if (btnText.includes('A4 Print')) {
                            btn.innerHTML = svgs.print + ' Print A4';
                        } else if (btnText.includes('Thermal Print') || btnText.includes('Thermal')) {
                            btn.innerHTML = svgs.receipt + ' Print Thermal';
                        }
                        
                        dropdown.appendChild(btn);
                    });
                    
                    td.innerHTML = '';
                    
                    triggerBtn.onclick = (e) => {
                        e.stopPropagation();
                        document.querySelectorAll('.ds-dropdown-content.show').forEach(d => {
                            if (d !== dropdown) d.classList.remove('show');
                        });
                        dropdown.classList.toggle('show');
                    };
                    
                    menuWrapper.appendChild(triggerBtn);
                    menuWrapper.appendChild(dropdown);
                    td.appendChild(menuWrapper);
                }
            }
        });
    }
    
    function upgradeAdminPage() {
        const adminSection = document.getElementById('admin-screen');
        if (adminSection && !adminSection.classList.contains('ds-upgraded')) {
            adminSection.classList.add('ds-upgraded');
        }
    }
    
    function upgradeLogin() {
        const loginScreen = document.getElementById('login-screen');
        if (loginScreen && !loginScreen.classList.contains('ds-upgraded')) {
            loginScreen.classList.add('ds-upgraded');
            loginScreen.classList.add('login-container');
            
            const loginCard = loginScreen.querySelector('div, form');
            if (loginCard) {
                loginCard.className = 'login-card';
                loginCard.style.cssText = '';
            }
            
            const formContainer = loginScreen.querySelector('.bg-white, .shadow-md');
            if (formContainer) {
                formContainer.classList.remove('bg-white', 'shadow-md', 'rounded', 'px-8', 'pt-6', 'pb-8', 'mb-4');
                formContainer.className = 'login-card';
            }
        }
    }

    function runUpgrades() {
        upgradeForms();
        upgradeButtons();
        upgradeTables();
        upgradeAdminPage();
        upgradeLogin();
    }

    

    runUpgrades();

    const observer = new MutationObserver((mutations) => {
        let shouldRun = false;
        mutations.forEach(m => {
            if (m.addedNodes.length) shouldRun = true;
        });
        if (shouldRun) runUpgrades();
    });
    
    observer.observe(document.body, { childList: true, subtree: true });

})();
