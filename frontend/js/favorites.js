/**
 * HealthHub - Favorites Page Logic
 * File: js/favorites.js
 * Implements dynamic favorites rendering and removal logic.
 */

function initFavorites() {
    if (window._favoritesInitialized) return;
    window._favoritesInitialized = true;

    const favoritesContainer = document.getElementById('favorites-container');

    if (!favoritesContainer) {
        // We're not on the favorites page
        return;
    }

    // Render favorites on load
    renderFavorites();

    // Event delegation for bookmark toggling/removal on favorites page
    favoritesContainer.addEventListener('click', (e) => {
        const bookmarkBtn = e.target.closest('.bookmark-btn');
        if (bookmarkBtn) {
            const articleId = bookmarkBtn.getAttribute('data-id');
            if (articleId) {
                removeFavorite(articleId, bookmarkBtn);
            }
        }
    });

    /**
     * Gets the list of favorite IDs from localStorage
     */
    function getFavorites() {
        try {
            const stored = localStorage.getItem('health_favorites');
            const parsed = stored ? JSON.parse(stored) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (e) {
            console.error('Error loading favorites from localStorage:', e);
            return [];
        }
    }

    /**
     * Renders bookmarked article cards or shows empty state if none are saved
     */
    function renderFavorites() {
        const favoriteIds = getFavorites();

        // Clear container (removing default spinner)
        favoritesContainer.innerHTML = '';

        if (favoriteIds.length === 0) {
            renderEmptyState();
            return;
        }

        // Filter articlesData (defined globally in js/articles-data.js)
        const favoriteArticles = typeof articlesData !== 'undefined'
            ? articlesData.filter(article => favoriteIds.includes(String(article.id)))
            : [];

        if (favoriteArticles.length === 0) {
            renderEmptyState();
            return;
        }

        // Render card elements
        favoriteArticles.forEach(article => {
            const card = document.createElement('article');
            card.className = 'glass-card article-card';
            card.setAttribute('data-id', article.id);

            card.innerHTML = `
                <div class="article-category">${escapeHtml(article.category)}</div>
                <h3>${escapeHtml(article.title)}</h3>
                <p class="article-summary">${escapeHtml(article.summary)}</p>
                <div class="article-footer">
                    <span class="read-time">${escapeHtml(article.readTime)} • By ${escapeHtml(article.author)}</span>
                    <button class="bookmark-btn active" aria-label="Remove from favorites" data-id="${article.id}">
                        <svg viewBox="0 0 24 24" width="18" height="18">
                            <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                        </svg>
                    </button>
                </div>
            `;
            favoritesContainer.appendChild(card);
        });
    }

    /**
     * Removes an article from favorites, animates the card out, and checks if empty state is needed
     */
    function removeFavorite(id, buttonEl) {
        let favorites = getFavorites();
        const idStr = String(id);
        favorites = favorites.filter(favId => favId !== idStr);

        try {
            localStorage.setItem('health_favorites', JSON.stringify(favorites));
        } catch (e) {
            console.error('Error saving updated favorites to localStorage:', e);
        }

        // Find parent card element and animate removal
        const card = buttonEl.closest('.article-card');
        if (card) {
            // Apply fade-out and scale-down transition
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
            
            setTimeout(() => {
                card.remove();
                
                // Check if all cards have been removed from container
                const remainingCards = favoritesContainer.querySelectorAll('.article-card');
                if (remainingCards.length === 0) {
                    renderEmptyState();
                }
            }, 250);
        }
    }

    /**
     * Renders the glassmorphic centered empty state card
     */
    function renderEmptyState() {
        favoritesContainer.innerHTML = `
            <div class="empty-state glass-card" style="grid-column: 1 / -1; text-align: center; padding: var(--spacing-xl); width: 100%;">
                <div style="font-size: 3rem; margin-bottom: var(--spacing-md); filter: drop-shadow(0 0 10px rgba(13, 148, 136, 0.3));">❤️</div>
                <h3 style="font-size: 1.5rem; margin-bottom: var(--spacing-sm); color: var(--text-main);">No Bookmarked Articles</h3>
                <p style="color: var(--text-secondary); max-width: 500px; margin: 0 auto; line-height: 1.6; margin-bottom: var(--spacing-md);">
                    You haven't bookmarked any articles yet. Explore the encyclopedia page to find and save your favorites.
                </p>
                <a href="categories.html" class="btn btn-primary" style="text-decoration: none;">Browse Articles</a>
            </div>
        `;
    }

    /**
     * Utility to prevent XSS injection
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
    document.addEventListener('DOMContentLoaded', initFavorites);
} else {
    initFavorites();
}
