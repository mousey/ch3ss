/**
 * Ch3ss Board Topology & Geometry (163 cells)
 * - Central 6-sided hexagon (9-3-9-3-9-3): 82 hexagonal cells (3-color parity)
 * - Three 9x3 rectangular wings (White, Black, Crimson): 81 square cells
 * - 100% 120-degree rotational symmetry across all three players
 */

export const PLAYERS = ['w', 'b', 'r'];

export const PLAYER_META = {
  w: { id: 'w', name: 'White', angle: 0 },
  b: { id: 'b', name: 'Black', angle: -120 },
  r: { id: 'r', name: 'Crimson', angle: 120 },
};

export const BACK_RANK = ['r', 'n', 'b', 'q', 'k', 'q', 'b', 'n', 'r'];
export const FILES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];

export const S = 24; // unit square size in SVG coordinates
export const SQRT3 = Math.sqrt(3);
export const HEX_M = 13;
export const HEX_TRIM = 2;
export const R_HEX = S / SQRT3;
export const WING_OFFSET_Y = (7 * S) / SQRT3;

// 6 edge-adjacent hex directions in (r, i) coordinates
export const HEX_ORTHO_DIRS = [
  [0, 1],   // 0: E  (0 deg)
  [1, 1],   // 1: SE (+60 deg)
  [1, 0],   // 2: SW (+120 deg)
  [0, -1],  // 3: W  (180 deg)
  [-1, -1], // 4: NW (-120 deg)
  [-1, 0],  // 5: NE (-60 deg)
];

// 6 vertex-aligned (same-color) hex diagonal directions in (r, i) coordinates
export const HEX_DIAG_DIRS = [
  [-2, -1], // 0: N   (-90 deg)
  [-1, 1],  // 1: ENE (-30 deg)
  [1, 2],   // 2: ESE (+30 deg)
  [2, 1],   // 3: S   (+90 deg)
  [1, -1],  // 4: WSW (+150 deg)
  [-1, -2], // 5: WNW (-150 deg)
];

// 12 Glinski hex knight jump offsets in (r, i) coordinates
export const HEX_KNIGHT_OFFSETS = [
  [-3, -1], [-3, -2], [-2, -3], [-1, -3],
  [1, -2],  [2, -1],  [3, 1],   [3, 2],
  [2, 3],   [1, 3],   [-1, 2],  [-2, 1],
];

// Per-wing directional mappings in hex (r, i) space (120-deg symmetric)
export const WING_HEX_DIRS = {
  w: {
    forwardOrtho: [[-1, -1], [-1, 0]], // NW, NE
    intoWingOrtho: [[1, 0], [1, 1]],   // SW, SE
    forwardDiagLeft: [-1, -2],         // WNW
    forwardDiagRight: [-1, 1],         // ENE
    forwardDiagStraight: [-2, -1],     // N
    intoWingDiagLeft: [1, -1],         // WSW
    intoWingDiagRight: [1, 2],         // ESE
    intoWingDiagStraight: [2, 1],      // S
  },
  b: {
    forwardOrtho: [[0, -1], [1, 0]],   // W, SW
    intoWingOrtho: [[0, 1], [-1, 0]],  // E, NE
    forwardDiagLeft: [2, 1],           // S
    forwardDiagRight: [-1, -2],        // WNW
    forwardDiagStraight: [1, -1],      // WSW
    intoWingDiagLeft: [1, 2],          // ESE
    intoWingDiagRight: [-2, -1],       // N
    intoWingDiagStraight: [-1, 1],     // ENE
  },
  r: {
    forwardOrtho: [[1, 1], [0, 1]],    // SE, E
    intoWingOrtho: [[-1, -1], [0, -1]],// NW, W
    forwardDiagLeft: [-1, 1],          // ENE
    forwardDiagRight: [2, 1],          // S
    forwardDiagStraight: [1, 2],       // ESE
    intoWingDiagLeft: [-2, -1],        // N
    intoWingDiagRight: [1, -1],        // WSW
    intoWingDiagStraight: [-1, -2],    // WNW
  },
};

export function wingId(wing, row, col) {
  return `${wing}_${row}_${col}`;
}

export function hexId(r, i) {
  return `h_${r}_${i}`;
}

export function isValidHex(r, i) {
  if (r < HEX_TRIM || r >= HEX_M) return false;
  if (i < 0 || i > r) return false;
  if ((HEX_M - 1 - r) + i < HEX_TRIM) return false;
  if ((HEX_M - 1 - i) < HEX_TRIM) return false;
  return true;
}

export function isValidWing(row, col) {
  return row >= 0 && row < 3 && col >= 0 && col < 9;
}

/**
 * Returns the border hex (r, i) aligned 1-to-1 with wing square (wing, row=0, col).
 */
export function borderHexForWingCol(wing, col) {
  if (wing === 'w') return { r: 12, i: 2 + col };
  if (wing === 'b') return { r: 10 - col, i: 10 - col };
  if (wing === 'r') return { r: 2 + col, i: 0 };
  return null;
}

function rotatePoint(x, y, deg) {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return {
    x: x * cos - y * sin,
    y: x * sin + y * cos,
  };
}

function hexVertices(cx, cy, r) {
  const pts = [];
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 180) * (60 * k - 90);
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}

function buildBoard() {
  const cells = new Map();
  const cellList = [];
  const hexToWingBorder = new Map(); // hexId -> { wing, col, wingCellId }

  // 1. Build 82 center hexes
  const topY = -((HEX_M - 1) * S) / SQRT3;
  for (let r = 0; r < HEX_M; r++) {
    for (let i = 0; i <= r; i++) {
      if (!isValidHex(r, i)) continue;
      const id = hexId(r, i);
      const cx = (i - r / 2) * S;
      const cy = topY + r * (SQRT3 / 2) * S;
      const cell = {
        id,
        kind: 'hex',
        r,
        i,
        ownerWing: null,
        cx,
        cy,
        colorIndex: (r + i) % 3,
        polygon: hexVertices(cx, cy, R_HEX),
        label: `H·${r - HEX_TRIM + 1}-${i + 1}`,
      };
      cells.set(id, cell);
      cellList.push(cell);
    }
  }

  // 2. Build three 9x3 rectangular wings (81 squares)
  for (const wing of PLAYERS) {
    const angle = PLAYER_META[wing].angle;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 9; col++) {
        const id = wingId(wing, row, col);
        const lx = (-4.5 + col) * S;
        const ly = WING_OFFSET_Y + row * S;
        const lcx = lx + S / 2;
        const lcy = ly + S / 2;
        const center = rotatePoint(lcx, lcy, angle);
        const corners = [
          rotatePoint(lx, ly, angle),
          rotatePoint(lx + S, ly, angle),
          rotatePoint(lx + S, ly + S, angle),
          rotatePoint(lx, ly + S, angle),
        ].map((p) => [p.x, p.y]);

        const rankLabel = 3 - row; // 1 = back rank, 2 = pawns, 3 = blank buffer
        const cell = {
          id,
          kind: 'wing',
          ownerWing: wing,
          row,
          col,
          cx: center.x,
          cy: center.y,
          colorIndex: (row + col) % 2,
          polygon: corners,
          label: `${wing.toUpperCase()}·${FILES[col]}${rankLabel}`,
        };
        cells.set(id, cell);
        cellList.push(cell);

        if (row === 0) {
          const bh = borderHexForWingCol(wing, col);
          const hid = hexId(bh.r, bh.i);
          hexToWingBorder.set(hid, { wing, col, wingCellId: id });
        }
      }
    }
  }

  // 3. Precompute rays and adjacency for every cell
  const orthoRays = new Map();  // cellId -> Array<Array<cellId>>
  const diagRays = new Map();   // cellId -> Array<Array<cellId>>
  const kingMoves = new Map();  // cellId -> Array<cellId>
  const knightMoves = new Map();// cellId -> Array<cellId>
  const pawnMoves = { w: new Map(), b: new Map(), r: new Map() };
  const pawnCaptures = { w: new Map(), b: new Map(), r: new Map() };

  // Helper: trace a hex-orthogonal ray starting AFTER (r, i) in direction (dr, di),
  // continuing straight down into a wing if it crosses a wing border.
  function traceHexOrthoRay(startR, startI, dr, di) {
    const ray = [];
    let r = startR;
    let i = startI;
    while (true) {
      const nr = r + dr;
      const ni = i + di;
      if (isValidHex(nr, ni)) {
        ray.push(hexId(nr, ni));
        r = nr;
        i = ni;
      } else {
        // Check if current hex borders a wing and (dr, di) points into that wing
        const border = hexToWingBorder.get(hexId(r, i));
        if (border) {
          const dirs = WING_HEX_DIRS[border.wing].intoWingOrtho;
          const matches = dirs.some(([adr, adi]) => adr === dr && adi === di);
          if (matches) {
            for (let wr = 0; wr < 3; wr++) {
              ray.push(wingId(border.wing, wr, border.col));
            }
          }
        }
        break;
      }
    }
    return ray;
  }

  // Helper: trace a hex-diagonal ray starting AFTER (r, i) in direction (dr, di),
  // continuing diagonally into a wing if it crosses a wing border.
  function traceHexDiagRay(startR, startI, dr, di) {
    const rays = [];
    const prefix = [];
    let r = startR;
    let i = startI;
    while (true) {
      const nr = r + dr;
      const ni = i + di;
      if (isValidHex(nr, ni)) {
        prefix.push(hexId(nr, ni));
        r = nr;
        i = ni;
      } else {
        const border = hexToWingBorder.get(hexId(r, i));
        if (border) {
          const wd = WING_HEX_DIRS[border.wing];
          const isLeft = wd.intoWingDiagLeft[0] === dr && wd.intoWingDiagLeft[1] === di;
          const isRight = wd.intoWingDiagRight[0] === dr && wd.intoWingDiagRight[1] === di;
          const isStraight = wd.intoWingDiagStraight[0] === dr && wd.intoWingDiagStraight[1] === di;

          if (isLeft && border.col > 0) {
            const sub = [...prefix];
            let wr = 0;
            let wc = border.col - 1;
            while (isValidWing(wr, wc)) {
              sub.push(wingId(border.wing, wr, wc));
              wr += 1;
              wc -= 1;
            }
            rays.push(sub);
            return rays;
          }
          if (isRight && border.col < 8) {
            const sub = [...prefix];
            let wr = 0;
            let wc = border.col + 1;
            while (isValidWing(wr, wc)) {
              sub.push(wingId(border.wing, wr, wc));
              wr += 1;
              wc += 1;
            }
            rays.push(sub);
            return rays;
          }
          if (isStraight) {
            // Straight-into-wing hex diagonal enters border square (0, col) then splits along both wing diagonals
            const base = [...prefix, wingId(border.wing, 0, border.col)];
            const leftBranch = [...base];
            for (let step = 1; step < 3 && border.col - step >= 0; step++) {
              leftBranch.push(wingId(border.wing, step, border.col - step));
            }
            const rightBranch = [...base];
            for (let step = 1; step < 3 && border.col + step < 9; step++) {
              rightBranch.push(wingId(border.wing, step, border.col + step));
            }
            rays.push(leftBranch);
            if (rightBranch.length > base.length) rays.push(rightBranch);
            return rays;
          }
        }
        break;
      }
    }
    if (prefix.length > 0) rays.push(prefix);
    return rays;
  }

  for (const cell of cellList) {
    const oRays = [];
    const dRays = [];
    const kSet = new Set();

    if (cell.kind === 'wing') {
      const { ownerWing: w, row, col } = cell;
      const wd = WING_HEX_DIRS[w];

      // Wing orthogonal: left, right, backward (row+)
      for (const [dr, dc] of [[0, -1], [0, 1], [1, 0]]) {
        const ray = [];
        let nr = row + dr;
        let nc = col + dc;
        while (isValidWing(nr, nc)) {
          ray.push(wingId(w, nr, nc));
          nr += dr;
          nc += dc;
        }
        if (ray.length) oRays.push(ray);
      }

      // Wing orthogonal forward (row-): enters border hex and fans into both forward hex-ortho rays
      const fwdPrefix = [];
      for (let nr = row - 1; nr >= 0; nr--) {
        fwdPrefix.push(wingId(w, nr, col));
      }
      const bh = borderHexForWingCol(w, col);
      const bhid = hexId(bh.r, bh.i);
      fwdPrefix.push(bhid);
      for (const [hdr, hdi] of wd.forwardOrtho) {
        const tail = traceHexOrthoRay(bh.r, bh.i, hdr, hdi);
        oRays.push([...fwdPrefix, ...tail]);
      }

      // Wing diagonal backward (row+1, col±1)
      for (const dc of [-1, 1]) {
        const ray = [];
        let nr = row + 1;
        let nc = col + dc;
        while (isValidWing(nr, nc)) {
          ray.push(wingId(w, nr, nc));
          nr += 1;
          nc += dc;
        }
        if (ray.length) dRays.push(ray);
      }

      // Wing diagonal forward (row-1, col±1)
      for (const dc of [-1, 1]) {
        const prefix = [];
        let nr = row - 1;
        let nc = col + dc;
        while (isValidWing(nr, nc)) {
          prefix.push(wingId(w, nr, nc));
          nr -= 1;
          nc += dc;
        }
        // If we exited the front edge (nr === -1) within col 0..8, enter the border hex and continue along matching hex diagonal
        if (nr === -1 && nc >= 0 && nc < 9) {
          const entryHex = borderHexForWingCol(w, nc);
          const entryId = hexId(entryHex.r, entryHex.i);
          const [hdr, hdi] = dc === -1 ? wd.forwardDiagLeft : wd.forwardDiagRight;
          const tails = traceHexDiagRay(entryHex.r, entryHex.i, hdr, hdi);
          if (tails.length === 0) {
            dRays.push([...prefix, entryId]);
          } else {
            for (const tail of tails) {
              dRays.push([...prefix, entryId, ...tail]);
            }
          }
        } else if (prefix.length > 0) {
          dRays.push(prefix);
        }
      }

      // King neighbors in wing: up to 8 adjacent wing squares + border hex(es) if on row 0
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          if (isValidWing(row + dr, col + dc)) {
            kSet.add(wingId(w, row + dr, col + dc));
          }
        }
      }
      if (row === 0) {
        kSet.add(bhid);
        if (col > 0) {
          const lh = borderHexForWingCol(w, col - 1);
          kSet.add(hexId(lh.r, lh.i));
        }
        if (col < 8) {
          const rh = borderHexForWingCol(w, col + 1);
          kSet.add(hexId(rh.r, rh.i));
        }
      }
    } else {
      // Hex cell
      const { r, i } = cell;
      for (const [dr, di] of HEX_ORTHO_DIRS) {
        const ray = traceHexOrthoRay(r, i, dr, di);
        if (ray.length) oRays.push(ray);
        if (isValidHex(r + dr, i + di)) {
          kSet.add(hexId(r + dr, i + di));
        }
      }
      for (const [dr, di] of HEX_DIAG_DIRS) {
        const rays = traceHexDiagRay(r, i, dr, di);
        for (const ray of rays) {
          if (ray.length) dRays.push(ray);
        }
      }
      // If hex borders a wing, King can also step onto the directly touching wing square and its immediate flank squares
      const border = hexToWingBorder.get(cell.id);
      if (border) {
        kSet.add(border.wingCellId);
        if (border.col > 0) kSet.add(wingId(border.wing, 0, border.col - 1));
        if (border.col < 8) kSet.add(wingId(border.wing, 0, border.col + 1));
      }
    }

    orthoRays.set(cell.id, oRays);
    diagRays.set(cell.id, dRays);
    kingMoves.set(cell.id, [...kSet]);
  }

  // 4. Precompute Knight jumps (symmetric, geometric + exact on both wings & hexes)
  for (const cell of cellList) {
    const nSet = new Set();
    if (cell.kind === 'wing') {
      const { ownerWing: w, row, col } = cell;
      const offsets = [
        [-2, -1], [-2, 1], [-1, -2], [-1, 2],
        [1, -2],  [1, 2],  [2, -1],  [2, 1],
      ];
      for (const [dr, dc] of offsets) {
        if (isValidWing(row + dr, col + dc)) {
          nSet.add(wingId(w, row + dr, col + dc));
        }
      }
    } else {
      const { r, i } = cell;
      for (const [dr, di] of HEX_KNIGHT_OFFSETS) {
        if (isValidHex(r + dr, i + di)) {
          nSet.add(hexId(r + dr, i + di));
        }
      }
    }

    // Cross-boundary knight jumps (wing <-> hex):
    // Any cell of the OPPOSITE kind whose center distance is close to sqrt(5)*S (2.236*S)
    // and not already on a direct ortho/diag ray of length <= 2.
    const rayNear = new Set();
    for (const ray of [...orthoRays.get(cell.id), ...diagRays.get(cell.id)]) {
      if (ray[0]) rayNear.add(ray[0]);
      if (ray[1]) rayNear.add(ray[1]);
    }
    const minDist = 1.95 * S;
    const maxDist = 2.62 * S;
    for (const other of cellList) {
      if (other.kind === cell.kind) continue;
      if (rayNear.has(other.id)) continue;
      const dist = Math.hypot(other.cx - cell.cx, other.cy - cell.cy);
      if (dist >= minDist && dist <= maxDist) {
        nSet.add(other.id);
      }
    }

    knightMoves.set(cell.id, [...nSet]);
  }

  // Make knight jumps strictly bidirectional (symmetrize)
  for (const cell of cellList) {
    for (const targetId of knightMoves.get(cell.id)) {
      const back = knightMoves.get(targetId);
      if (!back.includes(cell.id)) {
        back.push(cell.id);
      }
    }
  }

  // 5. Precompute Pawn step & capture targets per player (120-deg symmetric)
  for (const player of PLAYERS) {
    const wd = WING_HEX_DIRS[player];
    for (const cell of cellList) {
      const steps = [];
      const caps = [];

      if (cell.kind === 'wing') {
        const { ownerWing: w, row, col } = cell;
        if (w === player) {
          // Own wing: advance toward center (row - 1)
          if (row > 0) {
            steps.push(wingId(w, row - 1, col));
            if (col > 0) caps.push(wingId(w, row - 1, col - 1));
            if (col < 8) caps.push(wingId(w, row - 1, col + 1));
          } else {
            // Border row (row === 0): step into aligned border hex, capture flanking border hexes
            const bh = borderHexForWingCol(w, col);
            steps.push(hexId(bh.r, bh.i));
            if (col > 0) {
              const lh = borderHexForWingCol(w, col - 1);
              caps.push(hexId(lh.r, lh.i));
            }
            if (col < 8) {
              const rh = borderHexForWingCol(w, col + 1);
              caps.push(hexId(rh.r, rh.i));
            }
          }
        } else {
          // Enemy wing: march deeper toward enemy back rank (row + 1) to promote!
          if (row < 2) {
            steps.push(wingId(w, row + 1, col));
            if (col > 0) caps.push(wingId(w, row + 1, col - 1));
            if (col < 8) caps.push(wingId(w, row + 1, col + 1));
          }
        }
      } else {
        // Hex center: advance along either forward hex-ortho direction;
        // if on an enemy wing border, can also march directly into that enemy wing!
        const { r, i } = cell;
        const stepSet = new Set();
        const capSet = new Set();

        for (const [dr, di] of wd.forwardOrtho) {
          if (isValidHex(r + dr, i + di)) {
            const target = hexId(r + dr, i + di);
            stepSet.add(target);
            capSet.add(target);
          }
        }

        const border = hexToWingBorder.get(cell.id);
        if (border && border.wing !== player) {
          stepSet.add(border.wingCellId);
          if (border.col > 0) capSet.add(wingId(border.wing, 0, border.col - 1));
          if (border.col < 8) capSet.add(wingId(border.wing, 0, border.col + 1));
        }

        steps.push(...stepSet);
        caps.push(...capSet);
      }

      pawnMoves[player].set(cell.id, steps);
      pawnCaptures[player].set(cell.id, caps);
    }
  }

  return {
    cells,
    cellList,
    hexToWingBorder,
    orthoRays,
    diagRays,
    kingMoves,
    knightMoves,
    pawnMoves,
    pawnCaptures,
  };
}

export const BOARD = buildBoard();
