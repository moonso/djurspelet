// Topplistan: alla som vill vara med ser varandras mynt och gulddjur.
// Listan sparas i en databas på nätet (Firebase Firestore). Så här sätter man
// upp den: se TOPPLISTA.md. Så länge de två raderna nedan är tomma syns
// ingen topplista i spelet.
const TOPPLISTA_CONFIG = {
  projectId: "",   // t.ex. "djurspelet-1234"
  apiKey: ""       // "Web API Key". Den får ligga här, reglerna skyddar databasen.
};

// Man väljer sitt namn ur två listor i stället för att skriva fritt. Då kan
// ingen råka lägga upp sitt riktiga namn eller skriva något dumt.
// OBS: samma ord finns i firestore.rules. Ändrar du här, ändra där också.
const NAME_FIRST = ["Snabba", "Glada", "Modiga", "Kloka", "Busiga", "Pigga", "Magiska", "Hemliga"];
const NAME_SECOND = ["Hönan", "Kaninen", "Grisen", "Enhörningen", "Alienen", "Krabban", "Sjöhästen", "Blåvalen"];

const TOP_KEY = "djurspel_topp";   // ligger kvar även om man nollställer gården
let topMe = null;                  // {namn, nummer, uid, refreshToken} eller null
let topToken = null;               // {value, expires}
let topSort = "mynt";
let topLastSent = "";

const topConfigured = () => !!(TOPPLISTA_CONFIG.projectId && TOPPLISTA_CONFIG.apiKey);
const topDocs = () => `https://firestore.googleapis.com/v1/projects/${TOPPLISTA_CONFIG.projectId}/databases/(default)/documents`;
const topName = () => `${topMe.namn} ${topMe.nummer}`;

async function topRequest(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(res.status);
  return res.json();
}

// Varje spelare får ett eget hemligt id av databasen (utan lösenord eller
// e-post). Bara den som har id:t kan ändra sin egen rad.
async function topSignIn() {
  if (topToken && Date.now() < topToken.expires) return topToken.value;
  const key = TOPPLISTA_CONFIG.apiKey;
  if (topMe.refreshToken) {
    const d = await topRequest(`https://securetoken.googleapis.com/v1/token?key=${key}`, {
      method: "POST",
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
      body: new URLSearchParams({grant_type: "refresh_token", refresh_token: topMe.refreshToken})
    });
    topMe.refreshToken = d.refresh_token;
    topToken = {value: d.id_token, expires: Date.now() + (d.expires_in - 60) * 1000};
  } else {
    const d = await topRequest(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${key}`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({returnSecureToken: true})
    });
    topMe.uid = d.localId;
    topMe.refreshToken = d.refreshToken;
    topToken = {value: d.idToken, expires: Date.now() + (d.expiresIn - 60) * 1000};
  }
  topSaveMe();
  return topToken.value;
}

function topSaveMe() {
  try { localStorage.setItem(TOP_KEY, JSON.stringify(topMe)); } catch(e) {}
}

function topScore() {
  return {
    mynt: Math.floor(wallet.coins),
    guld: allAnimals().reduce((s, a) => s + a.goldCount, 0)
  };
}

// Skickar min rad till listan, men bara om något har ändrats.
async function topSend() {
  if (!topConfigured() || !topMe) return;
  const {mynt, guld} = topScore();
  const row = `${topName()}|${mynt}|${guld}`;
  if (row === topLastSent) return;
  const token = await topSignIn();
  await topRequest(`${topDocs()}/topplista/${topMe.uid}`, {
    method: "PATCH",
    headers: {"Content-Type": "application/json", Authorization: "Bearer " + token},
    body: JSON.stringify({fields: {
      namn: {stringValue: topName()},
      mynt: {integerValue: String(mynt)},
      guld: {integerValue: String(guld)}
    }})
  });
  topLastSent = row;
}

// Hämtar de tio bästa, sorterade på "mynt" eller "guld".
async function topFetch(field) {
  const result = await topRequest(`${topDocs()}:runQuery?key=${TOPPLISTA_CONFIG.apiKey}`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({structuredQuery: {
      from: [{collectionId: "topplista"}],
      orderBy: [{field: {fieldPath: field}, direction: "DESCENDING"}],
      limit: 10
    }})
  });
  return result.filter(r => r.document).map(r => ({
    uid: r.document.name.split("/").pop(),
    namn: r.document.fields.namn.stringValue,
    mynt: Number(r.document.fields.mynt.integerValue),
    guld: Number(r.document.fields.guld.integerValue)
  }));
}

const topEl = id => document.getElementById(id);

async function topShow(field = topSort) {
  topSort = field;
  topEl("top-dialog").style.display = "flex";
  topEl("top-join").style.display = topMe ? "none" : "block";
  topEl("top-leave").style.display = topMe ? "inline-block" : "none";
  topEl("top-me").textContent = topMe ? `Du heter ${topName()}` : "";
  for (const f of ["mynt", "guld"]) topEl("top-tab-" + f).disabled = f === field;
  const list = topEl("top-list"), msg = topEl("top-msg");
  list.replaceChildren();
  msg.textContent = "Hämtar…";
  try {
    await topSend();
    const rows = await topFetch(field);
    if (field !== topSort) return;      // man hann byta flik
    list.replaceChildren(...rows.map(r => {
      const li = document.createElement("li");
      // textContent, inte innerHTML: andras data får aldrig bli kod på sidan.
      li.textContent = `${r.namn} – ${field === "mynt" ? "💰" : "🥇"} ${fmt(r[field])}`;
      if (topMe && r.uid === topMe.uid) li.className = "me";
      return li;
    }));
    msg.textContent = rows.length ? "" : "Listan är tom än så länge.";
  } catch(e) {
    msg.textContent = "Det gick inte att hämta listan. Har du internet?";
  }
}

function topClose() {
  topEl("top-dialog").style.display = "none";
}

async function topJoin() {
  topMe = {
    namn: `${topEl("top-first").value} ${topEl("top-second").value}`,
    nummer: String(10 + Math.floor(Math.random() * 90))
  };
  topSaveMe();
  await topShow();
}

// Tar bort min rad från databasen.
async function topLeave() {
  try {
    if (topMe.uid) {
      const token = await topSignIn();
      const res = await fetch(`${topDocs()}/topplista/${topMe.uid}`, {method: "DELETE", headers: {Authorization: "Bearer " + token}});
      if (!res.ok) throw new Error(res.status);
    }
  } catch(e) {
    topEl("top-msg").textContent = "Det gick inte att gå ur. Försök igen.";
    return;
  }
  topMe = null; topToken = null; topLastSent = "";
  try { localStorage.removeItem(TOP_KEY); } catch(e) {}
  await topShow();
}

function setupTopplista() {
  if (!topConfigured()) return;
  try { topMe = JSON.parse(localStorage.getItem(TOP_KEY)); } catch(e) {}
  for (const [id, words] of [["top-first", NAME_FIRST], ["top-second", NAME_SECOND]]) {
    topEl(id).replaceChildren(...words.map(w => new Option(w, w)));
  }
  topEl("top-btn").style.display = "inline-block";
  setInterval(() => topSend().catch(() => {}), 60 * 1000);
}

setupTopplista();
