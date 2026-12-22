// Min figur: en egen gubbe eller gumma som man kan klä på.
// Laddas före game.js, som anropar buildAvatar() när spelet startar.

// slot = var på kroppen saken sitter. Man kan bara ha en sak per plats.
// Vill man ha ett nytt plagg lägger man till en rad i WEAR. svg ritas i samma
// rutnät som figuren (100 brett, 150 högt) och view är utsnittet som visas i affären.
const WEAR = [
  {id:"cap", name:"Keps", slot:"hat", cost:100, currency:"coins", view:"22 4 66 40", svg:'<path d="M30,26C30,6 70,6 70,26Z" fill="#e53935"/><path d="M64,22H84Q86,27 80,28H64Z" fill="#b71c1c"/>'},
  {id:"cowboy", name:"Cowboyhatt", slot:"hat", cost:600, currency:"coins", view:"14 0 72 40", svg:'<path d="M34,22C32,2 44,6 50,10C56,6 68,2 66,22Z" fill="#8d6e63"/><ellipse cx="50" cy="23" rx="32" ry="6" fill="#6d4c41"/>'},
  {id:"crown", name:"Kungakrona", slot:"hat", cost:25000, currency:"coins", view:"24 0 52 34", svg:'<polygon points="32,22 30,4 41,13 50,1 59,13 70,4 68,22" fill="#ffca28" stroke="#ff8f00" stroke-width="2"/><circle cx="50" cy="16" r="3" fill="#e53935"/>'},
  {id:"antenna", name:"Alienantenner", slot:"hat", cost:600, currency:"stars", view:"24 0 52 34", svg:'<path d="M40,18L32,6M60,18L68,6" stroke="#43a047" stroke-width="3"/><circle cx="32" cy="6" r="5" fill="#76ff03"/><circle cx="68" cy="6" r="5" fill="#76ff03"/>'},
  {id:"helmet", name:"Rymdhjälm", slot:"hat", cost:3000, currency:"stars", view:"20 6 60 60", svg:'<circle cx="50" cy="34" r="27" fill="rgba(128,222,234,.3)" stroke="#b0bec5" stroke-width="4"/><path d="M32,26Q36,15 46,12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'},

  {id:"glasses", name:"Solglasögon", slot:"face", cost:200, currency:"coins", view:"28 20 44 28", svg:'<path d="M32,31H68" stroke="#212121" stroke-width="2"/><rect x="34" y="29" width="13" height="9" rx="4" fill="#212121"/><rect x="53" y="29" width="13" height="9" rx="4" fill="#212121"/>'},
  {id:"snorkel", name:"Snorkel", slot:"face", cost:3000, currency:"sand", view:"22 6 60 46", svg:'<rect x="33" y="27" width="34" height="14" rx="7" fill="rgba(79,195,247,.55)" stroke="#0277bd" stroke-width="3"/><path d="M58,45Q73,48 73,34V12" stroke="#ffb300" stroke-width="4" fill="none" stroke-linecap="round"/>'},

  {id:"tshirt", name:"Röd tröja", slot:"top", cost:80, currency:"coins", view:"16 50 68 52", svg:'<path d="M34,56H66L80,70L73,78L66,72V98H34V72L27,78L20,70Z" fill="#e53935"/>'},
  {id:"overall", name:"Bondeoverall", slot:"top", cost:800, currency:"coins", view:"24 52 52 90", svg:'<path d="M34,56H66V74H34Z" fill="#c62828"/><path d="M38,58V74H34V136H48V106H52V136H66V74H62V58H58V72H42V58Z" fill="#1565c0"/><circle cx="40" cy="73" r="2" fill="#ffca28"/><circle cx="60" cy="73" r="2" fill="#ffca28"/>'},
  {id:"spacesuit", name:"Rymddräkt", slot:"top", cost:6000, currency:"stars", view:"14 50 72 92", svg:'<path d="M34,54H66L84,88L75,93L66,78V136H52V106H48V136H34V78L25,93L16,88Z" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/><rect x="40" y="66" width="20" height="12" rx="3" fill="#455a64"/><circle cx="45" cy="72" r="2.5" fill="#ff1744"/><circle cx="55" cy="72" r="2.5" fill="#76ff03"/>'},

  {id:"jeans", name:"Jeans", slot:"legs", cost:120, currency:"coins", view:"24 90 52 52", svg:'<path d="M34,94H66L64,136H52L50,108L48,136H36Z" fill="#3949ab"/>'},
  {id:"skirt", name:"Kjol", slot:"legs", cost:120, currency:"coins", view:"22 88 56 40", svg:'<path d="M36,94H64L74,120H26Z" fill="#ab47bc"/>'},

  {id:"boots", name:"Gummistövlar", slot:"feet", cost:300, currency:"coins", view:"24 116 52 30", svg:'<path d="M36,120H49V143H30Q28,134 36,134ZM51,120H64V134Q72,134 70,143H51Z" fill="#2e7d32"/>'},
  {id:"flippers", name:"Simfötter", slot:"feet", cost:5000, currency:"sand", view:"8 122 84 26", svg:'<path d="M49,132L48,142L12,147Q14,134 36,132ZM51,132L52,142L88,147Q86,134 64,132Z" fill="#00897b"/>'},

  {id:"balloon", name:"Ballong", slot:"hand", cost:250, currency:"coins", view:"62 20 38 76", svg:'<path d="M82,90Q78,70 84,54" stroke="#616161" stroke-width="1.5" fill="none"/><ellipse cx="84" cy="40" rx="13" ry="16" fill="#ff4081"/>'},
  {id:"wand", name:"Trollstav", slot:"hand", cost:1500, currency:"stars", view:"66 56 34 44", svg:'<path d="M76,96L88,72" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/><polygon points="89,60 92,68 100,69 94,74 96,82 89,77 82,82 84,74 78,69 86,68" fill="#ffd54f"/>'},
  {id:"trident", name:"Treudd", slot:"hand", cost:40000, currency:"sand", view:"64 36 36 110", svg:'<path d="M82,140V52M72,46V60Q72,68 82,68Q92,68 92,60V46" stroke="#ffb300" stroke-width="4" fill="none" stroke-linecap="round"/>'}
];
const WEAR_SLOTS = ["legs", "feet", "top", "face", "hat", "hand"];  // ritordningen
const SKINS = ["#ffd9b3", "#f1c27d", "#c68642", "#8d5524"];
const HAIRS = ["#3e2723", "#f9d65c", "#d84315", "#212121", "#7e57c2"];

// Det här sparas tillsammans med gården.
// place = vilken hage figuren går i.
const avatar = {skin: SKINS[0], hair: HAIRS[0], owned: [], wearing: {}, place: "farm"};

// Läser in en sparad figur. Okända saker och konstiga värden hoppas över.
function restoreAvatar(saved) {
  if (!saved) return;
  if (["farm", "space", "aquarium"].includes(saved.place)) avatar.place = saved.place;
  if (SKINS.includes(saved.skin)) avatar.skin = saved.skin;
  if (HAIRS.includes(saved.hair)) avatar.hair = saved.hair;
  avatar.owned = WEAR.map(w => w.id).filter(id => Array.isArray(saved.owned) && saved.owned.includes(id));
  for (const w of WEAR) {
    if (saved.wearing?.[w.slot] === w.id && avatar.owned.includes(w.id)) avatar.wearing[w.slot] = w.id;
  }
  drawAvatar();
}

function avatarSvg() {
  const {skin, hair} = avatar;
  const worn = WEAR_SLOTS.map(slot => {
    const item = WEAR.find(w => w.id === avatar.wearing[slot]);
    return item ? item.svg : "";
  }).join("");
  return `<svg viewBox="0 0 100 150" role="img" aria-label="Min figur">
    <ellipse cx="50" cy="143" rx="28" ry="5" fill="rgba(0,0,0,.15)"/>
    <path d="M42,96V138M58,96V138" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
    <path d="M36,64L22,91M64,64L78,91" stroke="${skin}" stroke-width="8" stroke-linecap="round"/>
    <rect x="34" y="56" width="32" height="40" rx="6" fill="#fafafa" stroke="#cfd8dc"/>
    <path d="M34,90H66L64,108H52L50,100L48,108H36Z" fill="#90a4ae"/>
    <circle cx="50" cy="34" r="20" fill="${skin}"/>
    <path d="M30,34C28,8 72,8 70,34C64,22 56,18 50,20C42,18 34,24 30,34Z" fill="${hair}"/>
    <circle cx="42" cy="34" r="2.5" fill="#111"/><circle cx="58" cy="34" r="2.5" fill="#111"/>
    <path d="M43,43Q50,49 57,43" stroke="#8d3b2f" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${worn}
  </svg>`;
}

function drawAvatar() {
  document.getElementById("avatar-view").innerHTML = avatarSvg();
  walker.el.firstElementChild.innerHTML = avatarSvg();
}

// ---- Figuren promenerar i hagarna ----
// Den strosar runt av sig själv. Trycker man på marken i en hage går den dit.
const WALKER_W = 48, WALKER_H = 72;
const walker = {el: document.createElement("div"), x: 40, y: 120, tx: 40, ty: 120, wait: 60, speed: 1, last: 0};
walker.el.className = "my-avatar";
walker.el.innerHTML = '<div class="body-wrap"></div>';

function placeWalker() {
  walker.el.style.left = walker.x + "px";
  walker.el.style.top = walker.y + "px";
  // Samma ordning som djuren: den som står längre ner är framför.
  walker.el.style.zIndex = Math.round(walker.y + 20);
}

// Flyttar figuren till en hage. Den kommer in från vänster.
function enterPasture(habitat) {
  avatar.place = habitat.id;
  document.getElementById(habitat.pastureId).appendChild(walker.el);
  walker.x = 0;
  placeWalker();
}

function walkTo(habitat, clientX, clientY) {
  if (avatar.place !== habitat.id) { enterPasture(habitat); saveGame(); }
  const pasture = document.getElementById(habitat.pastureId);
  const rect = pasture.getBoundingClientRect();
  const clamp = (v, max) => Math.min(max, Math.max(0, v));
  walker.tx = clamp(clientX - rect.left - pasture.clientLeft - WALKER_W / 2, pasture.clientWidth - WALKER_W);
  walker.ty = clamp(clientY - rect.top - pasture.clientTop - WALKER_H, pasture.clientHeight - WALKER_H);
  walker.wait = 0;
  walker.speed = 2.5;           // skyndar sig när man har tryckt
}

function moveWalker(now = performance.now()) {
  const dt = stepsSince(walker.last || now, now);
  walker.last = now;
  const pasture = walker.el.parentElement;
  const maxX = Math.max(0, pasture.clientWidth - WALKER_W);
  const maxY = Math.max(0, pasture.clientHeight - WALKER_H);
  if (walker.wait > 0) {
    walker.wait -= dt;
    if (walker.wait <= 0) {      // dags att strosa iväg någonstans
      walker.tx = Math.random() * maxX;
      walker.ty = maxY * (0.3 + Math.random() * 0.7);
      walker.speed = 1;
    }
  } else {
    const dx = walker.tx - walker.x, dy = walker.ty - walker.y, d = Math.hypot(dx, dy);
    if (d < 3) {
      walker.el.classList.remove("walking");
      walker.wait = 90 + Math.random() * 200;
    } else {
      walker.el.classList.add("walking");
      const step = Math.min(d, walker.speed * dt);
      walker.x += dx / d * step;
      walker.y += dy / d * step;
      placeWalker();
    }
  }
  requestAnimationFrame(moveWalker);
}

function startWalker() {
  for (const h of Object.values(HABITATS)) {
    const pasture = document.getElementById(h.pastureId);
    // Bara tryck på själva marken, inte på djuren.
    pasture.addEventListener("click", e => { if (e.target === pasture) walkTo(h, e.clientX, e.clientY); });
  }
  enterPasture(HABITATS[HABITATS[avatar.place].unlocked ? avatar.place : "farm"]);
  drawAvatar();
  moveWalker();
}

// Första trycket köper saken, sedan tar man av och på den gratis.
function useWear(item) {
  if (!avatar.owned.includes(item.id)) {
    if (wallet[item.currency] < item.cost) return;
    wallet[item.currency] -= item.cost;
    avatar.owned.push(item.id);
    avatar.wearing[item.slot] = item.id;
  } else if (avatar.wearing[item.slot] === item.id) {
    delete avatar.wearing[item.slot];
  } else {
    avatar.wearing[item.slot] = item.id;
  }
  drawAvatar();
  saveGame();
  updateUI();
}

const wearButtons = [];
function buildAvatar() {
  for (const [boxId, colors, key] of [["avatar-skins", SKINS, "skin"], ["avatar-hairs", HAIRS, "hair"]]) {
    const box = document.getElementById(boxId);
    colors.forEach((color, i) => {
      const b = document.createElement("button");
      b.className = "color-dot";
      b.style.background = color;
      b.setAttribute("aria-label", `${key === "skin" ? "Hudfärg" : "Hårfärg"} ${i + 1}`);
      b.onclick = () => { avatar[key] = color; drawAvatar(); saveGame(); };
      box.appendChild(b);
    });
  }
  const shop = document.getElementById("avatar-shop");
  for (const item of WEAR) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="art"><svg viewBox="${item.view}">${item.svg}</svg></div><strong>${item.name}</strong><br><br><button class="btn"></button>`;
    const btn = card.querySelector("button");
    btn.onclick = () => useWear(item);
    shop.appendChild(card);
    wearButtons.push({item, btn});
  }
  drawAvatar();
}

// Tar fram eller tar bort menyn, så att figuren inte tar plats på sidan.
function toggleAvatar(open) {
  document.getElementById("avatar-dialog").style.display = open ? "flex" : "none";
}

function updateAvatarShop() {
  for (const {item, btn} of wearButtons) {
    const owned = avatar.owned.includes(item.id);
    setText(btn, !owned ? `Köp (${fmt(item.cost)} ${CURRENCIES[item.currency].icon})`
      : avatar.wearing[item.slot] === item.id ? "Ta av" : "Ta på");
    btn.disabled = !owned && wallet[item.currency] < item.cost;
  }
}
