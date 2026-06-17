# Project: Medical Information Resource and Health Encyclopedia

## Architecture
This is a responsive, client-side web application built with vanilla HTML5, CSS3, and JavaScript (ES6).
Data persists client-side via `localStorage` for the bookmarking/favorites feature.
All pages share a unified stylesheet (`css/styles.css`) containing the design system (CSS variables, responsive resets, animations, utilities).

### Data Flow
1. **Articles**: Stored as a static JSON/JS array in `js/articles-data.js`. Read by Home page and Categories page.
2. **Search / Filter State**: Maintained dynamically in the DOM by `js/categories.js`.
3. **Favorites (localStorage)**: Read/written by `js/common.js`. Rendered dynamically on `favorites.html` by `js/favorites.js`.
4. **Health Tools**: Self-contained form validation and calculation logic in `js/tools.js`.

## Code Layout
```
C:\Users\KCCShopVN\.gemini\antigravity\scratch\health_website/
├── index.html               # Home Page (General info, featured articles)
├── categories.html          # Categories & search page
├── favorites.html           # Bookmarked articles list
├── tools.html               # Health Quiz / BMI & Calorie Calculator
├── css/
│   └── styles.css           # Premium glassmorphism design system & styles
├── js/
│   ├── common.js            # Shared logic (hamburger menu, localStorage helper)
│   ├── articles-data.js     # Array of at least 8 health articles
│   ├── categories.js        # Articles search & filter functionality
│   ├── favorites.js         # Favorites rendering & toggle logic
│   └── tools.js             # Calculator/Quiz logic & animations
├── architecture_audit.md    # Clean code & architectural audit report
├── verify_site.js           # Programmatic E2E verification script (Node.js)
├── package.json             # JSDOM / testing dependencies
└── .agents/                 # Coordination & metadata (restricted)
```

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|---|---|---|---|
| M1 | Setup & E2E Test Track | Initialize `package.json`, setup JSDOM dependencies, write verification script skeleton (`verify_site.js`) | None | DONE |
| M2 | HTML & Design System | Create all 4 HTML pages and `css/styles.css` with CSS variables, transitions, glassmorphism, responsive navigation | M1 | DONE |
| M3 | Search & Filtering | Implement `js/articles-data.js` and `js/categories.js` with search, category filters, skeletons, and empty state | M2 | DONE |
| M4 | Bookmarking/Favorites | Implement `js/favorites.js`, bookmark toggles, and client-side `localStorage` persistence | M3 | DONE |
| M5 | Interactive Health Tools | Implement `js/tools.js` with BMI and calorie calculator, input validation, animations, and immediate feedback | M2 | DONE |
| M6 | Architecture Audit | Complete architectural review and write `architecture_audit.md` | M3, M4, M5 | PLANNED |
| M7 | E2E Testing & Hardening | Programmatically verify all features, run challenger/auditor, address gaps | M1, M2, M3, M4, M5, M6 | PLANNED |

## Interface Contracts
- **Article Schema**:
  ```typescript
  interface Article {
    id: string;
    title: string;
    category: 'Nutrition' | 'Fitness' | 'Mental Health' | 'General';
    summary: string;
    content: string;
    readTime: string;
    author: string;
  }
  ```
- **Local Storage Key**: `health_favorites` (array of article IDs as strings).
- **Navigation Menu DOM IDs**:
  - Hamburger button: `#menu-toggle`
  - Navigation links list: `#nav-menu`
- **Dynamic Articles Container**: `#articles-container`
- **Search Input DOM ID**: `#search-input`
- **Category Filter Buttons Class**: `.category-btn`
- **Tool Form IDs**:
  - BMI Form: `#bmi-form`
  - Results Section: `#bmi-result-card`
