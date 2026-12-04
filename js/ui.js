import { PLAYERS } from "./game.js";
import { launchFireworks } from "./fireworks.js";
import { celebrateSnowman, resetSnowmanCelebration } from "./snowman.js";
import { getLanguage, t } from "./i18n.js";

const menuView = document.getElementById("menu-view");
const gameView = document.getElementById("game-view");
const statusEl = document.getElementById("game-status");
const difficultySection = document.getElementById("difficulty-section");
const modeButtons = Array.from(
  document.querySelectorAll('[data-action="select-mode"]'),
);
const difficultyButtons = Array.from(
  document.querySelectorAll('[data-action="select-difficulty"]'),
);
const languageButtons = Array.from(
  document.querySelectorAll('[data-action="select-language"]'),
);
const cells = Array.from(document.querySelectorAll(".cell[data-index]"));

let celebratedThisGame = false;

function getStatusText(game, isAiThinking) {
  if (game.winner) {
    if (game.mode === "pvc" && game.winner === PLAYERS.O) {
      return t("game.status.computerWins");
    }
    return t("game.status.playerWins", { player: game.winner });
  }

  if (game.isDraw) {
    return t("game.status.draw");
  }

  if (isAiThinking) {
    return t("game.status.computerThinking");
  }

  return t("game.status.playerTurn", { player: game.currentPlayer });
}

export function render(appState) {
  languageButtons.forEach((btn) => {
    const isSelected = btn.dataset.language === getLanguage();
    btn.classList.toggle("btn--active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });

  const isMenu = appState.view === "menu";
  menuView.hidden = !isMenu;
  gameView.hidden = isMenu;

  if (isMenu) {
    celebratedThisGame = false;
    resetSnowmanCelebration();

    modeButtons.forEach((btn) => {
      const isSelected = btn.dataset.mode === appState.selectedMode;
      btn.classList.toggle("btn--active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    difficultyButtons.forEach((btn) => {
      const isSelected = btn.dataset.difficulty === appState.selectedDifficulty;
      btn.classList.toggle("btn--active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    difficultySection.hidden = appState.selectedMode !== "pvc";
    return;
  }

  const { game, isAiThinking } = appState;
  statusEl.textContent = getStatusText(game, isAiThinking);

  const humanWon =
    game.winner && !(game.mode === "pvc" && game.winner === PLAYERS.O);

  if (humanWon && !celebratedThisGame) {
    celebratedThisGame = true;
    launchFireworks();
    celebrateSnowman();
  } else if (!game.isGameOver) {
    celebratedThisGame = false;
    resetSnowmanCelebration();
  }

  const winSet = new Set(game.winningLine || []);

  cells.forEach((cell, index) => {
    const mark = game.board[index];
    const nextText = mark || "";

    if (cell.textContent !== nextText) {
      cell.textContent = nextText;
    }

    if (mark) {
      if (cell.dataset.mark !== mark) cell.dataset.mark = mark;
    } else {
      delete cell.dataset.mark;
    }

    cell.classList.toggle("cell--win", winSet.has(index));
    cell.disabled = Boolean(mark) || game.isGameOver || isAiThinking;
  });
}
