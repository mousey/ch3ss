/**
 * Ch3ss — Lightweight Built-in 3-Player Bot AI
 * Supports Easy, Medium, and Hard difficulty levels for any 1 or 2 seats.
 */

import { BOARD } from './board.js';

export const BOT_DIFFICULTIES = {
  easy: { id: 'easy', label: 'Easy' },
  medium: { id: 'medium', label: 'Medium' },
  hard: { id: 'hard', label: 'Hard' },
};

const PIECE_VALUES = {
  p: 100,
  n: 310,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

function centerBonus(cellId, pieceType) {
  const cell = BOARD.cells.get(cellId);
  if (!cell) return 0;
  const dist = Math.hypot(cell.cx, cell.cy);
  // Reward central hex presence for minor pieces, pawns, and queens; keep King safer early
  const normalized = Math.max(0, 1 - dist / 220);
  if (pieceType === 'k') return -normalized * 25;
  if (pieceType === 'p') return normalized * 24 + (cell.kind === 'hex' ? 14 : 0);
  return normalized * 22 + (cell.kind === 'hex' ? 10 : 0);
}

function evaluateMaterial(game, color) {
  let own = 0;
  let maxOpp = 0;
  const oppTotals = { w: 0, b: 0, r: 0 };

  for (const [id, p] of Object.entries(game.pieces)) {
    const val = (PIECE_VALUES[p.type] || 0) + centerBonus(id, p.type);
    if (p.color === color) {
      own += val;
    } else {
      oppTotals[p.color] += val;
    }
  }

  for (const opp of game.getOpponents(color)) {
    if (oppTotals[opp] > maxOpp) maxOpp = oppTotals[opp];
  }

  return own - maxOpp * 0.75;
}

function scoreMoveQuick(game, move, color) {
  const moving = game.pieces[move.from];
  const target = game.pieces[move.to];
  let score = 0;

  if (target) {
    // MVV-LVA capture heuristic
    score += (PIECE_VALUES[target.type] || 0) * 1.4 - (PIECE_VALUES[moving.type] || 0) * 0.15;
  }
  if (move.promotion) {
    score += PIECE_VALUES[move.promotion] || 900;
  }
  if (move.castling) {
    score += 45;
  }

  score += centerBonus(move.to, moving.type) - centerBonus(move.from, moving.type);

  // Simulate board after move to check safety & checks
  const after = game._applyMoveToPieces(move, game.pieces);
  const attacked = game.isSquareAttackedByAnyOpponent(move.to, color, after);
  if (attacked) {
    score -= (PIECE_VALUES[moving.type] || 100) * 0.85;
  }

  // Bonus for putting an opponent in check
  for (const opp of game.getOpponents(color)) {
    if (game.isKingInCheck(opp, after)) {
      score += 55;
    }
  }

  return score;
}

/**
 * Chooses a legal move for the current turn player.
 * Returns { from, to, promotion? } or null if no legal moves exist.
 */
export function chooseBotMove(game, difficulty = 'medium') {
  const color = game.turn;
  const moves = game.getAllLegalMoves(color);
  if (moves.length === 0) return null;

  // Deduplicate pawn promotions to Queen for bot speed (bots always promote to Queen unless underpromotion needed)
  const filtered = moves.filter((m) => !m.promotion || m.promotion === 'q');
  const pool = filtered.length > 0 ? filtered : moves;

  const scored = pool.map((m) => ({
    move: m,
    score: scoreMoveQuick(game, m, color) + (Math.random() - 0.5) * 12,
  }));
  scored.sort((a, b) => b.score - a.score);

  if (difficulty === 'easy') {
    // Pick randomly from top 60% of moves (or top 8)
    const topN = Math.min(scored.length, Math.max(4, Math.ceil(scored.length * 0.45)));
    return scored[Math.floor(Math.random() * topN)].move;
  }

  if (difficulty === 'medium') {
    // Pick among the top 2 moves with slight jitter
    const topN = Math.min(scored.length, 2);
    if (topN === 2 && scored[0].score - scored[1].score < 20) {
      return scored[Math.floor(Math.random() * 2)].move;
    }
    return scored[0].move;
  }

  // Hard: 2-ply paranoid lookahead over top 14 candidate moves
  const candidates = scored.slice(0, Math.min(14, scored.length));
  let bestMove = candidates[0].move;
  let bestEval = -Infinity;

  for (const cand of candidates) {
    const res = game.makeMove(cand.move.from, cand.move.to, cand.move.promotion || null);
    if (!res) continue;

    let val;
    if (game.status === 'victory' && game.winner === color) {
      val = 100000;
    } else if (res.eliminations.length > 0) {
      val = 4000 + evaluateMaterial(game, color);
    } else {
      // Estimate worst immediate reply by the next opponent
      const oppColor = game.turn;
      const oppMoves = game.getAllLegalMoves(oppColor);
      if (oppMoves.length === 0) {
        val = evaluateMaterial(game, color) + 500;
      } else {
        // Find opponent's best capture or check against us
        let worstReplyPenalty = 0;
        for (const om of oppMoves) {
          const cap = game.pieces[om.to];
          if (cap && cap.color === color) {
            const loss = PIECE_VALUES[cap.type] || 0;
            if (loss > worstReplyPenalty) worstReplyPenalty = loss;
          }
        }
        val = evaluateMaterial(game, color) - worstReplyPenalty * 0.85 + cand.score * 0.25;
      }
    }

    game.undo();

    if (val > bestEval) {
      bestEval = val;
      bestMove = cand.move;
    }
  }

  return bestMove;
}
