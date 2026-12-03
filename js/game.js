export const PLAYERS = {
  X: "X",
  O: "O",
};

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function createGameState(mode = "pvp", difficulty = "hard") {
  return {
    mode,
    difficulty,
    board: Array(9).fill(null),
    currentPlayer: PLAYERS.X,
    winner: null,
    winningLine: null,
    isDraw: false,
    isGameOver: false,
  };
}

export function checkWinner(board) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return null;
}

export function makeMove(gameState, index) {
  if (gameState.isGameOver || gameState.board[index] !== null) {
    return gameState;
  }

  const nextBoard = [...gameState.board];
  nextBoard[index] = gameState.currentPlayer;

  const winResult = checkWinner(nextBoard);
  const isDraw = !winResult && !nextBoard.includes(null);
  const isGameOver = Boolean(winResult || isDraw);

  const nextPlayer =
    gameState.currentPlayer === PLAYERS.X ? PLAYERS.O : PLAYERS.X;

  return {
    ...gameState,
    board: nextBoard,
    currentPlayer: isGameOver ? gameState.currentPlayer : nextPlayer,
    winner: winResult ? winResult.winner : null,
    winningLine: winResult ? winResult.line : null,
    isDraw,
    isGameOver,
  };
}
