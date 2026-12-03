import { PLAYERS } from "./game.js";
import { launchFireworks } from "./fireworks.js";
import { celebrateSnowman, resetSnowmanCelebration } from "./snowman.js";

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
const cells = Array.from(document.querySelectorAll(".cell[data-index]"));

let celebratedThisGame = false;

function getStatusText(game, isAiThinking) {
  if (game.winner) {
    if (game.mode === "pvc" && game.winner === PLAYERS.O) {
      return "Computer wins!";
    }
    return `Player ${game.winner} wins!`;
  }

  if (game.isDraw) {
    return "It's a draw!";
  }

  if (isAiThinking) {
    return "Computer is thinking...";
  }

  return `Player ${game.currentPlayer}'s turn`;
}

export function render(appState) {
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
