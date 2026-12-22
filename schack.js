// Schack mot en robot. Du spelar vit. Varje gång du gör schackmatt får du mynt,
// och sedan blir roboten en nivå svårare och vinsten större.
// Laddas före game.js. Först kommer reglerna, sedan roboten, sist brädet.

const chessSave = {level: 1};                 // sparas tillsammans med gården
const chessReward = level => 500 * level;     // mynt för att vinna på den nivån
const CHESS_MAX_LEVEL = 8;                    // roboten blir inte svårare än så här

// ---- Reglerna ----
// Brädet är en lista med 64 rutor. Ruta 0 är a8 (svarts hörn), ruta 63 är h1.
// Stora bokstäver är vita pjäser, små är svarta: P bonde, N springare,
// B löpare, R torn, Q dam, K kung.
function newPosition(fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -") {
  const [rows, turn, castle, ep] = fen.split(" ");
  const board = [];
  for (const ch of rows.replace(/\//g, "")) {
    if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) board.push("");
    else board.push(ch);
  }
  return {board, turn, castle: castle.replace("-", ""), ep: ep === "-" ? -1 : squareIndex(ep), half: 0};
}
const squareIndex = s => (8 - +s[1]) * 8 + "abcdefgh".indexOf(s[0]);
const colorOf = p => p === "" ? "" : (p === p.toUpperCase() ? "w" : "b");

const KNIGHT = [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
const DIAG = [[1,1],[1,-1],[-1,1],[-1,-1]];
const LINE = [[1,0],[-1,0],[0,1],[0,-1]];
const ALL = [...DIAG, ...LINE];
const step = (i, dx, dy) => {
  const x = i % 8 + dx, y = (i >> 3) + dy;
  return x < 0 || x > 7 || y < 0 || y > 7 ? -1 : y * 8 + x;
};

// Hotas rutan sq av färgen by?
function attacked(board, sq, by) {
  const is = (i, type) => i >= 0 && board[i] === (by === "w" ? type : type.toLowerCase());
  const pawnDy = by === "w" ? 1 : -1;     // vita bönder slår uppåt, så de står under rutan
  if (is(step(sq, -1, pawnDy), "P") || is(step(sq, 1, pawnDy), "P")) return true;
  if (KNIGHT.some(([x, y]) => is(step(sq, x, y), "N"))) return true;
  if (ALL.some(([x, y]) => is(step(sq, x, y), "K"))) return true;
  const slides = (dirs, type) => dirs.some(([x, y]) => {
    let i = step(sq, x, y);
    while (i >= 0 && board[i] === "") i = step(i, x, y);
    return is(i, type) || is(i, "Q");
  });
  return slides(DIAG, "B") || slides(LINE, "R");
}

const kingSquare = (board, color) => board.indexOf(color === "w" ? "K" : "k");
const inCheck = pos => attacked(pos.board, kingSquare(pos.board, pos.turn), pos.turn === "w" ? "b" : "w");

// Alla drag som pjäserna kan gå, utan att tänka på om den egna kungen blir slagen.
function pseudoMoves(pos) {
  const {board, turn} = pos, enemy = turn === "w" ? "b" : "w", moves = [];
  const add = (from, to, extra) => moves.push({from, to, ...extra});
  board.forEach((p, from) => {
    if (colorOf(p) !== turn) return;
    const type = p.toUpperCase();
    if (type === "P") {
      const dy = turn === "w" ? -1 : 1, startRow = turn === "w" ? 6 : 1;
      const one = step(from, 0, dy);
      if (one >= 0 && board[one] === "") {
        add(from, one);
        const two = step(from, 0, dy * 2);
        if ((from >> 3) === startRow && board[two] === "") add(from, two, {double: true});
      }
      for (const dx of [-1, 1]) {
        const to = step(from, dx, dy);
        if (to < 0) continue;
        if (colorOf(board[to]) === enemy) add(from, to);
        else if (to === pos.ep) add(from, to, {enPassant: true});
      }
    } else if (type === "N" || type === "K") {
      for (const [x, y] of type === "N" ? KNIGHT : ALL) {
        const to = step(from, x, y);
        if (to >= 0 && colorOf(board[to]) !== turn) add(from, to);
      }
    } else {
      for (const [x, y] of type === "B" ? DIAG : type === "R" ? LINE : ALL) {
        for (let to = step(from, x, y); to >= 0 && colorOf(board[to]) !== turn; to = step(to, x, y)) {
          add(from, to);
          if (board[to] !== "") break;
        }
      }
    }
  });
  // Rockad: kungen får inte stå i, gå genom eller hamna i schack.
  const home = turn === "w" ? 60 : 4, rook = turn === "w" ? "R" : "r";
  const [short, long] = turn === "w" ? ["K", "Q"] : ["k", "q"];
  if (board[home] === (turn === "w" ? "K" : "k") && !attacked(board, home, enemy)) {
    if (pos.castle.includes(short) && board[home+3] === rook && !board[home+1] && !board[home+2]
        && !attacked(board, home+1, enemy)) add(home, home+2, {rook: [home+3, home+1]});
    if (pos.castle.includes(long) && board[home-4] === rook && !board[home-1] && !board[home-2] && !board[home-3]
        && !attacked(board, home-1, enemy)) add(home, home-2, {rook: [home-4, home-1]});
  }
  return moves;
}

// Gör ett drag och ger tillbaka den nya ställningen (den gamla ändras inte).
function makeMove(pos, m) {
  const board = pos.board.slice();
  let piece = board[m.from];
  const capture = board[m.to] !== "" || m.enPassant;
  board[m.from] = "";
  if (m.enPassant) board[m.to + (pos.turn === "w" ? 8 : -8)] = "";
  if (m.rook) { board[m.rook[1]] = board[m.rook[0]]; board[m.rook[0]] = ""; }
  // En bonde som når sista raden blir alltid en dam.
  if (piece === "P" && m.to < 8) piece = "Q";
  if (piece === "p" && m.to >= 56) piece = "q";
  board[m.to] = piece;
  // Har kungen eller tornet flyttat (eller tornet slagits) går det inte att rockera dit.
  const lost = {60: "KQ", 63: "K", 56: "Q", 4: "kq", 7: "k", 0: "q"};
  const gone = (lost[m.from] || "") + (lost[m.to] || "");
  return {
    board,
    turn: pos.turn === "w" ? "b" : "w",
    castle: [...pos.castle].filter(c => !gone.includes(c)).join(""),
    ep: m.double ? (m.from + m.to) / 2 : -1,
    half: capture || pos.board[m.from].toUpperCase() === "P" ? 0 : pos.half + 1
  };
}

// Bara de drag som är tillåtna: den egna kungen får inte stå i schack efteråt.
function legalMoves(pos) {
  const enemy = pos.turn === "w" ? "b" : "w";
  return pseudoMoves(pos).filter(m => {
    const next = makeMove(pos, m);
    return !attacked(next.board, kingSquare(next.board, pos.turn), enemy);
  });
}

// "mate" = den som ska dra är schackmatt, "draw" = oavgjort, null = spelet fortsätter.
function gameResult(pos, history = []) {
  if (legalMoves(pos).length === 0) return inCheck(pos) ? "mate" : "draw";
  const others = pos.board.filter(p => p && p.toUpperCase() !== "K");
  if (others.length === 0 || (others.length === 1 && "NB".includes(others[0].toUpperCase()))) return "draw";
  if (pos.half >= 100) return "draw";                       // 50-dragsregeln
  const key = p => p.board.join(",") + p.turn + p.castle + p.ep;
  if (history.filter(h => key(h) === key(pos)).length >= 2) return "draw";  // tredje gången
  return null;
}

// ---- Roboten ----
// depth = hur många drag framåt den tänker. random = hur ofta den drar på måfå.
// noise = hur mycket den kan "se fel" (100 = en bonde). careful = räknar klart
// alla slag innan den bedömer ställningen.
const BOT_LEVELS = [
  {depth: 1, random: 0.8, noise: 100},
  {depth: 1, random: 0.4, noise: 80},
  {depth: 1, random: 0.1, noise: 40},
  {depth: 2, random: 0,   noise: 40},
  {depth: 2, random: 0,   noise: 15, careful: true},
  {depth: 3, random: 0,   noise: 30},
  {depth: 3, random: 0,   noise: 10, careful: true},
  {depth: 4, random: 0,   noise: 0,  careful: true}
];
const botLevel = level => BOT_LEVELS[Math.min(level, CHESS_MAX_LEVEL) - 1];

const VALUE = {P: 100, N: 320, B: 330, R: 500, Q: 900, K: 0};
// Poäng sett från den som ska dra: pjäser, plus lite för att stå mot mitten.
function evaluate(pos) {
  let score = 0;
  pos.board.forEach((p, i) => {
    if (!p) return;
    const type = p.toUpperCase(), white = p === type;
    const x = i % 8, y = i >> 3;
    const center = 3.5 - Math.max(Math.abs(x - 3.5), Math.abs(y - 3.5));   // 0..3
    let v = VALUE[type];
    if (type === "N" || type === "B") v += center * 10;
    if (type === "P") v += (white ? 6 - y : y - 1) * 6 + center * 4;
    score += white ? v : -v;
  });
  return pos.turn === "w" ? score : -score;
}

// Titta på slag av värdefulla pjäser först, då går sökningen mycket snabbare.
function ordered(pos, moves) {
  const gain = m => pos.board[m.to] ? 10 * VALUE[pos.board[m.to].toUpperCase()] - VALUE[pos.board[m.from].toUpperCase()] : -1e4;
  return moves.sort((a, b) => gain(b) - gain(a));
}

// Fortsätt räkna så länge det finns slag, så att roboten inte tror att den
// vunnit en pjäs precis innan den blir tillbakaslagen.
function captures(pos, alpha, beta) {
  const now = evaluate(pos);
  if (now >= beta) return beta;
  alpha = Math.max(alpha, now);
  for (const m of ordered(pos, legalMoves(pos).filter(m => pos.board[m.to]))) {
    const score = -captures(makeMove(pos, m), -beta, -alpha);
    if (score >= beta) return beta;
    alpha = Math.max(alpha, score);
  }
  return alpha;
}

function search(pos, depth, alpha, beta, careful, ply) {
  const moves = legalMoves(pos);
  if (!moves.length) return inCheck(pos) ? -100000 + ply : 0;   // snabbast matt är bäst
  if (depth === 0) return careful ? captures(pos, alpha, beta) : evaluate(pos);
  for (const m of ordered(pos, moves)) {
    const score = -search(makeMove(pos, m), depth - 1, -beta, -alpha, careful, ply + 1);
    if (score >= beta) return beta;
    alpha = Math.max(alpha, score);
  }
  return alpha;
}

function botMove(pos, level) {
  const cfg = botLevel(level);
  const moves = ordered(pos, legalMoves(pos));
  if (Math.random() < cfg.random) return moves[Math.floor(Math.random() * moves.length)];
  let best = null, bestScore = -Infinity;
  for (const m of moves) {
    // Fönstret är öppet nedåt med lite marginal, så att slumpen (noise) har riktiga siffror.
    const floor = bestScore === -Infinity ? -1e9 : bestScore - cfg.noise;
    const score = -search(makeMove(pos, m), cfg.depth - 1, -1e9, -floor, cfg.careful, 1)
      + Math.random() * cfg.noise;
    if (score > bestScore) { bestScore = score; best = m; }
  }
  return best;
}

// ---- Brädet på skärmen ----
// Pjäserna är ritade som SVG i ett rutnät på 45×45. Färgerna sätts i style.css,
// så samma ritning används för vit och svart. "line" är dekorstreck.
const BASE = '<path d="M10,40V37Q10,35 12,35H33Q35,35 35,37V40Z"/>';
const PIECES = {
  P: '<path d="M14,35C15,29 19,27 20,21H25C26,27 30,29 31,35Z"/><ellipse cx="22.5" cy="20.5" rx="7" ry="2.5"/><circle cx="22.5" cy="13" r="6"/>',
  R: '<path d="M13,35L15,32V18H30V32L32,35Z"/><path d="M11,18V8H16V11H20V8H25V11H29V8H34V18Z"/><path class="line" d="M15,22H30M15,31H30"/>',
  N: '<path d="M13,35C13,27 20,25 21,20C18,22 15,25 11,24C8,23 8,19 10,17L17,11L19,5L23,9C32,10 36,20 33,35Z"/><circle class="eye" cx="18" cy="14" r="1.5"/><path class="line" d="M26,13C30,18 31,26 29,32"/>',
  B: '<path d="M14,35C16,31 17,29 17,27C12,22 15,15 22.5,8C30,15 33,22 28,27C28,29 29,31 31,35Z"/><circle cx="22.5" cy="6" r="3"/><path class="line" d="M22.5,15V23M18.5,19H26.5M17,28H28"/>',
  Q: '<path d="M13,35L8,13L15.5,23L16,9L22.5,22L29,9L29.5,23L37,13L32,35Z"/><circle cx="8" cy="12" r="2.8"/><circle cx="16" cy="8" r="2.8"/><circle cx="29" cy="8" r="2.8"/><circle cx="37" cy="12" r="2.8"/><path class="line" d="M13,30H32"/>',
  K: '<path d="M20.5,3H24.5V6H27.5V10H24.5V15H20.5V10H17.5V6H20.5Z"/><path d="M13,35C6,26 8,16 16,15C20,15 22,17 22.5,20C23,17 25,15 29,15C37,16 39,26 32,35Z"/><path class="line" d="M13,30H32"/>'
};
const pieceSvg = p => `<svg class="piece ${colorOf(p) === "w" ? "white" : "black"}" viewBox="0 0 45 45" aria-hidden="true">${PIECES[p.toUpperCase()]}${BASE}</svg>`;
let chess = null;   // det pågående partiet

function chessMessage(text) {
  document.getElementById("chess-msg").textContent = text;
}

// ---- Teman ----
// Utseenden man kan köpa. Ett tema för brädet och ett för pjäserna. vars är
// färgerna som style.css använder. Vill man ha ett nytt tema lägger man till en rad.
const CHESS_THEMES = {
  board: [
    {id:"wood",   name:"Trä",     cost:0,    currency:"coins", vars:{"--sq-light":"#f0d9b5", "--sq-dark":"#b58863"}},
    {id:"grass",  name:"Gräsplan", cost:500,  currency:"coins", vars:{"--sq-light":"#c5e1a5", "--sq-dark":"#689f38"}},
    {id:"candy",  name:"Godis",   cost:2000, currency:"coins", vars:{"--sq-light":"#ffe0f0", "--sq-dark":"#f06292"}},
    {id:"space",  name:"Rymden",  cost:3000, currency:"stars", vars:{"--sq-light":"#9fa8da", "--sq-dark":"#311b92"}},
    {id:"ocean",  name:"Havet",   cost:5000, currency:"sand",  vars:{"--sq-light":"#b3e5fc", "--sq-dark":"#0277bd"}}
  ],
  pieces: [
    {id:"classic", name:"Klassiska", cost:0,    currency:"coins", vars:{"--w-fill":"#fffaf0", "--w-edge":"#4e342e", "--b-fill":"#3e2f2b", "--b-edge":"#120c0a", "--b-line":"#d7ccc8"}},
    {id:"gold",    name:"Guld och silver", cost:5000, currency:"coins", vars:{"--w-fill":"#ffd54f", "--w-edge":"#8d6e00", "--b-fill":"#90a4ae", "--b-edge":"#263238", "--b-line":"#fff"}},
    {id:"alien",   name:"Aliens",  cost:2000, currency:"stars", vars:{"--w-fill":"#b2ff59", "--w-edge":"#1b5e20", "--b-fill":"#8e24aa", "--b-edge":"#2a0a3a", "--b-line":"#ea80fc"}},
    {id:"reef",    name:"Korallrev", cost:8000, currency:"sand", vars:{"--w-fill":"#ffab91", "--w-edge":"#bf360c", "--b-fill":"#00695c", "--b-edge":"#00251a", "--b-line":"#a7ffeb"}}
  ]
};
const chessThemes = {owned: [], board: "wood", pieces: "classic"};   // sparas med gården
const themeKey = (kind, t) => kind + ":" + t.id;
const ownsTheme = (kind, t) => t.cost === 0 || chessThemes.owned.includes(themeKey(kind, t));

function restoreChessThemes(saved) {
  if (!saved) return;
  for (const [kind, list] of Object.entries(CHESS_THEMES)) {
    for (const t of list) {
      if (Array.isArray(saved.owned) && saved.owned.includes(themeKey(kind, t))) chessThemes.owned.push(themeKey(kind, t));
    }
    const chosen = list.find(t => t.id === saved[kind]);
    if (chosen && ownsTheme(kind, chosen)) chessThemes[kind] = chosen.id;
  }
  applyChessThemes();
}

function setVars(el, vars) {
  for (const [name, value] of Object.entries(vars)) el.style.setProperty(name, value);
}

function applyChessThemes() {
  for (const [kind, list] of Object.entries(CHESS_THEMES)) {
    setVars(document.getElementById("chess-board"), list.find(t => t.id === chessThemes[kind]).vars);
  }
}

// Första trycket köper temat, sedan kan man byta fritt mellan dem man har.
function useTheme(kind, t) {
  if (!ownsTheme(kind, t)) {
    if (wallet[t.currency] < t.cost) return;
    wallet[t.currency] -= t.cost;
    chessThemes.owned.push(themeKey(kind, t));
  }
  chessThemes[kind] = t.id;
  applyChessThemes();
  saveGame();
  updateUI();
}

const themeButtons = [];
function buildChessShop() {
  const shop = document.getElementById("chess-shop");
  for (const [kind, title] of [["board", "Bräden"], ["pieces", "Pjäser"]]) {
    const head = document.createElement("h4");
    head.textContent = title;
    const row = document.createElement("div");
    row.className = "theme-row";
    for (const t of CHESS_THEMES[kind]) {
      const card = document.createElement("div");
      card.className = "theme-card";
      // En liten provbit av brädet med två pjäser.
      const look = kind === "board" ? CHESS_THEMES.pieces[0].vars : CHESS_THEMES.board[0].vars;
      card.innerHTML = `<div class="theme-preview"><span class="sq light">${pieceSvg("N")}</span><span class="sq dark">${pieceSvg("q")}</span></div><strong>${t.name}</strong><button class="btn"></button>`;
      setVars(card, {...look, ...t.vars});
      const btn = card.querySelector("button");
      btn.onclick = () => useTheme(kind, t);
      row.appendChild(card);
      themeButtons.push({kind, t, btn});
    }
    shop.append(head, row);
  }
  applyChessThemes();
}

function updateChessShop() {
  for (const {kind, t, btn} of themeButtons) {
    const owned = ownsTheme(kind, t);
    const used = chessThemes[kind] === t.id;
    setText(btn, !owned ? `Köp (${fmt(t.cost)} ${CURRENCIES[t.currency].icon})` : used ? "✔️ Vald" : "Använd");
    btn.disabled = used || (!owned && wallet[t.currency] < t.cost);
  }
  setText(document.getElementById("chess-wallet"),
    Object.entries(CURRENCIES).map(([id, c]) => `${c.icon} ${fmt(wallet[id])}`).join("  ·  "));
}

// Visar shoppen i stället för brädet, och tillbaka igen.
function toggleChessShop() {
  const shop = document.getElementById("chess-shop"), play = document.getElementById("chess-play");
  const open = shop.style.display !== "block";
  shop.style.display = open ? "block" : "none";
  play.style.display = open ? "none" : "block";
  document.getElementById("chess-shop-btn").textContent = open ? "♟️ Till brädet" : "🎨 Teman";
}

function openChess() {
  document.getElementById("chess-dialog").style.display = "flex";
  if (!chess || chess.over) newChessGame();
  else drawChess();
}
// Stänger man ligger partiet kvar tills man öppnar igen.
function closeChess() {
  document.getElementById("chess-dialog").style.display = "none";
}

function newChessGame() {
  if (chess) clearTimeout(chess.timer);
  const pos = newPosition();
  chess = {pos, history: [], selected: -1, last: null, over: false, thinking: false, level: chessSave.level};
  chessMessage("Din tur! Du spelar vit.");
  drawChess();
}

function drawChess() {
  document.getElementById("chess-info").textContent =
    `Robot nivå ${chess.level} · Schackmatt ger ${fmt(chessReward(chess.level))} 💰`;
  const board = document.getElementById("chess-board");
  const targets = chess.selected < 0 ? [] : legalMoves(chess.pos).filter(m => m.from === chess.selected).map(m => m.to);
  const checked = inCheck(chess.pos) ? kingSquare(chess.pos.board, chess.pos.turn) : -1;
  board.replaceChildren(...chess.pos.board.map((p, i) => {
    const sq = document.createElement("button");
    sq.className = "sq " + ((i % 8 + (i >> 3)) % 2 ? "dark" : "light");
    if (chess.last && (chess.last.from === i || chess.last.to === i)) sq.classList.add("last");
    if (i === chess.selected) sq.classList.add("selected");
    if (targets.includes(i)) sq.classList.add("target");
    if (i === checked) sq.classList.add("check");
    if (p) sq.innerHTML = pieceSvg(p);
    sq.setAttribute("aria-label", "abcdefgh"[i % 8] + (8 - (i >> 3)) + (p ? " " + p : ""));
    sq.onclick = () => clickSquare(i);
    return sq;
  }));
}

function clickSquare(i) {
  if (chess.over || chess.thinking) return;
  const move = chess.selected >= 0 && legalMoves(chess.pos).find(m => m.from === chess.selected && m.to === i);
  if (!move) {
    chess.selected = colorOf(chess.pos.board[i]) === "w" ? i : -1;
    return drawChess();
  }
  if (playMove(move)) return;
  chess.thinking = true;
  chessMessage("🤖 Roboten tänker…");
  // Vänta lite så att ditt drag hinner ritas innan roboten börjar räkna.
  chess.timer = setTimeout(() => {
    chess.thinking = false;
    if (!playMove(botMove(chess.pos, chess.level))) {
      chessMessage(inCheck(chess.pos) ? "Schack! Rädda din kung." : "Din tur!");
    }
  }, 700);      // så att din animation hinner spelas klart
}

// ---- Animationer ----
// Brädet ritas om efter varje drag, och sedan spelas animationen upp ovanpå.
const squareEl = i => document.getElementById("chess-board").children[i];

// Pjäsen glider från rutan "from" till rutan "to" (och lyfter lite på vägen).
function slidePiece(from, to) {
  const piece = squareEl(to).querySelector(".piece");
  const a = squareEl(from), b = squareEl(to);
  const dx = a.offsetLeft - b.offsetLeft, dy = a.offsetTop - b.offsetTop;
  b.style.zIndex = 2;                       // så att den glider ovanpå de andra
  piece.animate([
    {transform: `translate(${dx}px, ${dy}px) scale(1)`},
    {transform: `translate(${dx / 2}px, ${dy / 2}px) scale(1.25)`},
    {transform: "translate(0, 0) scale(1)"}
  ], {duration: 300, easing: "ease-in-out"});
}

// En slagen pjäs snurrar iväg och det smäller till.
function animateCapture(square, victim) {
  const sq = squareEl(square);
  const ghost = document.createElement("div");
  ghost.className = "fx ghost";
  ghost.innerHTML = pieceSvg(victim);
  const boom = document.createElement("div");
  boom.className = "fx boom";
  boom.textContent = "💥";
  sq.append(ghost, boom);
  sq.style.zIndex = 3;
  const side = square % 8 < 4 ? -1 : 1;     // flyger ut mot närmaste kanten
  ghost.animate([
    {transform: "translate(0, 0) rotate(0) scale(1)", opacity: 1},
    {transform: `translate(${side * 60}%, -120%) rotate(${side * 200}deg) scale(1.4)`, opacity: 1, offset: 0.5},
    {transform: `translate(${side * 180}%, 40%) rotate(${side * 540}deg) scale(.2)`, opacity: 0}
  ], {duration: 750, delay: 150, fill: "both"}).onfinish = () => ghost.remove();
  boom.animate([
    {transform: "scale(.2)", opacity: 0},
    {transform: "scale(1.6)", opacity: 1, offset: 0.4},
    {transform: "scale(2.2)", opacity: 0}
  ], {duration: 500, delay: 200, fill: "both"}).onfinish = () => boom.remove();
}

// Schackmatt: kungen välter, en stor skylt visas och vinner du regnar det konfetti.
function animateMate(kingAt, playerWon) {
  const board = document.getElementById("chess-board");
  squareEl(kingAt).querySelector(".piece").animate([
    {transform: "rotate(0)"},
    {transform: "rotate(-15deg)", offset: 0.25},
    {transform: "rotate(15deg)", offset: 0.45},
    {transform: "rotate(95deg) translateY(10%)"}
  ], {duration: 900, delay: 300, fill: "forwards", easing: "ease-in"});
  const sign = document.createElement("div");
  sign.className = "fx mate-sign " + (playerWon ? "won" : "lost");
  sign.textContent = "SCHACKMATT!";
  board.appendChild(sign);
  sign.animate([
    {transform: "scale(0) rotate(-30deg)", opacity: 0},
    {transform: "scale(1.2) rotate(4deg)", opacity: 1, offset: 0.7},
    {transform: "scale(1) rotate(-4deg)", opacity: 1}
  ], {duration: 600, delay: 900, fill: "both"});
  if (!playerWon) return;
  for (let i = 0; i < 60; i++) {
    const bit = document.createElement("div");
    bit.className = "fx confetti";
    bit.style.left = Math.random() * 100 + "%";
    bit.style.background = `hsl(${Math.random() * 360}, 90%, 55%)`;
    board.appendChild(bit);
    bit.animate([
      {transform: "translateY(0) rotate(0)", opacity: 1},
      {transform: `translate(${Math.random() * 80 - 40}px, ${board.clientHeight}px) rotate(${Math.random() * 900}deg)`, opacity: .6}
    ], {duration: 1300 + Math.random() * 1200, delay: 900 + Math.random() * 700, fill: "both"}).onfinish = () => bit.remove();
  }
}

// Gör draget och kollar om partiet är slut. Ger true om det är slut.
function playMove(move) {
  // Vilken pjäs slås? Vid en passant står den inte på rutan man går till.
  const hit = move.enPassant ? move.to + (chess.pos.turn === "w" ? 8 : -8) : move.to;
  const victim = chess.pos.board[hit];
  chess.history.push(chess.pos);
  chess.pos = makeMove(chess.pos, move);
  chess.last = move;
  chess.selected = -1;
  const result = gameResult(chess.pos, chess.history);
  if (result) endChess(result);
  drawChess();
  slidePiece(move.from, move.to);
  if (move.rook) slidePiece(move.rook[0], move.rook[1]);    // tornet vid rockad
  if (victim) animateCapture(hit, victim);
  if (result === "mate") animateMate(kingSquare(chess.pos.board, chess.pos.turn), chess.pos.turn === "b");
  return !!result;
}

function endChess(result) {
  chess.over = true;
  if (result === "draw") return chessMessage("Oavgjort! Ingen vinner, nivån är kvar.");
  if (chess.pos.turn === "w") return chessMessage("Schackmatt – roboten vann. Försök igen!");
  const reward = chessReward(chess.level);
  wallet.coins += reward;
  chessSave.level = chess.level + 1;
  chessMessage(`🏆 SCHACKMATT! Du fick ${fmt(reward)} 💰. Nästa robot är svårare.`);
  saveGame();
  updateUI();
}
