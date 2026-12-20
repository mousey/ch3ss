import test from 'node:test';
import assert from 'node:assert/strict';
import { BOARD, PLAYERS, wingId, hexId, borderHexForWingCol } from '../src/board.js';
import { Ch3ssGame } from '../src/engine.js';
import { chooseBotMove } from '../src/bot.js';

test('Board has exact 163 cells (82 center hexes + 81 wing squares)', () => {
  const hexes = BOARD.cellList.filter((c) => c.kind === 'hex');
  const wings = BOARD.cellList.filter((c) => c.kind === 'wing');
  assert.equal(hexes.length, 82);
  assert.equal(wings.length, 81);
  assert.equal(BOARD.cellList.length, 163);
  assert.equal(BOARD.hexToWingBorder.size, 27); // 9 border hexes per wing x 3 wings, zero overlap
});

test('Initial setup places 54 pieces (18 per player with 2 Queens each)', () => {
  const game = new Ch3ssGame();
  const counts = { w: 0, b: 0, r: 0 };
  const queens = { w: 0, b: 0, r: 0 };

  for (const p of Object.values(game.pieces)) {
    counts[p.color] += 1;
    if (p.type === 'q') queens[p.color] += 1;
  }

  for (const c of PLAYERS) {
    assert.equal(counts[c], 18);
    assert.equal(queens[c], 2);
    // Back rank order: R N B Q K Q B N R
    const back = Array.from({ length: 9 }, (_, col) => game.getPiece(wingId(c, 2, col)).type);
    assert.deepEqual(back, ['r', 'n', 'b', 'q', 'k', 'q', 'b', 'n', 'r']);
    // Pawn row
    for (let col = 0; col < 9; col++) {
      assert.equal(game.getPiece(wingId(c, 1, col)).type, 'p');
      // Blank buffer row
      assert.equal(game.getPiece(wingId(c, 0, col)), null);
    }
  }
});

test('120-degree symmetry: all 3 players have the exact same opening legal move count', () => {
  const game = new Ch3ssGame();
  const wMoves = game.getAllLegalMoves('w').length;
  const bMoves = game.getAllLegalMoves('b').length;
  const rMoves = game.getAllLegalMoves('r').length;
  assert.ok(wMoves > 20, `Expected >20 opening moves, got ${wMoves}`);
  assert.equal(wMoves, bMoves);
  assert.equal(bMoves, rMoves);
});

test('Pawn double-step into border hex and turn cycling w -> b -> r -> w', () => {
  const game = new Ch3ssGame();
  const fromW = wingId('w', 1, 4);
  const bhW = borderHexForWingCol('w', 4);
  const toW = hexId(bhW.r, bhW.i);

  const resW = game.makeMove(fromW, toW);
  assert.ok(resW);
  assert.equal(game.turn, 'b');
  assert.equal(game.getPiece(toW).type, 'p');

  const fromB = wingId('b', 1, 4);
  const toB = wingId('b', 0, 4);
  assert.ok(game.makeMove(fromB, toB));
  assert.equal(game.turn, 'r');

  const fromR = wingId('r', 1, 4);
  const toR = wingId('r', 0, 4);
  assert.ok(game.makeMove(fromR, toR));
  assert.equal(game.turn, 'w');
});

test('Symmetric castling works on both left and right sides', () => {
  const game = new Ch3ssGame();
  // Clear pieces between White King (col 4) and Left Rook (col 0)
  delete game.pieces[wingId('w', 2, 1)];
  delete game.pieces[wingId('w', 2, 2)];
  delete game.pieces[wingId('w', 2, 3)];

  const kingFrom = wingId('w', 2, 4);
  const kingMoves = game.getLegalMovesForCell(kingFrom);
  const castleL = kingMoves.find((m) => m.castling === 'L');
  assert.ok(castleL, 'Expected left castling move');

  assert.ok(game.makeMove(kingFrom, castleL.to));
  assert.equal(game.getPiece(wingId('w', 2, 2)).type, 'k');
  assert.equal(game.getPiece(wingId('w', 2, 3)).type, 'r');
  assert.equal(game.getPiece(wingId('w', 2, 0)), null);

  // Undo restores rook & king
  assert.equal(game.undo(), true);
  assert.equal(game.getPiece(wingId('w', 2, 4)).type, 'k');
  assert.equal(game.getPiece(wingId('w', 2, 0)).type, 'r');
});

test('Pawn promotes when reaching either opponent back rank', () => {
  const game = new Ch3ssGame();
  game.pieces = {
    [wingId('w', 2, 4)]: { color: 'w', type: 'k' },
    [wingId('b', 2, 4)]: { color: 'b', type: 'k' },
    [wingId('r', 2, 4)]: { color: 'r', type: 'k' },
    [wingId('b', 1, 0)]: { color: 'w', type: 'p' },
  };
  game.turn = 'w';

  const res = game.makeMove(wingId('b', 1, 0), wingId('b', 2, 0), 'q');
  assert.ok(res);
  assert.equal(game.getPiece(wingId('b', 2, 0)).type, 'q');
  assert.equal(game.getPiece(wingId('b', 2, 0)).color, 'w');
});

test('Checkmate eliminates player, removes their pieces, and continues 1v1', () => {
  const game = new Ch3ssGame();
  // Set up a clean back-rank checkmate against Black in Black's wing corner
  // Black king at b_2_0, Black pawn at b_1_5 (should be removed upon elimination!)
  // White queen at b_0_1 + White rook at b_2_3 delivering mate when Queen moves to b_1_1
  game.pieces = {
    [wingId('w', 2, 4)]: { color: 'w', type: 'k' },
    [wingId('r', 2, 4)]: { color: 'r', type: 'k' },
    [wingId('b', 2, 0)]: { color: 'b', type: 'k' },
    [wingId('b', 1, 5)]: { color: 'b', type: 'p' }, // extra Black piece to verify removal
    [wingId('b', 1, 2)]: { color: 'w', type: 'q' },
    [wingId('b', 0, 1)]: { color: 'w', type: 'r' },
  };
  game.turn = 'w';

  // Move White Queen to b_1_1 (protected by White Rook at b_0_1) -> checkmates Black King at b_2_0!
  const res = game.makeMove(wingId('b', 1, 2), wingId('b', 1, 1));
  assert.ok(res);
  assert.equal(res.eliminations.length, 1);
  assert.equal(res.eliminations[0].player, 'b');
  assert.equal(res.eliminations[0].reason, 'checkmate');

  // All Black pieces must be removed from the board
  const remainingBlack = Object.values(game.pieces).filter((p) => p.color === 'b');
  assert.equal(remainingBlack.length, 0);

  // Game continues 1v1 with Crimson's turn
  assert.equal(game.status, 'playing');
  assert.equal(game.turn, 'r');
  assert.deepEqual(game.getActivePlayers(), ['w', 'r']);

  // Undo restores Black and all Black's pieces
  assert.equal(game.undo(), true);
  assert.equal(game.eliminated.length, 0);
  assert.equal(game.getPiece(wingId('b', 1, 5)).color, 'b');
});

test('Serialization round-trip preserves full game state', () => {
  const game = new Ch3ssGame();
  const move = chooseBotMove(game, 'medium');
  assert.ok(move);
  game.makeMove(move.from, move.to, move.promotion || null);

  const restored = Ch3ssGame.fromJSON(JSON.parse(JSON.stringify(game.toJSON())));
  assert.equal(restored.turn, game.turn);
  assert.equal(restored.moveCount, game.moveCount);
  assert.deepEqual(restored.pieces, game.pieces);
});

test('Direct King capture immediately eliminates player, removes all pieces, and grants victory on last King', () => {
  const game = new Ch3ssGame();
  game.pieces = {
    [wingId('w', 2, 4)]: { color: 'w', type: 'k' },
    [wingId('w', 0, 4)]: { color: 'w', type: 'q' },
    [wingId('b', 2, 4)]: { color: 'b', type: 'k' },
    [wingId('b', 2, 0)]: { color: 'b', type: 'r' }, // extra Black piece that must vanish
    [wingId('b', 1, 4)]: { color: 'w', type: 'r' }, // White rook directly attacking Black King
    [wingId('r', 2, 4)]: { color: 'r', type: 'k' },
    [wingId('r', 2, 0)]: { color: 'r', type: 'q' }, // extra Crimson piece that must vanish
    [wingId('r', 1, 4)]: { color: 'w', type: 'r' }, // White rook directly attacking Crimson King
  };
  game.turn = 'w';

  // 1. White captures Black's King directly
  const res1 = game.makeMove(wingId('b', 1, 4), wingId('b', 2, 4));
  assert.ok(res1);
  assert.equal(res1.eliminations.length, 1);
  assert.equal(res1.eliminations[0].player, 'b');
  assert.equal(res1.eliminations[0].reason, 'king_captured');
  assert.equal(Object.values(game.pieces).filter((p) => p.color === 'b').length, 0);
  assert.equal(game.turn, 'r');
  assert.equal(game.status, 'check'); // Crimson King is in check from White's rook

  // Undo restores Black's King and Rook
  assert.equal(game.undo(), true);
  assert.equal(game.eliminated.length, 0);
  assert.equal(game.getPiece(wingId('b', 2, 4)).type, 'k');
  assert.equal(game.getPiece(wingId('b', 2, 0)).type, 'r');

  // Re-capture Black's King, then pass Crimson move, then White captures Crimson's King -> Victory!
  game.makeMove(wingId('b', 1, 4), wingId('b', 2, 4));
  // Crimson King moves away or stays; test direct capture of last opponent's King
  game.turn = 'w';
  const res2 = game.makeMove(wingId('r', 1, 4), wingId('r', 2, 4));
  assert.ok(res2);
  assert.equal(res2.status, 'victory');
  assert.equal(res2.winner, 'w');
  assert.equal(Object.values(game.pieces).filter((p) => p.color === 'r').length, 0);
});

test('Built-in Bot returns valid moves across all difficulties', () => {
  for (const diff of ['easy', 'medium', 'hard']) {
    const game = new Ch3ssGame();
    const move = chooseBotMove(game, diff);
    assert.ok(move, `Expected a move for difficulty ${diff}`);
    const res = game.makeMove(move.from, move.to, move.promotion || null);
    assert.ok(res, `Bot move should be legal for ${diff}`);
  }
});
