/* 
    Theme Manager 
    Handles switching between light and dark modes
*/

const THEME_KEY = 'portfolio-theme';
const THEMES = {
    LIGHT: 'light',
    DARK: 'dark'
};

class ThemeManager {
    constructor() {
        this.themeToggle = document.querySelector('#themeToggle') || document.querySelector('.theme-toggle');
        if (this.themeToggle) {
            this.init();
        }
    }

    init() {
        this.loadTheme();
        this.setupEventListeners();
    }

    loadTheme() {
        try {
            const savedTheme = localStorage.getItem(THEME_KEY) || THEMES.DARK;
            this.setTheme(savedTheme, false);
        } catch (error) {
            this.setTheme(THEMES.DARK, false);
        }
    }

    setTheme(theme, saveToStorage = true) {
        if (!Object.values(THEMES).includes(theme)) return;

        const html = document.documentElement;
        html.setAttribute('data-theme', theme);
        
        // Update ARIA attributes
        if (this.themeToggle) {
            this.themeToggle.setAttribute('aria-pressed', theme === THEMES.LIGHT);
            this.themeToggle.setAttribute('aria-label', `Switch to ${theme === THEMES.LIGHT ? 'dark' : 'light'} mode`);
        }
        
        if (saveToStorage) {
            try {
                localStorage.setItem(THEME_KEY, theme);
            } catch (error) {
                // Ignore storage errors
            }
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || THEMES.DARK;
        const newTheme = currentTheme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
        this.setTheme(newTheme);
    }

    setupEventListeners() {
        if (!this.themeToggle) return;
        
        this.themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleTheme();
        });
        
        this.themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
        
        this.themeToggle.setAttribute('tabindex', '0');
        this.themeToggle.setAttribute('role', 'switch');
    }
}

export { ThemeManager };
