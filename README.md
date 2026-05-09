# Harshil Srivastav — Cinematic Portfolio
### React + Framer Motion · Buffalo-Check Color DNA

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

---

## Drop Your Assets Here

| File | What it is |
|------|------------|
| `public/assets/images/harshil-photo.png` | Your profile photo (portrait, 4:5 ratio works best) |
| `public/assets/images/harshil-logo.png` | Custom logo (optional — CSS logo is the default) |
| `public/assets/audio/intro-music.mp3` | Intro music (~5–8 sec, loops). Fades out automatically. |
| `public/assets/video/intro-bg.mp4` | Optional background video for intro |

---

## Edit Content

All content lives in one file:

```
src/data/portfolioData.js
```

Change anything there — skills, experience, projects, socials, stats — and the entire site updates instantly.

---

## Project Structure

```
harshil-portfolio-react/
├── public/
│   ├── assets/
│   │   ├── images/          ← Drop harshil-photo.png here
│   │   ├── audio/           ← Drop intro-music.mp3 here
│   │   └── video/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Cursor.jsx        ← Custom dual-layer cursor
│   │   ├── Intro.jsx         ← Cinematic intro screen
│   │   ├── Intro.module.css
│   │   ├── Navbar.jsx        ← Sticky nav with active tracking
│   │   ├── Navbar.module.css
│   │   ├── Hero.jsx          ← Parallax hero with buffalo-check grid
│   │   ├── Hero.module.css
│   │   ├── About.jsx         ← Cinematic photo + text
│   │   ├── About.module.css
│   │   ├── Reveal.jsx        ← Scroll-triggered animation wrapper
│   │   ├── Sections.jsx      ← Skills, Experience, Projects, Leadership,
│   │   │                        Achievements, Quote, Social, Contact, Footer
│   │   └── Sections.module.css
│   ├── data/
│   │   └── portfolioData.js  ← ALL CONTENT LIVES HERE
│   ├── hooks/
│   │   └── index.js          ← useReveal, useCursor
│   ├── App.jsx               ← Root — orchestrates intro + site
│   ├── index.css             ← Global design system + CSS variables
│   └── main.jsx              ← ReactDOM entry point
├── index.html
├── vite.config.js
└── package.json
```

---

## Color Palette (Shirt DNA)

```css
--red:         #CC2200   /* Electric red — dominant */
--red-bright:  #E03010   /* Hover states, accents */
--red-dark:    #A81A00   /* Borders, subtle elements */
--red-deep:    #7A1000   /* Deep shadows */
--red-shadow:  #3D0800   /* Quote section bg */
--black:       #080604   /* True warm black */
--char:        #100E0B   /* Card surfaces */
--surf:        #181512   /* Hover surfaces */
--gold:        #D4A847   /* Spotlight warmth */
```

---

## Easter Eggs

| Trigger | What happens |
|---------|-------------|
| Konami code `↑↑↓↓←→←→BA` | Floating quote toast appears |
| Switch browser tab | Title changes to "Come back. The stage is still warm." |
| Hover over footer quote | Tooltip: "That makes two of us." |
| Hover over hero stats | Dry-humor tooltips reveal |
| Hover over "Rust" skill | Tooltip: "Yes, actual Rust." |
| Hover over "Chaos Management" | Tooltip: "The actual job." |

---

## Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, GitHub Pages
```

**One-click Vercel deploy:**
```bash
npx vercel
```

---

## Customization Tips

- **Change intro duration:** Edit the `setTimeout` in `Intro.jsx` (default: 5000ms)
- **Disable intro:** In `App.jsx`, set `showIntro` initial state to `false`
- **Add a section:** Add data to `portfolioData.js`, create component in `Sections.jsx`, add CSS to `Sections.module.css`, import in `App.jsx`
- **Change accent color:** Edit `--red` in `src/index.css` — everything follows

---

*Built with intention, not just code.*
