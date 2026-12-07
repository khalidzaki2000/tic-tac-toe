# Tic-Tac-Toe (JavaScript / HTML / CSS)

A vanilla JavaScript Tic-Tac-Toe web application built from scratch for the Programmfabrik Frontend Developer assignment, featuring a winter/Christmas theme, an unbeatable Minimax AI, browser History API navigation, accessibility support, and multi-language internationalization (EN / DE).
**Live Demo:** [https://khalidzaki2000.github.io/tic-tac-toe/](https://khalidzaki2000.github.io/tic-tac-toe/)


## Assignment Requirements Checklist

- **Written from scratch (Zero External Libraries):** Built exclusively with vanilla HTML5, CSS3, and JavaScript (ES Modules). No third-party frameworks, libraries, or build tools are required.
- **Opponent Selection:** Players can choose between **Human vs. Computer** (with Easy, Medium, and Hard difficulty levels) and **Human vs. Human**.
- **Mozilla Firefox Compatibility:** Tested and built using standard Web APIs (ES Modules, Canvas, History API, CSS Grid/Flexbox) supported natively in Mozilla Firefox.
- **Working Browser Back Button:** Integrated with the Browser History API (`history.pushState`, `history.replaceState`, and `popstate`) so clicking Back/Forward navigates seamlessly through menu views and move-by-move game states.
- **Visuals, Accessibility & CSS:** Custom winter-themed UI with responsive layout, keyboard focus indicators, ARIA attributes, active/inactive setup controls, falling snow, animated wind stream, Canvas win fireworks, and an interactive walking/celebrating snowman mascot.
- **Libraries & Copyright Notes:** None used

- **Time Spent:** ~5.5 hours — 1h architecture & project setup, 2.5h game engine (Minimax AI) & Browser History API, 1.5h UI/CSS, accessibility & animations (AI-assisted), 0.5h Firefox testing & edge cases.

## Features

- **Game Modes & AI:**
  - **vs. Computer:** Choose from **Easy** (random moves), **Medium** (mixed strategy), or **Hard** (unbeatable Minimax algorithm).
  - **vs. Human:** Local two-player mode on the same device.
- **Browser Back/Forward Navigation:**
  - Every turn and view transition is recorded in session history.
  - Pending AI timers are cleanly cancelled on `popstate` to prevent ghost moves when navigating backward mid-turn.
- **Internationalization (i18n):**
  - Supports **English (`en`)**, **German (`de`)**, and `localStorage` persistence.
- **Animations & Responsive Design:**
  - Animated walking snowman with snow trail, random look-around/drop-and-fix behaviors, and a win celebration loop.
  - Canvas-based fireworks on human victories.
  - Scales cleanly across desktop, tablet, and mobile viewports.

## Architectural Decisions

- **Pure Game Logic (`js/game.js`):** Board updates return new immutable state objects without touching the DOM, making the engine predictable, easy to test, and directly serializable for `history.pushState`.
- **Grouped PvC History States (`js/main.js`):** In _vs. Computer_ mode, history is pushed only after the AI completes its move. This prevents the browser Back button from trapping the user on the computer's turn and returns them directly to their previous decision.
- **Render-Time i18n (`js/i18n.js`):** UI strings are resolved dynamically via `t()` during rendering rather than stored inside history state, ensuring language switches work seamlessly even when stepping backward or forward through past game states.

## Project Structure

```text
tic-tac-toe/
├── index.html          # Semantic HTML layout and view containers
├── css/
│   └── styles.css      # Theme, layout, responsive rules, and CSS animations
├── js/
│   ├── main.js         # App state, event delegation, and game flow
│   ├── game.js         # Pure game logic, win/draw detection
│   ├── ai.js           # Computer opponent (Easy, Medium, Minimax Hard)
│   ├── ui.js           # DOM rendering and celebration triggers
│   ├── history.js      # Browser History API wrapper (Back/Forward support)
│   ├── i18n.js         # Translation dictionary and language switcher
│   ├── snowman.js      # Walking & celebrating snowman animation loop
│   └── fireworks.js    # Canvas fireworks animation
└── README.md


# How to Run (Mozilla Firefox)

the project uses native JavaScript ES Modules :

1. **Navigate to the project folder** in your terminal:
```

cd tic-tac-toe

```

2. **Start a local server** using Node.js:
```

npx serve .

```

3. **Open in Mozilla Firefox:**
Navigate to `http://localhost:3000`
```
