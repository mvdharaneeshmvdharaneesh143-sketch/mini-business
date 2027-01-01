/* =========================================================
   Mini BUSINESSMAN — PeerJS WebRTC Room Sync (No Backend Needed)
   ========================================================= */

let peer = null;
let conns = [];
let hostConn = null;
let isHost = false;

function setCCStatus(text) {
  const el = document.getElementById('ccConnStatus');
  if (el) el.textContent = text;
}

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

window.hostOnlineRoom = function (hostName, capital) {
  const code = makeCode();
  isHost = true;
  peer = new Peer('MBIZ-' + code);
  const box = document.getElementById('hostCodeDisplay');
  box.style.display = 'block';
  box.textContent = `Connecting... Room Code: ${code}`;
  setCCStatus('● Hosting...');

  peer.on('open', () => {
    box.textContent = `Room Live! Share Code: ${code} (waiting for friends...)`;
    setCCStatus(`● Host Online (${code})`);
    startNewGame([hostName], capital, code);
    document.getElementById('controlCentre').style.display = 'flex';
    if (typeof updateControlCentre === 'function') updateControlCentre();
  });

  peer.on('connection', (conn) => {
    conns.push(conn);
    conn.on('data', (msg) => {
      if (msg.type === 'join') {
        state.players.push({
          name: msg.name || `Player ${state.players.length + 1}`,
          color: TOKEN_COLORS[state.players.length % TOKEN_COLORS.length],
          cash: capital,
          pos: 0,
          jail: 0,
          skip: false,
          bankrupt: false,
        });
        addLog(`${msg.name} joined room ${code}!`);
        renderAll();
        if (typeof updateControlCentre === 'function') updateControlCentre();
        window.syncBroadcast(state);
      }
    });
  });
};

window.joinOnlineRoom = function (code, name) {
  if (!code) { alert('Please enter a Room Code.'); return; }
  isHost = false;
  peer = new Peer();
  setCCStatus('● Connecting...');
  peer.on('open', () => {
    hostConn = peer.connect('MBIZ-' + code);
    hostConn.on('open', () => {
      setCCStatus(`● Connected (${code})`);
      hostConn.send({ type: 'join', name });
      document.getElementById('lobbyModal').style.display = 'none';
      document.getElementById('controlCentre').style.display = 'flex';
    });
    hostConn.on('data', (msg) => {
      if (msg.type === 'state') {
        state = msg.state;
        renderAll();
        if (typeof updateControlCentre === 'function') updateControlCentre();
      }
    });
  });
};

window.syncBroadcast = function (nextState) {
  if (isHost) {
    conns.forEach(c => { if (c.open) c.send({ type: 'state', state: nextState }); });
  }
};
