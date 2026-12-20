# Decisions Log

- Tech stack: Reuse zero-build Vanilla HTML, CSS, ES Modules, PWA (`manifest.webmanifest`, `sw.js`), and Node.js native test runner (`node --test`) from `/Users/robmcghee/Desktop/Shared Files/chess`.
- Reused modules: Adapt `src/themes.js` (10 built-in SVG piece themes + custom JSON/SVG/PNG loader + 4 board palettes), `src/battle.js` (capture battle animations), PWA shell, audio FX, and `localStorage` persistence.
- Rejected Stockfish AI: Drop `src/ai.js` and `vendor/stockfish-19-lite-single.*` because Stockfish only supports standard 2-player 8x8 UCI/FEN chess.
- Rejected 8x8 rules engine & CSS grid renderer: Build a new graph/topology-based 3-player chess engine and SVG board renderer instead of reusing `src/chess.js` and CSS Grid board layout.
- Player setup: 3 players (White, Black, Red/Crimson), each with 18 pieces — 9-piece back rank (`R N B Q K Q B N R`) with an extra Queen, 9 Pawns on row 2, and 9 blank squares on row 3 bordering the central triangle.
- Board geometry (locked): 6-sided hexagon center (`9-3-9-3-9-3`, 82 hexes, 3-color parity) using 3 alternating sides for the three 9x3 square wings (163 total cells).
- Rejected center geometries: 81-triangle grid (cells too small on mobile, zigzag sliding), 45-hex triangle (too compact, shared corner hexes), regular 9-per-side hexagon (217 center hexes, too large).
- Player colors: White (`w`), Black (`b`), and Crimson (`r`) with 120-degree rotational symmetry.
- Checkmate rule: Eliminated player's pieces are immediately removed from the board and remaining players continue 1v1 until last player standing wins.
- Play modes: 3-Player Pass-and-Play (with 120-degree Rotate / Auto-Rotate) plus configurable built-in Bot AI for 1 or 2 seats (Easy / Medium / Hard).
- Movement topology: Standard square rules inside 9x3 wings, Glinski-style 6-way orthogonal / 6-way diagonal hex rules in the 82-hex center, symmetric transitions across wing-hex borders, symmetric castling on both sides, and pawn promotion on either opponent's back rank.
- SVG piece orientation: Counter-rotate pieces around cell centers during 120-degree board rotation so every piece stays upright for the active viewer.
- Theme compatibility: Extended all 10 built-in themes and custom JSON/SVG/PNG loader to 18 piece keys (`w`/`b`/`r` x 6 pieces) and 3-color board palettes (`light`/`mid`/`dark`).
- Board zoom & pan: SVG `viewBox` zoom (100%–320%) via 2-finger pinch, `Cmd+Scroll` / `Ctrl+Scroll` (including trackpad pinch), drag-to-pan when zoomed, and floating `− / 100% / +` controls.
- PWA updates & hosting: Deploy to GitHub Pages via `.github/workflows/pages.yml` (stamping `sw.js` cache with commit SHA) and check `reg.update()` on foreground `visibilitychange`/`online` with an Update button prompt.
- App icon: Custom 3-Kings (White, Crimson, Black) on a green hexagon emblem (`icons/icon-192.png`, `icons/icon-512.png`) to distinguish Ch3ss from Family Chess on phone home screens.
- King capture rule: Direct King capture (possible in 3-player chess when a third player acts before a checked player's turn) immediately eliminates the captured King's owner and removes all their remaining pieces.
