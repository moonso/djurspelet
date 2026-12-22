// Min figur: en egen gubbe eller gumma som man kan klä på.
// Laddas före game.js, som anropar buildAvatar() när spelet startar.

// slot = var på kroppen saken sitter. Man kan bara ha en sak per plats.
// Vill man ha ett nytt plagg lägger man till en rad i WEAR. svg ritas i samma
// rutnät som figuren (100 brett, 150 högt) och view är utsnittet som visas i affären.
// Saker på ryggen (slot "back") ritas bakom figuren. open = en hatt som håret får plats i.
const WEAR = [
  {id:"cap", name:"Keps", slot:"hat", cost:100, currency:"coins", view:"22 4 66 40", svg:'<path d="M30,26C30,6 70,6 70,26Z" fill="#e53935"/><path d="M64,22H84Q86,27 80,28H64Z" fill="#b71c1c"/>'
    + '<path d="M50,11V21M40,14Q35,19 35,25M60,14Q65,19 65,25" stroke="#b71c1c" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="22" width="40" height="4" rx="0" fill="#c62828"/><circle cx="50" cy="11" r="2.5" fill="#b71c1c"/><circle cx="50" cy="17" r="4" fill="#fff"/><path d="M50,14L51,16.5H53.5L51.5,18L52.5,20.5L50,19L47.5,20.5L48.5,18L46.5,16.5H49Z" fill="#e53935"/>'},
  {id:"cowboy", name:"Cowboyhatt", slot:"hat", cost:600, currency:"coins", view:"14 0 72 40", svg:'<path d="M34,22C32,2 44,6 50,10C56,6 68,2 66,22Z" fill="#8d6e63"/><ellipse cx="50" cy="23" rx="32" ry="6" fill="#6d4c41"/>'
    + '<path d="M50,10Q48,14 50,17" stroke="#5d4037" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M34,16Q50,21 66,16L66,21Q50,26 34,21Z" fill="#3e2723"/><path d="M50,17L51.2,20H54L51.8,21.8L52.6,24.5L50,23L47.4,24.5L48.2,21.8L46,20H48.8Z" fill="#ffca28"/><path d="M22,23Q34,28 50,28Q66,28 78,23" stroke="#a1887f" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"crown", name:"Kungakrona", slot:"hat", cost:25000, currency:"coins", view:"24 0 52 34", svg:'<polygon points="32,22 30,4 41,13 50,1 59,13 70,4 68,22" fill="#ffca28" stroke="#ff8f00" stroke-width="2"/><circle cx="50" cy="16" r="3" fill="#e53935"/>'
    + '<rect x="32" y="19" width="36" height="6" rx="1" fill="#ffb300" stroke="#ff8f00"/><path d="M36,15L33,7" stroke="#fff59d" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="4" r="2.2" fill="#fff59d"/><circle cx="50" cy="1.5" r="2.2" fill="#fff59d"/><circle cx="70" cy="4" r="2.2" fill="#fff59d"/><circle cx="40" cy="16" r="2" fill="#1e88e5"/><circle cx="60" cy="16" r="2" fill="#43a047"/><circle cx="49" cy="15" r="1" fill="#fff"/><circle cx="38" cy="22" r="1.2" fill="#fff"/><circle cx="50" cy="22" r="1.2" fill="#e53935"/><circle cx="62" cy="22" r="1.2" fill="#fff"/>'},
  {id:"antenna", name:"Alienantenner", slot:"hat", cost:600, currency:"stars", view:"24 0 52 34", open:true, svg:'<path d="M40,18L32,6M60,18L68,6" stroke="#43a047" stroke-width="3"/><circle cx="32" cy="6" r="5" fill="#76ff03"/><circle cx="68" cy="6" r="5" fill="#76ff03"/>'
    + '<path d="M31,22Q50,10 69,22" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M36,13L40,11M39,17L43,15M64,13L60,11M61,17L57,15" stroke="#1b5e20" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="4" r="1.8" fill="#fff"/><circle cx="66" cy="4" r="1.8" fill="#fff"/>'},
  {id:"helmet", name:"Rymdhjälm", slot:"hat", cost:3000, currency:"stars", view:"18 4 66 64", svg:'<circle cx="50" cy="34" r="27" fill="rgba(128,222,234,.3)" stroke="#b0bec5" stroke-width="4"/><path d="M32,26Q36,15 46,12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'
    + '<path d="M68,42Q62,54 50,56" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="33" y="56" width="34" height="6" rx="3" fill="#90a4ae" stroke="#607d8b"/><circle cx="40" cy="59" r="1.3" fill="#eceff1"/><circle cx="50" cy="59" r="1.3" fill="#ff1744"/><circle cx="60" cy="59" r="1.3" fill="#eceff1"/><rect x="20" y="28" width="6" height="12" rx="2" fill="#607d8b"/><rect x="74" y="28" width="6" height="12" rx="2" fill="#607d8b"/><path d="M76,28L78,14" stroke="#607d8b" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="78" cy="13" r="2.5" fill="#ff1744"/>'},
  {id:"beanie", name:"Mössa", slot:"hat", cost:150, currency:"coins", view:"26 0 48 34", svg:'<path d="M30,26C28,4 72,4 70,26Z" fill="#00897b"/><path d="M40,12V22M50,10V22M60,12V22" stroke="#4db6ac" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="29" y="22" width="42" height="7" rx="3" fill="#00695c"/><circle cx="50" cy="8" r="5" fill="#fff"/>'},
  {id:"party", name:"Partyhatt", slot:"hat", cost:300, currency:"coins", view:"30 -6 40 36", svg:'<path d="M36,21L50,0L64,21Q50,26 36,21Z" fill="#ec407a"/><path d="M43,11L57,13M39,17L61,20" stroke="#ffeb3b" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="0" r="4" fill="#29b6f6"/>'},
  {id:"bunny", name:"Kaninöron", slot:"hat", cost:1200, currency:"coins", view:"26 -12 48 40", open:true, svg:'<ellipse cx="40" cy="5" rx="6" ry="15" fill="#eceff1" stroke="#90a4ae" stroke-width="1.2" transform="rotate(-10 40 5)"/><ellipse cx="60" cy="5" rx="6" ry="15" fill="#eceff1" stroke="#90a4ae" stroke-width="1.2" transform="rotate(10 60 5)"/><ellipse cx="40" cy="5" rx="3" ry="11" fill="#f8bbd0" transform="rotate(-10 40 5)"/><ellipse cx="60" cy="5" rx="3" ry="11" fill="#f8bbd0" transform="rotate(10 60 5)"/><path d="M31,23Q50,10 69,23" stroke="#90a4ae" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"flowers", name:"Blomkrans", slot:"hat", cost:900, currency:"coins", view:"24 8 52 22", open:true, svg:'<path d="M30,24Q50,10 70,24" stroke="#43a047" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="23" r="4" fill="#e53935"/><circle cx="32" cy="23" r="1.5" fill="#fff59d"/><circle cx="40" cy="18" r="4" fill="#ab47bc"/><circle cx="40" cy="18" r="1.5" fill="#fff59d"/><circle cx="50" cy="16" r="4" fill="#ff9800"/><circle cx="50" cy="16" r="1.5" fill="#fff59d"/><circle cx="60" cy="18" r="4" fill="#29b6f6"/><circle cx="60" cy="18" r="1.5" fill="#fff59d"/><circle cx="68" cy="23" r="4" fill="#ec407a"/><circle cx="68" cy="23" r="1.5" fill="#fff59d"/>'},
  {id:"pirate", name:"Pirathatt", slot:"hat", cost:2500, currency:"sand", view:"18 0 64 32", svg:'<path d="M24,24Q24,14 34,14Q40,0 50,2Q60,0 66,14Q76,14 76,24Q50,16 24,24Z" fill="#263238"/><path d="M26,23Q50,15 74,23" stroke="#ffca28" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="10" r="4" fill="#fff"/><circle cx="48.5" cy="9.5" r="1" fill="#263238"/><circle cx="51.5" cy="9.5" r="1" fill="#263238"/><path d="M45,13L55,17M55,13L45,17" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"wizard", name:"Trollkarlshatt", slot:"hat", cost:2000, currency:"stars", view:"18 -16 64 46", svg:'<path d="M34,22Q44,6 46,-10Q56,-14 62,-6Q54,-6 58,6L66,22Z" fill="#4527a0"/><ellipse cx="50" cy="23" rx="28" ry="5" fill="#311b92"/><circle cx="48" cy="6" r="2" fill="#ffd54f"/><circle cx="56" cy="15" r="1.5" fill="#ffd54f"/><circle cx="44" cy="16" r="1.2" fill="#fff"/><circle cx="52" cy="-4" r="1.2" fill="#fff"/>'},

  {id:"glasses", name:"Solglasögon", slot:"face", cost:200, currency:"coins", view:"28 20 44 28", svg:'<path d="M32,31H68" stroke="#212121" stroke-width="2"/><rect x="34" y="29" width="13" height="9" rx="4" fill="#212121"/><rect x="53" y="29" width="13" height="9" rx="4" fill="#212121"/>'
    + '<path d="M34,31L30,29M66,31L70,29" stroke="#212121" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M37,35L41,31M56,35L60,31" stroke="#90caf9" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"snorkel", name:"Snorkel", slot:"face", cost:3000, currency:"sand", view:"22 6 60 46", svg:'<rect x="33" y="27" width="34" height="14" rx="7" fill="rgba(79,195,247,.55)" stroke="#0277bd" stroke-width="3"/><path d="M58,45Q73,48 73,34V12" stroke="#ffb300" stroke-width="4" fill="none" stroke-linecap="round"/>'
    + '<path d="M33,33L30,32M67,33L70,32" stroke="#01579b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38,37L44,30M46,37L49,33" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M47,41Q50,35 53,41Z" fill="#0277bd"/><rect x="70" y="9" width="6" height="8" rx="2" fill="#e53935"/><path d="M70,22H76M70,28H76" stroke="#e65100" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="54" y="43" width="7" height="5" rx="2" fill="#424242"/>'},
  {id:"roundglasses", name:"Glasögon", slot:"face", cost:150, currency:"coins", view:"28 20 44 28", svg:'<g stroke="#6d4c41" stroke-width="2" fill="rgba(255,255,255,.2)"><circle cx="42" cy="34" r="6.5"/><circle cx="58" cy="34" r="6.5"/></g><path d="M48.5,33Q50,31 51.5,33M35.5,33L31,31M64.5,33L69,31" stroke="#6d4c41" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"mustache", name:"Mustasch", slot:"face", cost:400, currency:"coins", view:"32 30 36 20", svg:'<path d="M50,40Q45,36 41,41Q37,44 34,39Q35,48 43,46Q48,45 50,42Q52,45 57,46Q65,48 66,39Q63,44 59,41Q55,36 50,40Z" fill="#4e342e"/>'},
  {id:"mask", name:"Hjältemask", slot:"face", cost:900, currency:"stars", view:"26 22 48 24", svg:'<path d="M29,30Q40,25 50,31Q60,25 71,30Q70,42 60,41Q54,40 50,36Q46,40 40,41Q30,42 29,30ZM37,34Q42,29 47,34Q42,38 37,34ZM53,34Q58,29 63,34Q58,38 53,34Z" fill="#c62828" fill-rule="evenodd"/>'},

  {id:"tshirt", name:"Röd tröja", slot:"top", cost:80, currency:"coins", view:"16 50 68 52", svg:'<path d="M39,61L29.8,76.5M61,61L70.2,76.5" stroke="#e53935" stroke-width="12" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M24.8,73.5L35,79.2M75.2,73.5L65,79.2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M41,55Q50,59 59,55Q67,56 68,65L65,75L66,98Q50,101 34,98L35,75L32,65Q33,56 41,55Z" fill="#e53935"/><path d="M36,73Q40,76 41,81M64,73Q60,76 59,81M39,92Q45,90 49,92" stroke="#c62828" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M42,56Q50,64 58,56" stroke="#b71c1c" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M35,95Q50,98 65,95" stroke="#b71c1c" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50,68L52.4,73.5L58,74L53.8,77.8L55,83.5L50,80.5L45,83.5L46.2,77.8L42,74L47.6,73.5Z" fill="#ffeb3b"/>'},
  {id:"overall", name:"Bondeoverall", slot:"top", cost:800, currency:"coins", view:"24 52 52 90", covers:true, svg:'<path d="M39,61L29.8,76.5M61,61L70.2,76.5" stroke="#c62828" stroke-width="12" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M41,55Q50,59 59,55Q67,56 68,65L65,75L66,98Q50,101 34,98L35,75L32,65Q33,56 41,55Z" fill="#c62828"/><path d="M40,57V74M46,58V74M54,58V74M60,57V74M34,64H66M34,70H66" stroke="#ef9a9a" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M39,73H61V90H65L65,136H52.5L50,108L47.5,136H35V90H39Z" fill="#1565c0"/><path d="M40,56L42,75M60,56L58,75" stroke="#1565c0" stroke-width="4" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><rect x="43" y="77" width="14" height="10" rx="2" fill="#1976d2" stroke="#90caf9" stroke-width=".8" stroke-dasharray="2 1.5"/><circle cx="42" cy="75" r="1.8" fill="#ffca28"/><circle cx="58" cy="75" r="1.8" fill="#ffca28"/><path d="M35,94H65" stroke="#0d47a1" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M50,94V108" stroke="#90caf9" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="37" y="110" width="9" height="9" rx="1" fill="#ef6c00" stroke="#ffe0b2" stroke-width=".8" stroke-dasharray="2 1.5"/><path d="M36,132H47M53,132H64" stroke="#90caf9" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M39,118Q43,121 46,119M54,119Q58,121 62,118" stroke="#0d47a1" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"spacesuit", name:"Rymddräkt", slot:"top", cost:6000, currency:"stars", view:"14 50 72 92", covers:true, gloves:"#546e7a", svg:'<path d="M39,61L24.5,87M61,61L75.5,87" stroke="#eceff1" stroke-width="11.5" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M19.8,84.5L29.8,90M80.2,84.5L70.2,90" stroke="#546e7a" stroke-width="2.5" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M30.5,70.5L40,75.5M69.5,70.5L60,75.5" stroke="#ff7043" stroke-width="3" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M41,55Q50,59 59,55Q67,56 68,65L65,75L66,98Q50,101 34,98L35,75L32,65Q33,56 41,55Z" fill="#eceff1"/><path d="M35,95H65L64,137H52.5L50,108L47.5,137H36Z" fill="#eceff1"/><path d="M39,57Q50,66 61,57" stroke="#90a4ae" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M35,96H65" stroke="#78909c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="46" y="93" width="8" height="6" rx="1" fill="#ffca28"/><path d="M37,122H47M53,122H63" stroke="#ff7043" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="66" width="20" height="12" rx="3" fill="#455a64"/><circle cx="45" cy="72" r="2.5" fill="#ff1744"/><circle cx="50" cy="72" r="2.5" fill="#40c4ff"/><circle cx="55" cy="72" r="2.5" fill="#76ff03"/><path d="M40,82Q34,90 40,93" stroke="#607d8b" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="59" cy="61.5" r="3.5" fill="#1e88e5"/><rect x="36" y="132" width="12" height="5" rx="1" fill="#546e7a"/><rect x="52" y="132" width="12" height="5" rx="1" fill="#546e7a"/>'},
  {id:"hoodie", name:"Luvtröja", slot:"top", cost:500, currency:"coins", view:"14 46 72 58", svg:'<path d="M39,61L24.5,87M61,61L75.5,87" stroke="#78909c" stroke-width="11.5" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M19.8,84.5L29.8,90M80.2,84.5L70.2,90" stroke="#546e7a" stroke-width="2.5" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M37,52Q50,68 63,52L68,62Q50,76 32,62Z" fill="#546e7a"/><path d="M41,55Q50,68 59,55Q67,56 68,65L65,75L66,98Q50,101 34,98L35,75L32,65Q33,56 41,55Z" fill="#78909c"/><path d="M36,73Q40,76 41,81M64,73Q60,76 59,81M39,92Q45,90 49,92" stroke="#607d8b" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M46,63V75M54,63V75" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M41,82H59L63,93H37Z" fill="#607d8b"/><path d="M35,97Q50,100 65,97" stroke="#546e7a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"dress", name:"Klänning", slot:"top", cost:700, currency:"coins", view:"20 52 60 70", covers:true, svg:'<path d="M41,55Q50,66 59,55Q66,56 67,64L62,70V79L76,116Q50,124 24,116L38,79V70L33,64Q34,56 41,55Z" fill="#ff7043"/><path d="M38,61L32,71M62,61L68,71" stroke="#ff7043" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38,79H62" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44,83L36,112M50,83V118M56,83L64,112" stroke="#e64a19" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M27,111Q50,119 73,111" stroke="#ffe0b2" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="44" cy="92" r="2" fill="#fff"/><circle cx="58" cy="98" r="2" fill="#fff"/><circle cx="40" cy="106" r="2" fill="#fff"/><circle cx="55" cy="110" r="2" fill="#fff"/><circle cx="50" cy="70" r="1.8" fill="#fff"/>'},
  {id:"football", name:"Fotbollströja", slot:"top", cost:900, currency:"coins", view:"18 52 64 50", svg:'<path d="M39,61L29.8,76.5M61,61L70.2,76.5" stroke="#fdd835" stroke-width="12" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M24.8,73.5L35,79.2M75.2,73.5L65,79.2" stroke="#1565c0" stroke-width="2" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M41,55Q50,59 59,55Q67,56 68,65L65,75L66,98Q50,101 34,98L35,75L32,65Q33,56 41,55Z" fill="#fdd835"/><path d="M36,73Q40,76 41,81M64,73Q60,76 59,81M39,92Q45,90 49,92" stroke="#f9a825" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M42,56L50,64L58,56" stroke="#1565c0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="50" y="87" font-size="18" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#1565c0">10</text>'},
  {id:"raincoat", name:"Regnrock", slot:"top", cost:1500, currency:"sand", view:"14 50 72 68", covers:true, svg:'<path d="M39,61L24.5,87M61,61L75.5,87" stroke="#ffca28" stroke-width="11.5" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M19.8,84.5L29.8,90M80.2,84.5L70.2,90" stroke="#f9a825" stroke-width="2.5" fill="none" stroke-linecap="butt" stroke-linejoin="round"/><path d="M41,55Q50,59 59,55Q67,56 68,65L66,78L71,112Q50,116 29,112L34,78L32,65Q33,56 41,55Z" fill="#ffca28"/><path d="M50,60V113" stroke="#f9a825" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40,56L50,67L60,56" stroke="#f9a825" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="45" cy="74" r="2" fill="#5d4037"/><circle cx="45" cy="86" r="2" fill="#5d4037"/><circle cx="45" cy="98" r="2" fill="#5d4037"/><path d="M35,98H44M56,98H65" stroke="#f9a825" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M37,75Q41,79 41,84M63,75Q59,79 59,84" stroke="#f9a825" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},

  {id:"jeans", name:"Jeans", slot:"legs", cost:120, currency:"coins", view:"24 90 52 52", svg:'<path d="M34,94H66L64,136H52L50,108L48,136H36Z" fill="#3949ab"/>'
    + '<rect x="34" y="94" width="32" height="5" rx="0" fill="#283593"/><rect x="47" y="94.5" width="6" height="4" rx="1" fill="#ffca28"/><path d="M50,99V108" stroke="#9fa8da" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M36,100Q43,101 44,106M64,100Q57,101 56,106" stroke="#ffca28" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38,102L37,131M62,102L63,131" stroke="#7986cb" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="36" y="131" width="13" height="5" rx="0" fill="#5c6bc0"/><rect x="51" y="131" width="13" height="5" rx="0" fill="#5c6bc0"/><rect x="55" y="116" width="7" height="6" rx="1" fill="#ff8a65" stroke="#fff" stroke-width=".8" stroke-dasharray="2 1"/>'},
  {id:"skirt", name:"Kjol", slot:"legs", cost:120, currency:"coins", view:"22 88 56 40", svg:'<path d="M36,94H64L74,120H26Z" fill="#ab47bc"/>'
    + '<path d="M43,100L37,119M50,100V119M57,100L63,119" stroke="#7b1fa2" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="36" y="94" width="28" height="6" rx="1" fill="#7b1fa2"/><path d="M50,97L45,94V100ZM50,97L55,94V100Z" fill="#ffca28"/><circle cx="50" cy="97" r="1.8" fill="#ff8f00"/><path d="M28,117H72" stroke="#f8bbd0" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="111" r="1.8" fill="#fff"/><circle cx="60" cy="108" r="1.8" fill="#fff"/><circle cx="54" cy="113" r="1.8" fill="#fff"/><circle cx="45" cy="106" r="1.8" fill="#fff"/>'},
  {id:"shorts", name:"Shorts", slot:"legs", cost:90, currency:"coins", view:"28 90 44 28", svg:'<path d="M34,94H66L67,113H52L50,103L48,113H33Z" fill="#43a047"/><rect x="34" y="94" width="32" height="4" rx="0" fill="#2e7d32"/><path d="M46,98L44,104M54,98L56,104" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M35,110H47M53,110H65" stroke="#a5d6a7" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"pyjamas", name:"Pyjamasbyxor", slot:"legs", cost:600, currency:"coins", view:"28 90 44 52", svg:'<path d="M34,94H66L65,134H52L50,108L48,134H35Z" fill="#90caf9"/><circle cx="40" cy="102" r="1.8" fill="#fff59d"/><circle cx="59" cy="100" r="1.8" fill="#fff59d"/><circle cx="43" cy="116" r="1.8" fill="#fff59d"/><circle cx="57" cy="114" r="1.8" fill="#fff59d"/><circle cx="40" cy="127" r="1.8" fill="#fff59d"/><circle cx="61" cy="126" r="1.8" fill="#fff59d"/><circle cx="50" cy="100" r="1.8" fill="#fff59d"/><path d="M36,133H47M53,133H64" stroke="#5c6bc0" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},

  {id:"boots", name:"Gummistövlar", slot:"feet", cost:300, currency:"coins", view:"24 116 52 30", svg:'<path d="M36,120H49V143H30Q28,134 36,134ZM51,120H64V134Q72,134 70,143H51Z" fill="#2e7d32"/>'
    + '<rect x="35" y="120" width="15" height="5" rx="1" fill="#fdd835"/><rect x="50" y="120" width="15" height="5" rx="1" fill="#fdd835"/><path d="M39,128V136M55,128V136" stroke="#81c784" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M30,142H49M51,142H70" stroke="#1b5e20" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"flippers", name:"Simfötter", slot:"feet", cost:5000, currency:"sand", view:"8 122 84 26", svg:'<path d="M49,132L48,142L12,147Q14,134 36,132ZM51,132L52,142L88,147Q86,134 64,132Z" fill="#00897b"/>'
    + '<path d="M45,136L16,145M43,135L24,137M55,136L84,145M57,135L76,137" stroke="#4db6ac" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="37" y="130" width="13" height="7" rx="3" fill="#004d40"/><rect x="50" y="130" width="13" height="7" rx="3" fill="#004d40"/><rect x="41" y="132" width="5" height="3" rx="1" fill="#ffca28"/><rect x="54" y="132" width="5" height="3" rx="1" fill="#ffca28"/>'},
  {id:"sneakers", name:"Gympaskor", slot:"feet", cost:200, currency:"coins", view:"26 128 48 18", svg:'<path d="M36,133H48V143H29Q29,135 36,133ZM52,133H64Q71,135 71,143H52Z" fill="#e53935"/><path d="M30,143H48M52,143H70" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M38,136L45,138M55,138L62,136" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"cowboyboots", name:"Cowboystövlar", slot:"feet", cost:900, currency:"coins", view:"24 112 52 34", svg:'<path d="M36,118L42,122L49,118V143H27Q28,135 36,135ZM51,118L58,122L64,118V135Q72,135 73,143H51Z" fill="#8d6e63"/><path d="M39,126Q43,132 46,126M54,126Q57,132 61,126" stroke="#ffca28" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M28,143H36M44,143H49M51,143H56M64,143H72" stroke="#4e342e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"rocketboots", name:"Raketstövlar", slot:"feet", cost:8000, currency:"stars", view:"24 116 52 36", svg:'<path d="M38,142Q42,156 46,142ZM54,142Q58,156 62,142Z" fill="#ff9800"/><path d="M40,142Q42,149 44,142ZM56,142Q58,149 60,142Z" fill="#fff176"/><path d="M35,120H49V143H31Q29,135 35,133ZM51,120H65V133Q71,135 69,143H51Z" fill="#b0bec5"/><path d="M36,126H48M52,126H64" stroke="#e53935" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="134" r="2" fill="#40c4ff"/><circle cx="58" cy="134" r="2" fill="#40c4ff"/>'},

  {id:"balloon", name:"Ballong", slot:"hand", cost:250, currency:"coins", view:"62 20 38 76", svg:'<path d="M82,90Q78,70 84,54" stroke="#616161" stroke-width="1.5" fill="none"/><ellipse cx="84" cy="40" rx="13" ry="16" fill="#ff4081"/>'
    + '<ellipse cx="79" cy="33" rx="3" ry="5" fill="rgba(255,255,255,.6)" transform="rotate(30 79 33)"/><path d="M84,55L80,60H88Z" fill="#c2185b"/><path d="M84,59Q77,62 82,66M84,59Q90,61 88,66" stroke="#ffca28" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"wand", name:"Trollstav", slot:"hand", cost:1500, currency:"stars", view:"66 56 34 44", svg:'<path d="M76,96L88,72" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/><polygon points="89,60 92,68 100,69 94,74 96,82 89,77 82,82 84,74 78,69 86,68" fill="#ffd54f"/>'
    + '<path d="M78,91L81,85" stroke="#ffca28" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="89" cy="72" r="3" fill="#fff8e1"/><path d="M71,62V68M68,65H74M97,85V91M94,88H100" stroke="#fff59d" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="72" cy="76" r="1.3" fill="#ea80fc"/><circle cx="98" cy="62" r="1.3" fill="#40c4ff"/>'},
  {id:"trident", name:"Treudd", slot:"hand", cost:40000, currency:"sand", view:"64 36 36 110", svg:'<path d="M82,140V52M72,46V60Q72,68 82,68Q92,68 92,60V46" stroke="#ffb300" stroke-width="4" fill="none" stroke-linecap="round"/>'
    + '<path d="M68,51L72,45L76,51M78,51L82,44L86,51M88,51L92,45L96,51" stroke="#ffb300" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M82,82V100" stroke="#00695c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M79,86L85,88M79,92L85,94" stroke="#ffca28" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="82" cy="68" r="4" fill="#00e5ff"/><circle cx="80.8" cy="66.8" r="1.2" fill="#fff"/><circle cx="82" cy="140" r="3.5" fill="#ff8f00"/>'},
  {id:"flower", name:"Blomma", slot:"hand", cost:60, currency:"coins", view:"64 56 30 40", svg:'<path d="M78,93L80,72" stroke="#43a047" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M79,84Q88,78 89,83Q85,88 79,84Z" fill="#43a047"/><circle cx="80" cy="63" r="5" fill="#f06292"/><circle cx="86" cy="68" r="5" fill="#f06292"/><circle cx="84" cy="75" r="5" fill="#f06292"/><circle cx="76" cy="75" r="5" fill="#f06292"/><circle cx="74" cy="68" r="5" fill="#f06292"/><circle cx="80" cy="70" r="4" fill="#ffeb3b"/>'},
  {id:"icecream", name:"Glass", slot:"hand", cost:100, currency:"coins", view:"64 58 28 38", svg:'<path d="M72,78H86L79,96Z" fill="#d7a15c"/><path d="M74,81L82,89M84,81L76,89" stroke="#a1661f" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="79" cy="75" r="7.5" fill="#f8bbd0"/><circle cx="79" cy="66" r="6" fill="#fff3c4"/><circle cx="79" cy="60" r="2.5" fill="#e53935"/>'},
  {id:"teddy", name:"Nalle", slot:"hand", cost:700, currency:"coins", view:"8 81 28 38", left:true, svg:'<g transform="translate(0 7)"><circle cx="17" cy="87" r="3.5" fill="#a1887f"/><circle cx="27" cy="87" r="3.5" fill="#a1887f"/><circle cx="22" cy="92" r="7" fill="#a1887f"/><ellipse cx="22" cy="103" rx="7" ry="8" fill="#a1887f"/><circle cx="15" cy="101" r="3" fill="#8d6e63"/><circle cx="29" cy="101" r="3" fill="#8d6e63"/><circle cx="17" cy="109" r="3.5" fill="#8d6e63"/><circle cx="27" cy="109" r="3.5" fill="#8d6e63"/><ellipse cx="22" cy="95" rx="3.5" ry="2.8" fill="#d7ccc8"/><circle cx="19.5" cy="90" r="1" fill="#111"/><circle cx="24.5" cy="90" r="1" fill="#111"/><circle cx="22" cy="94" r="1.2" fill="#111"/></g>'},
  {id:"net", name:"Håv", slot:"hand", cost:2000, currency:"sand", view:"64 36 36 80", svg:'<path d="M76,112L86,66" stroke="#8d6e63" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M76,54Q78,80 92,76Q98,66 96,54Z" fill="rgba(255,255,255,.6)"/><path d="M80,56L86,75M86,55L91,75M92,55L94,68M78,63H95M80,70H93" stroke="#90a4ae" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="86" cy="54" rx="11" ry="4" fill="none" stroke="#0277bd" stroke-width="2.5"/>'},

  {id:"cape", name:"Superhjältemantel", slot:"back", cost:2000, currency:"coins", view:"14 52 72 82", svg:'<path d="M36,58H64L82,126Q66,118 50,128Q34,118 18,126Z" fill="#d32f2f"/><path d="M38,62L28,116M62,62L72,116" stroke="#b71c1c" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"tanks", name:"Dykartuber", slot:"back", cost:6000, currency:"sand", view:"18 46 64 54", svg:'<rect x="22" y="56" width="14" height="40" rx="7" fill="#fbc02d"/><rect x="64" y="56" width="14" height="40" rx="7" fill="#fbc02d"/><rect x="26" y="50" width="6" height="8" rx="1" fill="#616161"/><rect x="68" y="50" width="6" height="8" rx="1" fill="#616161"/><path d="M24,68H34M66,68H76" stroke="#616161" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  {id:"wings", name:"Fjärilsvingar", slot:"back", cost:8000, currency:"stars", view:"-2 36 104 80", svg:'<path d="M42,70C20,34 -2,44 4,66C8,80 24,82 40,78C18,82 10,100 22,108C34,114 44,96 46,80ZM58,70C80,34 102,44 96,66C92,80 76,82 60,78C82,82 90,100 78,108C66,114 56,96 54,80Z" fill="#ba68c8" stroke="#6a1b9a" stroke-width="2"/><circle cx="18" cy="60" r="5" fill="#ffeb3b"/><circle cx="82" cy="60" r="5" fill="#ffeb3b"/><circle cx="28" cy="97" r="3.5" fill="#80deea"/><circle cx="72" cy="97" r="3.5" fill="#80deea"/>'}
];
const WEAR_SLOTS = ["legs", "feet", "top", "face", "hat", "hand"];  // ritordningen
const SKINS = ["#ffe6cc", "#ffd9b3", "#f1c27d", "#e0ac69", "#c68642", "#8d5524", "#5c3317"];
const HAIRS = ["#3e2723", "#8d6e63", "#f9d65c", "#d84315", "#212121", "#7e57c2", "#ec407a", "#1e88e5"];
const EYES = ["#5d4037", "#1976d2", "#388e3c", "#78909c", "#212121", "#8e24aa"];

// Frisyrer: back ritas bakom figuren och front ovanpå huvudet. Båda får hårfärgen.
const SHORT_HAIR = '<path d="M30,34C28,8 72,8 70,34C64,22 56,18 50,20C42,18 34,24 30,34Z"/>';
const FRINGE = '<path d="M29,36C27,6 73,6 71,36L67,27H33Z"/>';
const HAIR_STYLES = [
  {id:"short", name:"Kort", back:"", front:SHORT_HAIR},
  {id:"long", name:"Långt", back:'<path d="M28,34C26,4 74,4 72,34L76,66Q66,72 60,62H40Q34,72 24,66Z"/>', front:SHORT_HAIR},
  {id:"tail", name:"Tofs", back:'<path d="M66,22C88,18 86,48 76,60C78,46 74,36 66,34Z"/>', front:SHORT_HAIR + '<circle cx="68" cy="24" r="3.5" fill="#ff4081"/>'},
  {id:"curly", name:"Lockigt", back:'<circle cx="31" cy="38" r="8"/><circle cx="69" cy="38" r="8"/>', front:'<circle cx="33" cy="27" r="8"/><circle cx="40" cy="18" r="8"/><circle cx="50" cy="15" r="9"/><circle cx="60" cy="18" r="8"/><circle cx="67" cy="27" r="8"/>'},
  {id:"spiky", name:"Spretigt", tall:true, back:"", front:'<path d="M30,34L27,18L36,21L37,7L46,15L53,4L58,15L68,8L66,21L75,19L70,34C64,22 56,19 50,22C42,19 34,24 30,34Z"/>'},
  // tall = sticker upp så mycket att den läggs platt under en hatt.
  {id:"buzz", name:"Snaggat", back:"", front:'<path d="M30,32C30,10 70,10 70,32C66,22 58,19 50,19C42,19 34,22 30,32Z" fill-opacity=".55"/>'},
  {id:"side", name:"Sidbena", back:"", front:'<path d="M29,36C26,8 74,6 71,36C68,26 64,22 62,20C54,30 40,30 32,28Z"/>'},
  {id:"fringe", name:"Lugg", back:"", front:FRINGE},
  {id:"bob", name:"Page", back:'<path d="M28,30C28,6 72,6 72,30L75,52H60V40H40V52H25Z"/>', front:FRINGE},
  {id:"wavy", name:"Vågigt", back:'<path d="M29,30C26,4 74,4 71,30Q80,38 72,46Q80,56 70,66Q64,60 60,64V40H40V64Q36,60 30,66Q20,56 28,46Q20,38 29,30Z"/>', front:SHORT_HAIR},
  {id:"verylong", name:"Jättelångt", back:'<path d="M28,34C26,4 74,4 72,34L80,100Q50,112 20,100Z"/>', front:SHORT_HAIR},
  {id:"tails", name:"Två tofsar", back:'<path d="M32,24C10,24 14,52 22,60C22,48 26,40 34,36ZM68,24C90,24 86,52 78,60C78,48 74,40 66,36Z"/>', front:SHORT_HAIR + '<circle cx="32" cy="24" r="3.5" fill="#ff4081"/><circle cx="68" cy="24" r="3.5" fill="#ff4081"/>'},
  {id:"braids", name:"Flätor", back:'<circle cx="29" cy="40" r="5"/><circle cx="29" cy="47" r="5"/><circle cx="29" cy="54" r="5"/><circle cx="29" cy="61" r="5"/><circle cx="71" cy="40" r="5"/><circle cx="71" cy="47" r="5"/><circle cx="71" cy="54" r="5"/><circle cx="71" cy="61" r="5"/><circle cx="29" cy="66" r="3.5" fill="#ff4081"/><circle cx="71" cy="66" r="3.5" fill="#ff4081"/>', front:SHORT_HAIR},
  {id:"dreads", name:"Dreads", back:'<path d="M34,22L24,58M38,20L30,64M62,20L70,64M66,22L76,58M31,28L20,48M69,28L80,48" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none"/>', front:SHORT_HAIR},
  {id:"bun", name:"Knut", tall:true, back:"", front:'<circle cx="50" cy="11" r="9"/>' + SHORT_HAIR},
  {id:"buns", name:"Två knutar", tall:true, back:"", front:'<circle cx="33" cy="17" r="8"/><circle cx="67" cy="17" r="8"/>' + SHORT_HAIR},
  {id:"afro", name:"Afro", tall:true, back:'<circle cx="50" cy="28" r="29"/>', front:'<path d="M30,34C28,8 72,8 70,34C64,22 36,22 30,34Z"/>'},
  {id:"mohawk", name:"Tuppkam", tall:true, back:"", front:'<path d="M30,32C30,10 70,10 70,32C66,22 58,19 50,19C42,19 34,22 30,32Z" fill-opacity=".35"/><path d="M44,22L40,4L48,9L50,-2L54,9L62,4L56,22Z"/>'},
  {id:"quiff", name:"Tupé", tall:true, back:"", front:'<path d="M30,34C24,14 38,2 54,6C66,0 78,8 70,16C72,22 71,28 70,34C66,20 40,18 30,34Z"/>'},
  {id:"bald", name:"Inget hår", back:"", front:""}
];

// Det här sparas tillsammans med gården.
// place = vilken hage figuren går i.
const avatar = {skin: "#ffd9b3", hair: HAIRS[0], eyes: EYES[0], style: "short", owned: [], wearing: {}, place: "farm"};

const isColor = c => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c);
// Hud och hår kan också vara "rainbow": då rullar regnbågens färger sakta över figuren i vågor.
const WAVE_COLORS = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#8e24aa", "#e53935"];
let waveCount = 0;

// Ger det en form ska målas med: antingen en vanlig färg eller en våg. defs ska
// ligga i samma <svg>. Varje våg får ett eget id, för figuren ritas på flera ställen.
// begin förskjuter vågen i sekunder.
function paint(color, begin = 0) {
  if (color !== "rainbow") return {value: color, defs: ""};
  const id = "wave" + ++waveCount;
  const stops = WAVE_COLORS.map((c, i) => `<stop offset="${i / (WAVE_COLORS.length - 1)}" stop-color="${c}"/>`).join("");
  // Färgerna upprepas, så att flytta ett helt varv (30, 90) ser ut att aldrig ta slut.
  return {value: `url(#${id})`, defs: `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="30" y2="90" spreadMethod="repeat">${stops}
    <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="30 90" dur="8s" begin="${begin}s" repeatCount="indefinite"/></linearGradient>`};
}

// Ger kläderna djup: ljuset kommer uppifrån vänster, nederkanterna blir mörkare
// och varje sak kastar en liten skugga på det som ligger under. Precis som med
// vågorna får varje <svg> ett eget id.
function shading() {
  const id = "shade" + ++waveCount;
  const defs = `<filter id="${id}" filterUnits="userSpaceOnUse" x="-20" y="-30" width="140" height="200" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="soft"/>
    <feOffset in="soft" dx="-1.8" dy="-2.2" result="up"/>
    <feComposite in="SourceAlpha" in2="up" operator="out" result="edge"/>
    <feColorMatrix in="edge" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .45 0" result="dark"/>
    <feSpecularLighting in="soft" surfaceScale="3" specularConstant=".2" specularExponent="12" lighting-color="#fff" result="shine">
      <feDistantLight azimuth="235" elevation="45"/>
    </feSpecularLighting>
    <feComposite in="shine" in2="SourceAlpha" operator="in" result="light"/>
    <feOffset in="soft" dx=".3" dy=".8" result="down"/>
    <feColorMatrix in="down" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .18 0" result="shadow"/>
    <feMerge result="cloth"><feMergeNode in="SourceGraphic"/><feMergeNode in="dark"/></feMerge>
    <feComposite in="light" in2="cloth" operator="arithmetic" k2="1" k3="1" result="lit"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="lit"/></feMerge>
  </filter>`;
  return {defs, wrap: svg => svg ? `<g filter="url(#${id})">${svg}</g>` : ""};
}

// Håret har ibland streck med färgen currentColor (dreads), de ska få samma färg.
const hairShape = (shape, color) => shape.replaceAll("currentColor", color);

// Läser in en sparad figur. Okända saker och konstiga värden hoppas över.
function restoreAvatar(saved) {
  if (!saved) return;
  if (["farm", "space", "aquarium"].includes(saved.place)) avatar.place = saved.place;
  // Hud och hår kan komma från färghjulet, så alla färger på formen #rrggbb går bra.
  if (isColor(saved.skin) || saved.skin === "rainbow") avatar.skin = saved.skin;
  if (isColor(saved.hair) || saved.hair === "rainbow") avatar.hair = saved.hair;
  if (EYES.includes(saved.eyes)) avatar.eyes = saved.eyes;
  if (HAIR_STYLES.some(s => s.id === saved.style)) avatar.style = saved.style;
  avatar.owned = WEAR.map(w => w.id).filter(id => Array.isArray(saved.owned) && saved.owned.includes(id));
  for (const w of WEAR) {
    if (saved.wearing?.[w.slot] === w.id && avatar.owned.includes(w.id)) avatar.wearing[w.slot] = w.id;
  }
  drawAvatar();
  markChoices();
}

function avatarSvg() {
  const {skin, hair, eyes} = avatar;
  const style = HAIR_STYLES.find(s => s.id === avatar.style);
  // Höga frisyrer sticker ut genom hattar, så under en hatt ligger håret platt.
  const hat = WEAR.find(w => w.id === avatar.wearing.hat);
  const front = style.tall && hat && !hat.open ? SHORT_HAIR : style.front;
  const back = WEAR.find(w => w.id === avatar.wearing.back)?.svg || "";
  // Håret ligger en halv våg före, så att det syns även när huden också är en regnbåge.
  const sk = paint(skin), hr = paint(hair, -4);
  const eye = x => `<circle cx="${x}" cy="34" r="3.5" fill="${eyes}"/><circle cx="${x}" cy="34" r="1.5" fill="#111"/><circle cx="${x + 1}" cy="33" r=".9" fill="#fff"/>`;
  const sh = shading();
  const worn = WEAR_SLOTS.map(slot => {
    const item = WEAR.find(w => w.id === avatar.wearing[slot]);
    return item ? sh.wrap(item.svg) : "";
  }).join("");
  // Har man en överdel byts linnet mot bar hud, så att inget vitt sticker fram.
  const top = WEAR.find(w => w.id === avatar.wearing.top);
  const torso = top
    ? `<path d="M41,55Q50,59 59,55Q66,57 66,66V96H34V66Q34,57 41,55Z" fill="${sk.value}"/>`
    : `<rect x="34" y="56" width="32" height="40" rx="6" fill="#fafafa" stroke="#cfd8dc"/>`;
  const shorts = avatar.wearing.legs || top?.covers ? "" : `<path d="M34,90H66L64,108H52L50,100L48,108H36Z" fill="#90a4ae"/>`;
  // Händerna ritas sist, så att armarna kommer ut ur ärmarna. Håller man i något
  // ligger handen ovanpå saken, så att det ser ut som ett riktigt grepp.
  const held = WEAR.find(w => w.id === avatar.wearing.hand);
  const grip = held ? (held.left ? 22 : 78) : null;
  const hands = [22, 78].map(x => `<circle cx="${x}" cy="91" r="4.8" fill="${top?.gloves || sk.value}"/>`
    + (x === grip ? `<path d="M${x - 3},89.5H${x + 2}M${x - 3},92H${x + 2}" stroke="rgba(0,0,0,.25)" stroke-width=".8" stroke-linecap="round"/>` : "")).join("");
  return `<svg viewBox="0 0 100 150" role="img" aria-label="Min figur">
    <defs>${sk.defs}${hr.defs}${sh.defs}</defs>
    <ellipse cx="50" cy="143" rx="28" ry="5" fill="rgba(0,0,0,.15)"/>
    ${sh.wrap(back)}
    <g fill="${hr.value}">${hairShape(style.back, hr.value)}</g>
    <path d="M42,96V138M58,96V138" stroke="${sk.value}" stroke-width="10" stroke-linecap="round"/>
    <path d="M36,64L22,91M64,64L78,91" stroke="${sk.value}" stroke-width="8" stroke-linecap="round"/>
    ${torso}
    ${shorts}
    <rect x="45" y="49" width="10" height="9" fill="${sk.value}"/>
    <path d="M45,54Q50,57 55,54" stroke="rgba(0,0,0,.15)" stroke-width="2" fill="none"/>
    <circle cx="50" cy="34" r="20" fill="${sk.value}"/>
    <g fill="${hr.value}">${hairShape(front, hr.value)}</g>
    ${eye(42)}${eye(58)}
    <path d="M43,43Q50,49 57,43" stroke="#8d3b2f" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${worn}
    ${hands}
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

// Knapparna för utseendet. Den valda knappen får en markering.
const choiceButtons = [];
function addChoice(boxId, key, value, label) {
  const b = document.createElement("button");
  b.setAttribute("aria-label", label);
  b.onclick = () => { avatar[key] = value; openPicker(); drawAvatar(); markChoices(); saveGame(); };
  document.getElementById(boxId).appendChild(b);
  choiceButtons.push({b, key, value});
  return b;
}
function markChoices() {
  for (const {b, key, value} of choiceButtons) b.setAttribute("aria-pressed", avatar[key] === value);
  drawStyleButtons();
  // Regnbågsknappen markeras när färgen kommer från färghjulet.
  for (const {b, key, colors} of wheelButtons) b.setAttribute("aria-pressed", !colors.includes(avatar[key]) && avatar[key] !== "rainbow");
}

// Varje frisyrknapp visar ett huvud med den frisyren, i din hud- och hårfärg.
function drawStyleButtons() {
  const {skin, hair} = avatar;
  for (const {b, key, value} of choiceButtons) {
    if (key !== "style") continue;
    const style = HAIR_STYLES.find(s => s.id === value);
    const sk = paint(skin), hr = paint(hair, -4);
    b.innerHTML = `<svg viewBox="14 -4 72 72"><defs>${sk.defs}${hr.defs}</defs><g fill="${hr.value}">${hairShape(style.back, hr.value)}</g>
      <circle cx="50" cy="34" r="20" fill="${sk.value}"/><g fill="${hr.value}">${hairShape(style.front, hr.value)}</g>
      <circle cx="42" cy="34" r="2.5" fill="#111"/><circle cx="58" cy="34" r="2.5" fill="#111"/>
      <path d="M43,43Q50,49 57,43" stroke="#8d3b2f" stroke-width="2" fill="none"/></svg>`;
  }
}

// ---- Färghjulet ----
// Vinkeln i hjulet är kulören, avståndet från mitten är hur stark färgen är
// och reglaget under är hur ljus den är (HSV).
const wheelButtons = [];
const picker = {key: null, h: 0, s: 0, v: 1};

function hsvToHex(h, s, v) {
  const f = n => {
    const k = (n + h / 60) % 6;
    const c = v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return "#" + f(5) + f(3) + f(1);
}

function hexToHsv(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const v = Math.max(r, g, b), d = v - Math.min(r, g, b);
  let h = 0;
  if (d) h = v === r ? (g - b) / d : v === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return {h: (h * 60 + 360) % 360, s: v ? d / v : 0, v};
}

// Ritar pricken på hjulet och mörklägger hjulet lika mycket som färgen.
function showPicker() {
  const a = picker.h * Math.PI / 180;
  const mark = document.getElementById("wheel-mark");
  mark.style.left = 50 + Math.sin(a) * picker.s * 50 + "%";
  mark.style.top = 50 - Math.cos(a) * picker.s * 50 + "%";
  mark.style.background = hsvToHex(picker.h, picker.s, picker.v);
  document.getElementById("wheel-shade").style.opacity = (1 - picker.v) / 2;   // bara halvvägs, så att färgerna syns
  document.getElementById("wheel-light").value = Math.round(picker.v * 100);
}

function pickColor() {
  avatar[picker.key] = hsvToHex(picker.h, picker.s, picker.v);
  drawAvatar();
  markChoices();
  showPicker();
}

// Öppnar hjulet för hud eller hår. Utan key, eller en gång till på samma knapp, stängs det.
// Medan hjulet är framme göms knapparna och affären, så att allt får plats.
function openPicker(key) {
  picker.key = key && key !== picker.key ? key : null;
  document.getElementById("color-picker").style.display = picker.key ? "flex" : "none";
  for (const id of ["avatar-choices", "avatar-shop"]) document.getElementById(id).style.display = picker.key ? "none" : "";
  if (!picker.key) return;
  // Är det en regnbåge just nu börjar hjulet på rött.
  const color = isColor(avatar[picker.key]) ? avatar[picker.key] : "#ff0000";
  Object.assign(picker, hexToHsv(color), {first: true});
  document.getElementById("picker-title").textContent = picker.key === "skin" ? "Hudfärg" : "Hårfärg";
  showPicker();
}

function buildPicker() {
  const wheel = document.getElementById("color-wheel");
  const move = e => {
    const r = wheel.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
    picker.h = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
    picker.s = Math.min(1, Math.hypot(x, y));
    // Var färgen mörk blir första trycket ljust, så att man ser vad man valde.
    // Sedan kan man göra den mörkare med reglaget.
    if (picker.first && picker.v < .7) picker.v = 1;
    picker.first = false;
    pickColor();
  };
  wheel.addEventListener("pointerdown", e => { wheel.setPointerCapture(e.pointerId); move(e); });
  wheel.addEventListener("pointermove", e => { if (wheel.hasPointerCapture(e.pointerId)) move(e); });
  wheel.addEventListener("pointerup", () => saveGame());
  wheel.addEventListener("pointercancel", () => saveGame());
  const light = document.getElementById("wheel-light");
  light.addEventListener("input", () => { picker.v = light.value / 100; pickColor(); });
  light.addEventListener("change", () => saveGame());
}

const wearButtons = [];
function buildAvatar() {
  for (const [boxId, colors, key, label] of [["avatar-skins", SKINS, "skin", "Hudfärg"],
      ["avatar-hairs", HAIRS, "hair", "Hårfärg"], ["avatar-eyes", EYES, "eyes", "Ögonfärg"]]) {
    colors.forEach((color, i) => {
      const b = addChoice(boxId, key, color, `${label} ${i + 1}`);
      b.className = "color-dot";
      b.style.background = color;
    });
    if (key === "eyes") continue;
    const wheel = document.createElement("button");
    wheel.className = "color-dot rainbow";
    wheel.setAttribute("aria-label", `${label}: färghjul`);
    wheel.onclick = () => openPicker(key);
    document.getElementById(boxId).appendChild(wheel);
    wheelButtons.push({b: wheel, key, colors});
    addChoice(boxId, key, "rainbow", `${label}: regnbågsvågor`).className = "color-dot waves";
  }
  buildPicker();
  for (const style of HAIR_STYLES) {
    const b = addChoice("avatar-styles", "style", style.id, style.name);
    b.className = "style-btn";
    b.title = style.name;
  }
  markChoices();
  const shop = document.getElementById("avatar-shop");
  for (const item of WEAR) {
    const card = document.createElement("div");
    card.className = "card";
    const sh = shading();
    card.innerHTML = `<div class="art"><svg viewBox="${item.view}"><defs>${sh.defs}</defs>${sh.wrap(item.svg)}</svg></div><strong>${item.name}</strong><br><br><button class="btn"></button>`;
    const btn = card.querySelector("button");
    btn.onclick = () => useWear(item);
    shop.appendChild(card);
    wearButtons.push({item, btn});
  }
  drawAvatar();
}

// Tar fram eller tar bort menyn, så att figuren inte tar plats på sidan.
function toggleAvatar(open) {
  openPicker();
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
