import { BOARD, PLAYERS, PLAYER_META, S } from './board.js';
import { Ch3ssGame, PROMOTION_TYPES } from './engine.js';
import { chooseBotMove } from './bot.js';
import { playCaptureBattle } from './battle.js';
import {
  BOARD_THEMES,
  PIECE_KEYS,
  PIECE_LABELS,
  getAllPieceThemes,
  saveCustomTheme,
  deleteCustomTheme,
  renderPieceMarkup,
  generateSampleThemeJson,
} from './themes.js';

const STORAGE_GAME_KEY = 'ch3ss_game_v1';
const STORAGE_SETTINGS_KEY = 'ch3ss_settings_v1';

const DEFAULT_SETTINGS = {
  seats: { w: 'human', b: 'human', r: 'human' },
  botDifficulty: 'medium',
  showHints: true,
  autoRotate: false,
  captureAnimation: false,
  sound: true,
  pieceThemes: { w: 'classic', b: 'classic', r: 'classic' },
  boardTheme: 'tournament',
};

const VIEW_ROTATION_FOR_PLAYER = { w: 0, b: 120, r: 240 };

// State
let game = loadGame();
let settings = loadSettings();
let rotationDeg = VIEW_ROTATION_FOR_PLAYER[game.turn] || 0;
let editingThemeSide = 'w';
let selectedCellId = null;
let legalMovesForSelected = [];
let pendingPromotion = null; // { from, to }
let customDraftPieces = {};
let deferredInstallPrompt = null;
let audioCtx = null;
let botTimer = null;
let botGeneration = 0;

// Zoom & Pan state (SVG viewBox-based for razor-sharp vector zoom)
const BASE_VB_SIZE = 480;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3.2;
let zoomLevel = 1;
let panX = 0;
let panY = 0;
let suppressNextClick = false;

// DOM Elements
const boardWrap = document.getElementById('boardWrap');
const boardSvg = document.getElementById('boardSvg');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomResetBtn = document.getElementById('zoomResetBtn');
const statusBannerEl = document.getElementById('statusBanner');
const toastEl = document.getElementById('toast');

const playerCards = {
  w: document.getElementById('playerCardW'),
  b: document.getElementById('playerCardB'),
  r: document.getElementById('playerCardR'),
};
const roleLabels = {
  w: document.getElementById('roleLabelW'),
  b: document.getElementById('roleLabelB'),
  r: document.getElementById('roleLabelR'),
};
const capturedEls = {
  w: document.getElementById('capturedW'),
  b: document.getElementById('capturedB'),
  r: document.getElementById('capturedR'),
};

const installBtn = document.getElementById('installBtn');
const updateBtn = document.getElementById('updateBtn');
const undoBtn = document.getElementById('undoBtn');
const rotateBtn = document.getElementById('rotateBtn');
const newGameBtn = document.getElementById('newGameBtn');
const settingsBtn = document.getElementById('settingsBtn');

const promotionModal = document.getElementById('promotionModal');
const promotionChoicesEl = document.getElementById('promotionChoices');

const settingsModal = document.getElementById('settingsModal');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const botDifficultyPanel = document.getElementById('botDifficultyPanel');
const difficultySelectGroup = document.getElementById('difficultySelectGroup');
const showHintsToggle = document.getElementById('showHintsToggle');
const autoRotateToggle = document.getElementById('autoRotateToggle');
const captureAnimToggle = document.getElementById('captureAnimToggle');
const soundToggle = document.getElementById('soundToggle');
const themeSideGroup = document.getElementById('themeSideGroup');
const applyThemeAllBtn = document.getElementById('applyThemeAllBtn');
const pieceThemeGrid = document.getElementById('pieceThemeGrid');
const boardThemeGrid = document.getElementById('boardThemeGrid');
const openCustomThemeBtn = document.getElementById('openCustomThemeBtn');

const customThemeModal = document.getElementById('customThemeModal');
const closeCustomThemeBtn = document.getElementById('closeCustomThemeBtn');
const jsonThemeInput = document.getElementById('jsonThemeInput');
const downloadTemplateBtn = document.getElementById('downloadTemplateBtn');
const customThemeNameInput = document.getElementById('customThemeName');
const customPieceUploadsEl = document.getElementById('customPieceUploads');
const saveCustomThemeBtn = document.getElementById('saveCustomThemeBtn');

const gameOverModal = document.getElementById('gameOverModal');
const gameOverTitleEl = document.getElementById('gameOverTitle');
const gameOverMessageEl = document.getElementById('gameOverMessage');
const gameOverUndoBtn = document.getElementById('gameOverUndoBtn');
const gameOverNewBtn = document.getElementById('gameOverNewBtn');

const battleModal = document.getElementById('battleModal');
const battleStage = document.getElementById('battleStage');

function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_GAME_KEY);
    if (raw) return Ch3ssGame.fromJSON(JSON.parse(raw));
  } catch {
    // ignore corrupted storage
  }
  return new Ch3ssGame();
}

function saveGame() {
  try {
    localStorage.setItem(STORAGE_GAME_KEY, JSON.stringify(game.toJSON()));
  } catch {
    // ignore quota errors
  }
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        seats: { ...DEFAULT_SETTINGS.seats, ...(parsed.seats || {}) },
        pieceThemes: { ...DEFAULT_SETTINGS.pieceThemes, ...(parsed.pieceThemes || {}) },
      };
    }
  } catch {
    // ignore
  }
  return structuredClone(DEFAULT_SETTINGS);
}

function saveSettings() {
  try {
    localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

function getPieceThemeForColor(color) {
  return settings.pieceThemes[color] || 'classic';
}

function isBotSeat(color) {
  return settings.seats[color] === 'bot';
}

function hasAnyBot() {
  return PLAYERS.some((p) => isBotSeat(p));
}

let toastTimer = null;
function showToast(msg, duration = 2200) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function playSound(type) {
  if (!settings.sound) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;
    if (type === 'move') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === 'capture') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'check') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === 'eliminate') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.25);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    }
  } catch {
    // ignore audio errors
  }
}

function cancelPendingBot() {
  botGeneration += 1;
  if (botTimer) {
    clearTimeout(botTimer);
    botTimer = null;
  }
}

function renderStatus() {
  const isOver = game.status === 'victory' || game.status === 'stalemate';
  if (!isOver && isBotSeat(game.turn)) {
    statusBannerEl.textContent = `${PLAYER_META[game.turn].name} (Bot) is thinking…`;
  } else {
    statusBannerEl.textContent = game.getStatusText();
  }
  statusBannerEl.classList.toggle('in-check', game.status === 'check');
  statusBannerEl.classList.toggle('game-over', isOver);

  for (const color of PLAYERS) {
    const card = playerCards[color];
    const isElim = game.eliminated.includes(color);
    const isTurn = !isOver && game.turn === color;
    const isChecked = isTurn && game.status === 'check';

    card.classList.toggle('active-turn', isTurn);
    card.classList.toggle('in-check', isChecked);
    card.classList.toggle('eliminated', isElim);
    roleLabels[color].textContent = isElim ? 'Out' : isBotSeat(color) ? 'Bot' : 'Human';

    const capEl = capturedEls[color];
    const capList = game.captured[color] || [];
    capEl.innerHTML = capList
      .map(
        (p) =>
          `<span class="captured-icon">${renderPieceMarkup(getPieceThemeForColor(p.color), p.color, p.type)}</span>`
      )
      .join('');
  }

  undoBtn.disabled = game.history.length === 0;
}

function renderBoard() {
  const theme = BOARD_THEMES[settings.boardTheme] || BOARD_THEMES.tournament;
  const hexColors = [theme.light, theme.mid, theme.dark];

  const legalMap = new Map();
  if (settings.showHints && selectedCellId) {
    for (const m of legalMovesForSelected) {
      if (!legalMap.has(m.to)) {
        legalMap.set(m.to, Boolean(game.pieces[m.to]));
      }
    }
  }

  const checkedKingId =
    game.status === 'check' ? game.findKing(game.turn) : null;

  let out = `<g class="board-rotator" transform="rotate(${rotationDeg})">`;

  // 1. Render all 163 cells
  for (const cell of BOARD.cellList) {
    const pts = cell.polygon.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
    let fill =
      cell.kind === 'wing'
        ? cell.colorIndex === 0
          ? theme.light
          : theme.dark
        : hexColors[cell.colorIndex];

    const isLastFrom = game.lastMove && game.lastMove.from === cell.id;
    const isLastTo = game.lastMove && game.lastMove.to === cell.id;
    const isSelected = selectedCellId === cell.id;
    const isKingChecked = checkedKingId === cell.id;

    out += `<polygon class="ch3ss-cell" data-cell="${cell.id}" points="${pts}" fill="${fill}" stroke="${theme.seam}" stroke-opacity="0.38" stroke-width="${cell.kind === 'hex' ? '0.8' : '0.65'}"/>`;

    if (isLastFrom || isLastTo) {
      out += `<polygon points="${pts}" fill="${theme.lastMove}" style="pointer-events:none;"/>`;
    }
    if (isSelected) {
      out += `<polygon points="${pts}" fill="${theme.highlight}" style="pointer-events:none;"/>`;
    }
    if (isKingChecked) {
      out += `<polygon points="${pts}" fill="rgba(239, 68, 68, 0.58)" stroke="#ef4444" stroke-width="1.6" style="pointer-events:none;"/>`;
    }
  }

  // 2. Render subtle wing labels outside each player's back rank
  for (const color of PLAYERS) {
    const meta = PLAYER_META[color];
    const isElim = game.eliminated.includes(color);
    const labelY = (7 * S) / Math.sqrt(3) + 3 * S + 15;
    out += `<g transform="rotate(${meta.angle})" style="pointer-events:none;">`;
    out += `<text x="0" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#cbd5e1" opacity="${isElim ? '0.28' : '0.78'}">${meta.name.toUpperCase()}${isElim ? ' (OUT)' : ''}</text>`;
    out += `</g>`;
  }

  // 3. Render pieces (counter-rotated so pieces always stay upright for the viewer!)
  const pieceSize = S * 0.92;
  const half = pieceSize / 2;
  for (const [cellId, piece] of Object.entries(game.pieces)) {
    const cell = BOARD.cells.get(cellId);
    if (!cell) continue;
    const themeId = getPieceThemeForColor(piece.color);
    const markup = renderPieceMarkup(themeId, piece.color, piece.type);

    out += `<g class="ch3ss-piece-wrap" transform="translate(${cell.cx.toFixed(2)},${cell.cy.toFixed(2)}) rotate(${-rotationDeg})">`;
    if (markup.trim().startsWith('<svg')) {
      const inner = markup
        .replace(/^<svg[^>]*>/i, '')
        .replace(/<\/svg>\s*$/i, '');
      const vbMatch = markup.match(/viewBox="([^"]+)"/i);
      const vb = vbMatch ? vbMatch[1] : '0 0 45 45';
      out += `<svg x="${(-half).toFixed(2)}" y="${(-half).toFixed(2)}" width="${pieceSize.toFixed(2)}" height="${pieceSize.toFixed(2)}" viewBox="${vb}">${inner}</svg>`;
    } else {
      const srcMatch = markup.match(/src="([^"]+)"/i);
      if (srcMatch) {
        out += `<image href="${srcMatch[1]}" x="${(-half).toFixed(2)}" y="${(-half).toFixed(2)}" width="${pieceSize.toFixed(2)}" height="${pieceSize.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>`;
      }
    }
    out += `</g>`;
  }

  // 4. Render legal move hints on top so they are always clearly visible
  for (const [toId, isCapture] of legalMap.entries()) {
    const cell = BOARD.cells.get(toId);
    if (!cell) continue;
    if (isCapture) {
      out += `<circle cx="${cell.cx.toFixed(2)}" cy="${cell.cy.toFixed(2)}" r="${(S * 0.44).toFixed(2)}" fill="none" stroke="rgba(15, 23, 42, 0.58)" stroke-width="3.2" style="pointer-events:none;"/>`;
    } else {
      out += `<circle cx="${cell.cx.toFixed(2)}" cy="${cell.cy.toFixed(2)}" r="${(S * 0.18).toFixed(2)}" fill="rgba(15, 23, 42, 0.36)" style="pointer-events:none;"/>`;
    }
  }

  out += `</g>`;
  boardSvg.innerHTML = out;
}

function renderAll() {
  renderStatus();
  renderBoard();
}

function onCellClick(cellId) {
  if (game.status === 'victory' || game.status === 'stalemate') return;
  if (isBotSeat(game.turn)) return;

  const clickedPiece = game.getPiece(cellId);

  if (selectedCellId) {
    if (selectedCellId === cellId) {
      selectedCellId = null;
      legalMovesForSelected = [];
      renderBoard();
      return;
    }

    const matchingMoves = legalMovesForSelected.filter((m) => m.to === cellId);
    if (matchingMoves.length > 0) {
      if (matchingMoves.some((m) => m.promotion)) {
        pendingPromotion = { from: selectedCellId, to: cellId };
        openPromotionModal(game.turn);
      } else {
        executeMove(selectedCellId, cellId, null);
      }
      return;
    }
  }

  if (clickedPiece && clickedPiece.color === game.turn) {
    selectedCellId = cellId;
    legalMovesForSelected = game.getLegalMovesForCell(cellId);
    renderBoard();
  } else {
    selectedCellId = null;
    legalMovesForSelected = [];
    renderBoard();
  }
}

function executeMove(fromId, toId, promotion) {
  const result = game.makeMove(fromId, toId, promotion);
  if (!result) return;

  selectedCellId = null;
  legalMovesForSelected = [];
  pendingPromotion = null;

  const { move, eliminations, status, winner } = result;
  saveGame();

  if (eliminations.length > 0) {
    playSound('eliminate');
    for (const elim of eliminations) {
      const elimName = PLAYER_META[elim.player].name;
      if (elim.reason === 'king_captured') {
        showToast(`${elimName}'s King captured! Pieces removed.`, 2800);
      } else {
        const reason = elim.reason === 'checkmate' ? 'checkmated' : 'stalemated';
        showToast(`${elimName} ${reason}! Pieces removed.`, 2800);
      }
    }
  } else if (status === 'check') {
    playSound('check');
  } else if (move.captured) {
    playSound('capture');
  } else {
    playSound('move');
  }

  if (
    settings.autoRotate &&
    status !== 'victory' &&
    status !== 'stalemate' &&
    !isBotSeat(game.turn)
  ) {
    rotationDeg = VIEW_ROTATION_FOR_PLAYER[game.turn] || 0;
  }

  renderAll();

  const afterEffects = () => {
    if (status === 'victory') {
      gameOverTitleEl.textContent = `${PLAYER_META[winner].name} Wins!`;
      gameOverMessageEl.textContent = `${PLAYER_META[winner].name} is the last player standing.`;
      gameOverModal.classList.remove('hidden');
    } else if (status === 'stalemate') {
      gameOverTitleEl.textContent = 'Draw by Stalemate';
      gameOverMessageEl.textContent = 'No legal moves remain for the active player.';
      gameOverModal.classList.remove('hidden');
    } else {
      maybeTriggerBotTurn();
    }
  };

  if (settings.captureAnimation && move.captured) {
    playCaptureBattle({
      modalEl: battleModal,
      stageEl: battleStage,
      attacker: move.piece,
      defender: move.captured,
      attackerThemeId: getPieceThemeForColor(move.piece.color),
      defenderThemeId: getPieceThemeForColor(move.captured.color),
    }).then(afterEffects);
  } else {
    afterEffects();
  }
}

function maybeTriggerBotTurn() {
  if (game.status === 'victory' || game.status === 'stalemate') return;
  if (!isBotSeat(game.turn)) return;

  const myGen = ++botGeneration;
  renderStatus();

  botTimer = setTimeout(() => {
    botTimer = null;
    if (myGen !== botGeneration) return;
    if (!isBotSeat(game.turn)) return;

    const botMove = chooseBotMove(game, settings.botDifficulty);
    if (!botMove) return;
    executeMove(botMove.from, botMove.to, botMove.promotion || null);
  }, 420);
}

function openPromotionModal(color) {
  const themeId = getPieceThemeForColor(color);
  promotionChoicesEl.innerHTML = PROMOTION_TYPES.map(
    (type) => `
      <button type="button" class="promo-btn" data-promo="${type}" aria-label="Promote to ${type}">
        ${renderPieceMarkup(themeId, color, type)}
      </button>
    `
  ).join('');
  promotionModal.classList.remove('hidden');
}

promotionChoicesEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.promo-btn');
  if (!btn || !pendingPromotion) return;
  const promo = btn.dataset.promo;
  const { from, to } = pendingPromotion;
  promotionModal.classList.add('hidden');
  executeMove(from, to, promo);
});

// =========================================================
// Board Zoom & Pan (Pinch-to-Zoom, Cmd/Ctrl+Scroll, Pan)
// =========================================================

function clampViewBox() {
  zoomLevel = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoomLevel));
  const half = BASE_VB_SIZE / (2 * zoomLevel);
  const maxPan = Math.max(0, BASE_VB_SIZE / 2 - half);
  panX = Math.max(-maxPan, Math.min(maxPan, panX));
  panY = Math.max(-maxPan, Math.min(maxPan, panY));
}

function applyViewBox() {
  clampViewBox();
  const size = BASE_VB_SIZE / zoomLevel;
  const x = panX - size / 2;
  const y = panY - size / 2;
  boardSvg.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${size.toFixed(2)} ${size.toFixed(2)}`);
  zoomResetBtn.textContent = `${Math.round(zoomLevel * 100)}%`;
  boardWrap.classList.toggle('is-zoomed', zoomLevel > 1.01);
}

function clientToSvgPoint(clientX, clientY) {
  const rect = boardSvg.getBoundingClientRect();
  const size = BASE_VB_SIZE / zoomLevel;
  const nx = (clientX - rect.left) / rect.width;
  const ny = (clientY - rect.top) / rect.height;
  return {
    x: panX - size / 2 + nx * size,
    y: panY - size / 2 + ny * size,
  };
}

function zoomAroundClientPoint(nextZoom, clientX, clientY) {
  const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
  if (Math.abs(clamped - zoomLevel) < 0.001) return;

  const rect = boardSvg.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0 && clientX != null && clientY != null) {
    const before = clientToSvgPoint(clientX, clientY);
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    zoomLevel = clamped;
    const newSize = BASE_VB_SIZE / zoomLevel;
    panX = before.x - (nx - 0.5) * newSize;
    panY = before.y - (ny - 0.5) * newSize;
  } else {
    zoomLevel = clamped;
  }
  applyViewBox();
}

function resetZoom() {
  zoomLevel = 1;
  panX = 0;
  panY = 0;
  applyViewBox();
}

// Cmd+Scroll (macOS) & Ctrl+Scroll (trackpad pinch / Windows/Linux)
boardWrap.addEventListener(
  'wheel',
  (e) => {
    if (!e.metaKey && !e.ctrlKey) return;
    e.preventDefault();
    const factor = Math.exp(-e.deltaY * 0.0045);
    zoomAroundClientPoint(zoomLevel * factor, e.clientX, e.clientY);
  },
  { passive: false }
);

// Pointer-based 2-finger pinch-to-zoom + 1-finger/mouse pan when zoomed
const activePointers = new Map();
let pinchStartDist = 0;
let pinchStartZoom = 1;
let lastMid = null;
let dragStart = null;
let didDragPan = false;

function getTwoPointers() {
  const pts = [...activePointers.values()];
  return pts.length >= 2 ? [pts[0], pts[1]] : null;
}

boardSvg.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  const pair = getTwoPointers();
  if (pair) {
    pinchStartDist = Math.hypot(pair[1].x - pair[0].x, pair[1].y - pair[0].y) || 1;
    pinchStartZoom = zoomLevel;
    lastMid = { x: (pair[0].x + pair[1].x) / 2, y: (pair[0].y + pair[1].y) / 2 };
    dragStart = null;
    didDragPan = true;
    suppressNextClick = true;
    boardWrap.classList.add('is-panning');
  } else if (activePointers.size === 1 && zoomLevel > 1.01) {
    dragStart = { x: e.clientX, y: e.clientY, panX, panY };
    didDragPan = false;
  }
});

boardSvg.addEventListener('pointermove', (e) => {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  const pair = getTwoPointers();
  if (pair && pinchStartDist > 0) {
    const dist = Math.hypot(pair[1].x - pair[0].x, pair[1].y - pair[0].y);
    const mid = { x: (pair[0].x + pair[1].x) / 2, y: (pair[0].y + pair[1].y) / 2 };
    const rect = boardSvg.getBoundingClientRect();

    if (lastMid && rect.width > 0) {
      const unitsPerPx = (BASE_VB_SIZE / zoomLevel) / rect.width;
      panX -= (mid.x - lastMid.x) * unitsPerPx;
      panY -= (mid.y - lastMid.y) * unitsPerPx;
    }
    lastMid = mid;
    zoomAroundClientPoint(pinchStartZoom * (dist / pinchStartDist), mid.x, mid.y);
    return;
  }

  if (dragStart && activePointers.size === 1 && zoomLevel > 1.01) {
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    if (!didDragPan && Math.hypot(dx, dy) > 6) {
      didDragPan = true;
      suppressNextClick = true;
      boardWrap.classList.add('is-panning');
    }
    if (didDragPan) {
      const rect = boardSvg.getBoundingClientRect();
      if (rect.width > 0) {
        const unitsPerPx = (BASE_VB_SIZE / zoomLevel) / rect.width;
        panX = dragStart.panX - dx * unitsPerPx;
        panY = dragStart.panY - dy * unitsPerPx;
        applyViewBox();
      }
    }
  }
});

function handlePointerEnd(e) {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) {
    pinchStartDist = 0;
    lastMid = null;
  }
  if (activePointers.size === 0) {
    dragStart = null;
    boardWrap.classList.remove('is-panning');
    if (didDragPan) {
      setTimeout(() => {
        suppressNextClick = false;
      }, 40);
      didDragPan = false;
    }
  }
}

boardSvg.addEventListener('pointerup', handlePointerEnd);
boardSvg.addEventListener('pointercancel', handlePointerEnd);
boardSvg.addEventListener('pointerleave', (e) => {
  if (e.pointerType === 'mouse') handlePointerEnd(e);
});

zoomInBtn.addEventListener('click', () => {
  zoomAroundClientPoint(zoomLevel * 1.28, null, null);
});

zoomOutBtn.addEventListener('click', () => {
  zoomAroundClientPoint(zoomLevel / 1.28, null, null);
});

zoomResetBtn.addEventListener('click', resetZoom);

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === '0') {
    e.preventDefault();
    resetZoom();
  }
});

boardSvg.addEventListener('click', (e) => {
  if (suppressNextClick) {
    suppressNextClick = false;
    return;
  }
  const cellEl = e.target.closest('.ch3ss-cell');
  if (!cellEl) return;
  onCellClick(cellEl.dataset.cell);
});

// Topbar actions
undoBtn.addEventListener('click', () => {
  cancelPendingBot();
  if (game.history.length === 0) return;

  // Undo at least once, and keep undoing if we land on a Bot's turn (so the human can replay)
  game.undo();
  while (game.history.length > 0 && isBotSeat(game.turn)) {
    game.undo();
  }

  selectedCellId = null;
  legalMovesForSelected = [];
  gameOverModal.classList.add('hidden');
  saveGame();
  renderAll();
  showToast('Move undone');
});

rotateBtn.addEventListener('click', () => {
  rotationDeg = (rotationDeg + 120) % 360;
  renderBoard();
});

function startNewGame() {
  cancelPendingBot();
  game.reset();
  selectedCellId = null;
  legalMovesForSelected = [];
  pendingPromotion = null;
  gameOverModal.classList.add('hidden');
  promotionModal.classList.add('hidden');
  if (settings.autoRotate) {
    rotationDeg = VIEW_ROTATION_FOR_PLAYER[game.turn] || 0;
  }
  saveGame();
  renderAll();
  showToast('New 3-Player game started');
  maybeTriggerBotTurn();
}

newGameBtn.addEventListener('click', () => {
  if (game.moveCount > 0 && !confirm('Start a brand new game?')) return;
  startNewGame();
});

gameOverNewBtn.addEventListener('click', startNewGame);
gameOverUndoBtn.addEventListener('click', () => {
  gameOverModal.classList.add('hidden');
  undoBtn.click();
});

// Settings Modal
function renderSettingsUI() {
  // Seats
  document.querySelectorAll('.seat-toggle').forEach((group) => {
    const seat = group.dataset.seat;
    group.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.controller === settings.seats[seat]);
    });
  });

  botDifficultyPanel.classList.toggle('hidden', !hasAnyBot());
  difficultySelectGroup.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.difficulty === settings.botDifficulty);
  });

  showHintsToggle.checked = settings.showHints;
  autoRotateToggle.checked = settings.autoRotate;
  captureAnimToggle.checked = settings.captureAnimation;
  soundToggle.checked = settings.sound;

  themeSideGroup.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.side === editingThemeSide);
  });

  // Piece theme cards
  const allThemes = getAllPieceThemes();
  const activeThemeId = getPieceThemeForColor(editingThemeSide);
  pieceThemeGrid.innerHTML = Object.values(allThemes)
    .map((t) => {
      const selected = t.id === activeThemeId ? 'selected' : '';
      const preview = renderPieceMarkup(t.id, editingThemeSide, 'q');
      const deleteBtn = !t.builtin
        ? `<button type="button" class="theme-delete-btn" data-delete-theme="${t.id}" title="Delete custom theme">✕</button>`
        : '';
      return `
        <div class="theme-card ${selected}" data-piece-theme="${t.id}">
          ${deleteBtn}
          <div class="theme-preview">${preview}</div>
          <div class="theme-name">${t.name}</div>
        </div>
      `;
    })
    .join('');

  // Board theme cards (3-color swatch)
  boardThemeGrid.innerHTML = Object.values(BOARD_THEMES)
    .map((b) => {
      const selected = b.id === settings.boardTheme ? 'selected' : '';
      return `
        <div class="theme-card ${selected}" data-board-theme="${b.id}">
          <div class="board-swatch-3">
            <span style="background:${b.light}"></span>
            <span style="background:${b.mid}"></span>
            <span style="background:${b.dark}"></span>
          </div>
          <div class="theme-name">${b.name}</div>
        </div>
      `;
    })
    .join('');
}

settingsBtn.addEventListener('click', () => {
  renderSettingsUI();
  settingsModal.classList.remove('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
  settingsModal.classList.add('hidden');
});

settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) settingsModal.classList.add('hidden');
});

document.querySelectorAll('.seat-toggle').forEach((group) => {
  group.addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    const seat = group.dataset.seat;
    const controller = btn.dataset.controller;

    // Keep at least 1 human seat so the player can always play
    if (controller === 'bot') {
      const otherHumans = PLAYERS.filter((p) => p !== seat && settings.seats[p] === 'human');
      if (otherHumans.length === 0) {
        showToast('Keep at least 1 Human seat');
        return;
      }
    }

    settings.seats[seat] = controller;
    saveSettings();
    renderSettingsUI();
    renderStatus();
    cancelPendingBot();
    maybeTriggerBotTurn();
  });
});

difficultySelectGroup.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn) return;
  settings.botDifficulty = btn.dataset.difficulty;
  saveSettings();
  renderSettingsUI();
});

showHintsToggle.addEventListener('change', () => {
  settings.showHints = showHintsToggle.checked;
  saveSettings();
  renderBoard();
});

autoRotateToggle.addEventListener('change', () => {
  settings.autoRotate = autoRotateToggle.checked;
  saveSettings();
  if (settings.autoRotate && !isBotSeat(game.turn)) {
    rotationDeg = VIEW_ROTATION_FOR_PLAYER[game.turn] || 0;
    renderBoard();
  }
});

captureAnimToggle.addEventListener('change', () => {
  settings.captureAnimation = captureAnimToggle.checked;
  saveSettings();
});

soundToggle.addEventListener('change', () => {
  settings.sound = soundToggle.checked;
  saveSettings();
});

themeSideGroup.addEventListener('click', (e) => {
  const btn = e.target.closest('.seg-btn');
  if (!btn) return;
  editingThemeSide = btn.dataset.side;
  renderSettingsUI();
});

applyThemeAllBtn.addEventListener('click', () => {
  const chosen = settings.pieceThemes[editingThemeSide];
  settings.pieceThemes = { w: chosen, b: chosen, r: chosen };
  saveSettings();
  renderSettingsUI();
  renderAll();
  showToast('Applied theme to all 3 players');
});

pieceThemeGrid.addEventListener('click', (e) => {
  const delBtn = e.target.closest('[data-delete-theme]');
  if (delBtn) {
    e.stopPropagation();
    const id = delBtn.dataset.deleteTheme;
    deleteCustomTheme(id);
    for (const c of PLAYERS) {
      if (settings.pieceThemes[c] === id) settings.pieceThemes[c] = 'classic';
    }
    saveSettings();
    renderSettingsUI();
    renderAll();
    showToast('Custom theme deleted');
    return;
  }

  const card = e.target.closest('[data-piece-theme]');
  if (!card) return;
  settings.pieceThemes[editingThemeSide] = card.dataset.pieceTheme;
  saveSettings();
  renderSettingsUI();
  renderAll();
});

boardThemeGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-board-theme]');
  if (!card) return;
  settings.boardTheme = card.dataset.boardTheme;
  saveSettings();
  renderSettingsUI();
  renderBoard();
});

// Custom Piece Theme Loader
function renderCustomPieceUploads() {
  customPieceUploadsEl.innerHTML = PIECE_KEYS.map((key) => {
    const color = key[0];
    const type = key[1];
    const draft = customDraftPieces[key];
    const preview = draft
      ? draft.trim().startsWith('<svg')
        ? draft
        : `<img src="${draft.replace(/"/g, '&quot;')}" alt="${PIECE_LABELS[key]}" class="custom-piece-img" />`
      : renderPieceMarkup('classic', color, type);

    return `
      <label class="custom-piece-slot">
        <div class="custom-slot-preview">${preview}</div>
        <span class="custom-slot-label">${PIECE_LABELS[key]}</span>
        <input type="file" accept=".svg,image/svg+xml,image/png,image/webp,image/jpeg" data-piece-key="${key}" hidden />
      </label>
    `;
  }).join('');
}

openCustomThemeBtn.addEventListener('click', () => {
  customDraftPieces = {};
  customThemeNameInput.value = '';
  renderCustomPieceUploads();
  customThemeModal.classList.remove('hidden');
});

closeCustomThemeBtn.addEventListener('click', () => {
  customThemeModal.classList.add('hidden');
});

customPieceUploadsEl.addEventListener('change', (e) => {
  const input = e.target;
  const key = input.dataset.pieceKey;
  const file = input.files?.[0];
  if (!key || !file) return;

  const reader = new FileReader();
  if (file.type === 'image/svg+xml' || file.name.endsWith('.svg')) {
    reader.onload = () => {
      customDraftPieces[key] = String(reader.result || '');
      renderCustomPieceUploads();
    };
    reader.readAsText(file);
  } else {
    reader.onload = () => {
      customDraftPieces[key] = String(reader.result || '');
      renderCustomPieceUploads();
    };
    reader.readAsDataURL(file);
  }
});

jsonThemeInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      if (parsed.name) customThemeNameInput.value = String(parsed.name).slice(0, 32);
      if (parsed.pieces && typeof parsed.pieces === 'object') {
        customDraftPieces = { ...customDraftPieces, ...parsed.pieces };
      }
      renderCustomPieceUploads();
      showToast('JSON theme loaded — click Save & Use Theme');
    } catch {
      showToast('Invalid JSON file');
    }
  };
  reader.readAsText(file);
  jsonThemeInput.value = '';
});

downloadTemplateBtn.addEventListener('click', () => {
  const blob = new Blob([generateSampleThemeJson()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ch3ss-custom-theme-sample.json';
  a.click();
  URL.revokeObjectURL(url);
});

saveCustomThemeBtn.addEventListener('click', () => {
  const name = customThemeNameInput.value.trim() || 'Custom Theme';
  const id = `custom_${Date.now()}`;
  saveCustomTheme({ id, name, builtin: false, pieces: { ...customDraftPieces } });
  settings.pieceThemes[editingThemeSide] = id;
  saveSettings();
  customThemeModal.classList.add('hidden');
  renderSettingsUI();
  renderAll();
  showToast(`Saved "${name}"`);
});

// PWA Install & Service Worker
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  installBtn.classList.remove('hidden');
});

installBtn.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBtn.classList.add('hidden');
});

updateBtn.addEventListener('click', () => {
  window.location.reload();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        let updateNotified = false;
        const notifyUpdate = () => {
          if (updateNotified) return;
          updateNotified = true;
          updateBtn.classList.remove('hidden');
          showToast('Update available — tap Update', 3500);
        };

        if (reg.waiting && navigator.serviceWorker.controller) {
          notifyUpdate();
        }

        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (
              (nw.state === 'activated' || nw.state === 'installed') &&
              navigator.serviceWorker.controller
            ) {
              notifyUpdate();
            }
          });
        });

        // Check for updates whenever the installed PWA returns to the foreground or reconnects
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') {
            reg.update().catch(() => {});
          }
        });
        window.addEventListener('online', () => {
          reg.update().catch(() => {});
        });
      })
      .catch(() => {
        // ignore SW errors in non-HTTPS local preview
      });
  });
}

// Initial render
renderAll();
maybeTriggerBotTurn();
