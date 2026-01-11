// Modern Web VS Code Theme - Interactive Behaviors
// Minimal, performance-conscious JavaScript

(function() {
    'use strict';
    
    // Wait for VS Code to be fully loaded
    if (typeof require === 'undefined') return;
    
    const { ipcRenderer } = require('electron');
    
    class ModernVSCodeTheme {
        constructor() {
            this.init();
        }
        
        init() {
            // Debounce function for performance
            this.debounce = (func, wait) => {
                let timeout;
                return (...args) => {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => func.apply(this, args), wait);
                };
            };
            
            // Initialize features
            this.setupHoverCards();
            this.setupCustomTooltips();
            this.setupDynamicCorners();
            this.setupThemeAwareness();
            this.setupActivityBarAnimation();
            
            // Listen for theme changes
            this.setupThemeChangeListener();
        }
        
        setupHoverCards() {
            // Enhanced hover cards for tree items
            document.addEventListener('mouseover', this.debounce((e) => {
                const treeItem = e.target.closest('.monaco-list-row');
                if (treeItem && !treeItem.hasAttribute('data-hover-initialized')) {
                    treeItem.setAttribute('data-hover-initialized', 'true');
                    
                    treeItem.addEventListener('mouseenter', () => {
                        treeItem.style.setProperty('--hover-scale', '1.02');
                        treeItem.style.transition = 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
                    });
                    
                    treeItem.addEventListener('mouseleave', () => {
                        treeItem.style.setProperty('--hover-scale', '1');
                    });
                }
            }, 100));
        }
        
        setupCustomTooltips() {
            // Replace default tooltips with modern ones
            const originalTitle = Element.prototype.title;
            Object.defineProperty(Element.prototype, 'title', {
                set: function(value) {
                    if (value && value !== originalTitle) {
                        this.setAttribute('data-modern-tooltip', value);
                        this.removeAttribute('title');
                        
                        // Create custom tooltip on hover
                        this.addEventListener('mouseenter', function(e) {
                            if (this.hasAttribute('data-modern-tooltip')) {
                                const tooltip = document.createElement('div');
                                tooltip.className = 'modern-tooltip';
                                tooltip.textContent = this.getAttribute('data-modern-tooltip');
                                tooltip.style.cssText = `
                                    position: fixed;
                                    background: var(--vscode-editorWidget-background);
                                    color: var(--vscode-editorWidget-foreground);
                                    padding: 6px 12px;
                                    border-radius: 6px;
                                    font-size: 12px;
                                    z-index: 10000;
                                    pointer-events: none;
                                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                                    border: 1px solid var(--vscode-widget-border);
                                    max-width: 300px;
                                    white-space: nowrap;
                                    overflow: hidden;
                                    text-overflow: ellipsis;
                                `;
                                
                                document.body.appendChild(tooltip);
                                const rect = this.getBoundingClientRect();
                                tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
                                tooltip.style.top = `${rect.top - tooltip.offsetHeight - 5}px`;
                                
                                this._modernTooltip = tooltip;
                            }
                        });
                        
                        this.addEventListener('mouseleave', function() {
                            if (this._modernTooltip) {
                                this._modernTooltip.remove();
                                this._modernTooltip = null;
                            }
                        });
                    }
                    originalTitle = value;
                },
                get: function() {
                    return originalTitle;
                }
            });
        }
        
        setupDynamicCorners() {
            // Dynamic corner rounding based on element position
            const observer = new MutationObserver(this.debounce((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList') {
                        mutation.addedNodes.forEach((node) => {
                            if (node.nodeType === 1) { // Element node
                                if (node.classList && node.classList.contains('monaco-list-row')) {
                                    this.adjustRowCorners(node);
                                }
                            }
                        });
                    }
                });
            }, 50));
            
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
        
        adjustRowCorners(row) {
            const parent = row.parentElement;
            if (parent && parent.classList.contains('monaco-list')) {
                const rows = Array.from(parent.querySelectorAll('.monaco-list-row'));
                const index = rows.indexOf(row);
                
                if (index === 0) {
                    row.style.borderTopLeftRadius = '8px';
                    row.style.borderTopRightRadius = '8px';
                }
                
                if (index === rows.length - 1) {
                    row.style.borderBottomLeftRadius = '8px';
                    row.style.borderBottomRightRadius = '8px';
                }
            }
        }
        
        setupThemeAwareness() {
            // Detect system theme changes
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', (e) => {
                this.notifyThemeChange(e.matches ? 'dark' : 'light');
            });
        }
        
        notifyThemeChange(theme) {
            // Dispatch event for CSS to react to system theme changes
            document.dispatchEvent(new CustomEvent('vscode-theme-change', {
                detail: { theme }
            }));
        }
        
        setupActivityBarAnimation() {
            // Smooth activity indicator animation
            const activityBar = document.querySelector('.activitybar');
            if (activityBar) {
                let lastActive = null;
                
                const observer = new MutationObserver((mutations) => {
                    mutations.forEach((mutation) => {
                        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                            const activeItem = activityBar.querySelector('.action-item.checked');
                            if (activeItem && activeItem !== lastActive) {
                                if (lastActive) {
                                    lastActive.style.opacity = '0.7';
                                    setTimeout(() => {
                                        lastActive.style.transition = 'opacity 0.3s ease';
                                        lastActive.style.opacity = '1';
                                    }, 50);
                                }
                                lastActive = activeItem;
                            }
                        }
                    });
                });
                
                observer.observe(activityBar, {
                    attributes: true,
                    subtree: true,
                    attributeFilter: ['class']
                });
            }
        }
        
        setupThemeChangeListener() {
            // Listen for VS Code theme changes
            ipcRenderer.on('vscode:themeChange', (event, theme) => {
                document.body.setAttribute('data-vscode-theme', theme);
                this.applyThemeSpecificStyles(theme);
            });
        }
        
        applyThemeSpecificStyles(theme) {
            // Apply theme-specific adjustments
            const isDark = theme === 'dark' || theme.includes('dark');
            document.documentElement.style.setProperty(
                '--modern-shadow-color',
                isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.1)'
            );
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            new ModernVSCodeTheme();
        });
    } else {
        new ModernVSCodeTheme();
    }
})();