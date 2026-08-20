(() => {
    'use strict';

    const THEME_STORAGE_KEY = 'dp-portfolio-theme';
    const root = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');

    const getStoredTheme = () => {
        try {
            const stored = localStorage.getItem(THEME_STORAGE_KEY);
            if (stored === 'dark' || stored === 'light') {
                return stored;
            }
        } catch (e) {
        }
        return null;
    };

    const getSystemTheme = () => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }
        return 'dark';
    };

    const getInitialTheme = () => {
        return getStoredTheme() || getSystemTheme();
    };

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        const bgPrimary = getComputedStyle(root).getPropertyValue('--bg-primary').trim();
        
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', bgPrimary || '#0F172A');
        }
    };

    const saveTheme = (theme) => {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (e) {
        }
    };

    const toggleTheme = () => {
        const currentTheme = root.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        saveTheme(newTheme);
        
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        
        if (themeToggleBtn) {
            themeToggleBtn.animate(
                [
                    { transform: 'scale(1) rotate(0deg)' },
                    { transform: 'scale(1.15) rotate(180deg)' },
                    { transform: 'scale(1) rotate(360deg)' }
                ],
                {
                    duration: 500,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
                }
            );
        }
    };

    const initTheme = () => {
        const initialTheme = getInitialTheme();
        applyTheme(initialTheme);
        saveTheme(initialTheme);

        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', toggleTheme);
            themeToggleBtn.setAttribute(
                'aria-label',
                initialTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            );
        }

        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                const theme = root.getAttribute('data-theme');
                themeToggleBtn.setAttribute(
                    'aria-label',
                    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
                );
            });
        }

        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            const handleSystemChange = (e) => {
                if (!getStoredTheme()) {
                    applyTheme(e.matches ? 'dark' : 'light');
                }
            };
            
            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener('change', handleSystemChange);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(handleSystemChange);
            }
        }

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 't') {
                e.preventDefault();
                toggleTheme();
            }
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }

    window.ThemeManager = {
        getTheme: () => root.getAttribute('data-theme'),
        setTheme: (theme) => {
            if (theme === 'dark' || theme === 'light') {
                applyTheme(theme);
                saveTheme(theme);
            }
        },
        toggle: toggleTheme
    };
})();
