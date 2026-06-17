# Architectural and Clean Code Audit

This document reviews the health website's front-end architecture, modular JavaScript files, and styling system. It addresses three critical clean-code questions:
1. **Does this component have too many responsibilities?**
2. **Is the state redundant?**
3. **Will anyone understand this logic two months from now?**

---

## 1. Component Responsibilities

### `js/common.js`
*   **Responsibilities**: Handles mobile navigation header interactivity (hamburger menu toggling, accessibility roles, and click-away close handlers) and global bookmark synchronization for static files.
*   **Assessment**: 
    *   *Too many?* No. It acts as the shared utility bootstrap. For a small website, grouping these two global DOM initializers together is standard practice.
    *   *Refactoring recommendation*: If the app grows to include user authentication, session-based UI state should be separated into a distinct `auth.js` or `session.js`.

### `js/categories.js`
*   **Responsibilities**: Manages DOM queries, handles category selection buttons, performs search input event listening (with a debounce delay), manages UI loading states (rendering animated skeletons), renders the filtered list of articles, and delegates bookmark clicks.
*   **Assessment**:
    *   *Too many?* It borders on a "God Object" for the search page. It mixes **rendering logic** (generating HTML strings) with **business logic** (filtering the array).
    *   *Refactoring recommendation*: Extract the rendering function `renderArticles(list)` into a separate view module. Let `categories.js` focus purely on event handling and data-filtering, passing the filtered array to the view layer.

### `js/favorites.js`
*   **Responsibilities**: Retrieves favorite article IDs from `localStorage`, matches them with `articles-data.js`, dynamically displays them, handles bookmark removal, and renders smooth slide-out CSS transitions.
*   **Assessment**:
    *   *Too many?* No. This is a highly cohesive module with a single focus: managing the bookmarked articles viewport.

### `js/tools.js`
*   **Responsibilities**: Orchestrates two distinct forms: the BMI calculator and the Calorie requirement calculator (Mifflin-St Jeor formula).
*   **Assessment**:
    *   *Too many?* Yes. It binds two completely separate health calculations under one initialization lifecycle.
    *   *Refactoring recommendation*: Separate these into two files: `js/bmi.js` and `js/calorie.js`. This makes testing individual formulas easier and prevents a crash in one form from breaking the entire page.

---

## 2. State Redundancy

*   **Articles Data**: Stored once in `js/articles-data.js` as a read-only list. Zero redundancy.
*   **Bookmarks/Favorites**: Persisted inside `localStorage` using a single array of string IDs under the key `health_favorites`.
    *   *Assessment*: No redundancy. When a user bookmarks an item, it changes the ID array in `localStorage` and triggers a rerender. We avoid storing duplicate article objects.
*   **Search and Category State**:
    *   *Assessment*: Minimal and reactive. The filters `activeCategory` and `searchQuery` are only held in memory during the session. The UI recalculates the active subset on demand (pull model) rather than caching intermediate filtered subsets (which could become stale).

---

## 3. Maintainability (The "Two Months From Now" Test)

*   **Self-Documentation**: The code uses clear, explicit variable names (e.g. `bmiWeightInput`, `calorieActivitySelect`, `filteredArticles`) rather than abbreviations (like `w`, `h`, `act`).
*   **Code Design Patterns**:
    *   The JSDOM-safe initialization pattern (`document.readyState === 'loading'`) ensures standard execution across mock test environments and production browsers.
    *   Debouncing input prevents typing lag, and using CSS transitions rather than complex JS animations makes styling changes easy via `styles.css`.
*   **Verdict**: Anyone with basic knowledge of vanilla JS and DOM manipulation will understand this codebase in two months. The file boundaries match the HTML page boundaries, making it intuitive to locate bugs.
