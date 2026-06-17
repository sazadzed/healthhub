/**
 * HealthHub - Common JS (Global logic, Hamburger menu, Theme toggle)
 * File: js/common.js
 */

function initCommon() {
    // 0. Theme toggle (sun/moon button) — must run before any other UI binding
    initTheme();

    // 1. Mobile Hamburger Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (event) => {
            if (navMenu.classList.contains('active') && !menuToggle.contains(event.target) && !navMenu.contains(event.target)) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu on ESC key press
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 2. Global Bookmark UI persistence for static pages (like index.html)
    syncBookmarkButtons();

    // Attach click handler for bookmark buttons on pages without dynamic containers
    const hasDynamicContainer = document.getElementById('articles-container') || document.getElementById('favorites-container');
    if (!hasDynamicContainer) {
        document.addEventListener('click', (e) => {
            const bookmarkBtn = e.target.closest('.bookmark-btn');
            if (bookmarkBtn) {
                const articleId = bookmarkBtn.getAttribute('data-id');
                if (articleId) {
                    toggleBookmarkCommon(articleId, bookmarkBtn);
                }
            }
        });
    }
}

/**
 * Reads the favorites array from localStorage, defensively falling back to an empty array
 */
function readFavoritesFromStorage() {
    try {
        const stored = localStorage.getItem('health_favorites');
        const parsed = stored ? JSON.parse(stored) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error('Error loading bookmarks from localStorage:', e);
        return [];
    }
}

/**
 * Writes the favorites array to localStorage
 */
function writeFavoritesToStorage(favorites) {
    try {
        localStorage.setItem('health_favorites', JSON.stringify(favorites));
    } catch (e) {
        console.error('Error saving favorites to localStorage:', e);
    }
}

/**
 * Synchronizes the visual active state of all bookmark buttons on the page with localStorage
 */
function syncBookmarkButtons() {
    const favorites = readFavoritesFromStorage();
    const bookmarkBtns = document.querySelectorAll('.bookmark-btn');
    bookmarkBtns.forEach(btn => {
        const articleId = btn.getAttribute('data-id');
        if (favorites.includes(String(articleId))) {
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
        } else {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        }
    });
}

/**
 * Toggles a bookmark ID in localStorage and updates the button active state
 */
function toggleBookmarkCommon(id, buttonEl) {
    const favorites = readFavoritesFromStorage();
    const idStr = String(id);
    let updated;

    if (favorites.includes(idStr)) {
        updated = favorites.filter(favId => favId !== idStr);
        buttonEl.classList.remove('active');
        buttonEl.setAttribute('aria-pressed', 'false');
    } else {
        updated = [...favorites, idStr];
        buttonEl.classList.add('active');
        buttonEl.setAttribute('aria-pressed', 'true');
    }

    writeFavoritesToStorage(updated);
}

// JSDOM-safe initialization pattern
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommon);
} else {
    initCommon();
}

/**
 * Theme management — read/write the active theme ("light" | "dark") and
 * bind the #theme-toggle button. The actual <html data-theme="..."> attribute
 * is set by an inline FOUC-prevention script in <head> on each page.
 */
function getStoredTheme() {
    try {
        const v = localStorage.getItem('health_theme');
        return v === 'light' || v === 'dark' ? v : null;
    } catch (e) {
        return null;
    }
}

function setStoredTheme(theme) {
    try {
        localStorage.setItem('health_theme', theme);
    } catch (e) {
        console.error('Error saving theme to localStorage:', e);
    }
}

function getCurrentTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    // Fall back to the user's system preference, then default to dark
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
    }
    return 'dark';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
        btn.setAttribute(
            'aria-label',
            theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
        );
    }
}

function initTheme() {
    // Adopt the inline-set attribute (FOUC script) or pick a sensible default
    const current = getCurrentTheme();
    document.documentElement.setAttribute('data-theme', current);

    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    applyTheme(current);

    btn.addEventListener('click', () => {
        const next = getCurrentTheme() === 'light' ? 'dark' : 'light';
        applyTheme(next);
        setStoredTheme(next);
    });
}
