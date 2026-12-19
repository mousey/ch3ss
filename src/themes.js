/**
 * Chess Piece & Board Themes
 * Includes 4 built-in SVG piece sets + custom theme loader (JSON pack or individual SVG/PNG uploads).
 */

export const PIECE_KEYS = [
  'wp', 'wn', 'wb', 'wr', 'wq', 'wk',
  'bp', 'bn', 'bb', 'br', 'bq', 'bk',
  'rp', 'rn', 'rb', 'rr', 'rq', 'rk',
];

export const PIECE_LABELS = {
  wp: 'White Pawn', wn: 'White Knight', wb: 'White Bishop',
  wr: 'White Rook', wq: 'White Queen', wk: 'White King',
  bp: 'Black Pawn', bn: 'Black Knight', bb: 'Black Bishop',
  br: 'Black Rook', bq: 'Black Queen', bk: 'Black King',
  rp: 'Crimson Pawn', rn: 'Crimson Knight', rb: 'Crimson Bishop',
  rr: 'Crimson Rook', rq: 'Crimson Queen', rk: 'Crimson King',
};

export const BOARD_THEMES = {
  tournament: {
    id: 'tournament',
    name: 'Tournament Green',
    light: '#eeeed2',
    mid: '#b9ca8e',
    dark: '#769656',
    seam: '#3b4f29',
    highlight: 'rgba(246, 246, 105, 0.72)',
    lastMove: 'rgba(186, 202, 68, 0.58)',
  },
  wood: {
    id: 'wood',
    name: 'Classic Wood',
    light: '#f0d9b5',
    mid: '#d5b28a',
    dark: '#b58863',
    seam: '#5c3d24',
    highlight: 'rgba(255, 224, 102, 0.68)',
    lastMove: 'rgba(205, 210, 106, 0.58)',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean Blue',
    light: '#e8eef5',
    mid: '#a4bed6',
    dark: '#5b82a6',
    seam: '#2b4764',
    highlight: 'rgba(255, 218, 92, 0.68)',
    lastMove: 'rgba(116, 185, 255, 0.48)',
  },
  slate: {
    id: 'slate',
    name: 'Midnight Slate',
    light: '#d5dbe3',
    mid: '#93a0b0',
    dark: '#526071',
    seam: '#1e293b',
    highlight: 'rgba(250, 204, 21, 0.62)',
    lastMove: 'rgba(96, 165, 250, 0.45)',
  },
};

function wrapSvg(body, viewBox = '0 0 45 45') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="100%" height="100%">${body}</svg>`;
}

/**
 * Classic Staunton-inspired crisp vector pieces
 */
function classicPiece(color, type) {
  const isW = color === 'w';
  const isR = color === 'r';
  const fill = isW ? '#ffffff' : isR ? '#dc2626' : '#26282c';
  const stroke = isW ? '#1e2024' : isR ? '#450a0a' : '#111214';
  const detail = isW ? '#1e2024' : isR ? '#fef2f2' : '#e5e7eb';
  const sw = '1.8';

  switch (type) {
    case 'p':
      return wrapSvg(`
        <path d="M22.5 9c-2.2 0-4 1.8-4 4 0 1.4.7 2.6 1.8 3.3-2.5 1.1-4.3 3.6-4.3 6.5 0 2 1 3.7 2.5 4.8-3 1.2-5 4.1-5.5 7.4h19c-.5-3.3-2.5-6.2-5.5-7.4 1.5-1.1 2.5-2.8 2.5-4.8 0-2.9-1.8-5.4-4.3-6.5 1.1-.7 1.8-1.9 1.8-3.3 0-2.2-1.8-4-4-4z"
          fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
      `);
    case 'r':
      return wrapSvg(`
        <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/>
          <path d="M34 14l-3 3H14l-3-3"/>
          <path d="M31 17v12.5H14V17"/>
          <path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/>
          <path d="M11 14h23" fill="none" stroke="${detail}" stroke-width="1.3"/>
        </g>
      `);
    case 'n':
      return wrapSvg(`
        <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/>
          <path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.99-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.99 2.5-3c1 0 1 3 1 3"/>
          <circle cx="15" cy="15.5" r="1.2" fill="${detail}" stroke="none"/>
        </g>
      `);
    case 'b':
      return wrapSvg(`
        <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/>
          <path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/>
          <circle cx="22.5" cy="8" r="2.5"/>
          <path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" stroke="${detail}" stroke-width="1.5"/>
        </g>
      `);
    case 'q':
      return wrapSvg(`
        <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="6" cy="12" r="2.5"/><circle cx="14" cy="9" r="2.5"/>
          <circle cx="22.5" cy="8" r="2.5"/><circle cx="31" cy="9" r="2.5"/>
          <circle cx="39" cy="12" r="2.5"/>
          <path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/>
          <path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/>
          <path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="${detail}" stroke-width="1.4"/>
        </g>
      `);
    case 'k':
      return wrapSvg(`
        <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22.5 11.63V6M20 8h5" fill="none" stroke="${stroke}" stroke-width="2"/>
          <path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/>
          <path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/>
          <path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" stroke="${detail}" stroke-width="1.4"/>
        </g>
      `);
  }
}

/**
 * Modern Minimalist Geometric pieces
 */
function modernPiece(color, type) {
  const isW = color === 'w';
  const isR = color === 'r';
  const fill = isW ? '#f8fafc' : isR ? '#dc2626' : '#1e293b';
  const stroke = isW ? '#0f172a' : isR ? '#450a0a' : '#020617';
  const accent = isW ? '#334155' : isR ? '#fecaca' : '#cbd5e1';

  switch (type) {
    case 'p':
      return wrapSvg(`
        <circle cx="22.5" cy="14" r="5.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
        <path d="M13 36c0-6.5 4.2-11 9.5-11s9.5 4.5 9.5 11H13z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
      `);
    case 'r':
      return wrapSvg(`
        <path d="M12 10h5v4h3v-4h5v4h3v-4h5v9l-3 3v11l3 4H12l3-4V22l-3-3v-9z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="15" y1="33" x2="30" y2="33" stroke="${accent}" stroke-width="1.8"/>
      `);
    case 'n':
      return wrapSvg(`
        <path d="M13 37l2-11-5-2 4-9 6-5 3 2c6 1 11 7 11 17v8H13z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="18" cy="17" r="1.6" fill="${accent}"/>
      `);
    case 'b':
      return wrapSvg(`
        <circle cx="22.5" cy="7.5" r="2.5" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <path d="M22.5 11c-6 4.5-8 11-5 17l-4.5 8h19l-4.5-8c3-6 1-12.5-5-17z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="19" y1="20" x2="26" y2="20" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
        <line x1="22.5" y1="16.5" x2="22.5" y2="23.5" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
      `);
    case 'q':
      return wrapSvg(`
        <path d="M8 14l7 10 7.5-12 7.5 12 7-10-3 17H11L8 14z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="11" y="33" width="23" height="4" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="8" cy="12" r="2" fill="${accent}"/><circle cx="22.5" cy="9.5" r="2.2" fill="${accent}"/><circle cx="37" cy="12" r="2" fill="${accent}"/>
      `);
    case 'k':
      return wrapSvg(`
        <line x1="22.5" y1="6" x2="22.5" y2="14" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="18.5" y1="9.5" x2="26.5" y2="9.5" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M13 18c0-3 4.5-4.5 9.5-4.5s9.5 1.5 9.5 4.5l-3 14H16l-3-14z" fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="12" y="33" width="21" height="4.5" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>
      `);
  }
}

/**
 * Playful Toy / Kid-friendly pieces with warm colors & expressive details
 */
function playfulPiece(color, type) {
  const isW = color === 'w';
  const isR = color === 'r';
  const fill = isW ? '#fffbeb' : isR ? '#ef4444' : '#312e81';
  const stroke = isW ? '#92400e' : isR ? '#7f1d1d' : '#1e1b4b';
  const accent = isW ? '#f59e0b' : isR ? '#fde047' : '#818cf8';

  switch (type) {
    case 'p':
      return wrapSvg(`
        <rect x="12" y="32" width="21" height="6" rx="3" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <path d="M15 32c0-6 3-10 7.5-10s7.5 4 7.5 10z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="22.5" cy="15" r="6.5" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      `);
    case 'r':
      return wrapSvg(`
        <rect x="10" y="32" width="25" height="6" rx="2.5" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <rect x="14" y="17" width="17" height="15" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <path d="M11 10h5v4h4v-4h5v4h4v-4h5v8H11v-8z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
      `);
    case 'n':
      return wrapSvg(`
        <rect x="11" y="32" width="23" height="6" rx="3" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <path d="M14 32c0-9 5-13 5-17-3 1-6 3-7 5-2-3 0-9 6-11 2-1 4-2 5-3 2 2 2 4 2 4 7 1 11 8 10 22H14z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="19" cy="14" r="1.8" fill="${stroke}"/>
      `);
    case 'b':
      return wrapSvg(`
        <rect x="11" y="32" width="23" height="6" rx="3" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <path d="M14 32c-2-7 1-14 8.5-19 7.5 5 10.5 12 8.5 19H14z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="22.5" cy="9.5" r="3" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="22.5" cy="22" r="2.2" fill="${accent}"/>
      `);
    case 'q':
      return wrapSvg(`
        <rect x="10" y="32" width="25" height="6" rx="3" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <path d="M9 15l7 9 6.5-11 6.5 11 7-9-3 17H12L9 15z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="9" cy="13" r="2.4" fill="${accent}" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="22.5" cy="10" r="2.8" fill="${accent}" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="36" cy="13" r="2.4" fill="${accent}" stroke="${stroke}" stroke-width="1.6"/>
      `);
    case 'k':
      return wrapSvg(`
        <rect x="10" y="32" width="25" height="6" rx="3" fill="${accent}" stroke="${stroke}" stroke-width="2"/>
        <path d="M13 32l-2-14c4-4 8-3 11.5 0 3.5-3 7.5-4 11.5 0l-2 14H13z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M20.5 6h4v4h4v4h-4v4h-4v-4h-4v-4h4V6z" fill="${accent}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
      `);
  }
}

/**
 * High-Contrast Bold pieces (great visibility outdoors / small screens)
 */
function highContrastPiece(color, type) {
  const isW = color === 'w';
  const isR = color === 'r';
  const baseSvg = classicPiece(color, type);
  if (isR) {
    return baseSvg
      .replaceAll('fill="#dc2626"', 'fill="#ef4444"')
      .replaceAll('stroke="#450a0a"', 'stroke="#ffffff"')
      .replaceAll('stroke-width="1.8"', 'stroke-width="2.2"');
  }
  if (!isW) {
    return baseSvg
      .replaceAll('stroke="#111214"', 'stroke="#f8fafc"')
      .replaceAll('fill="#26282c"', 'fill="#000000"')
      .replaceAll('stroke-width="1.8"', 'stroke-width="2.1"')
      .replaceAll('stroke="#e5e7eb"', 'stroke="#ffffff"');
  }
  return baseSvg.replaceAll('stroke-width="1.8"', 'stroke-width="2.4"');
}

/* ------------------------------------------------------------------
 * Shared helpers for character-based themes (Pokémon, Harry Potter,
 * Medieval). Every piece is drawn in a 45x45 viewBox and stands on a
 * small coloured plinth so you can always tell White from Black, even
 * when the characters themselves are colourful.
 * ------------------------------------------------------------------ */
function st(color, width = 1.4) {
  return `stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;
}

/** Thick "limb/tail" stroke with a dark outline drawn underneath. */
function outlinedStroke(d, color, width, outline) {
  return (
    `<path d="${d}" fill="none" stroke="${outline}" stroke-width="${width + 1.6}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}

/** Cartoon eye: iris, optional pupil, and a white highlight. */
function shinyEye(cx, cy, rx, ry, iris, pupil = null) {
  const f = (n) => n.toFixed(2);
  let out = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${iris}"/>`;
  if (pupil) out += `<ellipse cx="${cx}" cy="${cy}" rx="${f(rx * 0.5)}" ry="${f(ry * 0.55)}" fill="${pupil}"/>`;
  out += `<circle cx="${f(cx - rx * 0.3)}" cy="${f(cy - ry * 0.35)}" r="${f(rx * 0.4)}" fill="#ffffff"/>`;
  return out;
}

/* ==================================================================
 * POKÉMON
 * White = "Team Kanto Starters & Legends" (Poké Ball plinth)
 * Black = "Team Ghost & Shadow" (Master Ball plinth)
 * ================================================================== */
const PK = '#111827';

function pokeBase(color) {
  const top = color === 'w' ? '#ef4444' : '#7c3aed';
  const bottom = color === 'w' ? '#f8fafc' : '#312e81';
  return (
    `<ellipse cx="22.5" cy="40.5" rx="12" ry="3" fill="${bottom}" ${st(PK)}/>` +
    `<path d="M10.5 40.5a12 3 0 0 1 24 0z" fill="${top}" ${st(PK)}/>` +
    `<circle cx="22.5" cy="40.5" r="1.3" fill="#f8fafc" ${st(PK, 1)}/>`
  );
}

const POKEMON_ART = {
  // Pikachu
  wp: `
    <path d="M29 31 L34 27 L32 25.5 L38 20 L37 24.5 L39 25.5 L32 33Z" fill="#facc15" ${st(PK)}/>
    <ellipse cx="22.5" cy="31.5" rx="8" ry="7" fill="#facc15" ${st(PK)}/>
    <ellipse cx="18.5" cy="38" rx="2.6" ry="1.5" fill="#facc15" ${st(PK)}/>
    <ellipse cx="26.5" cy="38" rx="2.6" ry="1.5" fill="#facc15" ${st(PK)}/>
    <path d="M17.5 30 Q19 28.3 20.3 30" fill="none" ${st(PK, 1)}/>
    <path d="M24.7 30 Q26 28.3 27.5 30" fill="none" ${st(PK, 1)}/>
    <path d="M16.5 15.5 L12 4 L20.5 13Z" fill="#facc15" ${st(PK)}/>
    <path d="M12 4 L13.4 7.6 L14.6 6.8Z" fill="#111827" ${st(PK, 1)}/>
    <path d="M28.5 15.5 L33 4 L24.5 13Z" fill="#facc15" ${st(PK)}/>
    <path d="M33 4 L31.6 7.6 L30.4 6.8Z" fill="#111827" ${st(PK, 1)}/>
    <circle cx="22.5" cy="19.5" r="8" fill="#facc15" ${st(PK)}/>
    ${shinyEye(19.3, 18.5, 1.4, 1.6, '#111827')}
    ${shinyEye(25.7, 18.5, 1.4, 1.6, '#111827')}
    <circle cx="17" cy="22.3" r="1.9" fill="#ef4444"/>
    <circle cx="28" cy="22.3" r="1.9" fill="#ef4444"/>
    <circle cx="22.5" cy="20.6" r="0.45" fill="#111827"/>
    <path d="M20.9 22.4 Q21.7 23.4 22.5 22.4 Q23.3 23.4 24.1 22.4" fill="none" ${st(PK, 0.9)}/>
  `,
  // Ponyta (flaming pony)
  wn: `
    <path d="M14 38.5 C14 31 16.5 27 19 24 L13.5 22.5 C10.5 22 9.5 18.5 11.5 16.8 L18 11.2 C20 9.4 23 8.8 25 9.2 C30 10.2 33 15 33 22 C33 28 31.5 33 31.5 38.5Z" fill="#fef3c7" ${st(PK)}/>
    <path d="M14 36 H19.5 V38.5 H14Z" fill="#a16207" ${st(PK, 1)}/>
    <path d="M26 36 H31.5 V38.5 H26Z" fill="#a16207" ${st(PK, 1)}/>
    <path d="M21 9.6 L21.5 5.5 L24 9.2Z" fill="#fef3c7" ${st(PK, 1.1)}/>
    <path d="M24 9.3 C25 5 28.5 6 28 2 C32.5 4 33.5 8 33 10.5 C36.5 10.5 37.5 14.5 35.5 16.5 C38.5 18 37.5 22.5 34.5 23.5 C36.5 27 34.5 31 32.2 32 L32.5 22 C32.5 16 29.5 11.5 24 9.3Z" fill="#f97316" ${st(PK)}/>
    <path d="M27 10 C28 7.5 30 8 30 5.5 C32 7.5 32 10 31.3 11.5 C33.5 12.5 34 15 33 16.5 C35 18.5 34.5 21 33 22 L32.4 18 C31.8 14.5 30 12 27 10Z" fill="#facc15"/>
    <path d="M17 35 C16 33 17.5 32 17 30 C19 31.5 19 33.5 18.5 35Z" fill="#f97316"/>
    <path d="M29 35 C28 33 29.5 32 29 30 C31 31.5 31 33.5 30.5 35Z" fill="#f97316"/>
    ${shinyEye(18.2, 14.2, 1.5, 1.9, '#7f1d1d')}
    <circle cx="12.6" cy="18.6" r="0.6" fill="#78350f"/>
    <path d="M10.8 19.8 Q12.5 21.2 14.5 20.8" fill="none" ${st(PK, 0.9)}/>
  `,
  // Bulbasaur
  wb: `
    <path d="M14.5 21 C12.5 13.5 17.5 5.5 22.5 4.5 C27.5 5.5 32.5 13.5 30.5 21Z" fill="#22c55e" ${st(PK)}/>
    <path d="M22.5 5.5 V20 M18.3 9 C17 13 17 17 18 20.5 M26.7 9 C28 13 28 17 27 20.5" fill="none" stroke="#15803d" stroke-width="1"/>
    <path d="M20 8 C18.8 10 18.5 12 18.7 14" fill="none" stroke="#86efac" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M13.5 22 L11.5 15.5 L17 19.5Z" fill="#5eead4" ${st(PK)}/>
    <path d="M31.5 22 L33.5 15.5 L28 19.5Z" fill="#5eead4" ${st(PK)}/>
    <ellipse cx="22.5" cy="33" rx="11" ry="5.5" fill="#5eead4" ${st(PK)}/>
    <ellipse cx="14.5" cy="37.5" rx="3" ry="2" fill="#5eead4" ${st(PK)}/>
    <ellipse cx="30.5" cy="37.5" rx="3" ry="2" fill="#5eead4" ${st(PK)}/>
    <path d="M11 27 C11 21 16 18.5 22.5 18.5 C29 18.5 34 21 34 27 C34 31 29 33 22.5 33 C16 33 11 31 11 27Z" fill="#5eead4" ${st(PK)}/>
    <circle cx="14.6" cy="22.8" r="1.1" fill="#0d9488"/>
    <circle cx="30.2" cy="22.6" r="0.9" fill="#0d9488"/>
    <circle cx="22.5" cy="21" r="1.2" fill="#0d9488"/>
    <circle cx="26" cy="20.3" r="0.7" fill="#0d9488"/>
    <ellipse cx="17.3" cy="25.3" rx="2.3" ry="2.5" fill="#ffffff" ${st(PK, 0.9)}/>
    ${shinyEye(17.9, 25.6, 1.4, 1.8, '#dc2626')}
    <ellipse cx="27.7" cy="25.3" rx="2.3" ry="2.5" fill="#ffffff" ${st(PK, 0.9)}/>
    ${shinyEye(27.1, 25.6, 1.4, 1.8, '#dc2626')}
    <circle cx="21.6" cy="27.6" r="0.35" fill="#111827"/>
    <circle cx="23.4" cy="27.6" r="0.35" fill="#111827"/>
    <path d="M18.5 29.3 Q22.5 31.8 26.5 29.3" fill="none" ${st(PK, 1)}/>
  `,
  // Snorlax
  wr: `
    <path d="M8.5 38.5 C6.5 28 10 17 22.5 16 C35 17 38.5 28 36.5 38.5Z" fill="#155e75" ${st(PK)}/>
    <path d="M14 15 L13.5 7.5 L19 12.5Z" fill="#155e75" ${st(PK)}/>
    <path d="M31 15 L31.5 7.5 L26 12.5Z" fill="#155e75" ${st(PK)}/>
    <circle cx="22.5" cy="16.5" r="8.5" fill="#155e75" ${st(PK)}/>
    <path d="M15.5 18 C16 14.5 19 13.8 22.5 15 C26 13.8 29 14.5 29.5 18 C29.5 22.5 26.5 24.5 22.5 24.5 C18.5 24.5 15.5 22.5 15.5 18Z" fill="#fef3c7" ${st(PK, 1)}/>
    <path d="M17.8 18 H20.8 M24.2 18 H27.2" fill="none" ${st(PK, 1.1)}/>
    <path d="M19.5 21 Q22.5 23 25.5 21" fill="none" ${st(PK, 1)}/>
    <path d="M20.3 21.4 L20.9 20 L21.5 21.8Z M23.5 21.8 L24.1 20 L24.7 21.4Z" fill="#ffffff" ${st(PK, 0.6)}/>
    <ellipse cx="22.5" cy="31.5" rx="10" ry="6.8" fill="#fef3c7" ${st(PK, 1.1)}/>
    <ellipse cx="13" cy="38" rx="4.2" ry="2.4" fill="#fef3c7" ${st(PK)}/>
    <ellipse cx="32" cy="38" rx="4.2" ry="2.4" fill="#fef3c7" ${st(PK)}/>
    <path d="M11.3 37 v1.6 M13 36.8 v1.8 M14.7 37 v1.6 M30.3 37 v1.6 M32 36.8 v1.8 M33.7 37 v1.6" stroke="#a8a29e" stroke-width="0.7"/>
  `,
  // Mew
  wq: `
    ${outlinedStroke('M27.5 32 C35.5 32.5 39.5 25 36.5 17.5 C35 13.5 37 9.5 40 9.5', '#f9a8d4', 2, PK)}
    <ellipse cx="40.3" cy="9" rx="2.4" ry="3" fill="#f9a8d4" ${st(PK)}/>
    <ellipse cx="22" cy="31" rx="6" ry="7" fill="#f9a8d4" ${st(PK)}/>
    <ellipse cx="18.8" cy="38" rx="2.6" ry="1.7" fill="#f9a8d4" ${st(PK)}/>
    <ellipse cx="25.2" cy="38" rx="2.6" ry="1.7" fill="#f9a8d4" ${st(PK)}/>
    <ellipse cx="16.3" cy="28.8" rx="2.1" ry="1.4" fill="#f9a8d4" ${st(PK, 1.1)}/>
    <ellipse cx="27.7" cy="28.8" rx="2.1" ry="1.4" fill="#f9a8d4" ${st(PK, 1.1)}/>
    <path d="M14.5 13.5 L13.5 4.5 L20 10Z" fill="#f9a8d4" ${st(PK)}/>
    <path d="M29.5 13.5 L30.5 4.5 L24 10Z" fill="#f9a8d4" ${st(PK)}/>
    <path d="M15.3 11.5 L14.8 7 L18.2 10Z M28.7 11.5 L29.2 7 L25.8 10Z" fill="#fbcfe8"/>
    <circle cx="22" cy="18" r="8.6" fill="#f9a8d4" ${st(PK)}/>
    <ellipse cx="18.6" cy="18.3" rx="2.3" ry="3.1" fill="#ffffff" ${st(PK, 1)}/>
    ${shinyEye(18.9, 18.8, 1.5, 2.3, '#2563eb')}
    <ellipse cx="25.4" cy="18.3" rx="2.3" ry="3.1" fill="#ffffff" ${st(PK, 1)}/>
    ${shinyEye(25.1, 18.8, 1.5, 2.3, '#2563eb')}
    <path d="M20.6 23.2 Q22 24.4 23.4 23.2" fill="none" ${st(PK, 0.9)}/>
    <path d="M7 12 l0.8 2 2 0.8 -2 0.8 -0.8 2 -0.8 -2 -2 -0.8 2 -0.8z" fill="#f472b6"/>
  `,
  // Charizard
  wk: `
    <path d="M16 22 L3 9 L5 17.5 L2 19.5 L7 23.5 L4 28 L14 28Z" fill="#fb923c" ${st(PK)}/>
    <path d="M14.8 23.2 L5.5 13 L7 18.5 L5 20.5 L9 23.8 L7 26.8 L13.5 27Z" fill="#0d9488"/>
    <path d="M29 22 L42 9 L40 17.5 L43 19.5 L38 23.5 L41 28 L31 28Z" fill="#fb923c" ${st(PK)}/>
    <path d="M30.2 23.2 L39.5 13 L38 18.5 L40 20.5 L36 23.8 L38 26.8 L31.5 27Z" fill="#0d9488"/>
    ${outlinedStroke('M29 35 C35 35.5 38 31 37 26.5', '#fb923c', 2.6, PK)}
    <path d="M37 26.5 C34 23.5 35.5 19.5 37 17 C38 20 41.5 21 40.5 24 C40 26 38.5 27 37 26.5Z" fill="#f97316" ${st(PK, 1)}/>
    <path d="M37.3 25.5 C36 23.5 36.8 21.5 37.5 20.3 C38 22 39.6 22.8 39.1 24.3 C38.8 25.3 38 25.8 37.3 25.5Z" fill="#fde047"/>
    <ellipse cx="22.5" cy="30" rx="8.2" ry="8.6" fill="#fb923c" ${st(PK)}/>
    <ellipse cx="22.5" cy="31.5" rx="5" ry="6.5" fill="#fde68a" ${st(PK, 1)}/>
    <path d="M18.5 29 H26.5 M18 32 H27 M18.7 35 H26.3" stroke="#f59e0b" stroke-width="0.7"/>
    <ellipse cx="16.8" cy="38.2" rx="3.6" ry="2.1" fill="#fb923c" ${st(PK)}/>
    <ellipse cx="28.2" cy="38.2" rx="3.6" ry="2.1" fill="#fb923c" ${st(PK)}/>
    ${outlinedStroke('M15.2 26.5 L12.5 29.5', '#fb923c', 2, PK)}
    ${outlinedStroke('M29.8 26.5 L32.5 29.5', '#fb923c', 2, PK)}
    <path d="M18 11.5 L16 4.5 L20.5 10Z" fill="#fb923c" ${st(PK)}/>
    <path d="M27 11.5 L29 4.5 L24.5 10Z" fill="#fb923c" ${st(PK)}/>
    <ellipse cx="22.5" cy="15" rx="6.5" ry="6" fill="#fb923c" ${st(PK)}/>
    <ellipse cx="22.5" cy="18.6" rx="4.6" ry="3.1" fill="#fb923c" ${st(PK, 1)}/>
    <path d="M18.6 13.4 L21.3 14.4 L20.8 16 L19 15.5Z" fill="#ffffff" ${st(PK, 0.8)}/>
    <circle cx="20.2" cy="14.9" r="0.75" fill="#0e7490"/>
    <path d="M26.4 13.4 L23.7 14.4 L24.2 16 L26 15.5Z" fill="#ffffff" ${st(PK, 0.8)}/>
    <circle cx="24.8" cy="14.9" r="0.75" fill="#0e7490"/>
    <circle cx="21.4" cy="17.9" r="0.4" fill="#7c2d12"/>
    <circle cx="23.6" cy="17.9" r="0.4" fill="#7c2d12"/>
    <path d="M19.4 19.9 Q22.5 21.6 25.6 19.9" fill="none" ${st(PK, 0.9)}/>
    <path d="M20.4 20.3 L20.9 21.5 L21.4 20.6Z M24.6 20.3 L24.1 21.5 L23.6 20.6Z" fill="#ffffff"/>
  `,
  // Gastly
  bp: `
    <path d="M22.5 7 C30 6 37 11 36.5 19 C39 22 37 27 34 27 C35 31 31 34 28 32 C26 35 19 35 17 32 C14 34 10 31 11 27 C8 27 6 22 8.5 19 C8 11 15 6 22.5 7Z" fill="#a855f7" fill-opacity="0.45" stroke="#7c3aed" stroke-width="1" stroke-opacity="0.8"/>
    <circle cx="22.5" cy="21" r="9" fill="#1e1b2e" ${st(PK)}/>
    <path d="M15.8 17.8 L21 20.2 L20.4 22.4 Q16.6 22.4 15.8 17.8Z" fill="#ffffff" ${st(PK, 0.8)}/>
    <circle cx="19.3" cy="20.9" r="0.9" fill="#111827"/>
    <path d="M29.2 17.8 L24 20.2 L24.6 22.4 Q28.4 22.4 29.2 17.8Z" fill="#ffffff" ${st(PK, 0.8)}/>
    <circle cx="25.7" cy="20.9" r="0.9" fill="#111827"/>
    <path d="M16.5 24 Q22.5 30.5 28.5 24 Q22.5 26.5 16.5 24Z" fill="#9f1239" ${st(PK, 0.9)}/>
    <path d="M18.6 24.9 L19.6 26.9 L20.5 25.5Z M24.5 25.5 L25.4 26.9 L26.4 24.9Z" fill="#ffffff"/>
  `,
  // Umbreon
  bn: `
    <path d="M28.5 37 C35 37 37.5 31 35 25.5 C37.5 27.5 41 29 40 33.5 C39 37.5 34.5 39.5 29.5 39.5Z" fill="#2b3240" ${st('#05070c')}/>
    <path d="M36.2 28 Q38.5 28.8 39.5 31" fill="none" stroke="#facc15" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M15 39 C14 32 17 26.5 22.5 26.5 C28 26.5 31 32 30 39Z" fill="#2b3240" ${st('#05070c')}/>
    <path d="M19 31 V39 M26 31 V39" stroke="#05070c" stroke-width="0.9"/>
    <ellipse cx="17" cy="35" rx="1.5" ry="0.8" fill="none" stroke="#facc15" stroke-width="1.2"/>
    <ellipse cx="28" cy="35" rx="1.5" ry="0.8" fill="none" stroke="#facc15" stroke-width="1.2"/>
    <path d="M17 17 L10 2.5 L20.5 12.5Z" fill="#2b3240" ${st('#05070c')}/>
    <path d="M28 17 L35 2.5 L24.5 12.5Z" fill="#2b3240" ${st('#05070c')}/>
    <path d="M12.4 7.4 L16.9 9.6 M32.6 7.4 L28.1 9.6" stroke="#facc15" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="22.5" cy="19.5" rx="7.5" ry="7" fill="#2b3240" ${st('#05070c')}/>
    <circle cx="22.5" cy="15" r="1.8" fill="none" stroke="#facc15" stroke-width="1.4"/>
    ${shinyEye(19.4, 20, 1.6, 1.9, '#ef4444', '#450a0a')}
    ${shinyEye(25.6, 20, 1.6, 1.9, '#ef4444', '#450a0a')}
    <path d="M21.4 23.6 Q22.5 24.5 23.6 23.6" fill="none" stroke="#9ca3af" stroke-width="0.8"/>
  `,
  // Haunter
  bb: `
    <path d="M17.5 30 C15 35 19.5 37 21.5 40.5 C24 36.5 29 35.5 27.5 30Z" fill="#7c3aed" fill-opacity="0.75"/>
    <path d="M4.5 21.5 C4.5 18.5 7.5 17.5 8.8 19.5 L9.6 17.6 L10.6 20.4 L11.8 19.2 L11.3 23 C10.3 24.8 5.8 24.8 4.5 21.5Z" fill="#7c3aed" ${st(PK, 1.1)}/>
    <path d="M40.5 21.5 C40.5 18.5 37.5 17.5 36.2 19.5 L35.4 17.6 L34.4 20.4 L33.2 19.2 L33.7 23 C34.7 24.8 39.2 24.8 40.5 21.5Z" fill="#7c3aed" ${st(PK, 1.1)}/>
    <path d="M11 25 C10 18.5 12 13 15 11 L14 5.5 L18 9.5 L20 3.5 L22.5 8.5 L25 3.5 L27 9.5 L31 5.5 L30 11 C33 13 35 18.5 34 25 C33 30.5 28 33 22.5 33 C17 33 12 30.5 11 25Z" fill="#7c3aed" ${st(PK)}/>
    <path d="M15.3 17.5 L21 20 L20.4 22.3 Q16.3 22.3 15.3 17.5Z" fill="#ffffff" ${st(PK, 0.8)}/>
    <circle cx="19.2" cy="20.9" r="0.95" fill="#111827"/>
    <path d="M29.7 17.5 L24 20 L24.6 22.3 Q28.7 22.3 29.7 17.5Z" fill="#ffffff" ${st(PK, 0.8)}/>
    <circle cx="25.8" cy="20.9" r="0.95" fill="#111827"/>
    <path d="M15.5 24.5 Q22.5 31.5 29.5 24.5 Q22.5 27.5 15.5 24.5Z" fill="#4c0519" ${st(PK, 0.9)}/>
    <path d="M20.5 27.3 Q22.5 31 24.5 27.3Z" fill="#f472b6"/>
    <path d="M17.8 25.4 L18.8 27.2 L19.7 25.9Z M25.3 25.9 L26.2 27.2 L27.2 25.4Z" fill="#ffffff"/>
  `,
  // Onix
  br: `
    <ellipse cx="15.5" cy="35.5" rx="6.5" ry="4.6" fill="#a8a29e" ${st(PK)}/>
    <ellipse cx="28.5" cy="35" rx="5.8" ry="4.3" fill="#a8a29e" ${st(PK)}/>
    <ellipse cx="25" cy="28.5" rx="6" ry="4.5" fill="#a8a29e" ${st(PK)}/>
    <ellipse cx="19.5" cy="23" rx="5.6" ry="4.1" fill="#a8a29e" ${st(PK)}/>
    <path d="M13 34 l2 1.5 M30 33.5 l-1.5 2 M23 27.5 l2 1.2 M18 22 l1.8 1" stroke="#78716c" stroke-width="0.9" stroke-linecap="round"/>
    <path d="M25 9 C25 5.5 27 3 30.5 2.5 C28.8 4.2 28.3 6.3 28.3 9.6Z" fill="#a8a29e" ${st(PK)}/>
    <path d="M13.5 16.5 C12.5 10.5 16.5 7.5 22.5 7.5 C28.5 7.5 32.5 10.5 31.5 16.5 C30.5 20 26.5 21 22.5 21 C18.5 21 14.5 20 13.5 16.5Z" fill="#a8a29e" ${st(PK)}/>
    <path d="M16 11 C17.5 9.5 19.5 9 21 9" fill="none" stroke="#e7e5e4" stroke-width="1" stroke-linecap="round"/>
    <path d="M16.8 12.8 L20.6 14 L20.1 15.8 L17.4 15.2Z" fill="#111827"/>
    <path d="M28.2 12.8 L24.4 14 L24.9 15.8 L27.6 15.2Z" fill="#111827"/>
    <circle cx="19" cy="14.3" r="0.4" fill="#ffffff"/>
    <circle cx="26" cy="14.3" r="0.4" fill="#ffffff"/>
    <path d="M18 18.2 Q22.5 19.6 27 18.2" fill="none" ${st(PK, 1)}/>
  `,
  // Gengar
  bq: `
    <path d="M10.5 21.5 L5 19.5 L9.8 26Z" fill="#6d28d9" ${st(PK)}/>
    <path d="M34.5 21.5 L40 19.5 L35.2 26Z" fill="#6d28d9" ${st(PK)}/>
    <path d="M17.5 12.3 L18.8 7 L21 11.4Z M27.5 12.3 L26.2 7 L24 11.4Z" fill="#6d28d9" ${st(PK)}/>
    <path d="M9 30 C8 22.5 11 16.5 14 14.5 L12 6 L18.5 11.8 C20.5 11.2 24.5 11.2 26.5 11.8 L33 6 L31 14.5 C34 16.5 37 22.5 36 30 C35 36 30 38.5 22.5 38.5 C15 38.5 10 36 9 30Z" fill="#6d28d9" ${st(PK)}/>
    <path d="M14.3 18.8 L20.5 21.3 L19.5 24 Q15.3 23.5 14.3 18.8Z" fill="#ef4444" ${st(PK, 0.8)}/>
    <circle cx="18.4" cy="22.1" r="0.9" fill="#111827"/>
    <path d="M30.7 18.8 L24.5 21.3 L25.5 24 Q29.7 23.5 30.7 18.8Z" fill="#ef4444" ${st(PK, 0.8)}/>
    <circle cx="26.6" cy="22.1" r="0.9" fill="#111827"/>
    <path d="M13 26 Q22.5 35.5 32 26 Q22.5 30.5 13 26Z" fill="#ffffff" ${st(PK, 0.9)}/>
    <path d="M14.5 27.2 Q22.5 33.2 30.5 27.2" fill="none" stroke="#9ca3af" stroke-width="0.6"/>
    <path d="M17.5 28 v2.6 M20.5 28.9 v3 M24.5 28.9 v3 M27.5 28 v2.6" stroke="#9ca3af" stroke-width="0.6"/>
    <ellipse cx="9.3" cy="31" rx="2.6" ry="2" fill="#6d28d9" ${st(PK)}/>
    <ellipse cx="35.7" cy="31" rx="2.6" ry="2" fill="#6d28d9" ${st(PK)}/>
    <ellipse cx="17" cy="38.8" rx="3.6" ry="1.6" fill="#6d28d9" ${st(PK)}/>
    <ellipse cx="28" cy="38.8" rx="3.6" ry="1.6" fill="#6d28d9" ${st(PK)}/>
  `,
  // Mewtwo
  bk: `
    <circle cx="9" cy="21" r="5.8" fill="#c084fc" fill-opacity="0.35"/>
    <circle cx="9" cy="21" r="3.8" fill="#3b0764" stroke="#c084fc" stroke-width="1.2"/>
    <path d="M7.3 20.2 q1.7 -1.7 3.4 0" fill="none" stroke="#e9d5ff" stroke-width="0.8"/>
    ${outlinedStroke('M27 33 C35 34 38.5 28 36.5 22 C35.5 19 36.5 17 38.5 16', '#a855f7', 3, PK)}
    <path d="M17.5 31 L16 39 H20.5 L21.5 32Z M27.5 31 L29 39 H24.5 L23.5 32Z" fill="#e9d5ff" ${st(PK)}/>
    <path d="M17 32 C16.5 26 18.5 21.5 22.5 21.5 C26.5 21.5 28.5 26 28 32 C26 33.5 19 33.5 17 32Z" fill="#e9d5ff" ${st(PK)}/>
    <path d="M19.8 32.5 C19.6 28 20.8 25.5 22.5 25.5 C24.2 25.5 25.4 28 25.2 32.5Z" fill="#a855f7" ${st(PK, 0.9)}/>
    ${outlinedStroke('M18.5 24.5 L13 22', '#e9d5ff', 2.4, PK)}
    ${outlinedStroke('M26.5 24.5 L30.5 28.5', '#e9d5ff', 2.4, PK)}
    ${outlinedStroke('M26.5 14.5 C30.5 14.5 31 18 27.5 21.5', '#e9d5ff', 1.6, PK)}
    <path d="M18.6 12.5 L17 6 L21.2 11Z M26.4 12.5 L28 6 L23.8 11Z" fill="#e9d5ff" ${st(PK)}/>
    <ellipse cx="22.5" cy="15" rx="5.2" ry="4.6" fill="#e9d5ff" ${st(PK)}/>
    <path d="M19 14.3 L21.7 15.2 L21.2 16.6 L19.2 16Z" fill="#7e22ce"/>
    <path d="M26 14.3 L23.3 15.2 L23.8 16.6 L25.8 16Z" fill="#7e22ce"/>
    <path d="M21.6 18.2 H23.4" fill="none" ${st(PK, 0.8)}/>
  `,
};

function pokemonPiece(color, type) {
  return wrapSvg(pokeBase(color) + (POKEMON_ART[color + type] || ''));
}

/* ==================================================================
 * EEVEE & EEVEELUTIONS
 * Pawn=Eevee, Knight=Flareon, Bishop=Jolteon,
 * Rook=Vaporeon, Queen=Espeon, King=Umbreon.
 * White = lighter sunlit shades (Poké Ball plinth)
 * Black = darker moonlit shades (Master Ball plinth)
 * ================================================================== */
const EEVEE_PALETTE = {
  w: {
    eeveeFur: '#e7b980',
    eeveeMane: '#fffbeb',
    eeveeInner: '#92400e',
    eeveeEye: '#451a03',
    flareFur: '#fb923c',
    flareMane: '#fde047',
    flareInner: '#9a3412',
    joltFur: '#fde047',
    joltRuff: '#ffffff',
    joltInner: '#854d0e',
    vapBody: '#67e8f9',
    vapFin: '#38bdf8',
    vapFrill: '#f0f9ff',
    vapRidge: '#0284c7',
    espBody: '#e9d5ff',
    espInner: '#a855f7',
    espGem: '#f43f5e',
    espEye: '#7e22ce',
    umbBody: '#64748b',
    umbRing: '#fef08a',
    umbEye: '#f87171',
    umbPupil: '#7f1d1d',
    umbStroke: '#1e293b',
  },
  b: {
    eeveeFur: '#854d27',
    eeveeMane: '#d6b081',
    eeveeInner: '#3b1d0a',
    eeveeEye: '#1c1917',
    flareFur: '#c2410c',
    flareMane: '#d97706',
    flareInner: '#431407',
    joltFur: '#ca8a04',
    joltRuff: '#cbd5e1',
    joltInner: '#422006',
    vapBody: '#0e7490',
    vapFin: '#1d4ed8',
    vapFrill: '#94a3b8',
    vapRidge: '#1e3a8a',
    espBody: '#7e22ce',
    espInner: '#3b0764',
    espGem: '#be123c',
    espEye: '#3b0764',
    umbBody: '#1e2430',
    umbRing: '#eab308',
    umbEye: '#dc2626',
    umbPupil: '#450a0a',
    umbStroke: '#05070c',
  },
};

function eeveePiece(color, type) {
  const c = EEVEE_PALETTE[color];
  let art = '';

  switch (type) {
    // Eevee (Pawn)
    case 'p':
      art = `
        <path d="M28 36 C35 35.5 39.5 30 38.5 23.5 C36 24.5 34 26 33.5 28 C32 29.5 30 32.5 27.5 34Z" fill="${c.eeveeFur}" ${st(PK)}/>
        <path d="M34.2 26.8 L35.4 25 L36.5 26.2 L38.5 23.5 C39 26.2 38.2 28.8 36.2 30.2 L35 28.5 L33.8 29.5Z" fill="${c.eeveeMane}"/>
        <path d="M15.5 38.5 C15 32.5 17.5 28 22.5 28 C27.5 28 30 32.5 29.5 38.5Z" fill="${c.eeveeFur}" ${st(PK)}/>
        <path d="M19.5 32.5 V38.5 M25.5 32.5 V38.5" stroke="${PK}" stroke-width="0.9"/>
        <path d="M14 27.5 C12.5 25 15 23 17.5 24 C19 22 21.5 22.5 22.5 24 C23.5 22.5 26 22 27.5 24 C30 23 32.5 25 31 27.5 C31.5 30 28.5 31.5 26 30.5 C24.5 32.5 20.5 32.5 19 30.5 C16.5 31.5 13.5 30 14 27.5Z" fill="${c.eeveeMane}" ${st(PK, 1.2)}/>
        <path d="M16.5 16.5 L8.5 5.5 L20.5 13Z" fill="${c.eeveeFur}" ${st(PK)}/>
        <path d="M15.5 15 L10.8 8 L18.5 13Z" fill="${c.eeveeInner}"/>
        <path d="M28.5 16.5 L36.5 5.5 L24.5 13Z" fill="${c.eeveeFur}" ${st(PK)}/>
        <path d="M29.5 15 L34.2 8 L26.5 13Z" fill="${c.eeveeInner}"/>
        <ellipse cx="22.5" cy="19.2" rx="7.5" ry="6.8" fill="${c.eeveeFur}" ${st(PK)}/>
        <path d="M20.5 12.6 L22.5 9.8 L24.5 12.6" fill="${c.eeveeFur}" ${st(PK, 1.1)}/>
        ${shinyEye(19.2, 19.2, 1.6, 2.0, c.eeveeEye)}
        ${shinyEye(25.8, 19.2, 1.6, 2.0, c.eeveeEye)}
        <polygon points="22,21.2 23,21.2 22.5,21.9" fill="${PK}"/>
        <path d="M20.8 22.8 Q21.7 23.7 22.5 22.8 Q23.3 23.7 24.2 22.8" fill="none" ${st(PK, 0.9)}/>
      `;
      break;

    // Flareon (Knight)
    case 'n':
      art = `
        <path d="M28.5 37 C36.5 36 41 29.5 39.5 21.5 C37 22.5 35.5 24.5 34.5 23 C33 25 32.5 28 30 31.5Z" fill="${c.flareMane}" ${st(PK)}/>
        <path d="M15 38.5 C14.5 32 17 27.5 22.5 27.5 C28 27.5 30.5 32 30 38.5Z" fill="${c.flareFur}" ${st(PK)}/>
        <path d="M19.3 32.5 V38.5 M25.7 32.5 V38.5" stroke="${PK}" stroke-width="0.9"/>
        <path d="M13 27.5 C11.5 24.5 14.5 22.5 17 23.8 C19 21.8 21.5 22.2 22.5 23.8 C23.5 22.2 26 21.8 28 23.8 C30.5 22.5 33.5 24.5 32 27.5 C32.5 30.2 29.5 32 26.5 31 C24.5 33.2 20.5 33.2 18.5 31 C15.5 32 12.5 30.2 13 27.5Z" fill="${c.flareMane}" ${st(PK, 1.2)}/>
        <path d="M16.5 16.5 L9 4.5 L20.5 13Z" fill="${c.flareFur}" ${st(PK)}/>
        <path d="M15.4 14.8 L11.2 7.5 L18.5 13Z" fill="${c.flareInner}"/>
        <path d="M28.5 16.5 L36 4.5 L24.5 13Z" fill="${c.flareFur}" ${st(PK)}/>
        <path d="M29.6 14.8 L33.8 7.5 L26.5 13Z" fill="${c.flareInner}"/>
        <ellipse cx="22.5" cy="19.2" rx="7.3" ry="6.6" fill="${c.flareFur}" ${st(PK)}/>
        <path d="M19.5 13.4 C19.5 9.8 22.2 7.5 23.2 6.8 C23.5 9.2 25.5 10.2 25.2 13.4 C23.8 14.2 21.2 14.2 19.5 13.4Z" fill="${c.flareMane}" ${st(PK, 1.1)}/>
        ${shinyEye(19.3, 19.2, 1.5, 1.9, '#1c1917')}
        ${shinyEye(25.7, 19.2, 1.5, 1.9, '#1c1917')}
        <polygon points="22,21.2 23,21.2 22.5,21.8" fill="${PK}"/>
        <path d="M21 22.8 Q22.5 23.9 24 22.8" fill="none" ${st(PK, 0.9)}/>
      `;
      break;

    // Jolteon (Bishop)
    case 'b':
      art = `
        <path d="M29 31 L36.5 27.5 L33.5 31.5 L38.5 31.5 L32 36.5Z" fill="${c.joltFur}" ${st(PK, 1.2)}/>
        <path d="M15.5 38.5 C15 32 17.5 27.5 22.5 27.5 C27.5 27.5 30 32 29.5 38.5Z" fill="${c.joltFur}" ${st(PK)}/>
        <path d="M19.5 32.5 V38.5 M25.5 32.5 V38.5" stroke="${PK}" stroke-width="0.9"/>
        <path d="M11 26.5 L15.5 24 L13 21.5 L18.5 23.5 L22.5 25 L26.5 23.5 L32 21.5 L29.5 24 L34 26.5 L28.5 28.5 L30.5 31.8 L25 29.8 L22.5 33.2 L20 29.8 L14.5 31.8 L16.5 28.5Z" fill="${c.joltRuff}" ${st(PK, 1.1)}/>
        <path d="M16.5 16.5 L9 3.5 L20.8 12.8Z" fill="${c.joltFur}" ${st(PK)}/>
        <path d="M15.4 14.5 L11.5 7 L18.7 12.6Z" fill="${c.joltInner}"/>
        <path d="M28.5 16.5 L36 3.5 L24.2 12.8Z" fill="${c.joltFur}" ${st(PK)}/>
        <path d="M29.6 14.5 L33.5 7 L26.3 12.6Z" fill="${c.joltInner}"/>
        <path d="M15 20.5 L11.5 19.5 L14 22.5Z M30 20.5 L33.5 19.5 L31 22.5Z" fill="${c.joltFur}" ${st(PK, 1)}/>
        <ellipse cx="22.5" cy="19" rx="7.2" ry="6.5" fill="${c.joltFur}" ${st(PK)}/>
        <path d="M19.8 13 L21.5 9.5 L22.8 12 L24.5 10 L25 13" fill="${c.joltFur}" ${st(PK, 1)}/>
        ${shinyEye(19.4, 19.2, 1.5, 1.8, '#111827')}
        ${shinyEye(25.6, 19.2, 1.5, 1.8, '#111827')}
        <polygon points="22,21.2 23,21.2 22.5,21.8" fill="${PK}"/>
        <path d="M21 22.8 Q22.5 23.6 24 22.8" fill="none" ${st(PK, 0.9)}/>
      `;
      break;

    // Vaporeon (Rook)
    case 'r':
      art = `
        <path d="M28.5 37 C34.5 37 37.5 32.5 36.8 27 C36 27 34.5 28.5 33.5 30.5 C32 33 30 34.5 28 35Z" fill="${c.vapBody}" ${st(PK)}/>
        <path d="M36.5 27.5 C34.5 24 36.5 21 39 20.5 C38.5 23 39.2 24.8 41.2 25.8 C39.5 27.8 37.8 28.2 36.5 27.5Z" fill="${c.vapFin}" ${st(PK, 1.1)}/>
        <path d="M15.2 38.5 C14.5 32 17 27.5 22.5 27.5 C28 27.5 30.5 32 29.8 38.5Z" fill="${c.vapBody}" ${st(PK)}/>
        <path d="M19.5 32.5 V38.5 M25.5 32.5 V38.5" stroke="${PK}" stroke-width="0.9"/>
        <path d="M12.5 26 C12 23.5 15.5 23 18 24.5 C20 23.5 25 23.5 27 24.5 C29.5 23 33 23.5 32.5 26 C31.5 28.8 28 29.8 26 28.8 C24.2 30.6 20.8 30.6 19 28.8 C17 29.8 13.5 28.8 12.5 26Z" fill="${c.vapFrill}" ${st(PK, 1.1)}/>
        <path d="M15.8 18 C11 17.5 7.5 14 7.5 11.5 C10.5 11 14 12.5 16.8 15Z" fill="${c.vapFin}" ${st(PK, 1.2)}/>
        <path d="M10 13.2 L14.5 15.4 M11.5 15.2 L15 16.5" stroke="${c.vapRidge}" stroke-width="0.8"/>
        <path d="M29.2 18 C34 17.5 37.5 14 37.5 11.5 C34.5 11 31 12.5 28.2 15Z" fill="${c.vapFin}" ${st(PK, 1.2)}/>
        <path d="M35 13.2 L30.5 15.4 M33.5 15.2 L30 16.5" stroke="${c.vapRidge}" stroke-width="0.8"/>
        <path d="M20.2 13.5 L22.5 5.2 L24.8 13.5Z" fill="${c.vapFin}" ${st(PK, 1.2)}/>
        <line x1="22.5" y1="6.8" x2="22.5" y2="12.5" stroke="${c.vapRidge}" stroke-width="0.9"/>
        <ellipse cx="22.5" cy="19.5" rx="7.2" ry="6.5" fill="${c.vapBody}" ${st(PK)}/>
        ${shinyEye(19.4, 19.5, 1.5, 1.9, '#0f172a')}
        ${shinyEye(25.6, 19.5, 1.5, 1.9, '#0f172a')}
        <polygon points="22,21.5 23,21.5 22.5,22.1" fill="${PK}"/>
        <path d="M21 23 Q22.5 24 24 23" fill="none" ${st(PK, 0.9)}/>
      `;
      break;

    // Espeon (Queen)
    case 'q':
      art = `
        ${outlinedStroke('M28 35.5 C34.5 35.5 37.5 30.5 36.5 24.5', c.espBody, 2.2, PK)}
        ${outlinedStroke('M36.5 24.8 C35 21.5 36.5 18.8 38.5 18', c.espBody, 1.5, PK)}
        ${outlinedStroke('M36.5 24.8 C39.2 22.8 40.5 20.5 40.8 18.5', c.espBody, 1.5, PK)}
        <path d="M15.5 38.5 C15 31.5 17.5 26.5 22.5 26.5 C27.5 26.5 30 31.5 29.5 38.5Z" fill="${c.espBody}" ${st(PK)}/>
        <path d="M19.5 31.5 V38.5 M25.5 31.5 V38.5" stroke="${PK}" stroke-width="0.9"/>
        <path d="M16.5 16.5 L8.5 4 L20.8 12.8Z" fill="${c.espBody}" ${st(PK)}/>
        <path d="M15.2 14.5 L11.2 7.5 L18.5 12.6Z" fill="${c.espInner}"/>
        <path d="M28.5 16.5 L36.5 4 L24.2 12.8Z" fill="${c.espBody}" ${st(PK)}/>
        <path d="M29.8 14.5 L33.8 7.5 L26.5 12.6Z" fill="${c.espInner}"/>
        <path d="M15.2 21 L11 22 L15.5 23.2Z M29.8 21 L34 22 L29.5 23.2Z" fill="${c.espBody}" ${st(PK, 1)}/>
        <ellipse cx="22.5" cy="19" rx="7.3" ry="6.7" fill="${c.espBody}" ${st(PK)}/>
        <circle cx="22.5" cy="15.7" r="1.6" fill="${c.espGem}" ${st(PK, 0.8)}/>
        <circle cx="22.1" cy="15.3" r="0.45" fill="#ffffff"/>
        ${shinyEye(19.2, 19.6, 1.6, 2.0, c.espEye)}
        ${shinyEye(25.8, 19.6, 1.6, 2.0, c.espEye)}
        <path d="M21.2 23.1 Q22.5 24 23.8 23.1" fill="none" ${st(PK, 0.85)}/>
      `;
      break;

    // Umbreon (King)
    case 'k':
      art = `
        <path d="M28.5 37 C35 37 37.5 31 35 25.5 C37.5 27.5 41 29 40 33.5 C39 37.5 34.5 39.5 29.5 39.5Z" fill="${c.umbBody}" ${st(c.umbStroke)}/>
        <path d="M36.2 28 Q38.5 28.8 39.5 31" fill="none" stroke="${c.umbRing}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M15 39 C14 32 17 26.5 22.5 26.5 C28 26.5 31 32 30 39Z" fill="${c.umbBody}" ${st(c.umbStroke)}/>
        <path d="M19 31 V39 M26 31 V39" stroke="${c.umbStroke}" stroke-width="0.9"/>
        <ellipse cx="17" cy="35" rx="1.5" ry="0.8" fill="none" stroke="${c.umbRing}" stroke-width="1.2"/>
        <ellipse cx="28" cy="35" rx="1.5" ry="0.8" fill="none" stroke="${c.umbRing}" stroke-width="1.2"/>
        <path d="M17 17 L10 2.5 L20.5 12.5Z" fill="${c.umbBody}" ${st(c.umbStroke)}/>
        <path d="M28 17 L35 2.5 L24.5 12.5Z" fill="${c.umbBody}" ${st(c.umbStroke)}/>
        <path d="M12.4 7.4 L16.9 9.6 M32.6 7.4 L28.1 9.6" stroke="${c.umbRing}" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="22.5" cy="19.5" rx="7.5" ry="7" fill="${c.umbBody}" ${st(c.umbStroke)}/>
        <circle cx="22.5" cy="15" r="1.8" fill="none" stroke="${c.umbRing}" stroke-width="1.4"/>
        ${shinyEye(19.4, 20, 1.6, 1.9, c.umbEye, c.umbPupil)}
        ${shinyEye(25.6, 20, 1.6, 1.9, c.umbEye, c.umbPupil)}
        <path d="M21.4 23.6 Q22.5 24.5 23.6 23.6" fill="none" stroke="#cbd5e1" stroke-width="0.8"/>
      `;
      break;
  }

  return wrapSvg(pokeBase(color) + art);
}

/* ==================================================================
 * HARRY POTTER
 * White = Gryffindor & friends (scarlet plinth, gold rim)
 * Black = Slytherin & dark forces (emerald plinth, silver rim)
 * ================================================================== */
const HP = '#1c1917';
const HP_DARK_OUTLINE = '#64748b';
const HP_SKIN = '#f8d4b4';

function hpBase(color) {
  return color === 'w'
    ? `<ellipse cx="22.5" cy="40.5" rx="12.5" ry="3" fill="#b91c1c" stroke="#facc15" stroke-width="1.5"/>`
    : `<ellipse cx="22.5" cy="40.5" rx="12.5" ry="3" fill="#065f46" stroke="#cbd5e1" stroke-width="1.5"/>`;
}

function hairCurls(circles, fill, outline) {
  return circles
    .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${st(outline, 1.1)}/>`)
    .join('');
}

const HARRY_POTTER_ART = {
  // Hedwig carrying a Hogwarts letter
  wp: `
    <path d="M14 24 C10.5 29.5 11.5 35.5 15.5 38 C14.5 33 15.5 28.5 18 25.5Z" fill="#e2e8f0" ${st(HP)}/>
    <path d="M31 24 C34.5 29.5 33.5 35.5 29.5 38 C30.5 33 29.5 28.5 27 25.5Z" fill="#e2e8f0" ${st(HP)}/>
    <ellipse cx="22.5" cy="29.5" rx="8.6" ry="9.5" fill="#f8fafc" ${st(HP)}/>
    <g fill="#64748b"><circle cx="19" cy="29" r="0.55"/><circle cx="22.5" cy="31" r="0.55"/><circle cx="26" cy="29" r="0.55"/><circle cx="13.5" cy="31" r="0.5"/><circle cx="31.5" cy="31" r="0.5"/><circle cx="15" cy="34.5" r="0.5"/><circle cx="30" cy="34.5" r="0.5"/></g>
    <circle cx="22.5" cy="17" r="7.6" fill="#f8fafc" ${st(HP)}/>
    <path d="M22.5 13 C19.5 11.5 15.8 13.5 16.3 17.5 C16.8 21 20 22.5 22.5 21.3 C25 22.5 28.2 21 28.7 17.5 C29.2 13.5 25.5 11.5 22.5 13Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.8"/>
    <circle cx="19.8" cy="17.2" r="2.1" fill="#facc15" ${st(HP, 0.8)}/>
    <circle cx="19.8" cy="17.2" r="1" fill="#111111"/>
    <circle cx="19.4" cy="16.7" r="0.4" fill="#ffffff"/>
    <circle cx="25.2" cy="17.2" r="2.1" fill="#facc15" ${st(HP, 0.8)}/>
    <circle cx="25.2" cy="17.2" r="1" fill="#111111"/>
    <circle cx="24.8" cy="16.7" r="0.4" fill="#ffffff"/>
    <path d="M21.6 19.3 L23.4 19.3 L22.5 21.8Z" fill="#1c1917"/>
    <rect x="17.5" y="34" width="10" height="6" rx="0.6" fill="#fef3c7" ${st(HP, 1)}/>
    <path d="M17.7 34.3 L22.5 37.5 L27.3 34.3" fill="none" stroke="#a16207" stroke-width="0.8"/>
    <circle cx="22.5" cy="37.5" r="1.1" fill="#b91c1c"/>
    <path d="M19.5 33 v1.6 M21 33 v1.6 M24 33 v1.6 M25.5 33 v1.6" stroke="#57534e" stroke-width="0.9" stroke-linecap="round"/>
  `,
  // Buckbeak the Hippogriff
  wn: `
    <path d="M14.5 39 C13.5 32 15.5 27 18.5 24 L22 18 C24 15 28 14 31 16 C35 19 36 26 35 32 L34 39Z" fill="#a8a29e" ${st(HP)}/>
    <path d="M17 30 l2 1.5 l2 -1.5 M16.5 34 l2 1.5 l2 -1.5" fill="none" stroke="#e7e5e4" stroke-width="0.8"/>
    <path d="M25 22 C31 19.5 39 22 40.5 30 C37.5 28 34.5 29 33.5 33 C31.5 29 28 27 25 22Z" fill="#78716c" ${st(HP)}/>
    <path d="M30 23 C33 24.5 35 26.5 36 29 M28.5 25 C30.5 26.5 32 28.5 32.8 31" fill="none" stroke="#a8a29e" stroke-width="0.8"/>
    <path d="M23.5 10 L26 4.5 L26.8 9 L29.8 6 L28.6 11.5Z" fill="#e7e5e4" ${st(HP, 1)}/>
    <path d="M19 24.5 C14 22.5 13 17 16 13 C19 9 25 9 27.5 12 C29.5 15 28.5 19.5 25 21.5Z" fill="#f5f5f4" ${st(HP)}/>
    <path d="M16.3 14.8 L9 17 C9.8 19.4 13.2 20 16.3 19.2Z" fill="#f59e0b" ${st(HP, 1)}/>
    <path d="M9 17 L8.6 19 L10.4 18.6" fill="#f59e0b" ${st(HP, 0.8)}/>
    <circle cx="19.2" cy="14.3" r="1.5" fill="#ea580c" ${st(HP, 0.6)}/>
    <circle cx="19.2" cy="14.3" r="0.65" fill="#111111"/>
  `,
  // Harry Potter (the bishop — as in the Philosopher's Stone chess game)
  wb: `
    <path d="M11 39 C11 31 15 27 22.5 27 C30 27 34 31 34 39Z" fill="#1c1917" ${st(HP)}/>
    <path d="M16 25 H29 V27.5 C26 30 19 30 16 27.5Z" fill="#b91c1c" ${st(HP, 1)}/>
    <path d="M18.5 25.3 v3.6 M22.5 25.3 v4.2 M26.5 25.3 v3.6" stroke="#facc15" stroke-width="1.3"/>
    <rect x="25" y="28" width="3.5" height="8" fill="#b91c1c" ${st(HP, 1)}/>
    <path d="M25 30.5 h3.5 M25 33 h3.5" stroke="#facc15" stroke-width="1.1"/>
    <circle cx="22.5" cy="17.5" r="7" fill="${HP_SKIN}" ${st(HP)}/>
    <path d="M15.3 16.5 C14.5 10 19 8 22.5 8.5 C27 8 31 10.5 29.7 16.5 L28 14 L27 15.5 L25.5 12.5 L23.5 14.5 L22 12 L20 14.5 L18.5 12.5 L17 15Z" fill="#1c1917" ${st(HP, 1)}/>
    <circle cx="19.8" cy="18" r="2.3" fill="#e0f2fe" fill-opacity="0.35" ${st(HP, 1.1)}/>
    <circle cx="25.2" cy="18" r="2.3" fill="#e0f2fe" fill-opacity="0.35" ${st(HP, 1.1)}/>
    <path d="M22.1 18 h0.8 M17.5 17.6 L15.6 17 M27.5 17.6 L29.4 17" fill="none" ${st(HP, 1)}/>
    <circle cx="19.8" cy="18.2" r="0.75" fill="#15803d"/>
    <circle cx="25.2" cy="18.2" r="0.75" fill="#15803d"/>
    <path d="M24.3 12.9 L25.3 14 L24.4 14.2 L25.4 15.3" fill="none" stroke="#dc2626" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 21.8 Q22.5 22.8 24 21.8" fill="none" ${st(HP, 0.9)}/>
    ${outlinedStroke('M32 31 L38 25', '#78350f', 1.3, HP)}
    <path d="M38.6 22.3 l0.6 1.5 1.5 0.6 -1.5 0.6 -0.6 1.5 -0.6 -1.5 -1.5 -0.6 1.5 -0.6z" fill="#fde047"/>
  `,
  // Rubeus Hagrid with his pink umbrella
  wr: `
    <path d="M7 39 C7 29 12 24 22.5 24 C33 24 38 29 38 39Z" fill="#78350f" ${st(HP)}/>
    <path d="M22.5 27 V39 M15 32 h4 M26 32 h4" fill="none" stroke="#451a03" stroke-width="1"/>
    <path d="M11 22 C9 14 12 6 22.5 5.5 C33 6 36 14 34 22 C34 29 29 33 22.5 33 C16 33 11 29 11 22Z" fill="#44260f" ${st(HP)}/>
    <path d="M14 24 q1.5 1.5 0 3 M31 24 q-1.5 1.5 0 3 M18 28 q1.5 1.5 0 3 M27 28 q-1.5 1.5 0 3 M22.5 29 q1.5 1.5 0 3" fill="none" stroke="#6b3a1a" stroke-width="0.8"/>
    <ellipse cx="22.5" cy="16.5" rx="6.5" ry="5.5" fill="${HP_SKIN}" ${st(HP, 1.1)}/>
    <path d="M16 13 C18 11.5 27 11.5 29 13 C27 10.5 18 10.5 16 13Z" fill="#44260f"/>
    <circle cx="20" cy="15.5" r="1.1" fill="#1c1917"/>
    <circle cx="25" cy="15.5" r="1.1" fill="#1c1917"/>
    <circle cx="19.7" cy="15.1" r="0.35" fill="#ffffff"/>
    <circle cx="24.7" cy="15.1" r="0.35" fill="#ffffff"/>
    <ellipse cx="22.5" cy="18" rx="1.5" ry="1.2" fill="#f4a582" ${st(HP, 0.7)}/>
    <circle cx="18" cy="18.5" r="1.2" fill="#fb7185" fill-opacity="0.6"/>
    <circle cx="27" cy="18.5" r="1.2" fill="#fb7185" fill-opacity="0.6"/>
    <path d="M20 20.5 Q22.5 22 25 20.5" fill="none" ${st(HP, 0.9)}/>
    ${outlinedStroke('M36.5 38 L36.5 23', '#f472b6', 1.6, HP)}
    <path d="M35.2 24 L36.5 18.5 L37.8 24Z" fill="#f472b6" ${st(HP, 1)}/>
    <circle cx="36.5" cy="31" r="2.1" fill="${HP_SKIN}" ${st(HP, 1)}/>
  `,
  // Hermione Granger with her book
  wq: `
    ${hairCurls([[12.5, 23, 4.6], [12.5, 15.5, 4.6], [17, 10, 4.6], [22.5, 8.5, 4.6], [28, 10, 4.6], [32.5, 15.5, 4.6], [32.5, 23, 4.6], [14.5, 28, 3.5], [30.5, 28, 3.5]], '#92400e', HP)}
    <path d="M11 39 C11 31 15 28 22.5 28 C30 28 34 31 34 39Z" fill="#1c1917" ${st(HP)}/>
    <path d="M19 28.5 L22.5 33 L26 28.5Z" fill="#ffffff" ${st(HP, 0.9)}/>
    <path d="M22 30 L23 30 L23.6 35 L22.5 36.5 L21.4 35Z" fill="#b91c1c" stroke="#facc15" stroke-width="0.6"/>
    <ellipse cx="22.5" cy="18.5" rx="6.2" ry="6.8" fill="${HP_SKIN}" ${st(HP)}/>
    <path d="M16.5 15.5 C17 11 20 10 22.5 10.5 C25 10 28 11 28.5 15.5 C26 13 24 12.8 22.5 13.5 C21 12.8 19 13 16.5 15.5Z" fill="#92400e" ${st(HP, 0.9)}/>
    <ellipse cx="20" cy="18.5" rx="0.9" ry="1.1" fill="#5b3716"/>
    <ellipse cx="25" cy="18.5" rx="0.9" ry="1.1" fill="#5b3716"/>
    <path d="M18.8 17 l-0.6 -0.6 M26.2 17 l0.6 -0.6" ${st(HP, 0.7)}/>
    <circle cx="18.3" cy="21" r="1" fill="#fda4af" fill-opacity="0.6"/>
    <circle cx="26.7" cy="21" r="1" fill="#fda4af" fill-opacity="0.6"/>
    <path d="M20.5 22 Q22.5 23.5 24.5 22" fill="none" ${st(HP, 0.9)}/>
    <rect x="5.5" y="30" width="7.5" height="8.5" rx="0.8" fill="#7f1d1d" ${st(HP, 1)}/>
    <path d="M7 32.5 h4.5 M7 34.2 h3" stroke="#facc15" stroke-width="0.8"/>
    ${outlinedStroke('M32 32 L38 26', '#a16207', 1.3, HP)}
    <path d="M38.6 23.3 l0.6 1.5 1.5 0.6 -1.5 0.6 -0.6 1.5 -0.6 -1.5 -1.5 -0.6 1.5 -0.6z" fill="#fde047"/>
  `,
  // Albus Dumbledore
  wk: `
    <path d="M10 39 C11 31 15 27 22.5 27 C30 27 34 31 35 39Z" fill="#6d28d9" ${st(HP)}/>
    <path d="M13.5 33 l0.5 1.2 1.2 0.5 -1.2 0.5 -0.5 1.2 -0.5 -1.2 -1.2 -0.5 1.2 -0.5z M31 32 l0.5 1.2 1.2 0.5 -1.2 0.5 -0.5 1.2 -0.5 -1.2 -1.2 -0.5 1.2 -0.5z" fill="#facc15"/>
    <path d="M15.5 15 C13 19 13 24 15 28 L17 21Z" fill="#f1f5f9" ${st(HP, 1)}/>
    <path d="M29.5 15 C32 19 32 24 30 28 L28 21Z" fill="#f1f5f9" ${st(HP, 1)}/>
    <ellipse cx="22.5" cy="17.5" rx="5.5" ry="5" fill="${HP_SKIN}" ${st(HP)}/>
    <path d="M16.5 20 C15.5 27 18 34 22.5 37.5 C27 34 29.5 27 28.5 20 C26 22 19 22 16.5 20Z" fill="#f1f5f9" ${st(HP)}/>
    <path d="M20 25 q1 3 0 6 M25 25 q-1 3 0 6 M22.5 24 v8" fill="none" stroke="#cbd5e1" stroke-width="0.7"/>
    <path d="M18.5 20.5 C20.5 19 22 19.3 22.5 20.2 C23 19.3 24.5 19 26.5 20.5 C24.5 21.5 23 21.2 22.5 20.8 C22 21.2 20.5 21.5 18.5 20.5Z" fill="#e2e8f0" ${st(HP, 0.7)}/>
    <circle cx="20.5" cy="16.4" r="0.65" fill="#2563eb"/>
    <circle cx="24.5" cy="16.4" r="0.65" fill="#2563eb"/>
    <path d="M18.6 17.3 A1.9 1.9 0 0 0 22.4 17.3Z M22.6 17.3 A1.9 1.9 0 0 0 26.4 17.3Z" fill="#bae6fd" fill-opacity="0.5" ${st(HP, 0.8)}/>
    <path d="M22.5 16.3 L23.3 18.8 L22.3 19.1" fill="none" ${st(HP, 0.8)}/>
    <path d="M14 14 C17 12.5 28 12.5 31 14 C29 12 27 10 26 7 C25 4 27 2 30 1.5 C26 1 23 2.5 21 6 C19 9 17 12 14 14Z" fill="#6d28d9" ${st(HP)}/>
    <ellipse cx="22.5" cy="14" rx="8.5" ry="1.8" fill="#5b21b6" ${st(HP, 1)}/>
    <path d="M21.5 8.5 l0.5 1.2 1.2 0.5 -1.2 0.5 -0.5 1.2 -0.5 -1.2 -1.2 -0.5 1.2 -0.5z M26 4.5 l0.4 0.9 0.9 0.4 -0.9 0.4 -0.4 0.9 -0.4 -0.9 -0.9 -0.4 0.9 -0.4z" fill="#facc15"/>
    ${outlinedStroke('M33 31 L39.5 22.5', '#57534e', 1.4, HP)}
    <circle cx="35.2" cy="28.1" r="0.8" fill="#57534e"/>
    <circle cx="37.4" cy="25.2" r="0.8" fill="#57534e"/>
  `,
  // Dementor
  bp: `
    <circle cx="22.5" cy="22" r="15" fill="#94a3b8" fill-opacity="0.18"/>
    <path d="M12 39 L13.5 36 L12 33 C12 22 15 9 22.5 7 C30 9 33 22 33 33 L31.5 36 L33 39 L30 36.5 L28 39.5 L26 36.5 L24 39.5 L22.5 36.5 L21 39.5 L19 36.5 L17 39.5 L15 36.5Z" fill="#1f2937" ${st(HP_DARK_OUTLINE, 1.2)}/>
    <path d="M16 28 L17.5 37 M29 28 L27.5 37 M22.5 27 V36" fill="none" stroke="#374151" stroke-width="0.8"/>
    <path d="M17.5 19 C17.5 14 20 11.5 22.5 11.5 C25 11.5 27.5 14 27.5 19 C27.5 23 25 25 22.5 25 C20 25 17.5 23 17.5 19Z" fill="#030712" ${st(HP_DARK_OUTLINE, 0.9)}/>
    <ellipse cx="22.5" cy="21" rx="1.6" ry="2.1" fill="#000000" stroke="#334155" stroke-width="0.6"/>
    <path d="M30 27 L34.5 25 M34.5 25 L37.8 23 M34.5 25 L38.2 25.2 M34.5 25 L37.4 27.2" fill="none" stroke="#9ca3af" stroke-width="1" stroke-linecap="round"/>
  `,
  // Thestral
  bn: `
    <path d="M15 39 C14 32 16 27 19 24 L17 23 C15 22 10 22 9 20 C8 18 10 16 12 15 L18 10 C20 8 24 7.5 26 9 C30 12 32 18 32 25 C32 30 31 34 31 39Z" fill="#1f2937" ${st(HP_DARK_OUTLINE, 1.2)}/>
    <path d="M22 28 Q25 27 27.5 29 M21.5 31 Q25 30 28 32 M21 34 Q24.5 33 28 35" fill="none" stroke="#4b5563" stroke-width="0.9"/>
    <path d="M26 22 C30 14 37 10 42 11 C40 14 41 16 39 18 C40 20 38 22 36 22 C36 25 33 26 31 25Z" fill="#374151" ${st(HP_DARK_OUTLINE, 1.1)}/>
    <path d="M28 22 L40 12.5 M30 24 L39 17.5" fill="none" stroke="#6b7280" stroke-width="0.8"/>
    <path d="M23 9 L24 4.5 L26 9Z" fill="#1f2937" ${st(HP_DARK_OUTLINE, 1)}/>
    <circle cx="15.5" cy="14.5" r="2.6" fill="#e0f2fe" fill-opacity="0.35"/>
    <circle cx="15.5" cy="14.5" r="1.5" fill="#f8fafc"/>
    <circle cx="10" cy="18.5" r="0.6" fill="#6b7280"/>
  `,
  // Severus Snape
  bb: `
    <path d="M11 39 C11 31 15 27 22.5 27 C30 27 34 31 34 39Z" fill="#111827" ${st(HP_DARK_OUTLINE, 1.2)}/>
    <path d="M20.5 27 L22.5 30 L24.5 27Z" fill="#e5e7eb"/>
    <g fill="#6b7280"><circle cx="22.5" cy="31.5" r="0.6"/><circle cx="22.5" cy="34" r="0.6"/><circle cx="22.5" cy="36.5" r="0.6"/></g>
    <path d="M14 30 C13 22 13 10 22.5 9 C32 10 32 22 31 30 L28 30 L28 18 L17 18 L17 30Z" fill="#0f172a" ${st(HP_DARK_OUTLINE, 1.1)}/>
    <path d="M17 16 C17 12 19.5 11 22.5 11 C25.5 11 28 12 28 16 L27.5 22 C26.5 25 24.5 26.5 22.5 26.5 C20.5 26.5 18.5 25 17.5 22Z" fill="#e7dcc8" ${st(HP, 1)}/>
    <path d="M17 17 C16.5 11 19 9.5 22.5 9.5 C26 9.5 28.5 11 28 17 C26 13.5 24 12.5 22.5 12 C21 12.5 19 13.5 17 17Z" fill="#0f172a"/>
    <path d="M19.2 16.6 L21.4 17.1 M25.8 16.6 L23.6 17.1" fill="none" ${st(HP, 0.9)}/>
    <path d="M19.4 18 H21.3 M23.7 18 H25.6" fill="none" ${st(HP, 1.1)}/>
    <path d="M22.5 17.6 L21.6 21.4 L23 21.6" fill="none" ${st(HP, 0.9)}/>
    <path d="M21 23.8 Q22.5 23.2 24 23.8" fill="none" ${st(HP, 0.9)}/>
    ${outlinedStroke('M32 31 L38 25', '#292524', 1.3, HP_DARK_OUTLINE)}
  `,
  // The Basilisk
  br: `
    <ellipse cx="22.5" cy="36" rx="12.5" ry="3.8" fill="#15803d" ${st('#14532d')}/>
    <ellipse cx="22.5" cy="31" rx="10.5" ry="3.5" fill="#15803d" ${st('#14532d')}/>
    <ellipse cx="22.5" cy="26.5" rx="8.5" ry="3.2" fill="#15803d" ${st('#14532d')}/>
    <path d="M12 36.5 Q22.5 40 33 36.5 M14 31.5 Q22.5 34.5 31 31.5 M16 27 Q22.5 29.6 29 27" fill="none" stroke="#86efac" stroke-width="0.9"/>
    <path d="M19 26 C18 21 19 17 21 14 L25 14 C27 17 27.5 21 26 26Z" fill="#15803d" ${st('#14532d')}/>
    <path d="M18 7 L17 2.5 L20.5 6 L22.5 1.5 L24.5 6 L28 2.5 L27 7Z" fill="#dc2626" ${st('#14532d', 1)}/>
    <path d="M15 13 C15 8 18 5.5 22.5 5.5 C27 5.5 30 8 30 13 C30 16 27 17.5 22.5 17.5 C18 17.5 15 16 15 13Z" fill="#166534" ${st('#14532d')}/>
    <ellipse cx="19.5" cy="11" rx="1.9" ry="1.5" fill="#facc15"/>
    <ellipse cx="25.5" cy="11" rx="1.9" ry="1.5" fill="#facc15"/>
    <path d="M19.5 9.8 v2.4 M25.5 9.8 v2.4" stroke="#111111" stroke-width="0.8" stroke-linecap="round"/>
    <path d="M18 15.6 Q22.5 17.4 27 15.6" fill="none" ${st('#052e16', 0.9)}/>
    <path d="M19.5 16.1 L20.3 19.3 L21.1 16.5Z M23.9 16.5 L24.7 19.3 L25.5 16.1Z" fill="#ffffff"/>
  `,
  // Bellatrix Lestrange
  bq: `
    ${hairCurls([[12, 24, 4.4], [11.5, 16, 4.6], [16, 10, 4.6], [22.5, 8, 4.8], [29, 10, 4.6], [33.5, 16, 4.6], [33, 24, 4.4], [14, 29.5, 3.4], [31, 29.5, 3.4]], '#0c0a09', HP_DARK_OUTLINE)}
    <path d="M26 6.5 C29 8.5 30.5 12.5 30 16.5" fill="none" stroke="#cbd5e1" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M10 39 C11 31 15 28 22.5 28 C30 28 34 31 35 39Z" fill="#1c1917" ${st(HP_DARK_OUTLINE, 1.2)}/>
    <path d="M21 30 L24 33 M24 30 L21 33 M21 33 L24 36 M24 33 L21 36" stroke="#6b7280" stroke-width="0.7"/>
    <ellipse cx="22.5" cy="18.5" rx="5.8" ry="6.6" fill="#f1f5f9" ${st(HP)}/>
    <ellipse cx="20.2" cy="18" rx="1.3" ry="0.9" fill="#111111"/>
    <ellipse cx="24.8" cy="18" rx="1.3" ry="0.9" fill="#111111"/>
    <path d="M18.6 17 Q20.2 16 21.8 17 M23.2 17 Q24.8 16 26.4 17" fill="none" ${st(HP, 0.9)}/>
    <path d="M20.3 22.2 Q22.5 24.4 24.7 22.2 Q22.5 23 20.3 22.2Z" fill="#7f1d1d"/>
    <path d="M32 31 L35 28 L34.5 26.5 L38.5 23" fill="none" stroke="#64748b" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M32 31 L35 28 L34.5 26.5 L38.5 23" fill="none" stroke="#292524" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  // Lord Voldemort with Nagini
  bk: `
    <path d="M9 39 C10 30 15 26 22.5 26 C30 26 35 30 36 39Z" fill="#0c0a09" ${st(HP_DARK_OUTLINE, 1.2)}/>
    <path d="M15 28 C18 30 27 30 30 28 M17 33 L16 39 M28 33 L29 39" fill="none" stroke="#374151" stroke-width="0.9"/>
    ${outlinedStroke('M13 30 C16 33 29 33 32 30 C34 28.5 35 25 33 23', '#4d7c0f', 2.4, '#1a2e05')}
    <ellipse cx="33" cy="22.5" rx="2.3" ry="1.6" fill="#4d7c0f" ${st('#1a2e05', 1)}/>
    <circle cx="33.8" cy="22.1" r="0.45" fill="#facc15"/>
    <ellipse cx="22.5" cy="16.5" rx="6.5" ry="7.5" fill="#e2e8f0" ${st(HP)}/>
    <path d="M17 12.5 Q22.5 10.5 28 12.5" fill="none" stroke="#cbd5e1" stroke-width="0.8"/>
    <path d="M18.3 15.5 L21.3 16.2 L20.8 17.3 L18.6 16.8Z" fill="#dc2626"/>
    <path d="M26.7 15.5 L23.7 16.2 L24.2 17.3 L26.4 16.8Z" fill="#dc2626"/>
    <path d="M19.9 15.8 v1.2 M25.1 15.8 v1.2" stroke="#111111" stroke-width="0.5"/>
    <path d="M21.8 19 l0.3 1.2 M23.2 19 l-0.3 1.2" fill="none" ${st(HP, 0.8)}/>
    <path d="M20.5 22.5 Q22.5 23.3 24.5 22.5" fill="none" ${st(HP, 0.8)}/>
    ${outlinedStroke('M34 34 L40 27', '#e7e5e4', 1.3, HP)}
    <circle cx="40.4" cy="26.4" r="1.9" fill="#22c55e" fill-opacity="0.85"/>
  `,
};

function wizardingPiece(color, type) {
  return wrapSvg(hpBase(color) + (HARRY_POTTER_ART[color + type] || ''));
}

/* ==================================================================
 * MEDIEVAL HUMANS
 * White = Ivory & Azure kingdom (silver steel, gold trim, blue royals)
 * Black = Onyx & Crimson kingdom (blackened steel, red trim)
 * Skin tones vary by role (identical across both kingdoms).
 * ================================================================== */
const MEDIEVAL_PALETTE = {
  w: {
    armor: '#e5e7eb', armorDark: '#94a3b8', cloth: '#f8fafc', accent: '#ca8a04',
    royal: '#1d4ed8', veil: '#f8fafc', beard: '#a16207', hair: '#92400e',
    base: '#e7e5e4', rim: '#ca8a04', out: '#1c1917',
  },
  b: {
    armor: '#64748b', armorDark: '#334155', cloth: '#1f2937', accent: '#dc2626',
    royal: '#7f1d1d', veil: '#334155', beard: '#1c1917', hair: '#1c1917',
    base: '#292524', rim: '#dc2626', out: '#0b0f17',
  },
};

const MEDIEVAL_SKIN = { p: '#f1c27d', b: '#c68642', r: '#8d5524', q: '#ffdbac', k: '#e0ac69' };

function medievalPiece(color, type) {
  const M = MEDIEVAL_PALETTE[color] || MEDIEVAL_PALETTE.w;
  const o = (w = 1.4) => st(M.out, w);
  const skin = MEDIEVAL_SKIN[type];
  const base = `<ellipse cx="22.5" cy="40.5" rx="13" ry="3" fill="${M.base}" stroke="${M.rim}" stroke-width="1.5"/>`;
  let art = '';

  switch (type) {
    case 'p': // Foot soldier with kettle helmet and spear
      art = `
        ${outlinedStroke('M33 8 V39', '#78350f', 1.2, M.out)}
        <path d="M33 2.5 L34.8 8.5 L31.2 8.5Z" fill="${M.armor}" ${o(1)}/>
        <path d="M14 39 L15.5 29 C16.5 26.5 19 25.5 22.5 25.5 C26 25.5 28.5 26.5 29.5 29 L31 39Z" fill="${M.cloth}" ${o()}/>
        <path d="M22.5 27 V38 M18.5 31 H26.5" stroke="${M.accent}" stroke-width="1.8"/>
        <path d="M15.3 34.5 H29.7" stroke="#78350f" stroke-width="1.3"/>
        <circle cx="22.5" cy="19.5" r="5.5" fill="${skin}" ${o()}/>
        <path d="M15.5 18.5 C15.5 12.5 18.5 11 22.5 11 C26.5 11 29.5 12.5 29.5 18.5Z" fill="${M.armor}" ${o()}/>
        <path d="M12.5 18 Q22.5 20.5 32.5 18 L32.5 19.4 Q22.5 22 12.5 19.4Z" fill="${M.armorDark}" ${o(1)}/>
        <circle cx="20.5" cy="21.2" r="0.7" fill="#1c1917"/>
        <circle cx="24.5" cy="21.2" r="0.7" fill="#1c1917"/>
        <path d="M21.2 23.4 Q22.5 24.2 23.8 23.4" fill="none" ${o(0.8)}/>
        <circle cx="32.9" cy="29" r="1.7" fill="${skin}" ${o(1)}/>
      `;
      break;
    case 'n': // Knight in great helm with plume and heraldic shield
      art = `
        <path d="M22.5 9 C21 4 25 1.5 29.5 2.5 C27.5 3.5 27.5 5 29 6 C27 6 26 7.5 26.5 9.5Z" fill="${M.accent}" ${o(1.1)}/>
        <path d="M12 39 L13.5 29 C15 26 18.5 25 22.5 25 C26.5 25 30 26 31.5 29 L33 39Z" fill="${M.armor}" ${o()}/>
        <path d="M17 31 H28 M16.5 35 H28.5" stroke="${M.armorDark}" stroke-width="1"/>
        <ellipse cx="14.5" cy="28.5" rx="3.5" ry="2.5" fill="${M.armorDark}" ${o(1.1)}/>
        <ellipse cx="30.5" cy="28.5" rx="3.5" ry="2.5" fill="${M.armorDark}" ${o(1.1)}/>
        <path d="M15.5 24 V14 C15.5 10 18.5 8.5 22.5 8.5 C26.5 8.5 29.5 10 29.5 14 V24 C27 25.5 18 25.5 15.5 24Z" fill="${M.armor}" ${o()}/>
        <path d="M22.5 9 V24" stroke="${M.armorDark}" stroke-width="0.9"/>
        <rect x="16.8" y="15.5" width="11.4" height="1.7" fill="#0f172a"/>
        <g fill="#0f172a"><circle cx="25" cy="20" r="0.45"/><circle cx="26.6" cy="20" r="0.45"/><circle cx="25" cy="22" r="0.45"/><circle cx="26.6" cy="22" r="0.45"/></g>
        <path d="M5.5 26 H15.5 V32 C15.5 36 10.5 38.8 10.5 38.8 C10.5 38.8 5.5 36 5.5 32Z" fill="${M.accent}" ${o(1.2)}/>
        <path d="M10.5 27.5 V36.5 M7 30.5 H14" stroke="${M.cloth}" stroke-width="1.5"/>
        ${outlinedStroke('M34 38 L38.5 12', '#78350f', 1.4, M.out)}
        <path d="M38.5 12 L39.5 5 L37 11.5Z" fill="${M.armor}" ${o(0.9)}/>
      `;
      break;
    case 'b': // Bishop with mitre and crozier
      art = `
        <path d="M34 39 V12 C34 8 38.5 7.5 38.5 11 C38.5 13 36.3 13.3 36.3 11.8" fill="none" stroke="${M.out}" stroke-width="3" stroke-linecap="round"/>
        <path d="M34 39 V12 C34 8 38.5 7.5 38.5 11 C38.5 13 36.3 13.3 36.3 11.8" fill="none" stroke="${M.accent}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M12 39 L15 28 C16.5 26 19 25 22.5 25 C26 25 28.5 26 30 28 L33 39Z" fill="${M.cloth}" ${o()}/>
        <path d="M20 25.5 L19 39 H21.5 L22.5 29 L23.5 39 H26 L25 25.5Z" fill="${M.accent}" ${o(0.9)}/>
        <path d="M20.3 33 h1.4 M21 32.3 v1.4 M23.3 33 h1.4 M24 32.3 v1.4" stroke="${M.cloth}" stroke-width="0.6"/>
        <ellipse cx="22.5" cy="19.5" rx="5.3" ry="5.6" fill="${skin}" ${o()}/>
        <path d="M17 16.5 L17.5 10 L22.5 4.5 L27.5 10 L28 16.5 Q22.5 15 17 16.5Z" fill="${M.cloth}" ${o()}/>
        <path d="M17.3 14.8 Q22.5 13.6 27.7 14.8" fill="none" stroke="${M.accent}" stroke-width="1.6"/>
        <path d="M22.5 7 V12 M20.6 9 H24.4" stroke="${M.accent}" stroke-width="1.3"/>
        <circle cx="20.5" cy="19.8" r="0.65" fill="#1c1917"/>
        <circle cx="24.5" cy="19.8" r="0.65" fill="#1c1917"/>
        <path d="M21 22.6 Q22.5 23.6 24 22.6" fill="none" ${o(0.8)}/>
        <circle cx="33.8" cy="27" r="1.7" fill="${skin}" ${o(1)}/>
      `;
      break;
    case 'r': // Castle guard with nasal helm and halberd
      art = `
        ${outlinedStroke('M35.5 5 V39', '#78350f', 1.3, M.out)}
        <path d="M35.5 7 C40 7 41.5 10 41.5 13 C39.5 12 37.5 12 35.5 13Z" fill="${M.armor}" ${o(1)}/>
        <path d="M35.5 1.5 L36.5 6 L34.5 6Z" fill="${M.armor}" ${o(0.9)}/>
        <path d="M11 39 L12.5 28.5 C14 25.5 18 24.5 22.5 24.5 C27 24.5 31 25.5 32.5 28.5 L34 39Z" fill="${M.armorDark}" ${o()}/>
        <path d="M16.5 39 L17 26 H28 L28.5 39Z" fill="${M.cloth}" ${o(1)}/>
        <path d="M19.8 35.5 V30.5 H20.8 V29.3 H21.8 V30.5 H23.2 V29.3 H24.2 V30.5 H25.2 V35.5Z" fill="${M.accent}" ${o(0.7)}/>
        <path d="M15 22 C15 14 18 10.5 22.5 10.5 C27 10.5 30 14 30 22 L30 26 H15Z" fill="${M.armor}" ${o()}/>
        <g fill="${M.armorDark}"><circle cx="16.5" cy="22" r="0.4"/><circle cx="16.5" cy="24" r="0.4"/><circle cx="28.5" cy="22" r="0.4"/><circle cx="28.5" cy="24" r="0.4"/></g>
        <ellipse cx="22.5" cy="19.5" rx="4.5" ry="5" fill="${skin}" ${o(1.1)}/>
        <path d="M16.5 16.5 C16.5 11.5 19 9.5 22.5 9.5 C26 9.5 28.5 11.5 28.5 16.5Z" fill="${M.armorDark}" ${o()}/>
        ${outlinedStroke('M22.5 16 V20.3', M.armorDark, 1.2, M.out)}
        <circle cx="20.6" cy="19" r="0.6" fill="#1c1917"/>
        <circle cx="24.4" cy="19" r="0.6" fill="#1c1917"/>
        <path d="M21 22.7 H24" fill="none" ${o(0.8)}/>
        <circle cx="35.5" cy="27" r="1.8" fill="${skin}" ${o(1)}/>
      `;
      break;
    case 'q': // Queen with veil, crown and sceptre
      art = `
        <path d="M15 27 C13 20.5 14 12.5 22.5 12 C31 12.5 32 20.5 30 27Z" fill="${M.veil}" ${o()}/>
        <path d="M8 39 C10 31 14 27 22.5 27 C31 27 35 31 37 39Z" fill="${M.royal}" ${o()}/>
        <path d="M17 27.5 L22.5 39 L28 27.5" fill="${M.cloth}" ${o(1)}/>
        <path d="M19 27.8 Q22.5 30.5 26 27.8" fill="none" stroke="${M.accent}" stroke-width="1"/>
        <circle cx="22.5" cy="30" r="0.9" fill="#dc2626" stroke="${M.accent}" stroke-width="0.6"/>
        <ellipse cx="22.5" cy="19.5" rx="5" ry="5.6" fill="${skin}" ${o()}/>
        <path d="M17.6 18 C17.8 14.5 20 13.6 22.5 13.6 C25 13.6 27.2 14.5 27.4 18 C25.5 16.2 19.5 16.2 17.6 18Z" fill="${M.hair}"/>
        <path d="M17 13.5 L17.5 8.5 L19.8 11 L22.5 7 L25.2 11 L27.5 8.5 L28 13.5Z" fill="#facc15" ${o(1.1)}/>
        <circle cx="22.5" cy="11.8" r="0.8" fill="#dc2626"/>
        <circle cx="19.5" cy="12.4" r="0.6" fill="#2563eb"/>
        <circle cx="25.5" cy="12.4" r="0.6" fill="#2563eb"/>
        <ellipse cx="20.6" cy="19.8" rx="0.65" ry="0.8" fill="#1c1917"/>
        <ellipse cx="24.4" cy="19.8" rx="0.65" ry="0.8" fill="#1c1917"/>
        <path d="M20.9 22.6 Q22.5 23.6 24.1 22.6 Q22.5 22.9 20.9 22.6Z" fill="#be123c"/>
        ${outlinedStroke('M33 36 L37 20', '#facc15', 1.4, M.out)}
        <circle cx="37.2" cy="18.8" r="1.9" fill="#facc15" ${o(1)}/>
      `;
      break;
    case 'k': // King with crown, beard, ermine collar and orb
      art = `
        <path d="M7 39 C8 30 13 26 22.5 26 C32 26 37 30 38 39Z" fill="${M.royal}" ${o()}/>
        <path d="M19 30 L22.5 39 L26 30Z" fill="${M.accent}" ${o(0.9)}/>
        <path d="M13 29 C16 26 29 26 32 29 C29 31 16 31 13 29Z" fill="#f8fafc" ${o(1.1)}/>
        <g fill="#111111"><circle cx="16" cy="28.7" r="0.45"/><circle cx="19.5" cy="29.6" r="0.45"/><circle cx="25.5" cy="29.6" r="0.45"/><circle cx="29" cy="28.7" r="0.45"/></g>
        <ellipse cx="22.5" cy="18.5" rx="5.3" ry="5.5" fill="${skin}" ${o()}/>
        <path d="M17.3 19.5 C17.3 25.5 20 28.5 22.5 28.5 C25 28.5 27.7 25.5 27.7 19.5 C26 22 19 22 17.3 19.5Z" fill="${M.beard}" ${o(1)}/>
        <path d="M19.5 21.3 C21 20.3 22 20.6 22.5 21.2 C23 20.6 24 20.3 25.5 21.3 C24 22 23 21.8 22.5 21.6 C22 21.8 21 22 19.5 21.3Z" fill="${M.beard}"/>
        <circle cx="20.5" cy="18" r="0.65" fill="#1c1917"/>
        <circle cx="24.5" cy="18" r="0.65" fill="#1c1917"/>
        <path d="M16 14 L16 7.5 L19 10.5 L22.5 5.5 L26 10.5 L29 7.5 L29 14Z" fill="#facc15" ${o(1.1)}/>
        <rect x="16" y="12.5" width="13" height="2" fill="#eab308" ${o(0.8)}/>
        <circle cx="22.5" cy="10" r="0.9" fill="#dc2626"/>
        <circle cx="18.5" cy="13.5" r="0.55" fill="#2563eb"/>
        <circle cx="26.5" cy="13.5" r="0.55" fill="#2563eb"/>
        <circle cx="35" cy="30" r="2.6" fill="#facc15" ${o(1)}/>
        <path d="M35 27.4 V24.8 M34 25.8 H36" stroke="#facc15" stroke-width="1"/>
      `;
      break;
  }
  return wrapSvg(base + art);
}

/* ==================================================================
 * SUPER MARIO
 * White = Mushroom Kingdom Heroes (Gold ?-Block plinth)
 * Black = Bowser's Koopa Troop (Dark Castle Stone & Lava plinth)
 * ================================================================== */
const MR = '#1c1917';
const MR_SKIN = '#fed7aa';

function marioBase(color) {
  return color === 'w'
    ? `<ellipse cx="22.5" cy="40.5" rx="12.5" ry="3" fill="#facc15" stroke="#92400e" stroke-width="1.5"/>` +
      `<circle cx="15.5" cy="40.5" r="0.7" fill="#fef9c3"/><circle cx="29.5" cy="40.5" r="0.7" fill="#fef9c3"/>`
    : `<ellipse cx="22.5" cy="40.5" rx="12.5" ry="3" fill="#1e293b" stroke="#ef4444" stroke-width="1.5"/>` +
      `<circle cx="15.5" cy="40.5" r="0.7" fill="#fb923c"/><circle cx="29.5" cy="40.5" r="0.7" fill="#fb923c"/>`;
}

const MARIO_ART = {
  // Toad
  wp: `
    <ellipse cx="18.2" cy="38.2" rx="3.1" ry="1.8" fill="#78350f" ${st(MR, 1.2)}/>
    <ellipse cx="26.8" cy="38.2" rx="3.1" ry="1.8" fill="#78350f" ${st(MR, 1.2)}/>
    <path d="M16 37.5 C15.5 32 17.5 29 22.5 29 C27.5 29 29.5 32 29 37.5Z" fill="#f8fafc" ${st(MR, 1.3)}/>
    <path d="M16.2 36.8 L17.3 29.5 H20.8 L21.4 36.8Z" fill="#2563eb" ${st(MR, 1.1)}/>
    <path d="M28.8 36.8 L27.7 29.5 H24.2 L23.6 36.8Z" fill="#2563eb" ${st(MR, 1.1)}/>
    <path d="M17.3 29.8 V36.5 M27.7 29.8 V36.5" stroke="#facc15" stroke-width="1"/>
    <ellipse cx="22.5" cy="24.5" rx="6.2" ry="5.5" fill="${MR_SKIN}" ${st(MR, 1.3)}/>
    <path d="M10.5 21 C9.5 11.5 15 6.5 22.5 6.5 C30 6.5 35.5 11.5 34.5 21 C31 23 14 23 10.5 21Z" fill="#ffffff" ${st(MR, 1.4)}/>
    <circle cx="22.5" cy="13.8" r="4.1" fill="#dc2626"/>
    <ellipse cx="13.2" cy="15.8" rx="2.4" ry="3.4" fill="#dc2626"/>
    <ellipse cx="31.8" cy="15.8" rx="2.4" ry="3.4" fill="#dc2626"/>
    <path d="M10.5 21 C9.5 11.5 15 6.5 22.5 6.5 C30 6.5 35.5 11.5 34.5 21 C31 23 14 23 10.5 21Z" fill="none" ${st(MR, 1.4)}/>
    ${shinyEye(20.1, 24.3, 1.05, 1.8, '#111827')}
    ${shinyEye(24.9, 24.3, 1.05, 1.8, '#111827')}
    <path d="M20.4 27.4 Q22.5 29.2 24.6 27.4" fill="none" ${st(MR, 0.95)}/>
  `,
  // Yoshi
  wn: `
    <path d="M25.5 11.5 L29.5 9 L28 14 L32 13 L29.5 17.5 L33 17.5 L29 21Z" fill="#f97316" ${st(MR, 1.2)}/>
    <path d="M31.5 30 C35.5 29.5 38 27.5 38.5 25.5 C36.5 26 34 26.5 31 26.5Z" fill="#22c55e" ${st(MR, 1.2)}/>
    <ellipse cx="19" cy="37.8" rx="3.5" ry="2.1" fill="#ea580c" ${st(MR, 1.2)}/>
    <ellipse cx="27.5" cy="37.8" rx="3.5" ry="2.1" fill="#ea580c" ${st(MR, 1.2)}/>
    <path d="M16.5 36.5 C15 31 17 24.5 22.5 23.5 C28.5 22.5 32.5 26.5 32 33.5 C31.5 36.5 28.5 37.5 16.5 36.5Z" fill="#22c55e" ${st(MR, 1.4)}/>
    <path d="M18.2 35.2 C17.5 31 19 27 22.5 26.5 C24.5 29 24.5 33.5 22 36Z" fill="#ffffff"/>
    <path d="M25 23 C28 21.5 32.5 23 33.5 27.5 C30.5 28.5 26.5 27.5 25 23Z" fill="#dc2626" ${st(MR, 1.3)}/>
    <path d="M24.8 23.8 C27.2 26.8 30.8 28 33.5 27.4" fill="none" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse cx="21" cy="14" rx="2.8" ry="4.2" fill="#22c55e" ${st(MR, 1.2)}/>
    <ellipse cx="24.8" cy="13.8" rx="2.8" ry="4.2" fill="#22c55e" ${st(MR, 1.2)}/>
    <ellipse cx="20.7" cy="14.2" rx="1.8" ry="3.1" fill="#ffffff"/>
    <ellipse cx="24.5" cy="14" rx="1.8" ry="3.1" fill="#ffffff"/>
    ${shinyEye(20.4, 14.2, 0.9, 1.6, '#111827')}
    ${shinyEye(24.1, 14, 0.9, 1.6, '#111827')}
    <ellipse cx="15" cy="19.8" rx="6.8" ry="5.5" fill="#22c55e" ${st(MR, 1.4)}/>
    <path d="M17.5 23.8 C20.5 25.2 25.5 24 27 20.5 C26.5 18 24.5 17 22.2 18.2 C21.5 20.5 19.5 22.5 17.5 23.8Z" fill="#ffffff" ${st(MR, 1.1)}/>
    <circle cx="11.5" cy="17.8" r="0.6" fill="#14532d"/>
    <circle cx="13.8" cy="17.6" r="0.6" fill="#14532d"/>
    <path d="M13 23.2 Q16 24.6 19 23.2" fill="none" ${st(MR, 1)}/>
  `,
  // Luigi
  wb: `
    <ellipse cx="18.8" cy="38.2" rx="2.8" ry="1.6" fill="#78350f" ${st(MR, 1.1)}/>
    <ellipse cx="26.2" cy="38.2" rx="2.8" ry="1.6" fill="#78350f" ${st(MR, 1.1)}/>
    <path d="M14.5 37.5 L16 27.5 C17 25.5 19.5 24.8 22.5 24.8 C25.5 24.8 28 25.5 29 27.5 L30.5 37.5Z" fill="#16a34a" ${st(MR, 1.3)}/>
    <path d="M16.8 37.5 L17.6 28 H27.4 L28.2 37.5Z" fill="#1d4ed8" ${st(MR, 1.2)}/>
    <path d="M18.4 25.5 V29.5 M26.6 25.5 V29.5" stroke="#1d4ed8" stroke-width="2.1"/>
    <circle cx="19.3" cy="29.8" r="1.1" fill="#facc15" ${st(MR, 0.7)}/>
    <circle cx="25.7" cy="29.8" r="1.1" fill="#facc15" ${st(MR, 0.7)}/>
    <circle cx="13.6" cy="32.8" r="2.2" fill="#ffffff" ${st(MR, 1.1)}/>
    <circle cx="31.4" cy="32.8" r="2.2" fill="#ffffff" ${st(MR, 1.1)}/>
    <ellipse cx="22.5" cy="18.5" rx="5.2" ry="6.2" fill="${MR_SKIN}" ${st(MR, 1.3)}/>
    <path d="M17.2 15.5 C16.3 17 16.5 19.2 17.5 19.8" fill="none" stroke="#5c2d0c" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M27.8 15.5 C28.7 17 28.5 19.2 27.5 19.8" fill="none" stroke="#5c2d0c" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M15.8 14 C15.2 8.5 18 5.2 22.5 5.2 C27 5.2 29.8 8.5 29.2 14Z" fill="#16a34a" ${st(MR, 1.3)}/>
    <path d="M14.5 14 Q22.5 12 30.5 14 Q22.5 15.6 14.5 14Z" fill="#15803d" ${st(MR, 1.1)}/>
    <circle cx="22.5" cy="9.6" r="2.6" fill="#ffffff" ${st(MR, 0.8)}/>
    <path d="M21.6 8.2 V11 H23.6" fill="none" stroke="#16a34a" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    ${shinyEye(20.4, 17.5, 0.95, 1.5, '#2563eb', '#111827')}
    ${shinyEye(24.6, 17.5, 0.95, 1.5, '#2563eb', '#111827')}
    <path d="M17.5 21.8 C19.5 20.3 21.3 20.8 22.5 21.5 C23.7 20.8 25.5 20.3 27.5 21.8 C26 23.3 23.8 23.1 22.5 22.3 C21.2 23.1 19 23.3 17.5 21.8Z" fill="#451a03" ${st(MR, 0.9)}/>
    <ellipse cx="22.5" cy="19.9" rx="2.1" ry="1.5" fill="#fdba74" ${st(MR, 0.9)}/>
  `,
  // Donkey Kong
  wr: `
    <path d="M10.5 38 C9.5 31 11.5 24 16 22.5 H29 C33.5 24 35.5 31 34.5 38Z" fill="#78350f" ${st(MR, 1.4)}/>
    <path d="M14.5 38 L15.5 31 H29.5 L30.5 38Z" fill="#92400e" ${st(MR, 1.1)}/>
    <ellipse cx="11.5" cy="34.5" rx="3.2" ry="2.8" fill="#d9a066" ${st(MR, 1.2)}/>
    <ellipse cx="33.5" cy="34.5" rx="3.2" ry="2.8" fill="#d9a066" ${st(MR, 1.2)}/>
    <path d="M18 25.5 C20 27 25 27 27 25.5 L25.5 34 H19.5Z" fill="#d9a066" ${st(MR, 1)}/>
    <path d="M20.5 26.2 H24.5 L25.5 34.5 L22.5 37.5 L19.5 34.5Z" fill="#dc2626" ${st(MR, 1.1)}/>
    <path d="M21 31.5 H24 M21.5 33.8 H23.5" stroke="#facc15" stroke-width="1.1" stroke-linecap="round"/>
    <circle cx="14.5" cy="17.5" r="2.4" fill="#d9a066" ${st(MR, 1.2)}/>
    <circle cx="30.5" cy="17.5" r="2.4" fill="#d9a066" ${st(MR, 1.2)}/>
    <path d="M15 21 C14.5 14 17 10.5 21 10 L22.5 5.2 L25 10 C28.5 10.8 30.5 14.5 30 21Z" fill="#78350f" ${st(MR, 1.4)}/>
    <ellipse cx="22.5" cy="21" rx="7.2" ry="5.2" fill="#d9a066" ${st(MR, 1.3)}/>
    <ellipse cx="22.5" cy="16.2" rx="5.5" ry="2.8" fill="#d9a066"/>
    <path d="M16.8 14.6 Q22.5 12.2 28.2 14.6" fill="none" stroke="#451a03" stroke-width="2" stroke-linecap="round"/>
    ${shinyEye(20.1, 16.5, 1.1, 1.3, '#111827')}
    ${shinyEye(24.9, 16.5, 1.1, 1.3, '#111827')}
    <circle cx="21.2" cy="19.6" r="0.6" fill="#451a03"/>
    <circle cx="23.8" cy="19.6" r="0.6" fill="#451a03"/>
    <path d="M18.2 22.3 Q22.5 24.8 26.8 22.3 Q22.5 23.2 18.2 22.3Z" fill="#ffffff" ${st(MR, 0.85)}/>
  `,
  // Princess Peach
  wq: `
    <path d="M12.5 28 C11 21 12.5 12.5 22.5 12 C32.5 12.5 34 21 32.5 28 C30 29.5 15 29.5 12.5 28Z" fill="#facc15" ${st(MR, 1.3)}/>
    <path d="M10.5 39 C12 31.5 15.5 26.5 22.5 26.5 C29.5 26.5 33 31.5 34.5 39Z" fill="#f472b6" ${st(MR, 1.4)}/>
    <path d="M13 33.5 C15 30 18.5 29.5 20.5 32.5 C18 34.5 15 35 13 33.5Z" fill="#db2777" ${st(MR, 1)}/>
    <path d="M32 33.5 C30 30 26.5 29.5 24.5 32.5 C27 34.5 30 35 32 33.5Z" fill="#db2777" ${st(MR, 1)}/>
    <circle cx="15.5" cy="28.5" r="2.4" fill="#f9a8d4" ${st(MR, 1.1)}/>
    <circle cx="29.5" cy="28.5" r="2.4" fill="#f9a8d4" ${st(MR, 1.1)}/>
    <ellipse cx="22.5" cy="29.5" rx="1.6" ry="2" fill="#2563eb" stroke="#facc15" stroke-width="0.8"/>
    <ellipse cx="22.5" cy="20" rx="5.2" ry="5.5" fill="${MR_SKIN}" ${st(MR, 1.3)}/>
    <path d="M17.2 19 C17.5 14.5 20 13.5 22.5 13.5 C25 13.5 27.5 14.5 27.8 19 C25.5 16.5 24 17.5 22.5 16 C21 17.5 19.5 16.5 17.2 19Z" fill="#fde047" ${st(MR, 0.9)}/>
    <path d="M17.2 13.5 L17.8 8 L20.2 10.8 L22.5 6.2 L24.8 10.8 L27.2 8 L27.8 13.5Z" fill="#facc15" ${st(MR, 1.1)}/>
    <circle cx="22.5" cy="11.2" r="0.95" fill="#dc2626"/>
    <circle cx="19.6" cy="12" r="0.7" fill="#2563eb"/>
    <circle cx="25.4" cy="12" r="0.7" fill="#2563eb"/>
    ${shinyEye(20.3, 20.2, 1, 1.4, '#2563eb', '#111827')}
    ${shinyEye(24.7, 20.2, 1, 1.4, '#2563eb', '#111827')}
    <circle cx="18.6" cy="22.2" r="1" fill="#f9a8d4"/>
    <circle cx="26.4" cy="22.2" r="1" fill="#f9a8d4"/>
    <path d="M21 23.3 Q22.5 24.4 24 23.3" fill="none" stroke="#e11d48" stroke-width="1.1" stroke-linecap="round"/>
  `,
  // Mario
  wk: `
    <ellipse cx="18.2" cy="38.2" rx="3.1" ry="1.7" fill="#78350f" ${st(MR, 1.1)}/>
    <ellipse cx="26.8" cy="38.2" rx="3.1" ry="1.7" fill="#78350f" ${st(MR, 1.1)}/>
    <path d="M13 37.5 L14.8 27.5 C16 25.5 19 24.5 22.5 24.5 C26 24.5 29 25.5 30.2 27.5 L32 37.5Z" fill="#dc2626" ${st(MR, 1.3)}/>
    <path d="M15.8 37.5 L16.6 28.2 H28.4 L29.2 37.5Z" fill="#1d4ed8" ${st(MR, 1.2)}/>
    <path d="M18 25.2 V29.5 M27 25.2 V29.5" stroke="#1d4ed8" stroke-width="2.2"/>
    <circle cx="19" cy="30" r="1.2" fill="#facc15" ${st(MR, 0.7)}/>
    <circle cx="26" cy="30" r="1.2" fill="#facc15" ${st(MR, 0.7)}/>
    <circle cx="12.2" cy="32.5" r="2.4" fill="#ffffff" ${st(MR, 1.1)}/>
    <circle cx="32.8" cy="32.5" r="2.4" fill="#ffffff" ${st(MR, 1.1)}/>
    <ellipse cx="22.5" cy="19.2" rx="5.8" ry="5.6" fill="${MR_SKIN}" ${st(MR, 1.3)}/>
    <path d="M16.6 16.5 C15.8 18 16 20 17.2 20.5" fill="none" stroke="#5c2d0c" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M28.4 16.5 C29.2 18 29 20 27.8 20.5" fill="none" stroke="#5c2d0c" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M14.8 15 C14.5 9.2 17.5 6 22.5 6 C27.5 6 30.5 9.2 30.2 15Z" fill="#dc2626" ${st(MR, 1.4)}/>
    <path d="M13.5 15 Q22.5 12.8 31.5 15 Q22.5 16.8 13.5 15Z" fill="#b91c1c" ${st(MR, 1.1)}/>
    <circle cx="22.5" cy="10.4" r="2.8" fill="#ffffff" ${st(MR, 0.8)}/>
    <path d="M21 11.7 V9.2 L22.5 10.7 L24 9.2 V11.7" fill="none" stroke="#dc2626" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
    ${shinyEye(20.1, 18.2, 1, 1.4, '#2563eb', '#111827')}
    ${shinyEye(24.9, 18.2, 1, 1.4, '#2563eb', '#111827')}
    <path d="M16.8 22.2 C18.2 20.7 20 21.2 21 21.6 C21.8 21 23.2 21 24 21.6 C25 21.2 26.8 20.7 28.2 22.2 C27 24 24.8 24 23.6 23.2 C22.9 23.7 22.1 23.7 21.4 23.2 C20.2 24 18 24 16.8 22.2Z" fill="#451a03" ${st(MR, 0.9)}/>
    <ellipse cx="22.5" cy="20.4" rx="2.3" ry="1.7" fill="#fdba74" ${st(MR, 0.9)}/>
  `,
  // Goomba
  bp: `
    <ellipse cx="17.8" cy="37.6" rx="4.2" ry="2.5" fill="#451a03" ${st(MR, 1.3)}/>
    <ellipse cx="27.2" cy="37.6" rx="4.2" ry="2.5" fill="#451a03" ${st(MR, 1.3)}/>
    <path d="M17.2 35.5 C16.5 31.5 17.5 29 22.5 29 C27.5 29 28.5 31.5 27.8 35.5Z" fill="#fde68a" ${st(MR, 1.3)}/>
    <path d="M11 28 C10.5 22.5 15.5 10.5 22.5 10.5 C29.5 10.5 34.5 22.5 34 28 C33.5 31 28.5 31.5 22.5 31.5 C16.5 31.5 11.5 31 11 28Z" fill="#b45309" ${st(MR, 1.4)}/>
    <ellipse cx="19.2" cy="23.5" rx="2.4" ry="3.4" fill="#ffffff" ${st(MR, 1)}/>
    <ellipse cx="25.8" cy="23.5" rx="2.4" ry="3.4" fill="#ffffff" ${st(MR, 1)}/>
    <ellipse cx="19.6" cy="24" rx="1.1" ry="1.8" fill="#111827"/>
    <ellipse cx="25.4" cy="24" rx="1.1" ry="1.8" fill="#111827"/>
    <path d="M15.8 19.6 L21.8 22.4 M29.2 19.6 L23.2 22.4" stroke="#111827" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M18.2 28.5 Q22.5 27.3 26.8 28.5" fill="none" ${st(MR, 1.1)}/>
    <path d="M18.8 28.2 L19.8 26.2 L20.8 28.1Z" fill="#ffffff" ${st(MR, 0.7)}/>
    <path d="M24.2 28.1 L25.2 26.2 L26.2 28.2Z" fill="#ffffff" ${st(MR, 0.7)}/>
  `,
  // Koopa Paratroopa (winged red-shelled Koopa)
  bn: `
    <path d="M26 20 C31 12 38 11 39.5 15 C37 16.5 36 18 38.5 19.5 C35 21 31.5 22 27.5 24Z" fill="#ffffff" ${st(MR, 1.2)}/>
    <path d="M28.5 18.5 L35.5 16 M28.5 21 L34.5 19.5" stroke="#cbd5e1" stroke-width="0.9"/>
    <ellipse cx="19.5" cy="37.8" rx="3.3" ry="2" fill="#dc2626" ${st(MR, 1.2)}/>
    <ellipse cx="27.5" cy="37.8" rx="3.3" ry="2" fill="#dc2626" ${st(MR, 1.2)}/>
    <ellipse cx="25.5" cy="27.5" rx="7.2" ry="8.2" fill="#dc2626" ${st(MR, 1.4)}/>
    <path d="M21 22.5 L26 23.5 L30.5 22 M21 31 L26 29.5 L30.5 31.5 M26 23.5 V29.5" fill="none" stroke="#991b1b" stroke-width="1"/>
    <path d="M19.2 21.5 C16.5 25 16.5 31 19.8 34.5 C22 33 22.5 25 19.2 21.5Z" fill="#fef3c7" ${st(MR, 1.1)}/>
    <path d="M19.8 21.5 C21.5 25 21.5 31 20.2 34.5" fill="none" stroke="#ffffff" stroke-width="1.5"/>
    <path d="M16.8 24.5 C16.5 19 17.5 15 19.5 13.5 C22 14.5 22.5 18.5 21.5 23Z" fill="#facc15" ${st(MR, 1.3)}/>
    <ellipse cx="14.5" cy="15.5" rx="5.5" ry="4.6" fill="#facc15" ${st(MR, 1.3)}/>
    <ellipse cx="17.8" cy="13.5" rx="1.9" ry="2.7" fill="#ffffff" ${st(MR, 1)}/>
    ${shinyEye(17.4, 13.5, 0.85, 1.3, '#111827')}
    <path d="M10.5 17.4 Q13.5 19.2 16.8 18" fill="none" ${st(MR, 1)}/>
  `,
  // Kamek (Magikoopa)
  bb: `
    ${outlinedStroke('M34 36 L38 18', '#b45309', 1.4, MR)}
    <path d="M38 13.5 L39.2 16.5 L42.2 17.5 L39.2 18.5 L38 21.5 L36.8 18.5 L33.8 17.5 L36.8 16.5Z" fill="#38bdf8" ${st(MR, 0.9)}/>
    <path d="M11.5 38.5 L15 26 C16.5 24 19.5 23.5 22.5 23.5 C25.5 23.5 28.5 24 30 26 L33.5 38.5Z" fill="#2563eb" ${st(MR, 1.4)}/>
    <path d="M12.2 37.5 H32.8" stroke="#facc15" stroke-width="1.6"/>
    <path d="M22.5 25 V37.5" stroke="#1d4ed8" stroke-width="1.2"/>
    <ellipse cx="22.5" cy="21" rx="5.2" ry="4.8" fill="#facc15" ${st(MR, 1.3)}/>
    <path d="M14.5 17.5 L20.5 6.5 C21.5 4.5 24.5 4.8 25.8 7 L30.5 17.5Z" fill="#2563eb" ${st(MR, 1.4)}/>
    <path d="M12 17.5 Q22.5 14.8 33 17.5 Q22.5 19.8 12 17.5Z" fill="#1d4ed8" ${st(MR, 1.2)}/>
    <path d="M16.2 14.5 Q22.5 13 28.8 14.5" fill="none" stroke="#facc15" stroke-width="1.6"/>
    <circle cx="19.6" cy="20.2" r="2.6" fill="#ffffff" ${st(MR, 1.1)}/>
    <circle cx="25.4" cy="20.2" r="2.6" fill="#ffffff" ${st(MR, 1.1)}/>
    <path d="M22.2 20.2 H22.8" stroke="${MR}" stroke-width="1.1"/>
    <circle cx="19.8" cy="20.2" r="0.95" fill="#111827"/>
    <circle cx="25.2" cy="20.2" r="0.95" fill="#111827"/>
    <path d="M19.8 24.2 Q22.5 25.5 25.2 24.2" fill="none" ${st(MR, 0.95)}/>
  `,
  // Thwomp
  br: `
    <path d="M12 10 L15.5 5.5 L18.5 9.5 L22.5 4.5 L26.5 9.5 L29.5 5.5 L33 10 L37.5 13 L34.5 17.5 L38.5 22 L34.5 26.5 L37.5 31 L33 34 L29.5 38 L26 35 L22.5 38.5 L19 35 L15.5 38 L12 34 L7.5 31 L10.5 26.5 L6.5 22 L10.5 17.5 L7.5 13Z" fill="#475569" ${st(MR, 1.3)}/>
    <rect x="11.5" y="10.5" width="22" height="23.5" rx="3" fill="#64748b" ${st(MR, 1.4)}/>
    <path d="M13 13.5 L16 15.5 M32 13 L29.5 15 M13 31 L15.5 29" stroke="#334155" stroke-width="1" stroke-linecap="round"/>
    <path d="M14.5 16.5 L21.5 19.5 L22.5 18.2 L23.5 19.5 L30.5 16.5" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M15.2 19.5 L21.2 21 L20.5 23.2 L15.5 22.5Z" fill="#ef4444" ${st(MR, 0.85)}/>
    <path d="M29.8 19.5 L23.8 21 L24.5 23.2 L29.5 22.5Z" fill="#ef4444" ${st(MR, 0.85)}/>
    <circle cx="18.6" cy="21.3" r="0.8" fill="#fef08a"/>
    <circle cx="26.4" cy="21.3" r="0.8" fill="#fef08a"/>
    <rect x="15.8" y="26.2" width="13.4" height="4.4" rx="1" fill="#ffffff" ${st(MR, 1.1)}/>
    <path d="M19.2 26.2 V30.6 M22.5 26.2 V30.6 M25.8 26.2 V30.6 M15.8 28.4 H29.2" stroke="#1e293b" stroke-width="0.9"/>
  `,
  // Bowser Jr.
  bq: `
    ${outlinedStroke('M34 36 L38.5 16', '#92400e', 1.4, MR)}
    <path d="M36.5 17.5 C36.5 13 38.5 10 40.5 12 C41.5 14 40.5 17.5 38.5 18.5Z" fill="#06b6d4" ${st(MR, 1)}/>
    <path d="M13 37.5 C12 31 14 25.5 22.5 25.5 C31 25.5 33 31 32 37.5Z" fill="#16a34a" ${st(MR, 1.4)}/>
    <path d="M17.5 37.5 C17 31 19 27.5 22.5 27.5 C26 27.5 28 31 27.5 37.5Z" fill="#fef08a" ${st(MR, 1.1)}/>
    <path d="M18.5 32.5 H26.5 M18.2 35.5 H26.8" stroke="#ca8a04" stroke-width="0.9"/>
    <path d="M12.2 29 L9.8 27.5 L12.5 26.5Z" fill="#ffffff" ${st(MR, 0.8)}/>
    <path d="M32.8 29 L35.2 27.5 L32.5 26.5Z" fill="#ffffff" ${st(MR, 0.8)}/>
    <path d="M22.5 11.5 C20 6.5 23 3.5 27 5.5 C25.5 7 26.5 9.5 24.5 11.5Z" fill="#ef4444" ${st(MR, 1.1)}/>
    <rect x="20.8" y="10.2" width="3.4" height="1.8" rx="0.7" fill="#16a34a" ${st(MR, 0.8)}/>
    <path d="M16.5 15 L14.5 11.2 L18.5 13.5Z" fill="#fef3c7" ${st(MR, 0.9)}/>
    <path d="M28.5 15 L30.5 11.2 L26.5 13.5Z" fill="#fef3c7" ${st(MR, 0.9)}/>
    <ellipse cx="22.5" cy="19.5" rx="6.8" ry="6.2" fill="#a3e635" ${st(MR, 1.3)}/>
    <ellipse cx="22.5" cy="21" rx="6.2" ry="4.4" fill="#fde047"/>
    <path d="M16.5 17.5 L20.8 18.8 M28.5 17.5 L24.2 18.8" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round"/>
    ${shinyEye(19.5, 19.5, 1.05, 1.4, '#111827')}
    ${shinyEye(25.5, 19.5, 1.05, 1.4, '#111827')}
    <path d="M15.8 22.8 Q22.5 21.2 29.2 22.8 L27.8 28.8 L22.5 30.8 L17.2 28.8Z" fill="#ffffff" ${st(MR, 1.2)}/>
    <path d="M18.2 25.8 L19.8 24.4 L21.2 26.2 L22.5 24.4 L23.8 26.2 L25.2 24.4 L26.8 25.8" fill="none" stroke="#334155" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  // Bowser
  bk: `
    <path d="M9.5 38 C8.5 29 11 20.5 22.5 20.5 C34 20.5 36.5 29 35.5 38Z" fill="#15803d" ${st(MR, 1.4)}/>
    <path d="M10.5 25 L6.8 22.5 L11.5 21.5Z M34.5 25 L38.2 22.5 L33.5 21.5Z M9.5 31.5 L6.2 30.5 L10 28.5Z M35.5 31.5 L38.8 30.5 L35 28.5Z" fill="#fef3c7" ${st(MR, 1)}/>
    <path d="M15 38 C14.5 30.5 17 25.5 22.5 25.5 C28 25.5 30.5 30.5 30 38Z" fill="#facc15" ${st(MR, 1.3)}/>
    <path d="M16 30.5 H29 M15.5 34.5 H29.5" stroke="#b45309" stroke-width="1.2"/>
    <path d="M14.5 26 Q22.5 28.5 30.5 26" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="17.5" cy="27" r="0.8" fill="#e5e7eb"/>
    <circle cx="22.5" cy="27.5" r="0.8" fill="#e5e7eb"/>
    <circle cx="27.5" cy="27" r="0.8" fill="#e5e7eb"/>
    <path d="M15 13.5 C12.5 11.5 11.5 8 13.2 6 C14.8 8.5 16.5 10 18 11.5Z" fill="#fef3c7" ${st(MR, 1.1)}/>
    <path d="M30 13.5 C32.5 11.5 33.5 8 31.8 6 C30.2 8.5 28.5 10 27 11.5Z" fill="#fef3c7" ${st(MR, 1.1)}/>
    <path d="M17.5 11.5 C17.5 7 20 5 22.5 4.5 C25 5 27.5 7 27.5 11.5 C25.5 10 24 10.5 22.5 9.5 C21 10.5 19.5 10 17.5 11.5Z" fill="#ef4444" ${st(MR, 1.2)}/>
    <ellipse cx="22.5" cy="17.5" rx="7.2" ry="6.2" fill="#16a34a" ${st(MR, 1.4)}/>
    <ellipse cx="22.5" cy="21" rx="6.6" ry="4.4" fill="#fde047" ${st(MR, 1.2)}/>
    <path d="M16.2 14.5 L21.2 16.6 M28.8 14.5 L23.8 16.6" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
    ${shinyEye(19.4, 16.8, 1.2, 1.4, '#dc2626', '#111827')}
    ${shinyEye(25.6, 16.8, 1.2, 1.4, '#dc2626', '#111827')}
    <path d="M18 22.2 Q22.5 24.4 27 22.2" fill="none" ${st(MR, 1.2)}/>
    <path d="M19 22.4 L19.8 24.2 L20.8 22.7Z M26 22.4 L25.2 24.2 L24.2 22.7Z" fill="#ffffff" ${st(MR, 0.7)}/>
  `,
};

function marioPiece(color, type) {
  return wrapSvg(marioBase(color) + (MARIO_ART[color + type] || ''));
}

/* ==================================================================
 * CHRISTMAS
 * White = Festive Red Team (Crimson & Gold plinth)
 * Black = Festive Green Team (Evergreen & Frost Silver plinth)
 * Pawn=Elf, Knight=Reindeer, Bishop=Snowman,
 * Rook=Christmas Tree, Queen=Mrs. Claus, King=Santa
 * ================================================================== */
const XM = '#1c1917';
const XM_SKIN = '#fed7aa';

const CHRISTMAS_PALETTE = {
  w: {
    main: '#dc2626',
    dark: '#991b1b',
    light: '#f87171',
    trim: '#facc15',
    accent: '#16a34a',
    plinth: '#dc2626',
    rim: '#facc15',
    dot: '#fef08a',
    treeFill: '#f0f9ff',
    treeEdge: '#15803d',
    treePot: '#dc2626',
    orbA: '#dc2626',
    orbB: '#facc15',
    garland: '#dc2626',
    nose: '#ef4444',
  },
  b: {
    main: '#15803d',
    dark: '#14532d',
    light: '#4ade80',
    trim: '#e2e8f0',
    accent: '#dc2626',
    plinth: '#15803d',
    rim: '#e2e8f0',
    dot: '#bbf7d0',
    treeFill: '#15803d',
    treeEdge: '#14532d',
    treePot: '#14532d',
    orbA: '#4ade80',
    orbB: '#e2e8f0',
    garland: '#facc15',
    nose: '#78350f',
  },
};

function xmasBase(color) {
  const c = CHRISTMAS_PALETTE[color] || CHRISTMAS_PALETTE.w;
  return (
    `<ellipse cx="22.5" cy="40.5" rx="12.5" ry="3" fill="${c.plinth}" stroke="${c.rim}" stroke-width="1.5"/>` +
    `<circle cx="15.5" cy="40.5" r="0.7" fill="${c.dot}"/><circle cx="29.5" cy="40.5" r="0.7" fill="${c.dot}"/>`
  );
}

function christmasPiece(color, type) {
  const c = CHRISTMAS_PALETTE[color] || CHRISTMAS_PALETTE.w;
  let art = '';

  switch (type) {
    // Elf (Pawn)
    case 'p':
      art = `
        <path d="M13.5 38.8 C13.5 36.6 16 36.2 19.5 36.5 V39.2 H15 C13.5 39.2 12.6 38.2 13.5 38.8Z" fill="${c.main}" ${st(XM, 1.1)}/>
        <path d="M31.5 38.8 C31.5 36.6 29 36.2 25.5 36.5 V39.2 H30 C31.5 39.2 32.4 38.2 31.5 38.8Z" fill="${c.main}" ${st(XM, 1.1)}/>
        <circle cx="13.2" cy="37.4" r="1" fill="${c.trim}" ${st(XM, 0.7)}/>
        <circle cx="31.8" cy="37.4" r="1" fill="${c.trim}" ${st(XM, 0.7)}/>
        <path d="M15.5 37.2 L17.2 27.5 H27.8 L29.5 37.2 L26.2 35.8 L22.5 37.8 L18.8 35.8Z" fill="${c.main}" ${st(XM, 1.3)}/>
        <path d="M16.4 32.5 H28.6" stroke="#1c1917" stroke-width="2.2"/>
        <rect x="20.7" y="31.1" width="3.6" height="2.8" rx="0.5" fill="#facc15" ${st(XM, 0.8)}/>
        <path d="M16.5 27.5 L19 29.8 L22.5 27.8 L26 29.8 L28.5 27.5 L26.8 25.8 H18.2Z" fill="#f8fafc" ${st(XM, 1.1)}/>
        ${outlinedStroke('M33.5 36.5 V24.5 C33.5 21.8 37.2 21.8 37.2 24.5', '#ffffff', 1.8, XM)}
        <path d="M33.5 33.8 V31.6 M33.5 29.2 V27 M34.4 22.8 L36.1 23.2" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="32.5" cy="30.5" r="1.7" fill="${c.main}" ${st(XM, 0.9)}/>
        <path d="M16.5 20 L11.5 18.2 L16.2 22.2Z" fill="${XM_SKIN}" ${st(XM, 1.1)}/>
        <path d="M28.5 20 L33.5 18.2 L28.8 22.2Z" fill="${XM_SKIN}" ${st(XM, 1.1)}/>
        <circle cx="22.5" cy="20.8" r="6" fill="${XM_SKIN}" ${st(XM, 1.3)}/>
        <path d="M15.5 17 C16 11 20 6.5 27.5 6.5 C30 6.5 31.5 8.5 30.8 10.5 C28.5 9.8 27 11.8 29.2 17Z" fill="${c.main}" ${st(XM, 1.3)}/>
        <ellipse cx="22.5" cy="17.2" rx="7.2" ry="2.2" fill="#f8fafc" ${st(XM, 1.1)}/>
        <circle cx="31.2" cy="10.2" r="2.1" fill="${c.trim}" ${st(XM, 1)}/>
        ${shinyEye(20.1, 20.6, 1.1, 1.4, '#111827')}
        ${shinyEye(24.9, 20.6, 1.1, 1.4, '#111827')}
        <circle cx="18.2" cy="22.7" r="1.1" fill="#fda4af"/>
        <circle cx="26.8" cy="22.7" r="1.1" fill="#fda4af"/>
        <path d="M20.5 23.8 Q22.5 25.4 24.5 23.8" fill="none" ${st(XM, 0.95)}/>
      `;
      break;

    // Reindeer (Knight)
    case 'n':
      art = `
        ${outlinedStroke('M18 11.5 L15 5.2 M16.4 8.2 L12.8 7.5 M15.6 6.8 L17.6 4.2', '#78350f', 1.4, XM)}
        ${outlinedStroke('M24.5 11 L28.5 4.8 M26.5 7.8 L30.2 7.2 M27.5 6.2 L25.8 3.6', '#78350f', 1.4, XM)}
        <path d="M21 10.2 L18.5 8.8 L19.5 11.2Z M21.5 10.2 L24 8.8 L23 11.2Z" fill="${c.main}" ${st(XM, 0.8)}/>
        <circle cx="21.2" cy="10.2" r="1.1" fill="${c.trim}" ${st(XM, 0.7)}/>
        <path d="M14.5 38.5 C14 31.5 16 26.5 19 23.5 L15 22.5 C11 22 9.5 19.2 11 16.5 C12.5 13.8 16.5 11.5 21 10.8 C26.5 10 31.5 14 32.5 21 C33.2 26.5 32 32.5 31.5 38.5Z" fill="#b45309" ${st(XM, 1.4)}/>
        <path d="M15.5 36.2 H20 V38.5 H15.5Z M26.5 36.2 H31 V38.5 H26.5Z" fill="#451a03" ${st(XM, 0.9)}/>
        <path d="M17.5 35 C17 30 19 26.5 22 25.5 C23.5 28.5 23 33 21 36.5Z" fill="#fef3c7"/>
        <path d="M23.5 23.5 C27 22.5 31.5 24 32.5 29.5 C29.5 31 25.5 30.5 23.5 27.5Z" fill="${c.main}" ${st(XM, 1.2)}/>
        <path d="M24.2 28.5 Q28 30 32.2 28.8" fill="none" stroke="${c.trim}" stroke-width="1.3" stroke-linecap="round"/>
        <path d="M16.5 22.8 Q22.5 26 28.8 22.2 L29.5 24.8 Q22.5 28.5 15.8 25.2Z" fill="${c.main}" ${st(XM, 1.1)}/>
        <circle cx="19" cy="25.6" r="1.3" fill="${c.trim}" ${st(XM, 0.7)}/>
        <circle cx="22.8" cy="26.5" r="1.3" fill="${c.trim}" ${st(XM, 0.7)}/>
        <circle cx="26.6" cy="25.4" r="1.3" fill="${c.trim}" ${st(XM, 0.7)}/>
        <path d="M25 12.2 L29.5 10.5 L27.5 15Z" fill="#92400e" ${st(XM, 1.1)}/>
        <ellipse cx="13.2" cy="18.6" rx="3.4" ry="2.4" fill="#fef3c7"/>
        ${shinyEye(17.8, 15.5, 1.35, 1.7, '#111827')}
        <circle cx="10.4" cy="17.8" r="2.2" fill="${c.nose}" ${st(XM, 1)}/>
        <circle cx="9.8" cy="17.1" r="0.65" fill="#ffffff"/>
        <path d="M11.6 20.6 Q13.6 21.8 15.5 20.8" fill="none" ${st(XM, 0.9)}/>
      `;
      break;

    // Snowman (Bishop)
    case 'b':
      art = `
        ${outlinedStroke('M14.5 29 L8.5 25', '#78350f', 1.4, XM)}
        ${outlinedStroke('M30.5 29 L36.5 25', '#78350f', 1.4, XM)}
        <circle cx="8" cy="24.5" r="2.2" fill="${c.main}" ${st(XM, 1)}/>
        <circle cx="37" cy="24.5" r="2.2" fill="${c.main}" ${st(XM, 1)}/>
        <ellipse cx="22.5" cy="32.2" rx="9.8" ry="7.4" fill="#ffffff" ${st(XM, 1.4)}/>
        <path d="M15.2 35.2 C17.5 37.8 27.5 37.8 29.8 35.2" fill="none" stroke="#bae6fd" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="22.5" cy="30.2" r="1.3" fill="${c.main}" ${st(XM, 0.7)}/>
        <circle cx="22.5" cy="33.8" r="1.3" fill="${c.main}" ${st(XM, 0.7)}/>
        <circle cx="22.5" cy="37.2" r="1.2" fill="${c.main}" ${st(XM, 0.7)}/>
        <circle cx="22.5" cy="19.8" r="6.8" fill="#ffffff" ${st(XM, 1.4)}/>
        <path d="M15.5 24.5 Q22.5 27.5 29.5 24.5 L29 27.2 Q22.5 30 16 27.2Z" fill="${c.main}" ${st(XM, 1.1)}/>
        <path d="M24.8 26.2 L28.5 33.8 L24.6 34.4 L22.2 27.2Z" fill="${c.main}" ${st(XM, 1.1)}/>
        <path d="M23.5 29.5 L26.6 29 M24.5 32 L27.6 31.5" stroke="${c.trim}" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M16.5 14 L17.8 5.2 H27.2 L28.5 14Z" fill="${c.main}" ${st(XM, 1.3)}/>
        <rect x="17" y="11.2" width="11" height="2.4" fill="${c.trim}" ${st(XM, 0.8)}/>
        <ellipse cx="22.5" cy="14" rx="8.8" ry="2" fill="${c.dark}" ${st(XM, 1.2)}/>
        <circle cx="27.2" cy="12.2" r="1.2" fill="${c.accent}" ${st(XM, 0.6)}/>
        ${shinyEye(19.9, 18.8, 1.1, 1.25, '#111827')}
        ${shinyEye(25.1, 18.8, 1.1, 1.25, '#111827')}
        <path d="M22.5 19.6 L28.8 21 L22.5 22Z" fill="#f97316" ${st(XM, 0.9)}/>
        <circle cx="19.6" cy="22.8" r="0.6" fill="#111827"/>
        <circle cx="21.1" cy="23.6" r="0.6" fill="#111827"/>
        <circle cx="22.8" cy="23.8" r="0.6" fill="#111827"/>
        <circle cx="24.4" cy="23.3" r="0.6" fill="#111827"/>
      `;
      break;

    // Christmas Tree (Rook)
    case 'r':
      art = `
        <path d="M17 34 H28 L26.8 39 H18.2Z" fill="${c.treePot}" ${st(XM, 1.3)}/>
        <path d="M17.4 36.2 H27.6" stroke="${c.trim}" stroke-width="1.4"/>
        <rect x="10.5" y="34.2" width="5.6" height="4.8" rx="0.7" fill="${c.main}" ${st(XM, 1)}/>
        <path d="M13.3 34.2 V39 M10.5 36.6 H16.1" stroke="${c.trim}" stroke-width="1.1"/>
        <rect x="28.9" y="34.2" width="5.6" height="4.8" rx="0.7" fill="${c.main}" ${st(XM, 1)}/>
        <path d="M31.7 34.2 V39 M28.9 36.6 H34.5" stroke="${c.trim}" stroke-width="1.1"/>
        <path d="M10 34.2 L16.2 25.5 H28.8 L35 34.2 Q28.8 36 22.5 34.8 Q16.2 36 10 34.2Z" fill="${c.treeEdge}" ${st(XM, 1.3)}/>
        <path d="M10.8 33.4 L16.5 25.6 H28.5 L34.2 33.4 Q28.5 34.8 22.5 33.8 Q16.5 34.8 10.8 33.4Z" fill="${c.treeFill}"/>
        <path d="M12.5 26.8 L18 18.2 H27 L32.5 26.8 Q27.5 28.4 22.5 27.3 Q17.5 28.4 12.5 26.8Z" fill="${c.treeEdge}" ${st(XM, 1.3)}/>
        <path d="M13.3 26.1 L18.2 18.4 H26.8 L31.7 26.1 Q27.2 27.3 22.5 26.4 Q17.8 27.3 13.3 26.1Z" fill="${c.treeFill}"/>
        <path d="M15.5 19.2 L22.5 9.2 L29.5 19.2 Q26 20.6 22.5 19.6 Q19 20.6 15.5 19.2Z" fill="${c.treeEdge}" ${st(XM, 1.3)}/>
        <path d="M16.3 18.6 L22.5 10.1 L28.7 18.6 Q25.8 19.6 22.5 18.8 Q19.2 19.6 16.3 18.6Z" fill="${c.treeFill}"/>
        <path d="M17.2 16.8 Q22.5 19.6 27.8 16.8 M14.4 24.4 Q22.5 28 30.6 24.4 M12.2 31.6 Q22.5 35.6 32.8 31.6" fill="none" stroke="${c.garland}" stroke-width="1.6" stroke-linecap="round"/>
        <circle cx="19.5" cy="16.4" r="1.4" fill="${c.orbA}" ${st(XM, 0.65)}/>
        <circle cx="25.5" cy="17.2" r="1.3" fill="${c.orbB}" ${st(XM, 0.65)}/>
        <circle cx="17.2" cy="23.8" r="1.5" fill="${c.orbB}" ${st(XM, 0.65)}/>
        <circle cx="22.8" cy="24.5" r="1.6" fill="${c.orbA}" ${st(XM, 0.65)}/>
        <circle cx="28.2" cy="23.6" r="1.4" fill="${c.orbA}" ${st(XM, 0.65)}/>
        <circle cx="15.5" cy="31.2" r="1.6" fill="${c.orbA}" ${st(XM, 0.65)}/>
        <circle cx="22.5" cy="31.8" r="1.6" fill="${c.orbB}" ${st(XM, 0.65)}/>
        <circle cx="29.4" cy="31.2" r="1.6" fill="${c.orbA}" ${st(XM, 0.65)}/>
        <path d="M22.5 2.4 L23.9 5.5 L27.3 5.9 L24.8 8.1 L25.4 11.4 L22.5 9.8 L19.6 11.4 L20.2 8.1 L17.7 5.9 L21.1 5.5Z" fill="#facc15" ${st(XM, 1)}/>
      `;
      break;

    // Mrs. Claus (Queen)
    case 'q':
      art = `
        <circle cx="22.5" cy="9.2" r="4.6" fill="#f1f5f9" ${st(XM, 1.3)}/>
        <path d="M17.5 11.2 L15 9.2 L17.8 13Z M27.5 11.2 L30 9.2 L27.2 13Z" fill="${c.main}" ${st(XM, 0.9)}/>
        <path d="M18.2 11.2 Q22.5 9.6 26.8 11.2" fill="none" stroke="${c.main}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22.5" cy="10.4" r="1.2" fill="${c.trim}" ${st(XM, 0.7)}/>
        <path d="M9.5 39 C11 31 15 26 22.5 26 C30 26 34 31 35.5 39Z" fill="${c.main}" ${st(XM, 1.4)}/>
        <path d="M10.4 38.2 Q22.5 39.8 34.6 38.2" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M16.5 29.2 H28.5 L29.6 38.2 Q22.5 39.5 15.4 38.2Z" fill="#f8fafc" ${st(XM, 1.1)}/>
        <path d="M15.2 28.8 Q22.5 30.8 29.8 28.8" fill="none" stroke="${c.trim}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M16.2 26.2 Q22.5 29.4 28.8 26.2 L27.5 24.4 H17.5Z" fill="#f8fafc" ${st(XM, 1.1)}/>
        <circle cx="22.5" cy="27.5" r="1.2" fill="${c.trim}" ${st(XM, 0.7)}/>
        <circle cx="15.8" cy="18.2" r="3" fill="#f1f5f9" ${st(XM, 1.1)}/>
        <circle cx="29.2" cy="18.2" r="3" fill="#f1f5f9" ${st(XM, 1.1)}/>
        <ellipse cx="22.5" cy="19.2" rx="5.8" ry="6" fill="${XM_SKIN}" ${st(XM, 1.3)}/>
        <path d="M16.6 18.2 C16.8 13.5 19.6 12.2 22.5 12.6 C25.4 12.2 28.2 13.5 28.4 18.2 C26.2 15.6 24.2 15.8 22.5 14.6 C20.8 15.8 18.8 15.6 16.6 18.2Z" fill="#f1f5f9" ${st(XM, 1.1)}/>
        <circle cx="20.1" cy="19.2" r="2" fill="#e0f2fe" fill-opacity="0.35" stroke="#d97706" stroke-width="0.9"/>
        <circle cx="24.9" cy="19.2" r="2" fill="#e0f2fe" fill-opacity="0.35" stroke="#d97706" stroke-width="0.9"/>
        <path d="M22.1 19.2 H22.9" stroke="#d97706" stroke-width="0.9"/>
        <circle cx="20.1" cy="19.2" r="0.85" fill="#111827"/>
        <circle cx="24.9" cy="19.2" r="0.85" fill="#111827"/>
        <circle cx="18.2" cy="21.5" r="1.1" fill="#fda4af"/>
        <circle cx="26.8" cy="21.5" r="1.1" fill="#fda4af"/>
        <path d="M20.6 22.8 Q22.5 24.2 24.4 22.8" fill="none" stroke="#be123c" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="35.2" cy="31.5" r="3.6" fill="#15803d" ${st(XM, 1.1)}/>
        <circle cx="35.2" cy="31.5" r="1.5" fill="#f8fafc" ${st(XM, 0.8)}/>
        <circle cx="35.2" cy="28.3" r="0.85" fill="${c.main}"/>
        <circle cx="37.8" cy="32.2" r="0.7" fill="${c.trim}"/>
        <circle cx="32.8" cy="32.8" r="0.7" fill="${c.trim}"/>
      `;
      break;

    // Santa (King)
    case 'k':
      art = `
        ${outlinedStroke('M36.5 38.2 V14.5 C36.5 11.2 40.5 11.2 40.5 14.5', '#ffffff', 1.9, XM)}
        <path d="M36.5 34.5 V32 M36.5 29.2 V26.8 M36.5 24 V21.6 M36.5 18.8 V16.4 M37.5 12.2 L39.4 12.7" fill="none" stroke="#dc2626" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M9 39 C10 30 14.5 25.5 22.5 25.5 C30.5 25.5 35 30 36 39Z" fill="${c.main}" ${st(XM, 1.4)}/>
        <rect x="20.4" y="26.5" width="4.2" height="12.2" fill="#f8fafc" ${st(XM, 0.9)}/>
        <path d="M9.8 38.2 Q22.5 39.8 35.2 38.2" fill="none" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M11.6 33.2 H33.4" stroke="#1c1917" stroke-width="2.8"/>
        <rect x="19.8" y="31.3" width="5.4" height="3.8" rx="0.6" fill="#facc15" ${st(XM, 0.9)}/>
        <rect x="21.3" y="32.4" width="2.4" height="1.6" fill="#1c1917"/>
        <circle cx="10.2" cy="33.5" r="2.2" fill="#f8fafc" ${st(XM, 1.1)}/>
        <circle cx="35.6" cy="30.8" r="2.2" fill="#f8fafc" ${st(XM, 1.1)}/>
        <ellipse cx="22.5" cy="18.2" rx="6" ry="5.6" fill="${XM_SKIN}" ${st(XM, 1.3)}/>
        <path d="M15.4 19.6 C14.5 25.2 17.4 30.8 22.5 31.8 C27.6 30.8 30.5 25.2 29.6 19.6 C27.4 21.8 17.6 21.8 15.4 19.6Z" fill="#ffffff" ${st(XM, 1.3)}/>
        <path d="M19.8 25.5 Q20.5 28.2 20 29.8 M25.2 25.5 Q24.5 28.2 25 29.8 M22.5 25.2 V30.2" fill="none" stroke="#cbd5e1" stroke-width="0.8"/>
        <path d="M17.8 21.6 C19.8 20.1 21.6 20.5 22.5 21.4 C23.4 20.5 25.2 20.1 27.2 21.6 C25.6 23.1 23.6 22.9 22.5 22.2 C21.4 22.9 19.4 23.1 17.8 21.6Z" fill="#f8fafc" ${st(XM, 0.9)}/>
        ${shinyEye(20, 17.4, 1.05, 1.3, '#111827')}
        ${shinyEye(25, 17.4, 1.05, 1.3, '#111827')}
        <circle cx="22.5" cy="19.6" r="1.4" fill="#f87171" ${st(XM, 0.7)}/>
        <circle cx="18.1" cy="19.4" r="1.1" fill="#fda4af"/>
        <circle cx="26.9" cy="19.4" r="1.1" fill="#fda4af"/>
        <path d="M14.8 14.8 C15.2 7.8 19.5 4.2 26.8 4.8 C30.5 5.1 33 7.6 32.6 11.2 C29.8 10.2 28.5 11.6 30.2 14.8Z" fill="${c.main}" ${st(XM, 1.4)}/>
        <ellipse cx="22.5" cy="14.6" rx="8.2" ry="2.5" fill="#ffffff" ${st(XM, 1.2)}/>
        <circle cx="33.2" cy="11.4" r="2.4" fill="#ffffff" ${st(XM, 1.1)}/>
      `;
      break;
  }

  return wrapSvg(xmasBase(color) + art);
}

/* ==================================================================
 * Character names & signature moves used by the capture battle.
 * Format: themeId -> color -> pieceType -> [displayName, moveName]
 * ================================================================== */
const THEME_CHARACTERS = {
  pokemon: {
    w: { p: ['Pikachu', 'Thunderbolt'], n: ['Ponyta', 'Flame Charge'], b: ['Bulbasaur', 'Vine Whip'], r: ['Snorlax', 'Body Slam'], q: ['Mew', 'Psychic'], k: ['Charizard', 'Flamethrower'] },
    b: { p: ['Gastly', 'Lick'], n: ['Umbreon', 'Dark Pulse'], b: ['Haunter', 'Shadow Punch'], r: ['Onix', 'Rock Slide'], q: ['Gengar', 'Shadow Ball'], k: ['Mewtwo', 'Psystrike'] },
  },
  eevee: {
    w: { p: ['Eevee', 'Swift'], n: ['Flareon', 'Flare Blitz'], b: ['Jolteon', 'Thunderbolt'], r: ['Vaporeon', 'Hydro Pump'], q: ['Espeon', 'Psychic'], k: ['Umbreon', 'Dark Pulse'] },
    b: { p: ['Eevee', 'Swift'], n: ['Flareon', 'Flare Blitz'], b: ['Jolteon', 'Thunderbolt'], r: ['Vaporeon', 'Hydro Pump'], q: ['Espeon', 'Psychic'], k: ['Umbreon', 'Dark Pulse'] },
  },
  wizarding: {
    w: { p: ['Hedwig', 'Owl Post Swoop'], n: ['Buckbeak', 'Hippogriff Charge'], b: ['Harry Potter', 'Expelliarmus'], r: ['Hagrid', 'Umbrella Hex'], q: ['Hermione Granger', 'Petrificus Totalus'], k: ['Albus Dumbledore', 'Expulso'] },
    b: { p: ['Dementor', "Dementor's Kiss"], n: ['Thestral', 'Shadow Gallop'], b: ['Severus Snape', 'Sectumsempra'], r: ['The Basilisk', 'Petrifying Gaze'], q: ['Bellatrix Lestrange', 'Confringo'], k: ['Lord Voldemort', 'Avada Kedavra'] },
  },
  medieval: {
    w: { p: ['White Foot Soldier', 'Spear Thrust'], n: ['White Knight', 'Lance Charge'], b: ['White Bishop', 'Crozier Smite'], r: ['White Castle Guard', 'Halberd Sweep'], q: ['White Queen', 'Royal Decree'], k: ['White King', 'Sword of State'] },
    b: { p: ['Black Foot Soldier', 'Spear Thrust'], n: ['Black Knight', 'Lance Charge'], b: ['Black Bishop', 'Crozier Smite'], r: ['Black Castle Guard', 'Halberd Sweep'], q: ['Black Queen', 'Royal Decree'], k: ['Black King', 'Sword of State'] },
  },
  mario: {
    w: { p: ['Toad', 'Turnip Toss'], n: ['Yoshi', 'Flutter Jump'], b: ['Luigi', 'Green Missile'], r: ['Donkey Kong', 'Barrel Slam'], q: ['Princess Peach', 'Royal Parasol'], k: ['Mario', 'Fireball'] },
    b: { p: ['Goomba', 'Headbonk'], n: ['Koopa Paratroopa', 'Shell Spin'], b: ['Kamek', 'Magic Blast'], r: ['Thwomp', 'Stone Crush'], q: ['Bowser Jr.', 'Paint Splash'], k: ['Bowser', 'Fire Breath'] },
  },
  christmas: {
    w: { p: ['Elf', 'Candy Cane Whack'], n: ['Reindeer', 'Antler Dash'], b: ['Snowman', 'Snowball Barrage'], r: ['Christmas Tree', 'Tinsel Storm'], q: ['Mrs. Claus', 'Gingerbread Blitz'], k: ['Santa', 'Sleigh Bells Slam'] },
    b: { p: ['Elf', 'Candy Cane Whack'], n: ['Reindeer', 'Antler Dash'], b: ['Snowman', 'Snowball Barrage'], r: ['Christmas Tree', 'Tinsel Storm'], q: ['Mrs. Claus', 'Gingerbread Blitz'], k: ['Santa', 'Sleigh Bells Slam'] },
  },
};

/** Returns { name, move } for character themes, or null for generic themes. */
export function getPieceCharacter(themeId, color, type) {
  const lookupColor = color === 'r' ? 'w' : color;
  const entry = THEME_CHARACTERS[themeId]?.[lookupColor]?.[type];
  return entry ? { name: entry[0], move: entry[1] } : null;
}

const NATIVE_CRIMSON_THEMES = new Set(['classic', 'modern', 'playful', 'highContrast']);

export const BUILTIN_PIECE_THEMES = {
  classic: {
    id: 'classic',
    name: 'Classic Staunton',
    builtin: true,
    getSvg: classicPiece,
  },
  modern: {
    id: 'modern',
    name: 'Modern Minimal',
    builtin: true,
    getSvg: modernPiece,
  },
  playful: {
    id: 'playful',
    name: 'Playful Toy',
    builtin: true,
    getSvg: playfulPiece,
  },
  highContrast: {
    id: 'highContrast',
    name: 'High Contrast',
    builtin: true,
    getSvg: highContrastPiece,
  },
  pokemon: {
    id: 'pokemon',
    name: 'Pokémon',
    builtin: true,
    getSvg: pokemonPiece,
  },
  eevee: {
    id: 'eevee',
    name: 'Eevee',
    builtin: true,
    getSvg: eeveePiece,
  },
  wizarding: {
    id: 'wizarding',
    name: 'Harry Potter',
    builtin: true,
    getSvg: wizardingPiece,
  },
  medieval: {
    id: 'medieval',
    name: 'Medieval Humans',
    builtin: true,
    getSvg: medievalPiece,
  },
  mario: {
    id: 'mario',
    name: 'Super Mario',
    builtin: true,
    getSvg: marioPiece,
  },
  christmas: {
    id: 'christmas',
    name: 'Christmas',
    builtin: true,
    getSvg: christmasPiece,
  },
};

const CUSTOM_THEMES_STORAGE_KEY = 'ch3ss_custom_piece_themes_v1';

export function loadCustomThemes() {
  try {
    const raw = localStorage.getItem(CUSTOM_THEMES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCustomTheme(theme) {
  const themes = loadCustomThemes();
  themes[theme.id] = theme;
  localStorage.setItem(CUSTOM_THEMES_STORAGE_KEY, JSON.stringify(themes));
  return themes;
}

export function deleteCustomTheme(themeId) {
  const themes = loadCustomThemes();
  delete themes[themeId];
  localStorage.setItem(CUSTOM_THEMES_STORAGE_KEY, JSON.stringify(themes));
  return themes;
}

export function getAllPieceThemes() {
  const custom = loadCustomThemes();
  return { ...BUILTIN_PIECE_THEMES, ...custom };
}

/**
 * Renders a piece into an HTML element or returns HTML/SVG string.
 * Supports built-in SVG generators AND custom themes (SVG string or image data URL / URL).
 */
export function renderPieceMarkup(themeId, color, type) {
  const themes = getAllPieceThemes();
  const theme = themes[themeId] || BUILTIN_PIECE_THEMES.classic;

  if (theme.builtin && typeof theme.getSvg === 'function') {
    if (color === 'r' && !NATIVE_CRIMSON_THEMES.has(theme.id)) {
      const base = theme.getSvg('w', type);
      const crimsonBadge =
        '<ellipse cx="22.5" cy="40.6" rx="14" ry="3.8" fill="#dc2626" stroke="#450a0a" stroke-width="1.5"/>';
      return base.replace(/(<svg[^>]*>)/, `$1${crimsonBadge}`);
    }
    return theme.getSvg(color, type);
  }

  const key = `${color}${type}`;
  const asset = theme.pieces?.[key];
  if (!asset) {
    return BUILTIN_PIECE_THEMES.classic.getSvg(color, type);
  }

  const trimmed = asset.trim();
  if (trimmed.startsWith('<svg')) {
    return trimmed;
  }
  const safeSrc = trimmed.replace(/"/g, '&quot;');
  return `<img src="${safeSrc}" alt="${PIECE_LABELS[key] || key}" class="custom-piece-img" draggable="false" />`;
}

/**
 * Generates a sample JSON theme template the user can download and customize.
 */
export function generateSampleThemeJson() {
  const pieces = {};
  for (const key of PIECE_KEYS) {
    const color = key[0];
    const type = key[1];
    pieces[key] = BUILTIN_PIECE_THEMES.playful.getSvg(color, type);
  }
  return JSON.stringify(
    {
      name: 'My Custom Ch3ss Theme',
      pieces,
    },
    null,
    2
  );
}
