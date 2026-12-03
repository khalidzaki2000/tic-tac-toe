import { checkWinner } from "./game.js";

function getEmptyIndices(board) {
  const empty = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) empty.push(i);
  }
  return empty;
}

function getRandomMove(board) {
  const empty = getEmptyIndices(board);
  return empty[Math.floor(Math.random() * empty.length)];
}

function findImmediateMove(board, player) {
  for (let i = 0; i < board.length; i++) {
    if (board[i] !== null) continue;
    board[i] = player;
    const result = checkWinner(board);
    board[i] = null;
    if (result && result.winner === player) return i;
  }
  return -1;
}

function minimax(board, depth, isMaximizing, aiPlayer, humanPlayer) {
  const result = checkWinner(board);
  if (result) {
    return result.winner === aiPlayer ? 10 - depth : depth - 10;
  }
  if (!board.includes(null)) return 0;

  let bestScore = isMaximizing ? -Infinity : Infinity;

  for (let i = 0; i < board.length; i++) {
    if (board[i] !== null) continue;

    board[i] = isMaximizing ? aiPlayer : humanPlayer;
    const score = minimax(
      board,
      depth + 1,
      !isMaximizing,
      aiPlayer,
      humanPlayer,
    );
    board[i] = null;

    bestScore = isMaximizing
      ? Math.max(bestScore, score)
      : Math.min(bestScore, score);
  }

  return bestScore;
}

function getMinimaxMove(board, aiPlayer, humanPlayer) {
  let bestScore = -Infinity;
  let bestMove = -1;

  for (let i = 0; i < board.length; i++) {
    if (board[i] !== null) continue;

    board[i] = aiPlayer;
    const score = minimax(board, 0, false, aiPlayer, humanPlayer);
    board[i] = null;

    if (score > bestScore) {
      bestScore = score;
      bestMove = i;
    }
  }

  return bestMove;
}

export function getComputerMove(
  board,
  aiPlayer,
  humanPlayer,
  difficulty = "hard",
) {
  const boardCopy = [...board];

  if (difficulty === "easy") {
    return getRandomMove(boardCopy);
  }

  if (difficulty === "medium") {
    const winMove = findImmediateMove(boardCopy, aiPlayer);
    if (winMove !== -1) return winMove;

    const blockMove = findImmediateMove(boardCopy, humanPlayer);
    if (blockMove !== -1) return blockMove;

    return getRandomMove(boardCopy);
  }

  return getMinimaxMove(boardCopy, aiPlayer, humanPlayer);
}
