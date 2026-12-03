import { createGameState, makeMove, PLAYERS } from "./game.js";
import { getComputerMove } from "./ai.js";
import { render } from "./ui.js";
import {
  initHistory,
  pushHistoryState,
  replaceHistoryState,
} from "./history.js";

const AI_DELAY_MS = 300;
const appRoot = document.getElementById("app");

let appState = createMenuState();
let aiTimerId = null;

function createMenuState() {
  return {
    view: "menu",
    game: createGameState("pvp", "hard"),
    isAiThinking: false,
  };
}

function cloneState(state) {
  return {
    view: state.view,
    isAiThinking: false,
    game: {
      ...state.game,
      board: [...state.game.board],
      winningLine: state.game.winningLine ? [...state.game.winningLine] : null,
    },
  };
}

function cancelPendingAiMove() {
  if (aiTimerId !== null) {
    clearTimeout(aiTimerId);
    aiTimerId = null;
  }
  appState.isAiThinking = false;
}

function updateAndRender(nextState, { pushHistory = true } = {}) {
  appState = nextState;
  render(appState);

  if (pushHistory) {
    pushHistoryState(cloneState(appState));
  }
}

function startGame(mode, difficulty = "hard") {
  cancelPendingAiMove();
  updateAndRender({
    view: "game",
    game: createGameState(mode, difficulty),
    isAiThinking: false,
  });
}

function restartGame() {
  cancelPendingAiMove();
  updateAndRender({
    view: "game",
    game: createGameState(appState.game.mode, appState.game.difficulty),
    isAiThinking: false,
  });
}

function goToMenu() {
  cancelPendingAiMove();
  updateAndRender(createMenuState());
}

function scheduleAiMove() {
  appState.isAiThinking = true;
  render(appState);

  aiTimerId = setTimeout(() => {
    aiTimerId = null;
    const moveIndex = getComputerMove(
      appState.game.board,
      PLAYERS.O,
      PLAYERS.X,
      appState.game.difficulty,
    );
    const nextGame = makeMove(appState.game, moveIndex);

    updateAndRender({
      view: "game",
      game: nextGame,
      isAiThinking: false,
    });
  }, AI_DELAY_MS);
}

function handleCellClick(index) {
  if (appState.view !== "game" || appState.isAiThinking) return;
  if (appState.game.isGameOver || appState.game.board[index] !== null) return;

  const nextGame = makeMove(appState.game, index);
  const isAiTurn =
    nextGame.mode === "pvc" &&
    !nextGame.isGameOver &&
    nextGame.currentPlayer === PLAYERS.O;

  updateAndRender(
    { view: "game", game: nextGame, isAiThinking: isAiTurn },
    { pushHistory: !isAiTurn },
  );

  if (isAiTurn) {
    scheduleAiMove();
  }
}

function handleAppClick(event) {
  const actionBtn = event.target.closest("[data-action]");
  if (actionBtn) {
    const { action, mode, difficulty } = actionBtn.dataset;
    if (action === "start" && mode) startGame(mode, difficulty);
    if (action === "restart") restartGame();
    if (action === "menu") goToMenu();
    return;
  }

  const cell = event.target.closest(".cell[data-index]");
  if (cell) {
    handleCellClick(Number(cell.dataset.index));
  }
}

function handlePopState(savedState) {
  cancelPendingAiMove();
  appState = savedState ? cloneState(savedState) : createMenuState();
  render(appState);
}

function init() {
  appRoot.addEventListener("click", handleAppClick);
  initHistory(handlePopState);
  replaceHistoryState(cloneState(appState));
  render(appState);
}

init();
