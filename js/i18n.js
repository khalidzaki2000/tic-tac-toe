export const translations = {
  en: {
    "app.title": "Tic-Tac-Toe",
    "menu.aria": "Game Setup",
    "menu.heading": "Game Setup",
    "menu.opponent": "Choose Opponent",
    "menu.mode.aria": "Game mode",
    "menu.mode.computer": "vs. Computer",
    "menu.mode.human": "vs. Human",
    "menu.difficulty": "Difficulty",
    "menu.difficulty.aria": "Computer difficulty",
    "difficulty.easy": "Easy",
    "difficulty.medium": "Medium",
    "difficulty.hard": "Hard",
    "game.start": "Start Game",
    "game.aria": "Game Board",
    "game.board.aria": "Tic-Tac-Toe Board",
    "game.cell": "Cell {number}",
    "game.restart": "Restart",
    "game.changeOpponent": "Change Opponent",
    "game.status.computerWins": "Computer wins!",
    "game.status.playerWins": "Player {player} wins!",
    "game.status.draw": "It's a draw!",
    "game.status.computerThinking": "Computer is thinking...",
    "game.status.playerTurn": "Player {player}'s turn",
    "language.switcher.aria": "Choose language",
    "language.selectEnglish.aria": "Switch language to English",
    "language.selectGerman.aria": "Switch language to German",
    "noscript.warning": "Please enable JavaScript to play Tic-Tac-Toe.",
  },
  de: {
    "app.title": "Tic-Tac-Toe",
    "menu.aria": "Spiel einrichten",
    "menu.heading": "Spiel einrichten",
    "menu.opponent": "Gegner ausw\u00e4hlen",
    "menu.mode.aria": "Spielmodus",
    "menu.mode.computer": "gegen Computer",
    "menu.mode.human": "gegen Mensch",
    "menu.difficulty": "Schwierigkeit",
    "menu.difficulty.aria": "Schwierigkeitsgrad des Computers",
    "difficulty.easy": "Einfach",
    "difficulty.medium": "Mittel",
    "difficulty.hard": "Schwer",
    "game.start": "Spiel starten",
    "game.aria": "Spielbrett",
    "game.board.aria": "Tic-Tac-Toe-Spielbrett",
    "game.cell": "Feld {number}",
    "game.restart": "Neu starten",
    "game.changeOpponent": "Gegner wechseln",
    "game.status.computerWins": "Der Computer gewinnt!",
    "game.status.playerWins": "Spieler {player} gewinnt!",
    "game.status.draw": "Unentschieden!",
    "game.status.computerThinking": "Der Computer denkt nach...",
    "game.status.playerTurn": "Spieler {player} ist am Zug",
    "language.switcher.aria": "Sprache ausw\u00e4hlen",
    "language.selectEnglish.aria": "Sprache auf Englisch umstellen",
    "language.selectGerman.aria": "Sprache auf Deutsch umstellen",
    "noscript.warning":
      "Bitte aktiviere JavaScript, um Tic-Tac-Toe zu spielen.",
  },
};

const supportedLanguages = Object.keys(translations);
const storedLanguage = localStorage.getItem("lang");
let currentLanguage = supportedLanguages.includes(storedLanguage)
  ? storedLanguage
  : "en";

export function t(key, params = {}) {
  const template =
    translations[currentLanguage][key] ?? translations.en[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (placeholder, name) =>
    Object.prototype.hasOwnProperty.call(params, name)
      ? String(params[name])
      : placeholder,
  );
}

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(lang) {
  if (!supportedLanguages.includes(lang)) {
    throw new RangeError(`Unsupported language: ${lang}`);
  }

  localStorage.setItem("lang", lang);
  currentLanguage = lang;
  applyTranslations();
}

export function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const params = element.dataset.i18nCellNumber
      ? { number: element.dataset.i18nCellNumber }
      : {};
    element.setAttribute("aria-label", t(element.dataset.i18nAria, params));
  });
}
