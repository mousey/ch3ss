# Ch3ss — 3-Player Chess (PWA)

A zero-build, offline-capable 3-Player Chess Progressive Web App built on an **82-hex central hexagon (`9-3-9-3-9-3`)** flanked by **three `9×3` square wings** (163 total cells).

## Board & Rules

- **3 Players**: White, Black, and Crimson with 120° rotational symmetry.
- **18 Pieces per Player** (extra Queen):
  - Back rank (row 1): `Rook, Knight, Bishop, Queen, King, Queen, Bishop, Knight, Rook`
  - Middle row (row 2): `9 Pawns`
  - Inner row (row 3): `9 Blank buffer squares` bordering the central hexagon
- **Movement**:
  - Standard square rules inside each `9×3` wing, Glinski-style 6-way orthogonal & 6-way diagonal hex rules inside the 82-hex center, symmetric transitions across borders, symmetric castling on both sides, and pawn promotion on either opponent's back rank.
- **Checkmate Elimination**: When a player is checkmated, all of their remaining pieces are removed from the board and the remaining two players continue 1v1 until the last player standing wins.
- **Play Modes**: 3-Player Pass-and-Play (with manual 120° Rotate & Auto-Rotate) plus configurable built-in Bot AI (Easy / Medium / Hard) for 1 or 2 seats.
- **Themes & Battles**: 10 built-in SVG piece themes, 4 three-color board palettes, custom JSON/SVG/PNG theme loader, and optional capture battle animations.

## Local Development & Testing

No build step is required.

```bash
# Run the 3-player chess rules test suite (Node.js 18+)
node --test tests/ch3ss.test.js

# Serve locally
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
