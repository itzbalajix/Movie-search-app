# 🎬 CineSearch — Movie Search App

A cinematic, production-grade movie search app built with **HTML**, **Tailwind CSS (CDN)**, and **Vanilla JavaScript**, powered by the **OMDb API**.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

---

## 🏆 Lighthouse Scores

| Category | Score | Status |
|----------|-------|--------|
| ⚡ Performance | 99 / 100 | 🟢 Excellent |
| ♿ Accessibility | 91 / 100 | 🟢 Good |
| ✅ Best Practices | 100 / 100 | 🟢 Perfect |
| 🔍 SEO | 90 / 100 | 🟢 Good |

> Tested with [Google Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) via Chrome DevTools.

---

## 📸 Preview

> Search any movie → browse cards → click for full details → save favourites

---
### Home Page
<img width="100%" alt="CineSearch Home" src="https://your-image-link-1.png" />

### Movie Details Modal
<img width="100%" alt="Movie Details Modal" src="https://your-image-link-2.png" />

### Favorites & Dark Mode
<img width="100%" alt="Favorites and Dark Mode" src="https://your-image-link-3.png" />

---

## 🌐 Live Demo

🚀 Deployed on Vercel:

👉 https://your-vercel-link.vercel.app

## ✨ Features

### Core
- 🔍 **Search bar** with Enter key support
- 🎬 **Movie cards** — poster, title, year, type badge
- ⚡ **Async/await** API calls with `fetch()`
- 📱 **Fully responsive** grid (2 → 5 columns)

### Intermediate
- ⏳ **Loading spinner** while fetching
- ⚠️ **Graceful error handling** — "Movie not found", API limit errors, network errors
- 🎭 **Detail modal** — plot, IMDb rating (with stars), Rotten Tomatoes, Metacritic, director, actors, box office, awards

### Advanced
- 📄 **Pagination** — smart page numbers with `…` ellipsis
- ❤️ **Favourites** — persisted to `localStorage` with counter badge
- 🌙 **Dark / Light mode** toggle, preference saved to `localStorage`
- 🎞 **Type filter** — Movies / Series / Episodes / All

### Bonus UI
- ✨ Film grain overlay for a cinematic feel
- 🔤 Bebas Neue display font + DM Sans body font
- 🚀 Staggered fade-up animations on card entry
- 🖱 Hover scale + gold glow effect on cards
- ⚡ Quick-search chips on the welcome screen
- 🔗 IMDb external link inside the detail modal

---

## 📁 Folder Structure

```
movie-search-app/
├── index.html           # Markup + Tailwind CDN
├── tailwind.config.js   # Tailwind theme — custom colors, fonts, animations
├── style.css            # Custom CSS — scrollbar, animations, dark mode vars
├── config.js            # OMDb API key (git-ignored)
├── config.example.js    # Template for API key setup
├── script.js            # All app logic (modular functions)
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/movie-search-app.git
cd movie-search-app
```

### 2. Set up your API key

```bash
cp config.example.js config.js
```

Then open `config.js` and paste your key:

```js
const CONFIG = {
  API_KEY: 'YOUR_API_KEY_HERE',   // ← paste here
  BASE_URL: 'https://www.omdbapi.com/',
  RESULTS_PER_PAGE: 10,
};
```

> Get a free key at 👉 [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)

### 3. Open in browser

No build step needed — just open `index.html` directly:

```bash
# Option A — double-click index.html in your file explorer

# Option B — local server with Python
python -m http.server 8080

# Option C — local server with Node
npx serve .
```

Then visit `http://localhost:8080`.

---

## 🏗 JavaScript Architecture

All logic lives in `script.js`, split into clean modules:

| Module | Responsibility |
|--------|---------------|
| `CONFIG` | Loaded from `config.js` — API key, base URL, page size |
| `state` | Query, current page, type filter, dark mode flag |
| `api` | `search(query, type, page)` and `getDetails(imdbID)` |
| `favorites` | `localStorage` CRUD + badge counter updates |
| `ui` | Card/modal/pagination rendering, section visibility |
| Events | Delegated listeners for clicks, keyboard, dark mode |

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-gold` | `#E8B84B` | Accents, hover states, badges |
| `--color-dark` | `#0A0A0F` | Page background |
| `--color-card` | `#12121A` | Card / modal background |
| `--color-border` | `#1E1E2E` | Borders, dividers |
| Light bg | `#F0EBE0` | Body background in light mode |

**Fonts:** `Bebas Neue` (headings) + `DM Sans` (body) via Google Fonts

CSS variables are defined in `:root` inside `style.css` and mirrored in `tailwind.config.js` so both custom CSS and Tailwind utility classes stay in sync.

---

## 📝 OMDb API Reference

| Parameter | Example | Purpose |
|-----------|---------|---------|
| `s` | `s=Inception` | Search by title |
| `i` | `i=tt1375666` | Fetch by IMDb ID |
| `type` | `type=movie` | Filter: movie / series / episode |
| `page` | `page=2` | Pagination (10 results per page) |
| `plot` | `plot=full` | Full plot in detail response |

Full docs → [omdbapi.com](https://www.omdbapi.com/)

---

## 🔧 Customization

| What | Where |
|------|-------|
| API key | `config.js` → `CONFIG.API_KEY` |
| Brand colors | `style.css` → `:root` variables |
| Tailwind classes | `tailwind.config.js` → `theme.extend.colors` |
| Animations | `style.css` → `@keyframes` + `tailwind.config.js` → `keyframes` |
| Quick search chips | `index.html` → `.quick-search` buttons |

---

## 🔒 Environment & Security

- `config.js` is **git-ignored** — your API key stays private
- `config.example.js` is committed so collaborators know the required shape
- No backend, no build step — fully client-side

---

## 📄 License

MIT — free to use, modify, and distribute.

---

<p align="center">Built with ❤️ and 🎬 by CineSearch</p>
