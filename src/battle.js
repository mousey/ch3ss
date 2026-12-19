import { renderPieceMarkup, getPieceCharacter } from './themes.js';

const PIECE_NAMES = {
  p: 'Pawn',
  n: 'Knight',
  b: 'Bishop',
  r: 'Rook',
  q: 'Queen',
  k: 'King',
};

/**
 * Effect colour per signature move (keys match the move strings in
 * THEME_CHARACTERS in themes.js). Sets the --fx CSS variable on the stage,
 * which colours the Pokémon type flash, the wizard spell beam/burst and the
 * medieval slash. Moves not listed fall back to the arena's default colours.
 */
const MOVE_FX = {
  // Pokémon — coloured by move type
  Thunderbolt: '#facc15',     // Electric
  'Flame Charge': '#f97316',  // Fire
  Flamethrower: '#ef4444',    // Fire
  'Vine Whip': '#22c55e',     // Grass
  'Body Slam': '#d6d3d1',     // Normal
  Psychic: '#ec4899',         // Psychic
  Psystrike: '#a855f7',       // Psychic
  Lick: '#8b5cf6',            // Ghost
  'Dark Pulse': '#1e1b4b',    // Dark
  'Shadow Punch': '#7c3aed',  // Ghost
  'Rock Slide': '#a16207',    // Rock
  'Shadow Ball': '#6d28d9',   // Ghost
  Swift: '#fef08a',           // Normal (Eevee)
  'Flare Blitz': '#f97316',   // Fire (Flareon)
  'Hydro Pump': '#38bdf8',    // Water (Vaporeon)
  // Harry Potter — spell / attack colours
  'Owl Post Swoop': '#f8fafc',
  'Hippogriff Charge': '#fbbf24',
  Expelliarmus: '#ef4444',
  'Umbrella Hex': '#f9a8d4',
  'Petrificus Totalus': '#60a5fa',
  Expulso: '#fde047',
  "Dementor's Kiss": '#94a3b8',
  'Shadow Gallop': '#334155',
  Sectumsempra: '#e5e7eb',
  'Petrifying Gaze': '#facc15',
  Confringo: '#f97316',
  'Avada Kedavra': '#22c55e',
  // Super Mario — Mushroom Kingdom & Koopa Troop moves
  'Turnip Toss': '#fef08a',
  'Flutter Jump': '#4ade80',
  'Green Missile': '#22c55e',
  'Barrel Slam': '#d97706',
  'Royal Parasol': '#f472b6',
  Fireball: '#f97316',
  Headbonk: '#b45309',
  'Shell Spin': '#ef4444',
  'Magic Blast': '#38bdf8',
  'Stone Crush': '#94a3b8',
  'Paint Splash': '#06b6d4',
  'Fire Breath': '#ef4444',
  // Christmas — North Pole festive moves
  'Candy Cane Whack': '#ef4444',
  'Antler Dash': '#f59e0b',
  'Snowball Barrage': '#bae6fd',
  'Tinsel Storm': '#4ade80',
  'Gingerbread Blitz': '#fb923c',
  'Sleigh Bells Slam': '#fde047',
};

function pieceTitle(piece) {
  const side = piece.color === 'w' ? 'White' : piece.color === 'r' ? 'Crimson' : 'Black';
  return `${side} ${PIECE_NAMES[piece.type] || 'Piece'}`;
}

/** Character name + signature move for a piece; generic title if the theme has no characters. */
function describePiece(themeId, piece) {
  const character = getPieceCharacter(themeId, piece.color, piece.type);
  return {
    name: character?.name || pieceTitle(piece),
    move: character?.move || null,
  };
}

function resolveArenaType(attackerThemeId, defenderThemeId) {
  const arenaMap = {
    pokemon: 'pokemon',
    eevee: 'pokemon',
    wizarding: 'wizarding',
    medieval: 'medieval',
    mario: 'mario',
    christmas: 'christmas',
  };
  if (arenaMap[attackerThemeId]) return arenaMap[attackerThemeId];
  if (arenaMap[defenderThemeId]) return arenaMap[defenderThemeId];
  return 'standard';
}

export function playCaptureBattle({
  modalEl,
  stageEl,
  attacker,
  defender,
  attackerThemeId,
  defenderThemeId,
}) {
  const arena = resolveArenaType(attackerThemeId, defenderThemeId);
  const attackerMarkup = renderPieceMarkup(attackerThemeId, attacker.color, attacker.type);
  const defenderMarkup = renderPieceMarkup(defenderThemeId, defender.color, defender.type);
  const atk = describePiece(attackerThemeId, attacker);
  const def = describePiece(defenderThemeId, defender);
  const atkName = atk.name;
  const defName = def.name;

  const fx = (atk.move && MOVE_FX[atk.move]) || '';
  stageEl.style.removeProperty('--fx');
  if (fx) stageEl.style.setProperty('--fx', fx);
  const fxClass = fx ? ' has-fx' : '';

  if (arena === 'pokemon') {
    const move = (atk.move || 'Tackle').toUpperCase();
    stageEl.className = `battle-stage battle-pokemon${fxClass}`;
    stageEl.innerHTML = `
      <div class="gb-flash"></div>
      <div class="gb-hud-row">
        <div class="gb-stat-box">
          <div class="gb-name">${defName.toUpperCase()}</div>
          <div class="gb-hp-track"><div class="gb-hp-fill gb-hp-drop"></div></div>
        </div>
        <div class="battle-sprite battle-defender gb-defender">${defenderMarkup}</div>
      </div>
      <div class="gb-hud-row gb-bottom-row">
        <div class="battle-sprite battle-attacker gb-attacker">${attackerMarkup}</div>
        <div class="gb-stat-box">
          <div class="gb-name">${atkName.toUpperCase()}</div>
          <div class="gb-hp-track"><div class="gb-hp-fill"></div></div>
        </div>
      </div>
      <div class="gb-dialog">
        <span>${atkName.toUpperCase()} used ${move}!</span>
        <span class="gb-sub">Foe ${defName.toUpperCase()} fainted!</span>
      </div>
      <div class="battle-skip">Tap to skip</div>
    `;
  } else if (arena === 'wizarding') {
    const beamClass = attacker.color === 'w' ? 'beam-gryffindor' : 'beam-slytherin';
    const spell = atk.move || 'Stupefy';
    stageEl.className = `battle-stage battle-wizarding${fxClass}`;
    stageEl.innerHTML = `
      <div class="battle-arena-row">
        <div class="battle-sprite wiz-attacker">${attackerMarkup}</div>
        <div class="wiz-beam ${beamClass}"></div>
        <div class="wiz-burst"></div>
        <div class="battle-sprite wiz-defender">${defenderMarkup}</div>
      </div>
      <div class="battle-caption">✨ <strong>${atkName}</strong>: <em>“${spell}!”</em><br><strong>${defName}</strong> is defeated!</div>
      <div class="battle-skip">Tap to skip</div>
    `;
  } else if (arena === 'medieval') {
    const action = atk.move ? `${atk.move}!` : 'Strike!';
    stageEl.className = 'battle-stage battle-medieval';
    stageEl.innerHTML = `
      <div class="battle-arena-row">
        <div class="battle-sprite med-attacker">${attackerMarkup}</div>
        <div class="med-slash"></div>
        <div class="battle-sprite med-defender">${defenderMarkup}</div>
      </div>
      <div class="battle-caption">⚔️ <strong>${atkName}</strong> — <em>${action}</em><br><strong>${defName}</strong> falls!</div>
      <div class="battle-skip">Tap to skip</div>
    `;
  } else if (arena === 'mario') {
    const action = atk.move ? `${atk.move}!` : 'Super Stomp!';
    stageEl.className = `battle-stage battle-mario${fxClass}`;
    stageEl.innerHTML = `
      <div class="mario-clouds"></div>
      <div class="battle-arena-row mario-row">
        <div class="battle-sprite mario-attacker">${attackerMarkup}</div>
        <div class="mario-burst"></div>
        <div class="battle-sprite mario-defender">${defenderMarkup}</div>
      </div>
      <div class="mario-ground"></div>
      <div class="battle-caption mario-caption">⭐ <strong>${atkName}</strong> — <em>${action}</em><br><strong>${defName}</strong> is KO’d!</div>
      <div class="battle-skip">Tap to skip</div>
    `;
  } else if (arena === 'christmas') {
    const action = atk.move ? `${atk.move}!` : 'Festive Flurry!';
    stageEl.className = `battle-stage battle-christmas${fxClass}`;
    stageEl.innerHTML = `
      <div class="xmas-snow"></div>
      <div class="battle-arena-row xmas-row">
        <div class="battle-sprite xmas-attacker">${attackerMarkup}</div>
        <div class="xmas-burst"></div>
        <div class="battle-sprite xmas-defender">${defenderMarkup}</div>
      </div>
      <div class="xmas-ground"></div>
      <div class="battle-caption xmas-caption">🎄 <strong>${atkName}</strong> — <em>${action}</em><br><strong>${defName}</strong> is snowed under!</div>
      <div class="battle-skip">Tap to skip</div>
    `;
  } else {
    stageEl.className = 'battle-stage battle-standard';
    stageEl.innerHTML = `
      <div class="battle-arena-row">
        <div class="battle-sprite std-attacker">${attackerMarkup}</div>
        <div class="std-impact"></div>
        <div class="battle-sprite std-defender">${defenderMarkup}</div>
      </div>
      <div class="battle-caption"><strong>${atkName}</strong> captures <strong>${defName}</strong>!</div>
      <div class="battle-skip">Tap to skip</div>
    `;
  }

  modalEl.classList.remove('hidden');

  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      modalEl.removeEventListener('click', finish);
      modalEl.classList.add('hidden');
      resolve();
    };

    const timer = setTimeout(finish, 1900);
    modalEl.addEventListener('click', finish);
  });
}
