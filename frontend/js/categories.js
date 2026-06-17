/**
 * HealthHub - Categories page logic
 * Manages search, filtering, skeleton loaders, and empty state rendering.
 */
function initCategories() {
    if (window._categoriesInitialized) return;
    window._categoriesInitialized = true;

    // DOM Elements
    const searchInput = document.getElementById('search-input');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const articlesContainer = document.getElementById('articles-container');

    if (!articlesContainer) {
        console.error("Articles container '#articles-container' not found.");
        return;
    }

    // State Variables
    let activeCategory = 'All';
    let searchQuery = '';
    let filterTimeout = null;

    // 1. Initial Render
    // Show skeletons first, then render articles after initial 300ms delay to demo skeletons
    handleFilterChange();

    // 2. Event Listeners for Category Filters
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state in UI
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update category state
            activeCategory = btn.getAttribute('data-category') || 'All';

            // Trigger reload with skeleton
            handleFilterChange();
        });
    });

    // 3. Event Listener for Search Input (with Debounce)
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            handleFilterChange();
        });
    }

    // 4. Bookmark Toggle Delegation (Enables seamless Milestone 4 integration)
    articlesContainer.addEventListener('click', (e) => {
        const bookmarkBtn = e.target.closest('.bookmark-btn');
        if (bookmarkBtn) {
            const articleId = bookmarkBtn.getAttribute('data-id');
            toggleBookmark(articleId, bookmarkBtn);
        }
    });

    /**
     * Debounces and manages the search/filter event lifecycle:
     * - Clears previous timers
     * - Renders skeleton animation immediately
     * - Schedules the actual article filtering and rendering after 300ms
     */
    function handleFilterChange() {
        if (filterTimeout) {
            clearTimeout(filterTimeout);
        }

        // Render loading skeletons immediately
        renderSkeletons();

        // Simulate network/db latency of 300ms to showcase skeleton shimmer
        filterTimeout = setTimeout(() => {
            renderArticles();
        }, 300);
    }

    /**
     * Renders shimmering skeleton cards in the articles container
     */
    function renderSkeletons() {
        const skeletonHtml = `
            <div class="glass-card article-card skeleton-card">
                <div class="skeleton skeleton-image"></div>
                <div class="skeleton skeleton-title"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>
            </div>
        `;
        // Render 3 skeleton cards to match desktop grid layout
        articlesContainer.innerHTML = skeletonHtml.repeat(3);
    }

    /**
     * Filters the articles based on category and query, then renders them to the DOM.
     * If no articles match, renders an empty/error state.
     */
    function renderArticles() {
        // Read current favorites to determine bookmark button active state
        let favorites = [];
        try {
            const stored = localStorage.getItem('health_favorites');
            const parsed = stored ? JSON.parse(stored) : [];
            favorites = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.error('Error loading bookmarks', e);
        }

        const query = searchQuery.trim().toLowerCase();

        // Filter articlesData (from articles-data.js)
        const filteredArticles = articlesData.filter(article => {
            // Category check
            const matchesCategory = activeCategory === 'All' || article.category === activeCategory;

            // Search query check (title, content, author, or summary)
            const matchesSearch = !query || 
                article.title.toLowerCase().includes(query) ||
                article.content.toLowerCase().includes(query) ||
                article.author.toLowerCase().includes(query) ||
                article.summary.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });

        // Clear container
        articlesContainer.innerHTML = '';

        // Handle Empty/Error State
        if (filteredArticles.length === 0) {
            articlesContainer.innerHTML = `
                <div class="empty-state glass-card" style="grid-column: 1 / -1; text-align: center; padding: var(--spacing-xl); width: 100%;">
                    <div style="font-size: 3rem; margin-bottom: var(--spacing-md); filter: drop-shadow(0 0 10px rgba(13, 148, 136, 0.3));">🔍</div>
                    <h3 style="font-size: 1.5rem; margin-bottom: var(--spacing-sm); color: var(--text-main);">No Articles Found</h3>
                    <p style="color: var(--text-secondary); max-width: 500px; margin: 0 auto; line-height: 1.6;">
                        We couldn't find any articles matching "<strong>${escapeHtml(searchQuery)}</strong>" in the <strong>${escapeHtml(activeCategory)}</strong> category. Please check your spelling or try selecting a different filter.
                    </p>
                    <button id="reset-filters-btn" class="btn btn-primary" style="margin-top: var(--spacing-md);">Reset Filters</button>
                </div>
            `;
            
            const resetBtn = document.getElementById('reset-filters-btn');
            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    if (searchInput) {
                        searchInput.value = '';
                    }
                    searchQuery = '';
                    categoryBtns.forEach(btn => {
                        if (btn.getAttribute('data-category') === 'All') {
                            btn.classList.add('active');
                        } else {
                            btn.classList.remove('active');
                        }
                    });
                    activeCategory = 'All';
                    handleFilterChange();
                });
            }
            return;
        }

        // Render Filtered Articles
        filteredArticles.forEach(article => {
            const isFav = favorites.includes(String(article.id));
            const card = document.createElement('article');
            card.className = 'glass-card article-card';
            card.setAttribute('data-id', article.id);

            card.innerHTML = `
                <div class="article-category">${escapeHtml(article.category)}</div>
                <h3>${escapeHtml(article.title)}</h3>
                <p class="article-summary">${escapeHtml(article.summary)}</p>
                <div class="article-footer">
                    <span class="read-time">${escapeHtml(article.readTime)} • By ${escapeHtml(article.author)}</span>
                    <button class="bookmark-btn ${isFav ? 'active' : ''}" aria-label="Bookmark article" data-id="${article.id}">
                        <svg viewBox="0 0 24 24" width="18" height="18">
                            <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                        </svg>
                    </button>
                </div>
            `;
            articlesContainer.appendChild(card);
        });
    }

    /**
     * Toggles bookmark state for an article in localStorage
     */
    function toggleBookmark(id, buttonEl) {
        let favorites = [];
        try {
            const stored = localStorage.getItem('health_favorites');
            const parsed = stored ? JSON.parse(stored) : [];
            favorites = Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.error('Error loading favorites', e);
        }

        const idStr = String(id);
        if (favorites.includes(idStr)) {
            favorites = favorites.filter(favId => favId !== idStr);
            buttonEl.classList.remove('active');
        } else {
            favorites.push(idStr);
            buttonEl.classList.add('active');
        }

        try {
            localStorage.setItem('health_favorites', JSON.stringify(favorites));
        } catch (e) {
            console.error('Error saving favorites', e);
        }
    }

    /**
     * Utility to prevent XSS when inserting dynamic text into HTML
     */
    function escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
}

// JSDOM-safe initialization pattern
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCategories);
} else {
    initCategories();
}
