/* =========================================================
   Mini BUSINESSMAN — Core Game Engine (Light Mode Edition)
   ========================================================= */

const TOKEN_COLORS = ['#d93b3b', '#2f6db8', '#2b8a57', '#e5a928', '#8a4bc9', '#e6752a', '#1f9aa3'];

// 36 spaces mapped clockwise around a 10x10 CSS Grid
const BOARD = [
  // Top row (left -> right): indices 0..9
  { id: 0,  name: 'START', price: 0, type: 'start', color: null, icon: '🏁', r: 1, c: 1 },
  { id: 1,  name: 'MUMBAI', price: 8500, type: 'prop', group: 'blue', color: '#3b82c4', r: 1, c: 2 },
  { id: 2,  name: 'WATER WORKS', price: 3200, type: 'util', group: 'util', color: '#6b7280', r: 1, c: 3 },
  { id: 3,  name: 'RAILWAY', price: 9500, type: 'trans', group: 'trans', color: '#475569', r: 1, c: 4 },
  { id: 4,  name: 'AHMEDABAD', price: 4000, type: 'prop', group: 'blue', color: '#3b82c4', r: 1, c: 5 },
  { id: 5,  name: 'INCOME TAX', price: 0, type: 'tax_income', color: null, icon: '💸', r: 1, c: 6 },
  { id: 6,  name: 'INDORE', price: 1500, type: 'prop', group: 'yellow', color: '#d4a62a', r: 1, c: 7 },
  { id: 7,  name: 'CHANCE', price: 0, type: 'chance', color: null, icon: '❓', r: 1, c: 8 },
  { id: 8,  name: 'JAIPUR', price: 3000, type: 'prop', group: 'yellow', color: '#d4a62a', r: 1, c: 9 },
  { id: 9,  name: 'JAIL', price: 0, type: 'jail', color: null, icon: '⛓️', r: 1, c: 10 },

  // Right column (top -> bottom): indices 10..17
  { id: 10, name: 'DELHI', price: 6000, type: 'prop', group: 'pink', color: '#d14d72', r: 2, c: 10 },
  { id: 11, name: 'CHANDIGARH', price: 2500, type: 'prop', group: 'pink', color: '#d14d72', r: 3, c: 10 },
  { id: 12, name: 'ELECTRIC CO.', price: 2500, type: 'util', group: 'util', color: '#6b7280', r: 4, c: 10 },
  { id: 13, name: 'BEST', price: 3500, type: 'trans', group: 'trans', color: '#475569', r: 5, c: 10 },
  { id: 14, name: 'SIMLA', price: 2200, type: 'prop', group: 'purple', color: '#7e57c2', r: 6, c: 10 },
  { id: 15, name: 'AMRITSAR', price: 3300, type: 'prop', group: 'purple', color: '#7e57c2', r: 7, c: 10 },
  { id: 16, name: 'COMM. CHEST', price: 0, type: 'chest', color: null, icon: '📦', r: 8, c: 10 },
  { id: 17, name: 'SRINAGAR', price: 5000, type: 'prop', group: 'purple', color: '#7e57c2', r: 9, c: 10 },

  // Bottom row (right -> left): indices 18..27
  { id: 18, name: 'CLUB', price: 0, type: 'club', color: null, icon: '🍸', r: 10, c: 10 },
  { id: 19, name: 'AGRA', price: 2500, type: 'prop', group: 'green', color: '#2b8a57', r: 10, c: 9 },
  { id: 20, name: 'CHANCE', price: 0, type: 'chance', color: null, icon: '❓', r: 10, c: 8 },
  { id: 21, name: 'KANPUR', price: 4000, type: 'prop', group: 'green', color: '#2b8a57', r: 10, c: 7 },
  { id: 22, name: 'PATNA', price: 2000, type: 'prop', group: 'green', color: '#2b8a57', r: 10, c: 6 },
  { id: 23, name: 'DARJEELING', price: 2500, type: 'prop', group: 'orange', color: '#d97736', r: 10, c: 5 },
  { id: 24, name: 'AIR INDIA', price: 10500, type: 'trans', group: 'trans', color: '#475569', r: 10, c: 4 },
  { id: 25, name: 'CALCUTTA', price: 6500, type: 'prop', group: 'orange', color: '#d97736', r: 10, c: 3 },
  { id: 26, name: 'HYDERABAD', price: 3500, type: 'prop', group: 'orange', color: '#d97736', r: 10, c: 2 },
  { id: 27, name: 'REST HOUSE', price: 0, type: 'rest', color: null, icon: '🏨', r: 10, c: 1 },

  // Left column (bottom -> top): indices 28..35
  { id: 28, name: 'MADRAS', price: 7000, type: 'prop', group: 'red', color: '#c94a4a', r: 9, c: 1 },
  { id: 29, name: 'COMM. CHEST', price: 0, type: 'chest', color: null, icon: '📦', r: 8, c: 1 },
  { id: 30, name: 'BANGALORE', price: 4000, type: 'prop', group: 'red', color: '#c94a4a', r: 7, c: 1 },
  { id: 31, name: 'WEALTH TAX', price: 0, type: 'tax_wealth', color: null, icon: '💰', r: 6, c: 1 },
  { id: 32, name: 'OOTACAMUND', price: 2500, type: 'prop', group: 'teal', color: '#1f9aa3', r: 5, c: 1 },
  { id: 33, name: 'COCHIN', price: 3000, type: 'prop', group: 'teal', color: '#1f9aa3', r: 4, c: 1 },
  { id: 34, name: 'MOTOR BOAT', price: 5500, type: 'trans', group: 'trans', color: '#475569', r: 3, c: 1 },
  { id: 35, name: 'MARGAO', price: 4000, type: 'prop', group: 'teal', color: '#1f9aa3', r: 2, c: 1 },
];

const CHANCE_EVEN = {
  2: { text: 'Loss in share market: pay Rs. 2,000.', amt: -2000 },
  4: { text: 'Fine for driving accident: pay Rs. 1,500.', amt: -1500 },
  6: { text: 'House repairs: pay Rs. 1,500.', amt: -1500 },
  8: { text: 'Go straight to Jail!', jail: true },
  10: { text: 'Fire in godown: pay Rs. 3,000.', amt: -3000 },
  12: { text: 'Go to Rest House & skip next turn.', rest: true },
};
const CHANCE_ODD = {
  3: { text: 'Lottery prize! Collect Rs. 2,500.', amt: 2500 },
  5: { text: 'Crossword competition prize! Collect Rs. 1,000.', amt: 1000 },
  7: { text: 'Won Jackpot! Collect Rs. 2,000.', amt: 2000 },
  9: { text: 'Go back to Bombay & collect Rs. 1,500 if passing START.', move: 1 },
  11: { text: 'Export performance prize! Collect Rs. 3,000.', amt: 3000 },
};

const CHEST_EVEN = {
  2: { text: 'Your Birthday! Collect Rs. 500 from each player.', bday: 500 },
  4: { text: '1st prize in beauty contest! Collect Rs. 2,500.', amt: 2500 },
  6: { text: 'Income tax refund! Collect Rs. 2,000.', amt: 2000 },
  8: { text: 'Go to Rest House & skip next turn.', rest: true },
  10: { text: 'Interest on shares! Collect Rs. 1,500.', amt: 1500 },
  12: { text: 'Sale of stocks! Collect Rs. 3,000.', amt: 3000 },
};
const CHEST_ODD = {
  3: { text: 'Go straight to Jail!', jail: true },
  5: { text: 'School & medical fees: pay Rs. 1,000.', amt: -1000 },
  7: { text: 'Marriage celebration: pay Rs. 2,000.', amt: -2000 },
  9: { text: 'General repair: Rs. 50/house, Rs. 100/hotel.', repair: true },
  11: { text: 'Insurance premium: pay Rs. 1,500.', amt: -1500 },
};

let state = {
  roomCode: 'LOCAL',
  players: [],
  owners: {},      // tileId -> { ownerId, houses, hotel, mortgaged }
  turn: 0,
  rolled: false,
  doublesCount: 0,
  lastDice: [4, 3],
  selectedTile: 1,
  logs: ['Welcome to Mini BUSINESSMAN — Light Mode!'],
};

let muted = false;
function beep(freq = 520, dur = 0.08) {
  if (muted) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = freq;
    g.gain.value = 0.04;
    osc.connect(g); g.connect(ctx.destination);
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, dur * 1000);
  } catch {}
}

function addLog(msg) {
  state.logs.unshift(msg);
  if (state.logs.length > 40) state.logs.pop();
}

function calcRent(tileId) {
  const t = BOARD[tileId];
  const o = state.owners[tileId];
  if (!o || o.mortgaged) return 0;
  let rent = Math.round(t.price * 0.1);
  if (o.hotel) return rent * 6;
  if (o.houses > 0) return rent * (o.houses + 1);
  return rent;
}

function renderBoard() {
  const boardEl = document.getElementById('board');
  // Remove old tiles, keep .board-center
  boardEl.querySelectorAll('.tile').forEach(el => el.remove());

  BOARD.forEach(t => {
    const el = document.createElement('div');
    const isCorner = [0, 9, 18, 27].includes(t.id);
    el.className = 'tile' + (isCorner ? ' tile-corner' : '');
    el.style.gridRow = t.r;
    el.style.gridColumn = t.c;
    el.onclick = () => { state.selectedTile = t.id; renderDeed(); };

    const own = state.owners[t.id];
    const ownerColor = own ? state.players[own.ownerId]?.color : null;

    let inner = '';
    if (t.color) {
      inner += `<div class="tile-color" style="background:${t.color}"></div>`;
    }
    if (own && (own.houses > 0 || own.hotel)) {
      const icons = own.hotel ? '🏨' : '🏠'.repeat(own.houses);
      inner += `<div class="tile-houses">${icons}</div>`;
    }
    if (isCorner || t.icon) {
      inner += `<div class="tile-icon">${t.icon || ''}</div>`;
    }
    inner += `<div class="tile-name">${t.name}</div>`;
    if (t.price > 0) {
      inner += `<div class="tile-price">Rs. ${t.price}</div>`;
    }
    if (ownerColor) {
      inner += `<div class="tile-owner-ring" style="border-color:${ownerColor}${own.mortgaged ? '66' : ''}"></div>`;
    }

    // Tokens on this tile
    const tokens = state.players
      .filter(p => !p.bankrupt && p.pos === t.id)
      .map(p => `<div class="token" style="background:${p.color}" title="${p.name}"></div>`)
      .join('');
    if (tokens) inner += `<div class="tile-tokens">${tokens}</div>`;

    el.innerHTML = inner;
    boardEl.appendChild(el);
  });
}

function renderPlayers() {
  const list = document.getElementById('playersList');
  list.innerHTML = state.players.map((p, idx) => {
    const owned = Object.values(state.owners).filter(o => o.ownerId === idx);
    const houses = owned.reduce((s, o) => s + o.houses, 0);
    const isActive = idx === state.turn && !p.bankrupt;
    return `
      <div class="player-item ${isActive ? 'active' : ''} ${p.bankrupt ? 'bankrupt' : ''}">
        <div class="player-top">
          <div class="player-dot" style="background:${p.color}"></div>
          <div class="player-name">${p.name} ${p.jail > 0 ? '⛓️' : ''}</div>
          ${isActive ? '<span class="badge-active">Active</span>' : ''}
        </div>
        <div class="player-cash">Rs. ${p.cash.toLocaleString()}</div>
        <div class="player-meta">
          <span>Properties: ${owned.length}</span>
          <span>Houses: ${houses}</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderDeed() {
  const t = BOARD[state.selectedTile] || BOARD[1];
  document.getElementById('deedTitle').textContent = t.price > 0 ? `${t.name} • Rs. ${t.price}` : t.name;
  const own = state.owners[t.id];
  const ownerName = own ? `${state.players[own.ownerId].name}${own.mortgaged ? ' (Mortgaged)' : ''}` : 'Bank (Available)';
  const base = Math.round(t.price * 0.1);
  document.getElementById('deedBody').innerHTML = t.price > 0 ? `
    <div class="deed-row"><span>Base Rent</span><span>Rs. ${base.toLocaleString()}</span></div>
    <div class="deed-row"><span>With 1 House</span><span>Rs. ${(base * 2).toLocaleString()}</span></div>
    <div class="deed-row"><span>With 2 Houses</span><span>Rs. ${(base * 3).toLocaleString()}</span></div>
    <div class="deed-row"><span>With 3 Houses</span><span>Rs. ${(base * 4).toLocaleString()}</span></div>
    <div class="deed-row"><span>With Hotel</span><span>Rs. ${(base * 6).toLocaleString()}</span></div>
    <div class="deed-divider"></div>
    <div class="deed-row deed-total"><span>Owner</span><span>${ownerName}</span></div>
  ` : `<div class="deed-row"><span>Special Space</span><span>${t.name}</span></div>`;
}

function renderHUD() {
  const p = state.players[state.turn];
  document.getElementById('roomBadge').textContent = `🏠 ROOM: ${state.roomCode}`;
  document.getElementById('turnBadge').textContent = p
    ? `👥 ${state.players.length} Players • Active Turn: ${p.name}`
    : 'Lobby';
  document.getElementById('die1').textContent = state.lastDice[0];
  document.getElementById('die2').textContent = state.lastDice[1];

  const logEl = document.getElementById('gameLog');
  logEl.innerHTML = state.logs.map(l => `<div class="log-entry">${l}</div>`).join('');

  if (!p) return;
  const tile = BOARD[p.pos];
  const own = state.owners[tile.id];
  const canBuy = tile.price > 0 && !own && p.cash >= tile.price && state.rolled;

  document.getElementById('btnRoll').disabled = state.rolled || p.bankrupt;
  document.getElementById('btnBuy').disabled = !canBuy;
  document.getElementById('btnEndTurn').disabled = !state.rolled;
}

function renderAll() {
  renderBoard();
  renderPlayers();
  renderDeed();
  renderHUD();
}

function startNewGame(names, capital, roomCode = 'LOCAL') {
  state = {
    roomCode,
    players: names.map((n, i) => ({
      name: n.trim() || `Player ${i + 1}`,
      color: TOKEN_COLORS[i % TOKEN_COLORS.length],
      cash: capital,
      pos: 0,
      jail: 0,
      skip: false,
      bankrupt: false,
    })),
    owners: {},
    turn: 0,
    rolled: false,
    doublesCount: 0,
    lastDice: [4, 3],
    selectedTile: 1,
    logs: [`Game started in room ${roomCode} with Rs. ${capital.toLocaleString()} each!`],
  };
  document.getElementById('lobbyModal').style.display = 'none';
  renderAll();
}

function rollDiceAction() {
  const p = state.players[state.turn];
  if (!p || p.bankrupt || state.rolled) return;

  if (p.skip) {
    p.skip = false;
    state.rolled = true;
    addLog(`${p.name} skips this turn (Rest House).`);
    renderAll();
    return;
  }

  const d1 = 1 + Math.floor(Math.random() * 6);
  const d2 = 1 + Math.floor(Math.random() * 6);
  const sum = d1 + d2;
  const isDouble = d1 === d2;
  state.lastDice = [d1, d2];
  beep(620, 0.09);

  if (p.jail > 0) {
    if (isDouble) {
      p.jail = 0;
      addLog(`${p.name} rolled double ${d1}+${d2} and escaped Jail!`);
    } else {
      p.jail--;
      state.rolled = true;
      addLog(`${p.name} rolled ${d1}+${d2} in Jail (${p.jail} turns left).`);
      renderAll();
      return;
    }
  } else if (isDouble) {
    state.doublesCount++;
    if (state.doublesCount >= 3) {
      p.pos = 9; p.jail = 3; state.doublesCount = 0; state.rolled = true;
      addLog(`${p.name} rolled 3 doubles in a row — straight to Jail!`);
      renderAll();
      return;
    }
  } else {
    state.doublesCount = 0;
  }

  const oldPos = p.pos;
  p.pos = (p.pos + sum) % BOARD.length;
  if (p.pos < oldPos) {
    p.cash += 1500;
    addLog(`${p.name} passed START and collected Rs. 1,500!`);
  }

  state.selectedTile = p.pos;
  const tile = BOARD[p.pos];
  addLog(`${p.name} rolled ${sum} (${d1}+${d2}) → landed on ${tile.name}.`);

  handleTileLanding(p, tile, sum);
  state.rolled = !isDouble;
  renderAll();
  if (window.syncBroadcast) window.syncBroadcast(state);
}

function handleTileLanding(p, tile, sum) {
  const own = state.owners[tile.id];
  if (tile.price > 0 && own && own.ownerId !== state.turn && !own.mortgaged) {
    const rent = calcRent(tile.id);
    p.cash -= rent;
    state.players[own.ownerId].cash += rent;
    addLog(`${p.name} paid Rs. ${rent} rent to ${state.players[own.ownerId].name}.`);
    beep(340, 0.12);
  } else if (tile.type === 'jail') {
    p.jail = 3;
    addLog(`${p.name} is now in Jail.`);
  } else if (tile.type === 'tax_income') {
    const ownedCount = Object.values(state.owners).filter(o => o.ownerId === state.turn).length;
    const tax = Math.min(500, ownedCount * 50);
    p.cash -= tax;
    addLog(`${p.name} paid Income Tax: Rs. ${tax}.`);
  } else if (tile.type === 'tax_wealth') {
    const owned = Object.values(state.owners).filter(o => o.ownerId === state.turn);
    const tax = Math.min(500, owned.reduce((s, o) => s + o.houses * 50 + (o.hotel ? 100 : 0), 0));
    p.cash -= tax;
    addLog(`${p.name} paid Wealth Tax: Rs. ${tax}.`);
  } else if (tile.type === 'club') {
    state.players.forEach((other, i) => {
      if (i !== state.turn && !other.bankrupt) { p.cash -= 100; other.cash += 100; }
    });
    addLog(`${p.name} visited Club — paid Rs. 100 to each player.`);
  } else if (tile.type === 'rest') {
    state.players.forEach((other, i) => {
      if (i !== state.turn && !other.bankrupt) { other.cash -= 100; p.cash += 100; }
    });
    addLog(`${p.name} visited Rest House — collected Rs. 100 from each player.`);
  } else if (tile.type === 'chance') {
    const ev = (sum % 2 === 0 ? CHANCE_EVEN[sum] : CHANCE_ODD[sum]) || { text: 'No special event.', amt: 0 };
    applyCard(p, 'CHANCE', ev);
  } else if (tile.type === 'chest') {
    const ev = (sum % 2 === 0 ? CHEST_EVEN[sum] : CHEST_ODD[sum]) || { text: 'No special event.', amt: 0 };
    applyCard(p, 'COMMUNITY CHEST', ev);
  }
}

function applyCard(p, label, ev) {
  addLog(`[${label}] ${ev.text}`);
  if (ev.amt) p.cash += ev.amt;
  if (ev.jail) { p.pos = 9; p.jail = 3; }
  if (ev.rest) { p.pos = 27; p.skip = true; }
  if (ev.move !== undefined) { p.pos = ev.move; }
  if (ev.bday) {
    state.players.forEach((other, i) => {
      if (i !== state.turn && !other.bankrupt) { other.cash -= ev.bday; p.cash += ev.bday; }
    });
  }
}

function buyPropertyAction() {
  const p = state.players[state.turn];
  const tile = BOARD[p.pos];
  if (tile.price <= 0 || state.owners[tile.id] || p.cash < tile.price) return;
  p.cash -= tile.price;
  state.owners[tile.id] = { ownerId: state.turn, houses: 0, hotel: false, mortgaged: false };
  addLog(`${p.name} bought ${tile.name} for Rs. ${tile.price}!`);
  beep(780, 0.1);
  renderAll();
  if (window.syncBroadcast) window.syncBroadcast(state);
}

function buildHouseAction() {
  const p = state.players[state.turn];
  const tile = BOARD[state.selectedTile];
  const own = state.owners[tile.id];
  if (!own || own.ownerId !== state.turn || tile.type !== 'prop') {
    alert('Select one of your own city properties first.');
    return;
  }
  const cost = Math.round(tile.price * 0.25);
  if (p.cash < cost) { alert('Insufficient cash to build.'); return; }
  if (own.houses < 3) {
    p.cash -= cost; own.houses++;
    addLog(`${p.name} built House #${own.houses} on ${tile.name} (Rs. ${cost}).`);
  } else if (!own.hotel) {
    p.cash -= cost; own.houses = 0; own.hotel = true;
    addLog(`${p.name} upgraded ${tile.name} to a HOTEL! (Rs. ${cost})`);
  }
  renderAll();
  if (window.syncBroadcast) window.syncBroadcast(state);
}

function mortgageAction() {
  const p = state.players[state.turn];
  const tile = BOARD[state.selectedTile];
  const own = state.owners[tile.id];
  if (!own || own.ownerId !== state.turn) {
    alert('Select one of your own properties to mortgage/unmortgage.');
    return;
  }
  const val = Math.round(tile.price * 0.5);
  if (!own.mortgaged) {
    own.mortgaged = true; p.cash += val;
    addLog(`${p.name} mortgaged ${tile.name} for Rs. ${val}.`);
  } else {
    const pay = Math.round(val * 1.1);
    if (p.cash < pay) { alert(`Need Rs. ${pay} to lift mortgage.`); return; }
    own.mortgaged = false; p.cash -= pay;
    addLog(`${p.name} lifted mortgage on ${tile.name} (Rs. ${pay}).`);
  }
  renderAll();
  if (window.syncBroadcast) window.syncBroadcast(state);
}

function endTurnAction() {
  if (state.players[state.turn].cash < 0) {
    state.players[state.turn].bankrupt = true;
    addLog(`${state.players[state.turn].name} is BANKRUPT!`);
  }
  state.rolled = false;
  state.doublesCount = 0;
  let guard = 0;
  do {
    state.turn = (state.turn + 1) % state.players.length;
    guard++;
  } while (state.players[state.turn].bankrupt && guard < 10);
  renderAll();
  if (window.syncBroadcast) window.syncBroadcast(state);
}

// Wire up UI events
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnRoll').onclick = rollDiceAction;
  document.getElementById('btnBuy').onclick = buyPropertyAction;
  document.getElementById('btnBuild').onclick = buildHouseAction;
  document.getElementById('btnMortgage').onclick = mortgageAction;
  document.getElementById('btnTrade').onclick = () => alert('Select a player and agree on a price — trading modal coming next!');
  document.getElementById('btnEndTurn').onclick = endTurnAction;
  document.getElementById('btnMute').onclick = () => {
    muted = !muted;
    document.getElementById('btnMute').textContent = muted ? '🔇 Muted' : '🔊 Audio';
  };
  document.getElementById('btnRules').onclick = () => document.getElementById('rulesModal').style.display = 'flex';
  document.getElementById('btnCloseRules').onclick = () => document.getElementById('rulesModal').style.display = 'none';
  document.getElementById('btnLobby').onclick = () => document.getElementById('lobbyModal').style.display = 'flex';

  document.getElementById('lobbyMode').onchange = (e) => {
    document.getElementById('roomCodeField').style.display = e.target.value === 'join' ? 'flex' : 'none';
  };

  document.getElementById('btnStartGame').onclick = () => {
    const mode = document.getElementById('lobbyMode').value;
    const capital = parseInt(document.getElementById('startCapital').value, 10);
    const count = parseInt(document.getElementById('playerCount').value, 10);
    const rawNames = document.getElementById('playerNamesInput').value.split(',').map(s => s.trim()).filter(Boolean);
    const names = mode === 'local'
      ? Array.from({ length: count }, (_, i) => rawNames[i] || `Player ${i + 1}`)
      : [rawNames[0] || 'Player 1'];

    if (mode === 'local') {
      startNewGame(names, capital, 'LOCAL');
    } else if (mode === 'host' && window.hostOnlineRoom) {
      window.hostOnlineRoom(names[0], capital);
    } else if (mode === 'join' && window.joinOnlineRoom) {
      const code = document.getElementById('joinRoomInput').value.trim().toUpperCase();
      window.joinOnlineRoom(code, names[0]);
    }
  };

  // Pre-render board behind lobby modal
  startNewGame(['Mumbai Boss', 'Delhi Trader', 'Calcutta Tycoon', 'Goa Cruiser'], 30000, 'B47X');
  document.getElementById('lobbyModal').style.display = 'flex';
});


// ---------- Easy Control Centre Hooks ----------
let gamePaused = false;
function updateControlCentre() {
  const codeEl = document.getElementById('ccRoomCode');
  const plEl = document.getElementById('ccPlayersOnline');
  if (codeEl) codeEl.textContent = state.roomCode;
  if (plEl) plEl.textContent = `Players: ${state.players.length}`;
}

window.addEventListener('DOMContentLoaded', () => {
  const cc = document.getElementById('controlCentre');
  document.getElementById('btnControlCentre').onclick = () => {
    cc.style.display = cc.style.display === 'none' ? 'flex' : 'none';
    updateControlCentre();
  };
  document.getElementById('ccClose').onclick = () => cc.style.display = 'none';
  document.getElementById('ccCopyCode').onclick = () => {
    navigator.clipboard?.writeText(state.roomCode);
    addLog(`Copied room code: ${state.roomCode}`);
    renderHUD();
  };
  document.getElementById('ccCopyLink').onclick = () => {
    const url = `${location.origin}${location.pathname}?room=${encodeURIComponent(state.roomCode)}`;
    navigator.clipboard?.writeText(url);
    addLog('Copied invite link to clipboard!');
    renderHUD();
  };
  document.getElementById('ccForceSkip').onclick = () => {
    addLog(`Host skipped ${state.players[state.turn]?.name || 'current player'}'s turn.`);
    endTurnAction();
  };
  document.getElementById('ccResync').onclick = () => {
    if (window.syncBroadcast) window.syncBroadcast(state);
    addLog('Broadcasted full board state to all players.');
    renderHUD();
  };
  document.getElementById('ccPauseBtn').onclick = () => {
    gamePaused = !gamePaused;
    document.getElementById('ccPauseBtn').textContent = gamePaused ? '▶️ Resume' : '⏸️ Pause';
    document.getElementById('btnRoll').disabled = gamePaused || state.rolled;
    addLog(gamePaused ? 'Game paused by host.' : 'Game resumed.');
    renderHUD();
  };

  // Auto-fill join room from ?room=XXXX invite link
  const params = new URLSearchParams(location.search);
  const inviteRoom = params.get('room');
  if (inviteRoom && inviteRoom !== 'LOCAL') {
    document.getElementById('lobbyMode').value = 'join';
    document.getElementById('roomCodeField').style.display = 'flex';
    document.getElementById('joinRoomInput').value = inviteRoom.toUpperCase();
  }
});
