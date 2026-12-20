/**
 * Ch3ss — 3-Player Chess Rules Engine
 * - 3 Players: White ('w'), Black ('b'), Crimson ('r')
 * - 163-cell board (82-hex center + three 9x3 square wings)
 * - 18 pieces per player (extra Queen: R N B Q K Q B N R + 9 Pawns)
 * - Enforces strict King safety against BOTH opponents, symmetric castling,
 *   pawn double-step & promotion on either opponent's back rank,
 *   and checkmate elimination (removes checkmated player's pieces & continues 1v1).
 */

import {
  BOARD,
  PLAYERS,
  PLAYER_META,
  BACK_RANK,
  wingId,
  hexId,
  borderHexForWingCol,
} from './board.js';

export const PIECE_TYPES = {
  PAWN: 'p',
  KNIGHT: 'n',
  BISHOP: 'b',
  ROOK: 'r',
  QUEEN: 'q',
  KING: 'k',
};

export const PROMOTION_TYPES = ['q', 'r', 'b', 'n'];

function createInitialPieces() {
  const pieces = {};
  for (const color of PLAYERS) {
    for (let col = 0; col < 9; col++) {
      pieces[wingId(color, 2, col)] = { color, type: BACK_RANK[col] };
      pieces[wingId(color, 1, col)] = { color, type: PIECE_TYPES.PAWN };
    }
  }
  return pieces;
}

function clonePieces(pieces) {
  const out = {};
  for (const [id, p] of Object.entries(pieces)) {
    out[id] = { color: p.color, type: p.type };
  }
  return out;
}

export class Ch3ssGame {
  constructor() {
    this.reset();
  }

  reset() {
    this.pieces = createInitialPieces();
    this.turn = 'w';
    this.eliminated = []; // array of player ids in elimination order
    this.castling = {
      wL: true, wR: true,
      bL: true, bR: true,
      rL: true, rR: true,
    };
    this.captured = { w: [], b: [], r: [] };
    this.lastMove = null;
    this.lastEliminations = [];
    this.winner = null;
    this.status = 'playing'; // 'playing' | 'check' | 'victory' | 'stalemate'
    this.moveCount = 0;
    this.history = [];
  }

  getActivePlayers() {
    return PLAYERS.filter((p) => !this.eliminated.includes(p));
  }

  getOpponents(color) {
    return PLAYERS.filter((p) => p !== color && !this.eliminated.includes(p));
  }

  getPiece(cellId) {
    return this.pieces[cellId] || null;
  }

  findKing(color, pieces = this.pieces) {
    for (const [id, p] of Object.entries(pieces)) {
      if (p.color === color && p.type === PIECE_TYPES.KING) {
        return id;
      }
    }
    return null;
  }

  /**
   * Returns true if `cellId` is attacked by any piece of `attackerColor`.
   */
  isSquareAttackedBy(cellId, attackerColor, pieces = this.pieces) {
    // 1. Check Knight attacks
    for (const fromId of BOARD.knightMoves.get(cellId)) {
      const p = pieces[fromId];
      if (p && p.color === attackerColor && p.type === PIECE_TYPES.KNIGHT) {
        return true;
      }
    }

    // 2. Check King attacks
    for (const fromId of BOARD.kingMoves.get(cellId)) {
      const p = pieces[fromId];
      if (p && p.color === attackerColor && p.type === PIECE_TYPES.KING) {
        return true;
      }
    }

    // 3. Check Orthogonal rays (Rook / Queen)
    for (const ray of BOARD.orthoRays.get(cellId)) {
      for (const id of ray) {
        const p = pieces[id];
        if (p) {
          if (
            p.color === attackerColor &&
            (p.type === PIECE_TYPES.ROOK || p.type === PIECE_TYPES.QUEEN)
          ) {
            return true;
          }
          break;
        }
      }
    }

    // 4. Check Diagonal rays (Bishop / Queen)
    for (const ray of BOARD.diagRays.get(cellId)) {
      for (const id of ray) {
        const p = pieces[id];
        if (p) {
          if (
            p.color === attackerColor &&
            (p.type === PIECE_TYPES.BISHOP || p.type === PIECE_TYPES.QUEEN)
          ) {
            return true;
          }
          break;
        }
      }
    }

    // 5. Check Pawn attacks: scan attacker pawns on the board
    // (Only at most 9 pawns per attacker, fast and exact across wing/hex seams!)
    const pawnCapMap = BOARD.pawnCaptures[attackerColor];
    for (const [fromId, p] of Object.entries(pieces)) {
      if (p.color === attackerColor && p.type === PIECE_TYPES.PAWN) {
        const caps = pawnCapMap.get(fromId);
        if (caps && caps.includes(cellId)) {
          return true;
        }
      }
    }

    return false;
  }

  isSquareAttackedByAnyOpponent(cellId, defenderColor, pieces = this.pieces) {
    for (const opp of this.getOpponents(defenderColor)) {
      if (this.isSquareAttackedBy(cellId, opp, pieces)) {
        return true;
      }
    }
    return false;
  }

  isKingInCheck(color, pieces = this.pieces) {
    const kingId = this.findKing(color, pieces);
    if (!kingId) return false;
    return this.isSquareAttackedByAnyOpponent(kingId, color, pieces);
  }

  isPromotionSquare(color, cellId) {
    const cell = BOARD.cells.get(cellId);
    return (
      cell &&
      cell.kind === 'wing' &&
      cell.ownerWing !== color &&
      cell.row === 2
    );
  }

  _generatePseudoMoves(cellId, pieces = this.pieces) {
    const piece = pieces[cellId];
    if (!piece) return [];

    const { color, type } = piece;
    const moves = [];
    const seenTargets = new Set();

    const pushMove = (to, extra = {}) => {
      const key = `${to}:${extra.promotion || ''}:${extra.castling || ''}`;
      if (seenTargets.has(key)) return;
      seenTargets.add(key);
      moves.push({ from: cellId, to, ...extra });
    };

    if (type === PIECE_TYPES.PAWN) {
      const steps = BOARD.pawnMoves[color].get(cellId) || [];
      for (const to of steps) {
        if (!pieces[to]) {
          if (this.isPromotionSquare(color, to)) {
            for (const promo of PROMOTION_TYPES) {
              pushMove(to, { promotion: promo });
            }
          } else {
            pushMove(to);
          }
        }
      }

      // Initial 2-step advance from own pawn row (row 1 -> row 0 -> aligned border hex)
      const cell = BOARD.cells.get(cellId);
      if (cell.kind === 'wing' && cell.ownerWing === color && cell.row === 1) {
        const midId = wingId(color, 0, cell.col);
        const bh = borderHexForWingCol(color, cell.col);
        const twoStepId = hexId(bh.r, bh.i);
        if (!pieces[midId] && !pieces[twoStepId]) {
          pushMove(twoStepId, { doubleStep: true });
        }
      }

      // Captures
      const caps = BOARD.pawnCaptures[color].get(cellId) || [];
      for (const to of caps) {
        const target = pieces[to];
        if (target && target.color !== color) {
          if (this.isPromotionSquare(color, to)) {
            for (const promo of PROMOTION_TYPES) {
              pushMove(to, { capture: true, promotion: promo });
            }
          } else {
            pushMove(to, { capture: true });
          }
        }
      }
      return moves;
    }

    if (type === PIECE_TYPES.KNIGHT) {
      for (const to of BOARD.knightMoves.get(cellId)) {
        const target = pieces[to];
        if (!target || target.color !== color) {
          pushMove(to, target ? { capture: true } : {});
        }
      }
      return moves;
    }

    if (type === PIECE_TYPES.KING) {
      for (const to of BOARD.kingMoves.get(cellId)) {
        const target = pieces[to];
        if (!target || target.color !== color) {
          pushMove(to, target ? { capture: true } : {});
        }
      }

      // Castling on own back rank (King at col 4 -> col 2 or col 6)
      const kingStart = wingId(color, 2, 4);
      if (cellId === kingStart && !this.isSquareAttackedByAnyOpponent(kingStart, color, pieces)) {
        // Left castling (Rook at col 0 -> col 3, King col 4 -> col 2)
        if (this.castling[`${color}L`]) {
          const rookId = wingId(color, 2, 0);
          const rook = pieces[rookId];
          const c1 = wingId(color, 2, 1);
          const c2 = wingId(color, 2, 2);
          const c3 = wingId(color, 2, 3);
          if (
            rook && rook.color === color && rook.type === PIECE_TYPES.ROOK &&
            !pieces[c1] && !pieces[c2] && !pieces[c3] &&
            !this.isSquareAttackedByAnyOpponent(c3, color, pieces) &&
            !this.isSquareAttackedByAnyOpponent(c2, color, pieces)
          ) {
            pushMove(c2, { castling: 'L' });
          }
        }
        // Right castling (Rook at col 8 -> col 5, King col 4 -> col 6)
        if (this.castling[`${color}R`]) {
          const rookId = wingId(color, 2, 8);
          const rook = pieces[rookId];
          const c5 = wingId(color, 2, 5);
          const c6 = wingId(color, 2, 6);
          const c7 = wingId(color, 2, 7);
          if (
            rook && rook.color === color && rook.type === PIECE_TYPES.ROOK &&
            !pieces[c5] && !pieces[c6] && !pieces[c7] &&
            !this.isSquareAttackedByAnyOpponent(c5, color, pieces) &&
            !this.isSquareAttackedByAnyOpponent(c6, color, pieces)
          ) {
            pushMove(c6, { castling: 'R' });
          }
        }
      }
      return moves;
    }

    // Sliding pieces: Rook, Bishop, Queen
    const rayGroups = [];
    if (type === PIECE_TYPES.ROOK || type === PIECE_TYPES.QUEEN) {
      rayGroups.push(BOARD.orthoRays.get(cellId));
    }
    if (type === PIECE_TYPES.BISHOP || type === PIECE_TYPES.QUEEN) {
      rayGroups.push(BOARD.diagRays.get(cellId));
    }

    for (const rays of rayGroups) {
      for (const ray of rays) {
        for (const to of ray) {
          const target = pieces[to];
          if (!target) {
            pushMove(to);
          } else {
            if (target.color !== color) {
              pushMove(to, { capture: true });
            }
            break;
          }
        }
      }
    }

    return moves;
  }

  _applyMoveToPieces(move, pieces) {
    const next = clonePieces(pieces);
    const moving = next[move.from];
    if (!moving) return next;
    delete next[move.from];

    if (move.castling === 'L') {
      const rookFrom = wingId(moving.color, 2, 0);
      const rookTo = wingId(moving.color, 2, 3);
      next[rookTo] = next[rookFrom];
      delete next[rookFrom];
    } else if (move.castling === 'R') {
      const rookFrom = wingId(moving.color, 2, 8);
      const rookTo = wingId(moving.color, 2, 5);
      next[rookTo] = next[rookFrom];
      delete next[rookFrom];
    }

    next[move.to] = {
      color: moving.color,
      type: move.promotion || moving.type,
    };
    return next;
  }

  getLegalMovesForCell(cellId) {
    const piece = this.pieces[cellId];
    if (!piece || piece.color !== this.turn) return [];
    if (this.status === 'victory' || this.status === 'stalemate') return [];

    const pseudo = this._generatePseudoMoves(cellId);
    const legal = [];
    for (const m of pseudo) {
      const after = this._applyMoveToPieces(m, this.pieces);
      if (!this.isKingInCheck(piece.color, after)) {
        legal.push(m);
      }
    }
    return legal;
  }

  getAllLegalMoves(color = this.turn) {
    if (this.status === 'victory' || this.status === 'stalemate') return [];
    const savedTurn = this.turn;
    this.turn = color;
    const all = [];
    for (const [id, p] of Object.entries(this.pieces)) {
      if (p.color === color) {
        const moves = this.getLegalMovesForCell(id);
        for (const m of moves) all.push(m);
      }
    }
    this.turn = savedTurn;
    return all;
  }

  _nextActivePlayer(fromColor) {
    const startIdx = PLAYERS.indexOf(fromColor);
    for (let step = 1; step <= PLAYERS.length; step++) {
      const cand = PLAYERS[(startIdx + step) % PLAYERS.length];
      if (!this.eliminated.includes(cand)) {
        return cand;
      }
    }
    return fromColor;
  }

  _removePlayerPieces(color) {
    for (const [id, p] of Object.entries(this.pieces)) {
      if (p.color === color) {
        delete this.pieces[id];
      }
    }
  }

  _snapshot() {
    return {
      pieces: clonePieces(this.pieces),
      turn: this.turn,
      eliminated: [...this.eliminated],
      castling: { ...this.castling },
      captured: {
        w: [...this.captured.w],
        b: [...this.captured.b],
        r: [...this.captured.r],
      },
      lastMove: this.lastMove ? { ...this.lastMove } : null,
      lastEliminations: this.lastEliminations.map((e) => ({ ...e })),
      winner: this.winner,
      status: this.status,
      moveCount: this.moveCount,
    };
  }

  makeMove(fromId, toId, promotion = null) {
    if (this.status === 'victory' || this.status === 'stalemate') return null;

    const legal = this.getLegalMovesForCell(fromId);
    let chosen = legal.find(
      (m) => m.to === toId && (m.promotion ? m.promotion === (promotion || 'q') : true)
    );
    if (!chosen) return null;

    const moverColor = this.turn;
    const movingPiece = { ...this.pieces[fromId] };
    const capturedPiece = this.pieces[toId] ? { ...this.pieces[toId] } : null;

    // Save history snapshot for Undo
    this.history.push(this._snapshot());

    // Execute move
    this.pieces = this._applyMoveToPieces(chosen, this.pieces);
    if (capturedPiece) {
      this.captured[moverColor].push(capturedPiece);
    }

    // Update castling rights
    if (movingPiece.type === PIECE_TYPES.KING) {
      this.castling[`${moverColor}L`] = false;
      this.castling[`${moverColor}R`] = false;
    }
    if (fromId === wingId(moverColor, 2, 0)) this.castling[`${moverColor}L`] = false;
    if (fromId === wingId(moverColor, 2, 8)) this.castling[`${moverColor}R`] = false;
    // Also revoke opponent castling if their corner rook was captured
    for (const p of PLAYERS) {
      if (toId === wingId(p, 2, 0)) this.castling[`${p}L`] = false;
      if (toId === wingId(p, 2, 8)) this.castling[`${p}R`] = false;
    }

    this.moveCount += 1;
    this.lastMove = {
      from: fromId,
      to: toId,
      color: moverColor,
      piece: movingPiece,
      captured: capturedPiece,
      promotion: chosen.promotion || null,
      castling: chosen.castling || null,
    };
    this.lastEliminations = [];

    // Direct King capture (possible in 3-player chess when a third player acts before the checked player's turn)
    if (capturedPiece && capturedPiece.type === PIECE_TYPES.KING) {
      const victim = capturedPiece.color;
      if (!this.eliminated.includes(victim)) {
        this.eliminated.push(victim);
        this._removePlayerPieces(victim);
        this.lastEliminations.push({
          player: victim,
          reason: 'king_captured',
          by: moverColor,
        });
      }
    }

    // Advance turn & check for checkmate eliminations / stalemate
    let nextTurn = this._nextActivePlayer(moverColor);
    while (true) {
      const active = this.getActivePlayers();
      if (active.length <= 1) {
        this.winner = active[0] || moverColor;
        this.status = 'victory';
        this.turn = this.winner;
        break;
      }

      this.turn = nextTurn;

      // Safety guard: a player without a King is always eliminated
      if (!this.findKing(nextTurn)) {
        if (!this.eliminated.includes(nextTurn)) {
          this.eliminated.push(nextTurn);
          this._removePlayerPieces(nextTurn);
          this.lastEliminations.push({
            player: nextTurn,
            reason: 'king_captured',
            by: moverColor,
          });
        }
        nextTurn = this._nextActivePlayer(nextTurn);
        continue;
      }

      const nextMoves = this.getAllLegalMoves(nextTurn);
      const inCheck = this.isKingInCheck(nextTurn);

      if (nextMoves.length > 0) {
        this.status = inCheck ? 'check' : 'playing';
        break;
      }

      if (inCheck) {
        // Checkmate! Remove checkmated player's pieces and continue 1v1
        this.eliminated.push(nextTurn);
        this._removePlayerPieces(nextTurn);
        this.lastEliminations.push({
          player: nextTurn,
          reason: 'checkmate',
          by: moverColor,
        });

        const remaining = this.getActivePlayers();
        if (remaining.length <= 1) {
          this.winner = remaining[0] || moverColor;
          this.status = 'victory';
          this.turn = this.winner;
          break;
        }
        nextTurn = this._nextActivePlayer(nextTurn);
      } else {
        // Stalemate
        if (active.length === 2) {
          this.status = 'stalemate';
          this.winner = null;
          break;
        } else {
          // 3-player stalemate: remove stalemated player and continue 1v1
          this.eliminated.push(nextTurn);
          this._removePlayerPieces(nextTurn);
          this.lastEliminations.push({
            player: nextTurn,
            reason: 'stalemate',
            by: moverColor,
          });
          nextTurn = this._nextActivePlayer(nextTurn);
        }
      }
    }

    return {
      move: this.lastMove,
      eliminations: this.lastEliminations,
      status: this.status,
      winner: this.winner,
    };
  }

  undo() {
    if (this.history.length === 0) return false;
    const snap = this.history.pop();
    this.pieces = snap.pieces;
    this.turn = snap.turn;
    this.eliminated = snap.eliminated;
    this.castling = snap.castling;
    this.captured = snap.captured;
    this.lastMove = snap.lastMove;
    this.lastEliminations = snap.lastEliminations;
    this.winner = snap.winner;
    this.status = snap.status;
    this.moveCount = snap.moveCount;
    return true;
  }

  getStatusText() {
    if (this.status === 'victory') {
      const name = PLAYER_META[this.winner]?.name || 'Player';
      return `${name} Wins!`;
    }
    if (this.status === 'stalemate') {
      return 'Draw by Stalemate';
    }
    const name = PLAYER_META[this.turn]?.name || 'Player';
    if (this.status === 'check') {
      return `${name} is in Check!`;
    }
    return `${name}'s Turn`;
  }

  toJSON() {
    return {
      version: 1,
      pieces: this.pieces,
      turn: this.turn,
      eliminated: this.eliminated,
      castling: this.castling,
      captured: this.captured,
      lastMove: this.lastMove,
      lastEliminations: this.lastEliminations,
      winner: this.winner,
      status: this.status,
      moveCount: this.moveCount,
      history: this.history,
    };
  }

  static fromJSON(data) {
    const game = new Ch3ssGame();
    if (!data || typeof data !== 'object' || !data.pieces) return game;
    game.pieces = clonePieces(data.pieces);
    game.turn = PLAYERS.includes(data.turn) ? data.turn : 'w';
    game.eliminated = Array.isArray(data.eliminated) ? [...data.eliminated] : [];
    game.castling = { ...game.castling, ...(data.castling || {}) };
    game.captured = {
      w: Array.isArray(data.captured?.w) ? [...data.captured.w] : [],
      b: Array.isArray(data.captured?.b) ? [...data.captured.b] : [],
      r: Array.isArray(data.captured?.r) ? [...data.captured.r] : [],
    };
    game.lastMove = data.lastMove || null;
    game.lastEliminations = Array.isArray(data.lastEliminations) ? [...data.lastEliminations] : [];
    game.winner = data.winner || null;
    game.status = data.status || 'playing';
    game.moveCount = Number(data.moveCount) || 0;
    game.history = Array.isArray(data.history) ? data.history : [];
    return game;
  }
}
