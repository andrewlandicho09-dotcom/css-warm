# CSS CodeQuest (CSS Adventures)

An interactive, fantasy-themed web application for learning CSS through gamified battles, a free-form live sandbox, and structured W3Schools-mapped lessons.

## Features

- **Mode Selection Hub (`index.html`)**
  - Entry point for choosing between **Adventure**, **Practice**, and **Learn CSS** modes.
  - Displays player level, XP, completed lessons, and daily streak via `PlayerProgress`.
  - Optional **Continue with Google** authentication scaffold (`auth.js`).

- **Adventure / Story Mode (`adventure.html` & `game.html`)**
  - Zigzag level progression map (`adventure.html`) leading into the battle arena (`game.html`).
  - Players defeat enemies by solving CSS challenges, earning XP and progressing through stages.

- **Practice Sandbox (`practice.html`)**
  - Free-form HTML and CSS editor with live preview—no timer or enemies.

- **Structured Lessons (`learn.html` & `w3_lessons.js`)**
  - W3Schools-mapped CSS curriculum with reading material, interactive exercises, and lesson completion tracking.

- **Player Progression & Profile (`progress.js`)**
  - Tracks level, XP (`XP_TABLE`), daily streaks, wins/losses, and topic diagnostics in `localStorage` (`css_player_progress`).

## Project Structure

```text
css-bookworm-adventure/
├── index.html                  # Mode selection landing page
├── mode-select.css             # Landing, Adventure map, Practice & Learn shared styles
├── adventure.html              # Story Mode level map
├── game.html                   # Battle arena UI
├── game.js                     # Battle & challenge game logic
├── style.css                   # Battle arena styles
├── practice.html               # Free-form HTML/CSS sandbox
├── learn.html                  # Structured CSS lessons UI
├── w3_lessons.js               # W3Schools-mapped lesson data
├── progress.js                 # Player progression, XP, streaks & profile modal
├── auth.js                     # Firebase Google Sign-In scaffold
├── scratch/
│   └── build_w3_curriculum.js  # Curriculum builder script
└── assets/
    ├── background/             # Background artwork
    ├── enimies/                # Enemy and boss sprites
    └── main/                   # Main character artwork
```

## Getting Started

Because this is a static HTML/CSS/JS application, you can run it locally with any static file server or by opening `index.html` in a browser.

### Using a local static server (recommended)

```powershell
# Using Python
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Optional: Enable Google Sign-In

1. Create a project in the [Firebase Console](https://console.firebase.google.com).
2. Enable **Google** under **Authentication > Sign-in Method**.
3. Copy your Firebase web app config into `FIREBASE_CONFIG` inside `auth.js`.

> Without Firebase configured, all player progress is saved locally in the browser via `localStorage`.
