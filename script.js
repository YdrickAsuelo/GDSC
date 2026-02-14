class ThemeManager {
    constructor() {
        this.themeKey = 'portfolio-theme';
        this.currentTheme = this.loadTheme();
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    /**
     * Load theme from localStorage
     * @returns {string} - 'light' or 'dark'
     */
    loadTheme() {
        const saved = localStorage.getItem(this.themeKey);
        if (saved) return saved;

        return window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
    }


    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        localStorage.setItem(this.themeKey, this.currentTheme);
    }

    /**
     * Apply theme to document
     * @param {string} theme - 'light' or 'dark'
     */
    applyTheme(theme) {
        const html = document.documentElement;
        const themeIcon = document.querySelector('.theme-icon');
        const themeLabel = document.querySelector('.theme-label');

        if (theme === 'dark') {
            html.setAttribute('data-theme', 'dark');
            if (themeIcon) themeIcon.textContent = '☀️';
            if (themeLabel) themeLabel.textContent = 'Light Mode';
        } else {
            html.removeAttribute('data-theme');
            if (themeIcon) themeIcon.textContent = '🌙';
            if (themeLabel) themeLabel.textContent = 'Dark Mode';
        }
    }

    /**
     * Set custom theme color
     * @param {string} primaryColor - hex color code
     * @param {string} secondaryColor - hex color code
     */
    setCustomColors(primaryColor, secondaryColor) {
        const root = document.documentElement;
        root.style.setProperty('--primary-color', primaryColor);
        root.style.setProperty('--secondary-color', secondaryColor);
    }
}

class TabManager {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-btn:not(.secret-btn)');
        this.tabContents = document.querySelectorAll('.tab-content');
        this.currentTab = 'about';
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const tabName = e.target.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });
    }

    /**
     * Switch to a specific tab
     * @param {string} tabName - name of the tab to switch to
     */
    switchTab(tabName) {
        // Remove active class from all buttons and contents
        this.tabButtons.forEach(btn => btn.classList.remove('active'));
        this.tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to selected button and content
        const activeButton = document.querySelector(
            `.tab-btn[data-tab="${tabName}"]`
        );
        const activeContent = document.querySelector(
            `.tab-content[data-tab="${tabName}"]`
        );

        if (activeButton) activeButton.classList.add('active');
        if (activeContent) activeContent.classList.add('active');

        this.currentTab = tabName;
    }

    /**
     * Get current active tab
     * @returns {string} - current tab name
     */
    getCurrentTab() {
        return this.currentTab;
    }
}

class EasterEgg {
    constructor(themeManager) {
        this.themeManager = themeManager;
        this.secretBtn = document.getElementById('secretBtn');
        this.modal = document.getElementById('easterEggModal');
        this.closeBtn = document.getElementById('closeModal');
        this.randomizeBtn = document.getElementById('randomizeBtn');
        this.clickCount = 0;
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        if (this.secretBtn) {
            this.secretBtn.addEventListener('click', () => this.triggerEasterEgg());
        }

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.closeModal());
        }

        if (this.randomizeBtn) {
            this.randomizeBtn.addEventListener('click', () => this.redirectToYouTube());
        }

        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) {
                    this.closeModal();
                }
            });
        }
    }

    triggerEasterEgg() {
        this.clickCount++;
        this.showModal();
    }

    showModal() {
        if (this.modal) {
            this.modal.classList.remove('hidden');
            const message = this.getRandomMessage();
            const messageEl = document.getElementById('easterEggMessage');
            if (messageEl) {
                messageEl.textContent = message;
            }
        }
    }

    closeModal() {
        if (this.modal) {
            this.modal.classList.add('hidden');
        }
    }

    /**
     * Get random fun message
     * @returns {string} - random message
     */
    getRandomMessage() {
        const messages = [
            '🎊 You found the secret! You must be curious!',
            '🚀 Keep exploring and building amazing things!',
            '💡 Innovation is just curiosity put to work!',
            '🎯 Every great developer was once a curious learner!',
            '⚡ Your future awaits. Keep coding!',
            `✨ You clicked ${this.clickCount} times. Keep going!`,
            '🌟 The secret? There\'s always more to discover!',
            '🔥 Loving the vibe? This is just the beginning!',
        ];

        return messages[Math.floor(Math.random() * messages.length)];
    }

    redirectToYouTube() {
        const youtubeLink = 'https://www.youtube.com/watch?v=Aq5WXmQQooo&list=RDAq5WXmQQooo&start_radio=1&pp=ygUJcmljayByb2xsoAcB';
        window.open(youtubeLink, '_blank');
        this.closeModal();
    }
}

class App {
    constructor() {
        this.themeManager = new ThemeManager();
        this.tabManager = new TabManager();
        this.easterEgg = new EasterEgg(this.themeManager);
    }

    init() {
        console.log('Portfolio app initialized successfully!');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
    app.init();
});