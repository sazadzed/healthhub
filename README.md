# HealthHub 🏥

A health encyclopedia and interactive tools web app built with pure HTML, CSS, and vanilla JavaScript.

## Features

- 📚 **Encyclopedia** — Browse evidence-based health articles across Nutrition, Fitness, Mental Health, and General categories
- ⭐ **Favorites** — Bookmark articles locally (saved in your browser via `localStorage`)
- 🧮 **Health Tools** — Interactive calculators (BMI, calories, etc.)
- 🌙 **Dark/Light Mode** — Theme preference saved across sessions
- 📱 **Responsive Design** — Works on desktop and mobile

## Project Structure

```
Heath/
├── frontend/           # The web app (open index.html to run)
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── articles-data.js   # Encyclopedia article content
│   │   ├── categories.js      # Categories page logic
│   │   ├── common.js          # Shared utilities (nav, theme, bookmarks)
│   │   ├── favorites.js       # Favorites page logic
│   │   └── tools.js           # Health calculators logic
│   ├── index.html
│   ├── categories.html
│   ├── favorites.html
│   └── tools.html
└── docs/               # Project planning & architecture notes
```

## Getting Started

No build step needed — this is a pure static frontend.

1. Clone the repo
2. Open `frontend/index.html` in your browser
3. That's it!

## Hosting

You can host this for free on:
- **GitHub Pages** — point it to the `frontend/` folder
- **Netlify** — drag and drop the `frontend/` folder
- **Vercel** — deploy the `frontend/` folder as a static site

## Tech Stack

- HTML5
- Vanilla CSS (custom properties, glassmorphism, dark mode)
- Vanilla JavaScript (ES5/ES6, no frameworks)
- `localStorage` for client-side persistence

## Disclaimer

All health information is for educational purposes only. Always consult a qualified healthcare professional for medical advice.
