import { PLAYERS } from './game.js';
import { launchFireworks } from './fireworks.js';

const menuView = document.getElementById('menu-view');
const gameView = document.getElementById('game-view');
const statusEl = document.getElementById('game-status');
const cells = Array.from(document.querySelectorAll('.cell[data-index]'));

let celebratedThisGame = false;

function getStatusText(game, isAiThinking) {
  if (game.winner) {
    if (game.mode === 'pvc' && game.winner === PLAYERS.O) {
      return 'Computer wins!';
    }
    return `Player ${game.winner} wins!`;
  }

  if (game.isDraw) {
    return "It's a draw!";
  }

  if (isAiThinking) {
    return 'Computer is thinking...';
  }

  return `Player ${game.currentPlayer}'s turn`;
}

export function render(appState) {
  const isMenu = appState.view === 'menu';
  menuView.hidden = !isMenu;
  gameView.hidden = isMenu;

  if (isMenu) {
    celebratedThisGame = false;
    return;
  }

  const { game, isAiThinking } = appState;
  statusEl.textContent = getStatusText(game, isAiThinking);

  const humanWon =
    game.winner && !(game.mode === 'pvc' && game.winner === PLAYERS.O);

  if (humanWon && !celebratedThisGame) {
    celebratedThisGame = true;
    launchFireworks();
  } else if (!game.isGameOver) {
    celebratedThisGame = false;
  }

  const winSet = new Set(game.winningLine || []);

  cells.forEach((cell, index) => {
    const mark = game.board[index];
    const nextText = mark || '';

    if (cell.textContent !== nextText) {
      cell.textContent = nextText;
    }

    if (mark) {
      if (cell.dataset.mark !== mark) cell.dataset.mark = mark;
    } else {
      delete cell.dataset.mark;
    }

    cell.classList.toggle('cell--win', winSet.has(index));
    cell.disabled = Boolean(mark) || game.isGameOver || isAiThinking;
  });
}