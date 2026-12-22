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
// Varje pjästema har sina egna former (nyckeln är temats id i CHESS_THEMES).
const PIECE_SETS = {
  wood: PIECES,
  grass: {
    P: '<circle cx="22.5" cy="28" r="9"/><circle cx="22.5" cy="16" r="6.5"/><path d="M27,16L33,18L27,20Z"/><circle class="eye" cx="24" cy="14.5" r="1.5"/><path class="line" d="M17,27Q19,33 25,31"/>',
    R: '<path d="M10,35V18L15,10L22.5,5L30,10L35,18V35Z"/><path class="line" d="M10,18H35M17,35V23H28V35M17,23L28,35M28,23L17,35"/><circle class="eye" cx="22.5" cy="13" r="2.2"/>',
    N: '<path d="M13,35C13,27 20,25 21,20C18,22 15,25 11,24C8,23 8,19 10,17L17,11L19,4L23,9C32,10 36,20 33,35Z"/><circle class="eye" cx="18" cy="14" r="1.5"/><path class="line" d="M25,11L31,13M28,16L34,19M29,22L34,26M29,28L33,32"/>',
    B: '<ellipse cx="16" cy="11" rx="3.5" ry="9" transform="rotate(-14 16 11)"/><ellipse cx="29" cy="11" rx="3.5" ry="9" transform="rotate(14 29 11)"/><ellipse cx="22.5" cy="29" rx="9" ry="7" transform="rotate(0 22.5 29)"/><circle cx="22.5" cy="20" r="8"/><circle class="eye" cx="19" cy="19" r="1.5"/><circle class="eye" cx="26" cy="19" r="1.5"/><path class="line" d="M20,23Q22.5,25 25,23M22.5,21V23"/>',
    Q: '<path d="M14,13L8,7Q7,13 13,17ZM31,13L37,7Q38,13 32,17Z"/><path d="M15,35L17,27C11,23 11,11 16,9H29C34,11 34,23 28,27L30,35Z"/><ellipse cx="22.5" cy="24" rx="8" ry="5" transform="rotate(0 22.5 24)"/><circle class="eye" cx="19" cy="14" r="1.7"/><circle class="eye" cx="26" cy="14" r="1.7"/><circle class="eye" cx="19.5" cy="24" r="1.3"/><circle class="eye" cx="25.5" cy="24" r="1.3"/>',
    K: '<path d="M20.5,1H24.5V4H28V8H24.5V12H20.5V8H17V4H20.5Z"/><path d="M13,35C6,30 6,20 12,17C13,23 16,24 18,23C17,17 19,13 23,13C28,13 30,17 29,21L36,23L29,26C31,30 30,33 28,35Z"/><path d="M29,25Q34,31 29,32Q27,29 28,25Z"/><circle class="eye" cx="24" cy="18" r="1.6"/><path class="line" d="M14,29Q19,32 24,29"/>'
  },
  candy: {
    P: '<path d="M11,35C11,21 16,14 22.5,14C29,14 34,21 34,35Z"/><path class="line" d="M17,22Q20,18 24,18"/><circle class="eye" cx="18" cy="29" r="1.3"/><circle class="eye" cx="25" cy="26" r="1.3"/><circle class="eye" cx="28" cy="31" r="1.3"/>',
    R: '<path d="M9,35V22H36V35ZM14,22V14H31V22Z"/><path d="M21,14V8H24V14Z"/><circle cx="22.5" cy="6" r="3"/><path class="line" d="M9,27Q12,31 15,27Q18,31 21,27Q24,31 27,27Q30,31 33,27L36,28M14,18H31"/>',
    N: '<path d="M17,35V15C17,3 37,3 37,15V19H30V15C30,11 25,11 25,15V35Z"/><path class="line" d="M17,29L25,25M17,21L25,17M20,9L27,13M29,5L31,12M37,15L30,15"/>',
    B: '<path d="M14,22L22.5,35L31,22Z"/><path class="line" d="M17,24L26,31M28,24L19,31"/><path d="M12,22C9,15 14,12 17,13C17,6 28,6 28,13C31,12 36,15 33,22Z"/><circle cx="22.5" cy="6" r="2.6"/>',
    Q: '<path d="M20.5,26H24.5V35H20.5Z"/><circle cx="22.5" cy="18" r="13"/><path class="line" d="M22.5,18C24,18 25,20 23.5,21C20,23 17,19 19,16C22,11 30,13 30,19C30,27 19,30 14,24C9,17 14,8 23,8"/><circle cx="22.5" cy="4" r="2.2"/>',
    K: '<path d="M20.5,1H24.5V4H28V8H24.5V12H20.5V8H17V4H20.5Z"/><path d="M13,25L16,35H29L32,25Z"/><path d="M10,25C8,18 15,17 16,19C15,11 30,11 29,19C31,17 38,19 35,25Z"/><path class="line" d="M18,26L19,34M22.5,26V34M27,26L26,34M17,20Q22,23 28,20"/>'
  },
  space: {
    P: '<path d="M13,35C13,27 17,24 22.5,24C28,24 32,27 32,35Z"/><circle cx="22.5" cy="16" r="9"/><ellipse class="eye" cx="22.5" cy="16" rx="5.5" ry="4.5"/><path class="line" d="M18,31H27"/>',
    R: '<path d="M18,35V9H27V35Z"/><path d="M5,13H16V27H5ZM29,13H40V27H29Z"/><path d="M15,9Q22.5,0 30,9Z"/><path class="line" d="M5,20H16M29,20H40M10.5,13V27M34.5,13V27M16,20H18M27,20H29"/><circle class="eye" cx="22.5" cy="17" r="2.6"/>',
    N: '<path d="M13,35Q22,30 24,24L8,28L20,19L7,16L22,14L19,4L28,11C36,9 41,17 37,24C35,29 30,31 30,35Z"/><circle class="eye" cx="30" cy="18" r="3"/><path class="line" d="M14,32L22,26M30,25Q34,24 35,20"/>',
    B: '<path d="M15,35L19,25H26L30,35Z"/><path d="M14,19C14,6 31,6 31,19Z"/><ellipse cx="22.5" cy="22" rx="16" ry="5.5" transform="rotate(0 22.5 22)"/><circle class="eye" cx="12" cy="22" r="1.6"/><circle class="eye" cx="22.5" cy="24" r="1.6"/><circle class="eye" cx="33" cy="22" r="1.6"/><path class="line" d="M22.5,9V4"/><circle cx="22.5" cy="4" r="2"/>',
    Q: '<path d="M14,13L12,3L18,8L22.5,2L27,8L33,3L31,13Z"/><circle cx="22.5" cy="24" r="11"/><ellipse class="line" cx="22.5" cy="25" rx="18" ry="5" transform="rotate(-14 22.5 25)"/><circle class="eye" cx="19" cy="19" r="2"/><circle class="eye" cx="27" cy="30" r="1.4"/>',
    K: '<path d="M20.5,0H24.5V3H28V7H24.5V11H20.5V7H17V3H20.5Z"/><path d="M22.5,11L26,17L33,14L32,21L39,24L32,27L35,35H10L13,27L6,24L13,21L12,14L19,17Z"/><circle cx="22.5" cy="24" r="7"/><circle class="eye" cx="20" cy="23" r="1.4"/><circle class="eye" cx="25" cy="23" r="1.4"/><path class="line" d="M19.5,27Q22.5,29 25.5,27"/>'
  },
  ocean: {
    P: '<path d="M15,35C18,30 20,28 20,25C10,23 9,10 20,9C30,8 34,17 29,23L36,19V30L28,25C27,28 28,31 30,35Z"/><circle class="eye" cx="18" cy="15" r="1.8"/><path class="line" d="M24,14Q21,18 24,22"/>',
    R: '<path d="M13,35L17,15H28L32,35Z"/><path d="M14,15V12H31V15ZM17,12V7H28V12ZM15,7L22.5,1L30,7Z"/><path class="line" d="M16,22H29M15,29H30"/><circle class="eye" cx="22.5" cy="9.5" r="2"/>',
    N: '<path d="M14,35C22,31 23,26 20,21L7,23Q7,19 14,17C17,9 25,5 31,8L40,5L35,13C39,20 37,29 30,35Z"/><path d="M31,19L39,22L33,26Z"/><circle class="eye" cx="19" cy="14" r="1.6"/><path class="line" d="M15,19Q22,22 27,30"/>',
    B: '<path d="M6,28H39L33,35H12Z"/><path d="M21,26V4L7,26ZM24,26V9L36,26Z"/><path class="line" d="M22.5,3V28M10,31.5H35"/>',
    Q: '<path d="M22.5,1L27,13L40,13L30,21L35,35L22.5,27L10,35L15,21L5,13L18,13Z"/><circle class="eye" cx="19" cy="17" r="1.8"/><circle class="eye" cx="26" cy="17" r="1.8"/><path class="line" d="M19,21Q22.5,24 26,21"/><circle class="eye" cx="22.5" cy="7" r="1.2"/><circle class="eye" cx="11" cy="16" r="1.2"/><circle class="eye" cx="34" cy="16" r="1.2"/>',
    K: '<path d="M20.5,0H24.5V3H28V7H24.5V11H20.5V7H17V3H20.5Z"/><path d="M6,35C4,22 12,15 22,15C31,15 35,20 35,26L42,19Q41,27 38,29Q43,31 42,35Q37,31 34,32L32,35Z"/><circle class="eye" cx="14" cy="24" r="1.8"/><path class="line" d="M7,29Q18,33 28,29M22.5,11V15"/>'
  },
  gold: {
    P: '<path d="M13,35L16,24H29L32,35Z"/><circle cx="22.5" cy="17" r="6.5"/><path d="M14.5,16C15,6 30,6 30.5,16Z"/><path d="M22.5,9C22,3 27,2 31,5C28,5 26,7 25.5,9Z"/><circle class="gem" cx="22.5" cy="29" r="2.2"/>',
    R: '<path d="M11,35V16H34V35Z"/><path d="M9,16V6H14V10H20V6H25V10H31V6H36V16Z"/><path class="eye" d="M18.5,35V29Q22.5,23 26.5,29V35Z"/><circle class="eye" cx="16.5" cy="21" r="1.6"/><circle class="eye" cx="28.5" cy="21" r="1.6"/><path class="line" d="M11,16H34"/>',
    N: '<path d="M13,35C13,28 19,25 21,21L12,25C8,26 6,20 10,17L18,10L19,4L24,8C35,9 38,23 33,35Z"/><path d="M24,8C28,1 37,4 39,12C34,9 30,10 28,11Z"/><circle class="eye" cx="18" cy="15" r="1.5"/><path class="line" d="M13,19L19,23M24,12C31,15 33,24 31,32"/><circle class="gem" cx="27" cy="27" r="2.2"/>',
    B: '<path d="M14,35L17,28C11,21 14,13 22.5,4C31,13 34,21 28,28L31,35Z"/><path class="line" d="M22.5,8V27M16,28H29"/><circle cx="22.5" cy="4" r="2.4"/><circle class="gem" cx="22.5" cy="19" r="3"/>',
    Q: '<path d="M12,35L6,14L14,21L13,8L19,19L22.5,4L26,19L32,8L31,21L39,14L33,35Z"/><circle class="gem" cx="6" cy="13" r="2.4"/><circle class="gem" cx="13" cy="8" r="2.4"/><circle class="gem" cx="22.5" cy="5" r="2.8"/><circle class="gem" cx="32" cy="8" r="2.4"/><circle class="gem" cx="39" cy="13" r="2.4"/><path class="line" d="M12,29Q22.5,25 33,29"/>',
    K: '<path d="M20.5,2H24.5V5H28V9H24.5V13H20.5V9H17V5H20.5Z"/><path d="M11,35L8,17Q15,14 16,22Q17,12 22.5,12Q28,12 29,22Q30,14 37,17L34,35Z"/><path class="line" d="M11,29H34"/><circle class="gem" cx="22.5" cy="22" r="3"/><circle class="gem" cx="14.5" cy="32" r="1.6"/><circle class="gem" cx="30.5" cy="32" r="1.6"/>'
  },
  alien: {
    P: '<path class="line" d="M18,17L14,9M27,17L31,9"/><circle cx="14" cy="9" r="2.4"/><circle cx="31" cy="9" r="2.4"/><path d="M13,35C13,19 17,15 22.5,15C28,15 32,19 32,35Z"/><circle class="eye" cx="19" cy="24" r="2.4"/><circle class="eye" cx="26" cy="24" r="2.4"/><path class="line" d="M19,30Q22.5,33 26,30"/>',
    R: '<path d="M22.5,3C31,10 31,24 29,35H16C14,24 14,10 22.5,3Z"/><path d="M15,24L7,35H16ZM30,24L38,35H29Z"/><circle class="eye" cx="22.5" cy="17" r="4.2"/><path class="line" d="M16,28H29"/>',
    N: '<path d="M13,35C14,28 21,25 21,20L12,23C8,23 7,17 11,15C14,8 22,5 29,8C38,12 37,26 32,35Z"/><path class="line" d="M22,8L17,3M29,8L32,3"/><circle cx="17" cy="3" r="2"/><circle cx="32" cy="3" r="2"/><circle class="eye" cx="21" cy="14" r="3.2"/><path class="line" d="M11,19H17M30,15C32,21 31,27 29,31"/>',
    B: '<path d="M16,35C19,30 19,28 19,26C9,22 8,5 22.5,5C37,5 36,22 26,26C26,28 26,30 29,35Z"/><ellipse class="eye" cx="17" cy="17" rx="3" ry="4.8" transform="rotate(-30 17 17)"/><ellipse class="eye" cx="28" cy="17" rx="3" ry="4.8" transform="rotate(30 28 17)"/><path class="line" d="M22.5,5V11"/>',
    Q: '<path d="M13,14L12,4L18,10L22.5,2L27,10L33,4L32,14Z"/><path d="M11,35Q6,30 11,28Q14,28 13,25C9,9 36,9 32,25Q31,28 34,28Q39,30 34,35Q31,37 29,32Q27,37 24,34Q22.5,30 21,34Q18,37 16,32Q14,37 11,35Z"/><circle class="eye" cx="18" cy="20" r="2.2"/><circle class="eye" cx="27" cy="20" r="2.2"/><path class="line" d="M19,26Q22.5,29 26,26"/>',
    K: '<path d="M20.5,1H24.5V4H28V8H24.5V11H20.5V8H17V4H20.5Z"/><path d="M16,35L18,29C7,28 6,17 13,16C12,9 21,9 22.5,13C24,9 33,9 32,16C39,17 38,28 27,29L29,35Z"/><path class="line" d="M22.5,13V22M13,19Q17,18 18,22M32,19Q28,18 27,22"/><circle class="eye" cx="19" cy="25.5" r="1.8"/><circle class="eye" cx="26" cy="25.5" r="1.8"/>'
  },
  reef: {
    P: '<path d="M16,35L8,23C6,9 39,9 37,23L29,35Z"/><path class="line" d="M22.5,13V33M15,15L20,33M30,15L25,33M10,21L18,33M35,21L27,33"/>',
    R: '<path d="M14,35V23H9Q6,23 6,19V11Q9,8 12,11V17H15V7Q18,4 21,7V17H24V7Q27,4 30,7V17H33V11Q36,8 39,11V19Q39,23 36,23H31V35Z"/><circle class="eye" cx="18" cy="26" r="1.5"/><circle class="eye" cx="27" cy="23" r="1.5"/><circle class="eye" cx="22" cy="31" r="1.5"/>',
    N: '<path d="M15,35C25,34 27,30 22,26C15,21 17,16 20,15L8,17Q6,13 10,12L19,9L21,3L24,7L28,4L29,9C36,13 37,22 32,27C30,30 31,33 32,35Z"/><circle class="eye" cx="23" cy="12" r="1.8"/><path class="line" d="M27,17H33M27,22H34M25,28H30"/>',
    B: '<path d="M22.5,3C34,11 34,25 26,29L33,35H12L19,29C11,25 11,11 22.5,3Z"/><circle class="eye" cx="18" cy="15" r="2"/><path class="line" d="M22.5,3V8M26,16Q21,21 26,26M17,22H21"/>',
    Q: '<path d="M15,13L13,3L19,8L22.5,2L26,8L32,3L30,13Z"/><path d="M9,23C9,8 36,8 36,23Q31,27 27,24Q22.5,28 18,24Q14,27 9,23Z"/><path class="line" d="M13,27Q9,31 13,35M19,27Q23,31 19,35M26,27Q22,31 26,35M32,27Q36,31 32,35"/><circle class="eye" cx="18" cy="18" r="1.8"/><circle class="eye" cx="27" cy="18" r="1.8"/>',
    K: '<path d="M20.5,2H24.5V5H28V9H24.5V14H20.5V9H17V5H20.5Z"/><path d="M11,21C3,20 3,9 9,8L9,13L13,9C17,13 16,20 11,21ZM34,21C42,20 42,9 36,8L36,13L32,9C28,13 29,20 34,21Z"/><ellipse cx="22.5" cy="27" rx="14" ry="8.5"/><path class="line" d="M11,31L7,35M34,31L38,35M18,20V16M27,20V16M18,29Q22.5,33 27,29"/><circle class="eye" cx="18" cy="23" r="2"/><circle class="eye" cx="27" cy="23" r="2"/>'
  }
};
const pieceSvg = (p, set = "wood") => `<svg class="piece ${colorOf(p) === "w" ? "white" : "black"}" viewBox="0 0 45 45" aria-hidden="true">${PIECE_SETS[set][p.toUpperCase()]}${BASE}</svg>`;
let chess = null;   // det pågående partiet

function chessMessage(text) {
  document.getElementById("chess-msg").textContent = text;
}

// En ruta ritad som SVG (100×100) med en grundfärg under. Detaljerna är svaga,
// så att pjäserna fortfarande syns tydligt.
const tile = (color, art) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${art}</svg>`)}") center / 100% 100% ${color}`;
const line = (d, color, width, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
const dot = (x, y, r, color, opacity = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
const flower = (x, y, color) =>
  [[0,-5],[5,0],[0,5],[-5,0]].map(([dx, dy]) => dot(x + dx, y + dy, 4, color)).join("") + dot(x, y, 3, "#ffb300");

// Trä: ådring och en kvist.
const grain = color =>
  line("M0,14C25,6 55,24 100,12M0,34C30,28 60,46 100,32M0,70C20,62 70,84 100,68M0,90C35,82 65,98 100,88", color, 2, .35)
  + line("M0,50C18,50 24,40 36,42C52,44 52,62 36,62C24,62 18,52 0,54M100,50C80,52 66,58 52,52", color, 1.5, .3)
  + `<ellipse cx="34" cy="52" rx="6" ry="4" fill="${color}" opacity=".4"/>`;
// Gräs: små tuvor.
const tufts = color => line("M14,30l3,-12l3,12l5,-9M66,22l3,-11l3,11l4,-8M38,62l3,-12l3,12l5,-9M76,84l3,-12l3,12l4,-8M12,86l3,-10l3,10", color, 2.5, .6);
// Vatten: vågor och bubblor.
const waves = color => line("M0,28Q12.5,18 25,28T50,28T75,28T100,28M0,72Q12.5,62 25,72T50,72T75,72T100,72", color, 3, .45)
  + [[18,48,5],[30,42,3],[80,88,4],[70,50,2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="1.5" opacity=".6"/>`).join("");
const stars = color => [[12,18,2.2],[84,12,1.4],[62,34,1],[24,70,1.2],[90,62,2],[46,88,1.6],[8,46,1],[72,80,1]].map(([x, y, r]) => dot(x, y, r, color, .9)).join("")
  + line("M40,12v12M34,18h12", color, 1.2, .8);

// ---- Teman ----
// Utseenden man kan köpa. Ett tema för brädet och ett för pjäserna. vars är
// färgerna som style.css använder. Vill man ha ett nytt tema lägger man till en rad.
const CHESS_THEMES = {
  board: [
    {id:"wood",   name:"Trä",     cost:0,    currency:"coins", vars:{"--frame":"#5d3a1a",
      "--sq-light":tile("#f0d9b5", grain("#a1784f")), "--sq-dark":tile("#b58863", grain("#5d3a1a"))}},
    {id:"grass",  name:"Gräsplan", cost:500,  currency:"coins", vars:{"--frame":"#6d4c41",
      "--sq-light":tile("#c5e1a5", tufts("#558b2f") + flower(72, 56, "#fff")),
      "--sq-dark":tile("#689f38", tufts("#33691e") + flower(26, 46, "#f8bbd0"))}},
    {id:"candy",  name:"Godis",   cost:2000, currency:"coins", vars:{"--frame":"#ad1457",
      "--sq-light":tile("#ffe0f0",
        line("M14,20l8,4M70,14l-3,9M40,44l9,-1M82,58l5,7M22,74l6,-6M58,82l9,3", "#ec407a", 4, .55)
        + line("M48,16l6,6M12,48l1,9M66,38l8,-4M38,68l3,8", "#29b6f6", 4, .55)),
      "--sq-dark":tile("#f06292",
        line("M50,50c4,0 6,4 3,7c-5,5 -14,1 -13,-7c1,-11 15,-16 23,-8c11,11 4,30 -12,31c-21,2 -36,-18 -28,-37c9,-21 40,-26 56,-8", "#fff", 5, .35))}},
    {id:"space",  name:"Rymden",  cost:3000, currency:"stars", vars:{"--frame":"#12092e",
      "--sq-light":tile("#9fa8da", stars("#fff") + dot(72, 66, 15, "#e8eaf6", .7) + dot(67, 61, 4, "#7986cb", .6) + dot(77, 71, 3, "#7986cb", .6)),
      "--sq-dark":tile("#311b92", dot(30, 30, 30, "#7c4dff", .25) + stars("#fff9c4")
        + dot(66, 60, 11, "#ff8a65", .85) + `<ellipse cx="66" cy="60" rx="20" ry="5" transform="rotate(-20 66 60)" fill="none" stroke="#ffd54f" stroke-width="2.5" opacity=".8"/>`)}},
    {id:"ocean",  name:"Havet",   cost:5000, currency:"sand",  vars:{"--frame":"#01466e",
      "--sq-light":tile("#b3e5fc", waves("#0288d1")
        + `<path d="M62,50q10,-10 22,0q-12,10 -22,0l-8,7v-14z" fill="#ff8a65" opacity=".65"/>`),
      "--sq-dark":tile("#0277bd", waves("#b3e5fc") + line("M14,100C6,84 22,76 14,62M26,100C34,88 20,82 28,70", "#66bb6a", 4, .7))}}
  ],
  pieces: [
    {id:"classic", name:"Brädets egna", cost:0,    currency:"coins", vars:{"--w-fill":"#fffaf0", "--w-edge":"#4e342e", "--b-fill":"#3e2f2b", "--b-edge":"#120c0a", "--b-line":"#d7ccc8"}},
    {id:"gold",    name:"Guld och silver", cost:5000, currency:"coins", vars:{"--w-fill":"#ffd54f", "--w-edge":"#8d6e00", "--b-fill":"#90a4ae", "--b-edge":"#263238", "--b-line":"#fff"}},
    {id:"alien",   name:"Aliens",  cost:2000, currency:"stars", vars:{"--w-fill":"#b2ff59", "--w-edge":"#1b5e20", "--b-fill":"#8e24aa", "--b-edge":"#2a0a3a", "--b-line":"#ea80fc"}},
    {id:"reef",    name:"Korallrev", cost:8000, currency:"sand", vars:{"--w-fill":"#ffab91", "--w-edge":"#bf360c", "--b-fill":"#00695c", "--b-edge":"#00251a", "--b-line":"#a7ffeb"}}
  ]
};
const chessThemes = {owned: [], board: "wood", pieces: "classic"};   // sparas med gården
// Varje bräde har egna pjäser. De används så länge man har valt "Brädets egna"
// (id "classic"), annars gäller det pjästema man har köpt.
const BOARD_PIECE_COLORS = {
  wood:  {"--w-fill":"#fffaf0", "--w-edge":"#4e342e", "--b-fill":"#3e2f2b", "--b-edge":"#120c0a", "--b-line":"#d7ccc8"},
  grass: {"--w-fill":"#fffde7", "--w-edge":"#5d4037", "--b-fill":"#6d4c41", "--b-edge":"#261411", "--b-line":"#ffe0b2"},
  candy: {"--w-fill":"#fff9c4", "--w-edge":"#c2185b", "--b-fill":"#6a1b4d", "--b-edge":"#2b0620", "--b-line":"#f8bbd0"},
  space: {"--w-fill":"#e0f7fa", "--w-edge":"#00697a", "--b-fill":"#ff7043", "--b-edge":"#4e1500", "--b-line":"#fff3e0"},
  ocean: {"--w-fill":"#fffde7", "--w-edge":"#01579b", "--b-fill":"#1a237e", "--b-edge":"#050a30", "--b-line":"#b3e5fc"}
};
const pieceSet = () => chessThemes.pieces === "classic" ? chessThemes.board : chessThemes.pieces;
// De sex pjäserna på en liten brädbit, som smakprov i affären.
const piecePreview = set => [..."KqRbNp"].map((p, i) =>
  `<span class="sq ${i % 2 === (i < 3 ? 0 : 1) ? "light" : "dark"}">${pieceSvg(p, set)}</span>`).join("");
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
  const board = document.getElementById("chess-board");
  const chosen = kind => CHESS_THEMES[kind].find(t => t.id === chessThemes[kind]);
  setVars(board, chosen("board").vars);
  setVars(board, chessThemes.pieces === "classic" ? BOARD_PIECE_COLORS[chessThemes.board] : chosen("pieces").vars);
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
  if (chess) drawChess();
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
      // En provbit med alla sex pjäserna.
      card.classList.add(kind);
      const set = kind === "board" || t.id === "classic" ? (kind === "board" ? t.id : chessThemes.board) : t.id;
      card.innerHTML = `<div class="theme-preview">${piecePreview(set)}</div><strong>${t.name}</strong><button class="btn"></button>`;
      const colors = kind === "board" ? BOARD_PIECE_COLORS[t.id] : t.vars;
      setVars(card, {...CHESS_THEMES.board[0].vars, ...t.vars, ...colors});
      const btn = card.querySelector("button");
      btn.onclick = () => useTheme(kind, t);
      row.appendChild(card);
      themeButtons.push({kind, t, btn});
    }
    shop.append(head, row);
  }
  applyChessThemes();
}

// "Brädets egna" ska visa pjäserna till det bräde man har valt just nu.
function updateOwnPreview() {
  const {btn} = themeButtons.find(c => c.kind === "pieces" && c.t.id === "classic");
  const card = btn.parentElement, board = chessThemes.board;
  if (card.dataset.board === board) return;
  card.dataset.board = board;
  card.querySelector(".theme-preview").innerHTML = piecePreview(board);
  setVars(card, {...CHESS_THEMES.board.find(t => t.id === board).vars, ...BOARD_PIECE_COLORS[board]});
}

function updateChessShop() {
  updateOwnPreview();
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
    if (p) sq.innerHTML = pieceSvg(p, pieceSet());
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
  ghost.innerHTML = pieceSvg(victim, pieceSet());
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
