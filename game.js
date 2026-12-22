const svgs = {
  hen:`<svg viewBox="0 0 100 80"><ellipse cx="52" cy="73" rx="18" ry="4" fill="rgba(0,0,0,.2)"/><path d="M46,56L43,72M56,56L58,72" stroke="#e68a00" stroke-width="2.5"/><path d="M68,42Q85,26 83,39Q88,36 81,46Z" fill="#6d4c41"/><path d="M27,40C27,26 42,24 52,32C64,32 74,38 72,49C69,58 46,60 34,53Z" fill="#a1662f"/><path d="M28,38C24,30 27,20 35,20C42,20 44,28 43,35Z" fill="#b8773b"/><path d="M29,21C29,15 33,15 34,19C36,14 40,15 39,20Z" fill="#c62828"/><polygon points="26,28 17,31 26,33" fill="#f57c00"/><circle cx="31" cy="26" r="2" fill="#111"/></svg>`,
  rabbit:`<svg viewBox="0 0 100 80"><ellipse cx="50" cy="73" rx="20" ry="4" fill="rgba(0,0,0,.2)"/><circle cx="72" cy="54" r="6" fill="#fff"/><ellipse cx="54" cy="52" rx="18" ry="15" fill="#bcaaa4"/><ellipse cx="34" cy="44" rx="11" ry="10" fill="#bcaaa4"/><ellipse cx="39" cy="24" rx="3.5" ry="13" transform="rotate(10 39 24)" fill="#bcaaa4"/><ellipse cx="45" cy="25" rx="3.5" ry="13" transform="rotate(22 45 25)" fill="#a1887f"/><circle cx="24" cy="45" r="2" fill="#f48fb1"/><circle cx="30" cy="41" r="2" fill="#111"/></svg>`,
  duck:`<svg viewBox="0 0 100 80"><ellipse cx="52" cy="73" rx="19" ry="4" fill="rgba(0,0,0,.2)"/><path d="M47,57L45,71M56,57L58,71" stroke="#ff8f00" stroke-width="2.5"/><path d="M32,46C32,37 46,37 56,41C68,41 79,44 82,42C78,52 67,58 50,58Z" fill="#8d6e63"/><path d="M33,44C31,34 32,25 36,24" stroke="#f5f5f5" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="35" cy="23" r="8.5" fill="#1b5e20"/><path d="M27,23L15,25C14,27 16,29 27,28Z" fill="#ffb300"/><circle cx="33" cy="21" r="1.8" fill="#111"/></svg>`,
  pig:`<svg viewBox="0 0 110 80"><ellipse cx="56" cy="73" rx="30" ry="5" fill="rgba(0,0,0,.2)"/><path d="M84,41Q94,35 90,42Q87,46 93,46" stroke="#d88c8c" stroke-width="2.5" fill="none"/><rect x="33" y="54" width="7" height="17" rx="3" fill="#d48383"/><rect x="70" y="54" width="7" height="17" rx="3" fill="#d48383"/><ellipse cx="56" cy="44" rx="30" ry="18" fill="#f2a6a6"/><rect x="27" y="56" width="7" height="17" rx="3" fill="#e89898"/><rect x="64" y="56" width="7" height="17" rx="3" fill="#e89898"/><ellipse cx="26" cy="40" rx="14" ry="12" fill="#f2a6a6"/><ellipse cx="13" cy="43" rx="4.5" ry="6" fill="#e08989"/><circle cx="22" cy="36" r="2" fill="#111"/></svg>`,
  sheep:`<svg viewBox="0 0 110 80"><ellipse cx="56" cy="74" rx="28" ry="4.5" fill="rgba(0,0,0,.2)"/><rect x="37" y="55" width="5.5" height="17" rx="2.5" fill="#2b2b2b"/><rect x="71" y="55" width="5.5" height="17" rx="2.5" fill="#2b2b2b"/><path d="M32,45C24,42 25,30 35,28C39,20 52,19 58,24C67,19 80,23 82,32C90,36 89,49 80,53C76,60 62,61 55,57Z" fill="#f5f2eb" stroke="#dcd6c8" stroke-width="1.5"/><ellipse cx="23" cy="39" rx="10" ry="8" fill="#383838"/><circle cx="20" cy="37" r="1.8" fill="#fff"/></svg>`,
  cow:`<svg viewBox="0 0 125 85"><ellipse cx="64" cy="79" rx="35" ry="5" fill="rgba(0,0,0,.2)"/><rect x="41" y="57" width="6.5" height="20" rx="2.5" fill="#d7d2c8"/><rect x="83" y="57" width="6.5" height="20" rx="2.5" fill="#d7d2c8"/><path d="M33,35C33,27 48,27 65,28C83,28 97,29 98,41C99,54 88,59 66,59C44,59 32,54 33,35Z" fill="#faf8f5"/><path d="M51,28C58,28 63,36 58,42C52,46 46,38 51,28Z" fill="#3e2723"/><path d="M76,34C84,33 90,41 85,48C79,51 72,43 76,34Z" fill="#3e2723"/><path d="M22,26C24,20 35,20 38,28L37,43C35,48 20,48 18,41Z" fill="#faf8f5"/><ellipse cx="25" cy="43" rx="8" ry="5.5" fill="#f2b5b5"/><circle cx="23" cy="31" r="2" fill="#111"/></svg>`,
  horse:`<svg viewBox="0 0 125 90"><ellipse cx="66" cy="84" rx="32" ry="5" fill="rgba(0,0,0,.2)"/><path d="M96,38Q111,44 106,70Q102,62 99,67Z" fill="#2c1810"/><rect x="46" y="56" width="5.5" height="26" rx="2.5" fill="#5d331a"/><rect x="83" y="56" width="5.5" height="26" rx="2.5" fill="#5d331a"/><ellipse cx="68" cy="46" rx="27" ry="15" fill="#794422"/><path d="M47,46L35,22L46,20L58,42Z" fill="#794422"/><path d="M35,19L17,32C15,35 18,39 22,38L39,30Z" fill="#794422"/><polygon points="36,19 39,11 42,19" fill="#5d331a"/><circle cx="29" cy="24" r="2" fill="#111"/></svg>`,
  unicorn:`<svg viewBox="0 0 125 92"><ellipse cx="66" cy="86" rx="32" ry="5" fill="rgba(0,0,0,.2)"/><path d="M96,40Q113,46 107,72Q103,64 100,69Z" fill="#ce93d8"/><rect x="46" y="58" width="5.5" height="26" rx="2.5" fill="#e6e6fa"/><rect x="83" y="58" width="5.5" height="26" rx="2.5" fill="#e6e6fa"/><ellipse cx="68" cy="48" rx="27" ry="15" fill="#fff"/><path d="M47,48L35,24L46,22L58,44Z" fill="#fff"/><path d="M35,21L17,34C15,37 18,41 22,40L39,32Z" fill="#fff"/><polygon points="31,22 16,6 35,19" fill="#ffd54f"/><circle cx="29" cy="26" r="2" fill="#311b92"/></svg>`,
  slime:`<svg viewBox="0 0 100 80"><ellipse cx="50" cy="72" rx="26" ry="5" fill="rgba(118,255,3,.25)"/><path d="M22,64C22,34 34,20 50,20C66,20 78,34 78,64C78,70 22,70 22,64Z" fill="#76ff03"/><path d="M35,24L29,11M65,24L71,11" stroke="#76ff03" stroke-width="3" stroke-linecap="round"/><circle cx="29" cy="11" r="4" fill="#b2ff59"/><circle cx="71" cy="11" r="4" fill="#b2ff59"/><circle cx="40" cy="43" r="6" fill="#fff"/><circle cx="60" cy="43" r="6" fill="#fff"/><circle cx="39" cy="43" r="3" fill="#111"/><circle cx="59" cy="43" r="3" fill="#111"/><path d="M44,54Q50,59 56,54" stroke="#1b5e20" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  cyclops:`<svg viewBox="0 0 100 85"><ellipse cx="50" cy="78" rx="22" ry="4.5" fill="rgba(0,229,255,.25)"/><rect x="38" y="56" width="6" height="20" rx="3" fill="#00b0ff"/><rect x="56" y="56" width="6" height="20" rx="3" fill="#00b0ff"/><ellipse cx="50" cy="42" rx="22" ry="20" fill="#00e5ff"/><path d="M28,42L16,35M72,42L84,35" stroke="#00b0ff" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="36" r="10" fill="#fff"/><circle cx="49" cy="36" r="5" fill="#d500f9"/><circle cx="48" cy="36" r="2.5" fill="#111"/><path d="M42,52Q50,56 58,52" stroke="#006064" stroke-width="2.5" fill="none"/></svg>`,
  spacedog:`<svg viewBox="0 0 115 85"><ellipse cx="58" cy="78" rx="28" ry="4.5" fill="rgba(255,64,129,.25)"/><rect x="38" y="56" width="6" height="20" rx="2.5" fill="#ec407a"/><rect x="70" y="56" width="6" height="20" rx="2.5" fill="#ec407a"/><ellipse cx="58" cy="46" rx="25" ry="14" fill="#f48fb1"/><ellipse cx="30" cy="38" rx="12" ry="11" fill="#f48fb1"/><circle cx="30" cy="38" r="16" fill="rgba(128,222,234,.35)" stroke="#80deea" stroke-width="2"/><polygon points="24,28 20,16 30,25" fill="#d81b60"/><polygon points="34,28 38,16 40,26" fill="#d81b60"/><circle cx="25" cy="36" r="2.2" fill="#111"/><ellipse cx="19" cy="40" rx="2.5" ry="2" fill="#880e4f"/></svg>`,
  octopus:`<svg viewBox="0 0 120 92"><ellipse cx="60" cy="85" rx="32" ry="5" fill="rgba(213,0,249,.3)"/><path d="M35,54Q18,66 24,78Q30,82 36,70" stroke="#aa00ff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M46,56Q38,72 44,82Q50,82 52,68" stroke="#d500f9" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M64,56Q66,72 72,82Q78,80 74,66" stroke="#d500f9" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M78,54Q96,66 90,78Q84,82 78,70" stroke="#aa00ff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M32,48C28,20 44,8 60,8C76,8 92,20 88,48C86,58 34,58 32,48Z" fill="#e040fb"/><circle cx="45" cy="22" r="3.5" fill="#ffea00" opacity=".8"/><circle cx="72" cy="18" r="4" fill="#ffea00" opacity=".8"/><circle cx="78" cy="31" r="2.5" fill="#ffea00" opacity=".8"/><ellipse cx="47" cy="43" rx="5.5" ry="7" fill="#fff"/><ellipse cx="67" cy="43" rx="5.5" ry="7" fill="#fff"/><circle cx="46" cy="43" r="3" fill="#111"/><circle cx="66" cy="43" r="3" fill="#111"/><path d="M53,51Q60,55 67,51" stroke="#4a148c" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  ufo:`<svg viewBox="0 0 120 85"><ellipse cx="60" cy="78" rx="30" ry="5" fill="rgba(255,234,0,.25)"/><polygon points="48,48 72,48 84,76 36,76" fill="rgba(255,234,0,.22)"/><path d="M42,34C42,16 78,16 78,34Z" fill="#80deea" opacity=".8"/><circle cx="60" cy="27" r="6" fill="#76ff03"/><circle cx="58" cy="26" r="1.5" fill="#111"/><ellipse cx="60" cy="38" rx="38" ry="11" fill="#78909c"/><ellipse cx="60" cy="36" rx="34" ry="8" fill="#b0bec5"/><circle cx="34" cy="39" r="3" fill="#ffea00"/><circle cx="51" cy="41" r="3" fill="#ff4081"/><circle cx="69" cy="41" r="3" fill="#00e5ff"/><circle cx="86" cy="39" r="3" fill="#76ff03"/></svg>`,
  robot:`<svg viewBox="0 0 100 90"><ellipse cx="50" cy="83" rx="24" ry="4.5" fill="rgba(0,229,255,.35)"/><line x1="50" y1="6" x2="50" y2="18" stroke="#90a4ae" stroke-width="3"/><circle cx="50" cy="5" r="4" fill="#ff1744"/><rect x="36" y="64" width="8" height="17" rx="3" fill="#607d8b"/><rect x="56" y="64" width="8" height="17" rx="3" fill="#607d8b"/><rect x="28" y="38" width="44" height="28" rx="6" fill="#78909c" stroke="#37474f" stroke-width="2"/><rect x="36" y="45" width="28" height="12" rx="3" fill="#263238"/><circle cx="43" cy="51" r="3" fill="#00e5ff"/><circle cx="50" cy="51" r="3" fill="#76ff03"/><circle cx="57" cy="51" r="3" fill="#ffea00"/><rect x="17" y="41" width="9" height="18" rx="4" fill="#90a4ae"/><rect x="74" y="41" width="9" height="18" rx="4" fill="#90a4ae"/><rect x="30" y="16" width="40" height="21" rx="6" fill="#b0bec5" stroke="#37474f" stroke-width="2"/><circle cx="41" cy="25" r="4" fill="#00e5ff"/><circle cx="59" cy="25" r="4" fill="#00e5ff"/><rect x="40" y="31" width="20" height="3" rx="1.5" fill="#263238"/></svg>`,
  watersnail:`<svg viewBox="0 0 120 90"><path d="M12,76C12,66 20,60 30,62L100,66C110,67 112,78 100,79L22,79C15,79 12,78 12,76Z" fill="#9575cd"/><path d="M12,76C8,60 16,48 25,50C32,52 34,62 33,70Z" fill="#9575cd"/><path d="M18,52L13,36M27,50L30,33" stroke="#9575cd" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="13" cy="34" r="4.5" fill="#fff"/><circle cx="30" cy="31" r="4.5" fill="#fff"/><circle cx="12" cy="34" r="2.2" fill="#111"/><circle cx="29" cy="31" r="2.2" fill="#111"/><path d="M17,64Q21,67 25,64" stroke="#4527a0" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="70" cy="50" r="28" fill="#ffb74d"/><path d="M72.0,50.0 L72.1,50.2 L72.2,50.5 L72.2,50.8 L72.2,51.1 L72.2,51.4 L72.1,51.7 L72.0,52.0 L71.8,52.3 L71.6,52.6 L71.4,52.8 L71.1,53.1 L70.8,53.3 L70.4,53.5 L70.0,53.6 L69.6,53.7 L69.2,53.8 L68.7,53.8 L68.3,53.7 L67.8,53.6 L67.3,53.4 L66.9,53.2 L66.5,52.9 L66.1,52.5 L65.7,52.1 L65.4,51.7 L65.1,51.2 L64.9,50.6 L64.7,50.1 L64.6,49.5 L64.6,48.9 L64.7,48.2 L64.8,47.6 L65.0,47.0 L65.3,46.4 L65.6,45.8 L66.0,45.2 L66.5,44.7 L67.1,44.3 L67.7,43.9 L68.4,43.5 L69.1,43.3 L69.9,43.1 L70.6,43.0 L71.4,43.0 L72.2,43.1 L73.0,43.3 L73.8,43.6 L74.6,43.9 L75.3,44.4 L76.0,45.0 L76.6,45.6 L77.2,46.3 L77.6,47.1 L78.0,47.9 L78.3,48.8 L78.5,49.8 L78.6,50.7 L78.6,51.7 L78.5,52.7 L78.2,53.7 L77.9,54.6 L77.4,55.5 L76.8,56.4 L76.1,57.2 L75.4,57.9 L74.5,58.6 L73.5,59.2 L72.5,59.6 L71.5,59.9 L70.4,60.2 L69.2,60.3 L68.1,60.2 L66.9,60.0 L65.7,59.7 L64.6,59.3 L63.6,58.7 L62.5,58.1 L61.6,57.3 L60.7,56.3 L60.0,55.3 L59.4,54.2 L58.8,53.0 L58.5,51.8 L58.2,50.5 L58.1,49.2 L58.2,47.8 L58.4,46.5 L58.7,45.2 L59.2,43.9 L59.9,42.7 L60.7,41.5 L61.6,40.4 L62.7,39.4 L63.8,38.6 L65.1,37.9 L66.5,37.3 L67.9,36.9 L69.3,36.6 L70.9,36.5 L72.4,36.5 L73.9,36.8 L75.4,37.2 L76.8,37.8 L78.2,38.5 L79.5,39.4 L80.7,40.5 L81.8,41.7 L82.8,43.0 L83.6,44.4 L84.3,45.9 L84.7,47.5 L85.0,49.2 L85.2,50.8 L85.1,52.6 L84.8,54.2 L84.4,55.9 L83.7,57.5 L82.9,59.1 L81.9,60.5 L80.7,61.9 L79.4,63.1 L77.9,64.2 L76.3,65.1 L74.6,65.8 L72.9,66.3 L71.0,66.7 L69.2,66.8 L67.3,66.7 L65.4,66.4 L63.6,65.9 L61.8,65.2 L60.1,64.3 L58.5,63.2 L57.0,61.9 L55.6,60.4 L54.5,58.8 L53.5,57.1 L52.7,55.2 L52.1,53.3 L51.7,51.3 L51.6,49.2 L51.7,47.2 L52.0,45.1 L52.5,43.1 L53.3,41.1 L54.3,39.2 L55.5,37.5 L56.9,35.9 L58.5,34.4 L60.3,33.1 L62.1,32.0 L64.2,31.1 L66.3,30.5 L68.5,30.1 L70.7,29.9 L73.0,30.0 L75.2,30.4 L77.4,30.9 L79.5,31.8 L81.6,32.9 L83.5,34.2 L85.2,35.7 L86.8,37.4 L88.2,39.3 L89.4,41.4 L90.4,43.5 L91.1,45.8 L91.5,48.2 L91.7,50.6 L91.6,53.0 L91.3,55.5 L90.6,57.8 L89.7,60.1 L88.6,62.3 L87.2,64.4 L85.5,66.3 L83.7,68.0 L81.7,69.6 L79.5,70.8 L77.1,71.9" fill="none" stroke="#e65100" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  crab:`<svg viewBox="0 0 120 90"><path d="M30,60L12,70M32,66L16,80M38,70L28,84M90,60L108,70M88,66L104,80M82,70L92,84" stroke="#c62828" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M34,48Q22,40 24,28M86,48Q98,40 96,28" stroke="#e53935" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M24,28C12,26 10,12 20,10C20,18 26,18 28,12C34,20 32,28 24,28Z" fill="#ef5350"/><path d="M96,28C108,26 110,12 100,10C100,18 94,18 92,12C86,20 88,28 96,28Z" fill="#ef5350"/><ellipse cx="60" cy="58" rx="32" ry="22" fill="#ef5350"/><ellipse cx="60" cy="52" rx="24" ry="11" fill="#ff8a80" opacity=".5"/><path d="M48,40L46,28M72,40L74,28" stroke="#e53935" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="26" r="6" fill="#fff"/><circle cx="74" cy="26" r="6" fill="#fff"/><circle cx="46" cy="27" r="3" fill="#111"/><circle cx="74" cy="27" r="3" fill="#111"/><path d="M52,62Q60,68 68,62" stroke="#7f0000" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  eel:`<svg viewBox="0 0 120 90"><path d="M10,62C26,28 42,84 60,54S92,26 104,44" stroke="#5d7a2e" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M10,62C26,28 42,84 60,54S92,26 104,44" stroke="#d4e157" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(0,5)"/><path d="M10,62C26,28 42,84 60,54S92,26 104,44" stroke="#9ccc65" stroke-width="2.5" fill="none" stroke-dasharray="5 4" transform="translate(0,-8)"/><circle cx="106" cy="41" r="4" fill="#fff"/><circle cx="107" cy="41" r="2" fill="#111"/><path d="M108,50Q112,50 114,47" stroke="#33481a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  seaoctopus:`<svg viewBox="0 0 120 92"><ellipse cx="60" cy="85" rx="32" ry="5" fill="rgba(0,0,0,.0)"/><path d="M35,54Q18,66 24,78Q30,82 36,70" stroke="#d84315" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M46,56Q38,72 44,82Q50,82 52,68" stroke="#e64a19" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M64,56Q66,72 72,82Q78,80 74,66" stroke="#e64a19" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M78,54Q96,66 90,78Q84,82 78,70" stroke="#d84315" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M32,48C28,20 44,8 60,8C76,8 92,20 88,48C86,58 34,58 32,48Z" fill="#ff7043"/><circle cx="45" cy="22" r="3.5" fill="#ffcc80" opacity=".8"/><circle cx="72" cy="18" r="4" fill="#ffcc80" opacity=".8"/><circle cx="78" cy="31" r="2.5" fill="#ffcc80" opacity=".8"/><ellipse cx="47" cy="43" rx="5.5" ry="7" fill="#fff"/><ellipse cx="67" cy="43" rx="5.5" ry="7" fill="#fff"/><circle cx="46" cy="43" r="3" fill="#111"/><circle cx="66" cy="43" r="3" fill="#111"/><path d="M53,51Q60,55 67,51" stroke="#8d2c0f" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
  seahorse:`<svg viewBox="0 0 120 90"><path d="M52,10L55,1L60,9L66,3L66,12Z" fill="#ff8f00"/><circle cx="56" cy="20" r="13" fill="#ffca28"/><path d="M46,15L26,19Q22,23 27,26L46,26Z" fill="#ffca28"/><path d="M54,32C74,38 76,54 64,64C56,71 60,77 68,76" stroke="#ffb300" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M68,76C75,76 76,68 70,68" stroke="#ffb300" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M62,44L72,44M64,54L73,54" stroke="#ff8f00" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="83" cy="46" rx="7" ry="12" fill="#ff8a65" transform="rotate(20 83 46)"/><circle cx="52" cy="17" r="3.8" fill="#fff"/><circle cx="51" cy="17" r="2" fill="#111"/></svg>`,
  hammerhead:`<svg viewBox="0 0 120 90"><path d="M32,50C50,34 84,36 104,50L114,34L116,66L104,56C84,66 52,66 32,56Z" fill="#78909c"/><path d="M34,56C54,64 86,64 102,57C86,68 52,68 34,56Z" fill="#cfd8dc"/><path d="M62,40L76,18L84,42Z" fill="#607d8b"/><path d="M60,60L52,74L72,62Z" fill="#607d8b"/><rect x="14" y="30" width="20" height="36" rx="10" fill="#78909c"/><circle cx="21" cy="33" r="4.5" fill="#fff"/><circle cx="21" cy="63" r="4.5" fill="#fff"/><circle cx="20" cy="33" r="2.2" fill="#111"/><circle cx="20" cy="63" r="2.2" fill="#111"/><path d="M36,52Q46,58 56,53" stroke="#37474f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  bluewhale:`<svg viewBox="0 0 120 90"><path d="M42,32Q38,16 30,12M42,32Q48,16 56,12" stroke="#81d4fa" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12,56C12,36 46,30 76,36C94,40 102,48 108,46L114,34L118,60L108,58C98,72 60,76 32,70C18,66 12,62 12,56Z" fill="#1e88e5"/><path d="M18,60C40,72 80,72 104,58C86,74 40,78 18,60Z" fill="#90caf9"/><path d="M108,46C112,38 116,34 118,30C115,44 115,52 118,64C113,60 110,54 108,50Z" fill="#1565c0"/><path d="M58,62C62,70 74,72 78,66Z" fill="#1565c0"/><circle cx="32" cy="52" r="3.5" fill="#fff"/><circle cx="31" cy="52" r="1.8" fill="#111"/><path d="M16,60Q26,64 36,62" stroke="#0d47a1" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
};

// Varje hage har sin egen valuta: djuren i hagen kostar den och ger den.
// Rymdhagen låses upp med mynt och akvariet med stjärntoken (unlockCurrency).
const CURRENCIES = {
  coins: {icon:"💰", name:"mynt"},
  stars: {icon:"⭐", name:"stjärntoken"},
  sand:  {icon:"🐚", name:"sand dollars"}
};
const wallet = {coins:0, stars:0, sand:0};
const fmt = n => n.toLocaleString('sv-SE');
let bannerTimeout = null;

// Takten i spelet: ett djur betalar tillbaka sitt pris på ungefär
// 10 sekunder * (pris / 10) ^ 0,4. Billiga djur betalar sig alltså snabbt och
// dyra djur långsamt, så att spelet inte är genomspelat på ett par minuter.
// Prova andra tal med:  python3 tools/balans.py
const farmAnimals = [
  {id:"hen",name:"Höna",cost:10,income:1,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:52},
  {id:"rabbit",name:"Kanin",cost:30,income:2,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:48},
  {id:"duck",name:"Anka",cost:75,income:3,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:52},
  {id:"pig",name:"Gris",cost:180,income:6,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:64},
  {id:"sheep",name:"Får",cost:420,income:9,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:68},
  {id:"cow",name:"Ko",cost:950,income:15,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:82},
  {id:"horse",name:"Häst",cost:2200,income:25,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:86},
  {id:"unicorn",name:"Enhörning",cost:5000,income:42,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:88}
];

const spaceAliens = [
  {id:"slime",name:"Rymdslem",cost:400,income:9,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:56},
  {id:"cyclops",name:"Cyklop-alien",cost:1200,income:18,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:64},
  {id:"spacedog",name:"Rymdhund",cost:3500,income:34,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:72},
  {id:"octopus",name:"Rymdbläckfisk",cost:10000,income:63,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:84},
  {id:"ufo",name:"Mini-UFO",cost:28000,income:117,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:88}
];

const aquaticAnimals = [
  {id:"watersnail",name:"Vattensnigel",cost:5000,income:42,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:56},
  {id:"crab",name:"Krabba",cost:12000,income:70,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:62},
  {id:"eel",name:"Ål",cost:30000,income:122,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:78},
  {id:"seaoctopus",name:"Bläckfisk",cost:75000,income:211,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:76},
  {id:"seahorse",name:"Sjöhäst",cost:180000,income:357,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:72},
  {id:"hammerhead",name:"Hammarhaj",cost:450000,income:619,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:92},
  {id:"bluewhale",name:"Blåval",cost:1100000,income:1059,count:0,bronzeCount:0,silverCount:0,goldCount:0,robotCount:0,size:104}
];

// En "hage" är en plats där djur bor. Allt som skiljer hagarna åt står här,
// så att koden slipper fråga "är det rymden?" på massor av ställen.
// Vill man ha en ny hage lägger man till en rad här.
// currency = vilken valuta djuren i hagen kostar och ger (se CURRENCIES).
// Rymdhagen och akvariet ger en startsumma när de låses upp (priset på det
// billigaste djuret), annars skulle man sitta fast utan valuta att köpa för.
const HABITATS = {
  farm: {
    id: "farm", name: "Gården", currency: "coins", jobsLabel: "🌾 Gården", jobClass: "job-btn", list: farmAnimals,
    pastureId: "farm-pasture", emptyId: "farm-empty", shopId: "farm-shop",
    unlocked: true,         // gården är alltid öppen
    clickValue: 1,          // mynt per klick på ett vanligt djur
    moveClass: "walking",   // animationen när djuren rör sig (se style.css)
    popIcon: "❤️",          // det som poppar upp vid klick
    cardClass: "card", buttonClass: "btn"
  },
  space: {
    id: "space", name: "Rymdhagen", currency: "stars", jobsLabel: "🚀 Rymden", jobClass: "job-btn space-job", list: spaceAliens,
    pastureId: "space-pasture", emptyId: "space-empty", shopId: "space-shop",
    unlocked: false, unlockCost: 1000, unlockCurrency: "coins",   // pris för att låsa upp hagen
    unlockBoxId: "space-unlock-box", sectionId: "space-section", shopWrapId: "space-shop-wrap", unlockBtnId: "unlock-space-btn",
    clickValue: 5,
    moveClass: "floating",
    popIcon: "✨",
    cardClass: "card space-card", buttonClass: "btn space-btn"
  },
  aquarium: {
    id: "aquarium", name: "Akvariet", currency: "sand", jobsLabel: "🌊 Akvariet", jobClass: "job-btn aqua-job", list: aquaticAnimals,
    pastureId: "aquarium-pasture", emptyId: "aquarium-empty", shopId: "aquarium-shop",
    unlocked: false, unlockCost: 15000, unlockCurrency: "stars",
    unlockBoxId: "aquarium-unlock-box", sectionId: "aquarium-section", shopWrapId: "aquarium-shop-wrap", unlockBtnId: "unlock-aquarium-btn",
    clickValue: 20,
    moveClass: "swimming",
    popIcon: "🫧",
    cardClass: "card aqua-card", buttonClass: "btn aqua-btn"
  }
};
// Alla djur i alla hagar i en enda lista.
const allAnimals = () => Object.values(HABITATS).flatMap(h => h.list);

// Jobben. Det finns fyra sorters minispel (kind) och varje hage har sin egen
// version av alla fyra, med egna bilder och texter. Jobbet ger hagens valuta.
//   wood   = stoppa markören i det gröna    weed  = klicka 6 saker snabbt
//   water  = klicka snabbt tills det är fullt   market = räkna ihop
// Vill man ha ett nytt jobb lägger man till en rad här.
const JOBS = [
  {id:"wood", habitat:"farm", kind:"wood", icon:"🪵", name:"Klyv ved", hint:"Tajming", title:"🪵 Stoppa yxan i det gröna!", button:"✋ Klyv nu!", ok:"✅ Perfekt vedklyvning!", miss:"❌ Du missade!"},
  {id:"weed", habitat:"farm", kind:"weed", icon:"🌿", name:"Rensa ogräs", hint:"Reaktion", title:"🌿 Klicka 6 ogräs", cell:"🌿", ok:"✅ Ogräset rensat!"},
  {id:"water", habitat:"farm", kind:"water", icon:"🪣", name:"Pumpa vatten", hint:"Klicka snabbt", title:"🪣 Fyll hinken", button:"💧 Pumpa!", ok:"✅ Hinken är full!"},
  {id:"market", habitat:"farm", kind:"market", icon:"🧺", name:"Räkna skörden", hint:"Huvudräkning", title:"🧺 Räkna skörden", item:"morötter", ok:"✅ Rätt räknat!"},

  {id:"meteor", habitat:"space", kind:"wood", icon:"☄️", name:"Fånga meteoriten", hint:"Tajming", title:"☄️ Skjut när meteoriten är i det gröna!", button:"🔫 Skjut!", ok:"✅ Träff! Meteoriten är fångad!", miss:"❌ Du missade meteoriten!"},
  {id:"stardust", habitat:"space", kind:"weed", icon:"⭐", name:"Plocka stjärnstoft", hint:"Reaktion", title:"⭐ Klicka 6 stjärnor", cell:"⭐", ok:"✅ Stjärnstoftet är plockat!"},
  {id:"rocket", habitat:"space", kind:"water", icon:"🚀", name:"Ladda raketen", hint:"Klicka snabbt", title:"🚀 Ladda raketen", button:"⚡ Ladda!", ok:"✅ Raketen är laddad!"},
  {id:"stars", habitat:"space", kind:"market", icon:"🔭", name:"Räkna stjärnor", hint:"Huvudräkning", title:"🔭 Räkna stjärnorna", item:"stjärnor", ok:"✅ Rätt räknat!"},

  {id:"fishing", habitat:"aquarium", kind:"wood", icon:"🎣", name:"Fiska", hint:"Tajming", title:"🎣 Dra upp när fisken nappar i det gröna!", button:"🎣 Dra upp!", ok:"✅ Napp! Du fick en fisk!", miss:"❌ Fisken slank iväg!"},
  {id:"shells", habitat:"aquarium", kind:"weed", icon:"🐚", name:"Samla snäckor", hint:"Reaktion", title:"🐚 Klicka 6 snäckor", cell:"🐚", ok:"✅ Snäckorna är samlade!"},
  {id:"bubbles", habitat:"aquarium", kind:"water", icon:"🫧", name:"Pumpa luft", hint:"Klicka snabbt", title:"🫧 Fyll luftpumpen", button:"🫧 Pumpa!", ok:"✅ Luftpumpen är full!"},
  {id:"fishcount", habitat:"aquarium", kind:"market", icon:"🐟", name:"Räkna fiskar", hint:"Huvudräkning", title:"🐟 Räkna fiskarna", item:"fiskar", ok:"✅ Rätt räknat!"}
];

// Dekorationer: växter och inredning till hagarna. De är bara till för att det
// ska bli fint och ger ingen inkomst. De kostar hagens egen valuta och blir
// 25 % dyrare för varje likadan man köper.
// w = bredden i hagen (höjden räknas ut från bilden).
const DECORATIONS = {
  farm: [
    {id:"flowers", name:"Blommor", cost:50, w:46, svg:`<svg viewBox="0 0 60 50"><path d="M15,48V26M30,48V16M45,48V28" stroke="#2e7d32" stroke-width="3"/><circle cx="15" cy="23" r="8" fill="#f06292"/><circle cx="30" cy="13" r="9" fill="#fff"/><circle cx="45" cy="25" r="8" fill="#ffee58"/><circle cx="15" cy="23" r="3" fill="#ffee58"/><circle cx="30" cy="13" r="3.5" fill="#ffb300"/><circle cx="45" cy="25" r="3" fill="#ef6c00"/></svg>`},
    {id:"bush", name:"Buske", cost:150, w:62, svg:`<svg viewBox="0 0 70 50"><circle cx="20" cy="34" r="16" fill="#2e7d32"/><circle cx="48" cy="34" r="17" fill="#33691e"/><circle cx="34" cy="22" r="18" fill="#388e3c"/><circle cx="28" cy="20" r="3" fill="#d32f2f"/><circle cx="46" cy="30" r="3" fill="#d32f2f"/><circle cx="18" cy="36" r="3" fill="#d32f2f"/></svg>`},
    {id:"haybale", name:"Höbal", cost:300, w:58, svg:`<svg viewBox="0 0 70 50"><rect x="6" y="14" width="58" height="34" rx="9" fill="#fbc02d" stroke="#c49000" stroke-width="3"/><path d="M24,14V48M46,14V48" stroke="#8d6e63" stroke-width="3"/></svg>`},
    {id:"tree", name:"Träd", cost:600, w:86, svg:`<svg viewBox="0 0 80 100"><rect x="34" y="55" width="12" height="42" fill="#6d4c41"/><circle cx="24" cy="46" r="20" fill="#2e7d32"/><circle cx="56" cy="46" r="20" fill="#2e7d32"/><circle cx="40" cy="28" r="26" fill="#43a047"/></svg>`},
    {id:"barn", name:"Lada", cost:3000, w:120, svg:`<svg viewBox="0 0 100 85"><rect x="12" y="34" width="76" height="48" fill="#c62828"/><polygon points="6,36 50,6 94,36" fill="#5d4037"/><rect x="36" y="52" width="28" height="30" fill="#8d1c1c" stroke="#fff" stroke-width="3"/><path d="M36,52L64,82M64,52L36,82" stroke="#fff" stroke-width="3"/></svg>`}
  ],
  space: [
    {id:"crystal", name:"Kristall", cost:500, w:52, svg:`<svg viewBox="0 0 60 60"><polygon points="18,58 8,30 18,16 28,34" fill="#4dd0e1"/><polygon points="24,58 22,18 33,4 44,20 40,58" fill="#b388ff"/><polygon points="38,58 46,30 56,38 50,58" fill="#ea80fc"/></svg>`},
    {id:"flag", name:"Rymdflagga", cost:1200, w:48, svg:`<svg viewBox="0 0 60 70"><path d="M14,68V6" stroke="#cfd8dc" stroke-width="4" stroke-linecap="round"/><path d="M16,8H52L44,19L52,30H16Z" fill="#ff5252"/><circle cx="28" cy="19" r="5" fill="#ffea00"/><ellipse cx="14" cy="68" rx="10" ry="2" fill="#90a4ae"/></svg>`},
    {id:"alientree", name:"Rymdträd", cost:3000, w:78, svg:`<svg viewBox="0 0 80 100"><path d="M40,96C32,74 48,60 40,36" stroke="#00897b" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="40" cy="26" r="20" fill="#e040fb"/><circle cx="18" cy="52" r="11" fill="#40c4ff"/><circle cx="64" cy="58" r="13" fill="#76ff03"/><path d="M39,62L20,54M42,68L62,60" stroke="#00897b" stroke-width="4"/></svg>`},
    {id:"moonbase", name:"Månbas", cost:12000, w:120, svg:`<svg viewBox="0 0 100 70"><path d="M10,66C10,20 90,20 90,66Z" fill="#b0bec5" stroke="#607d8b" stroke-width="3"/><circle cx="32" cy="50" r="7" fill="#80deea"/><circle cx="68" cy="50" r="7" fill="#80deea"/><rect x="43" y="46" width="14" height="20" rx="6" fill="#455a64"/><path d="M50,30V8" stroke="#90a4ae" stroke-width="3"/><circle cx="50" cy="7" r="4" fill="#ff1744"/></svg>`}
  ],
  aquarium: [
    {id:"seaweed", name:"Sjögräs", cost:3000, w:44, svg:`<svg viewBox="0 0 50 90"><path d="M14,90C4,70 26,58 14,38C8,26 20,16 14,4M32,90C40,70 24,56 36,38C42,28 34,20 38,12" stroke="#66bb6a" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`},
    {id:"coral", name:"Korall", cost:8000, w:66, svg:`<svg viewBox="0 0 70 70"><path d="M35,68V30M35,50L16,36V18M16,32L6,24M35,42L54,30V10M54,24L64,16" stroke="#ff7043" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
    {id:"chest", name:"Skattkista", cost:30000, w:64, svg:`<svg viewBox="0 0 70 55"><rect x="8" y="24" width="54" height="28" fill="#8d6e63" stroke="#4e342e" stroke-width="3"/><path d="M8,24C8,2 62,2 62,24Z" fill="#a1887f" stroke="#4e342e" stroke-width="3"/><path d="M8,25H62" stroke="#ffd54f" stroke-width="5"/><rect x="30" y="22" width="10" height="12" rx="2" fill="#ffd54f"/></svg>`},
    {id:"shipwreck", name:"Sjunket skepp", cost:150000, w:130, svg:`<svg viewBox="0 0 110 80"><path d="M6,52L104,40C98,66 82,76 56,76C30,76 14,68 6,52Z" fill="#6d4c41" stroke="#3e2723" stroke-width="3"/><path d="M48,46L40,8M72,44L78,16" stroke="#4e342e" stroke-width="5" stroke-linecap="round"/><path d="M41,12L20,26L45,34Z" fill="#cfd8dc" opacity=".85"/><circle cx="36" cy="60" r="5" fill="#263238"/><circle cx="58" cy="60" r="5" fill="#263238"/><circle cx="80" cy="56" r="5" fill="#263238"/></svg>`}
  ],
};
const MAX_DECOR = 30;  // så många saker får det plats i en hage
// Det man har köpt: för varje hage en lista med {id, x, y}. x och y är var i
// hagen saken står, från 0 till 1, så att den hamnar rätt på alla skärmar.
const placed = {farm:[], space:[], aquarium:[]};

// Skötsel: ibland blir ett djur hungrigt, smutsigt eller sjukt. Då ger det
// ingen inkomst förrän man har hjälpt det genom att klara ett minispel.
// Det kostar en mat, tvål eller medicin (supply), som man köper under hagen.
// game = vilket minispel man spelar (funktionerna finns längre ner).
const NEEDS = {
  hungry: {icon:"🍎", name:"Mat",     supply:"food",     title:"Fånga äpplet 5 gånger!", game:a => feedGame(a), done:"😋"},
  dirty:  {icon:"🧼", name:"Tvål",    supply:"soap",     title:"Tryck bort all smuts!", game:a => washGame(a), done:"✨"},
  sick:   {icon:"💊", name:"Medicin", supply:"medicine", title:"Stoppa i det gröna!", game:a => medicineGame(a), done:"💖"}
};
// Vad sakerna kostar i varje hages egen valuta.
const SUPPLY_PRICES = {
  farm:     {food:5,   soap:10,  medicine:20},
  space:    {food:50,  soap:80,  medicine:150},
  aquarium: {food:500, soap:800, medicine:1500}
};
// Det man har hemma, för varje hage.
const supplies = {
  farm:     {food:0, soap:0, medicine:0},
  space:    {food:0, soap:0, medicine:0},
  aquarium: {food:0, soap:0, medicine:0}
};
const NEED_CHANCE = 1 / 180;  // per djur och sekund, alltså ungefär var tredje minut
const MAX_NEEDY = 3;          // så många i samma hage kan behöva hjälp samtidigt
const SPREAD_CHANCE = 1 / 30; // per sjukt djur och sekund att det smittar ett annat i hagen
const MAX_SICK = 5;           // smittan kan inte göra fler än så sjuka i en hage
const IMMUNE_MS = 60000;      // ett botat djur kan inte smittas på en minut

const entities = [];
let currentJob=null, activeJob=null, timer=null, frame=null, mPos=0, dir=1, spd=1.7, tStart=40, tWidth=22, weeds=0, weedIdx=-1, water=0, mathAns=0;

function showGiftBanner(text) {
  const b = document.getElementById("rarity-banner");
  b.className = "banner-gift";
  b.innerText = text;
  b.style.display = "block";
  clearTimeout(bannerTimeout);
  bannerTimeout = setTimeout(() => { b.style.display = "none"; }, 5000);
}

function showRarityBanner(name, tier) {
  const b = document.getElementById("rarity-banner");
  if (tier === "robot") {
    b.className = "banner-robot";
    b.innerText = `🤖 OMÖJLIGT!! 1 PÅ MILJARDEN! Din ${name} blev en ROBOT!`;
  } else if (tier === "gold") {
    b.className = "banner-gold";
    b.innerText = `🥇 ULTRA-JACKPOT! Du fick en GULD-${name.toUpperCase()}! (0,1%)`;
  } else if (tier === "silver") {
    b.className = "banner-silver";
    b.innerText = `🥈 SUPER-JACKPOT! Du fick en SILVER-${name.toUpperCase()}!`;
  } else {
    b.className = "banner-bronze";
    b.innerText = `🥉 JACKPOT! Du fick en BRONS-${name.toUpperCase()}!`;
  }
  b.style.display = "block";
  clearTimeout(bannerTimeout);
  bannerTimeout = setTimeout(() => { b.style.display = "none"; }, tier === "robot" ? 8000 : 4200);
}

let resetting = false;
// Samlar allt som ska sparas i ett enda objekt.
function buildSaveData() {
  const pick = a => ({id:a.id, count:a.count, bronzeCount:a.bronzeCount, silverCount:a.silverCount, goldCount:a.goldCount, robotCount:a.robotCount, cost:a.cost});
  const data = {...wallet};  // coins, stars och sand
  // Vilka hagar som är upplåsta, t.ex. spaceUnlocked och aquariumUnlocked.
  for (const h of Object.values(HABITATS)) if (h.unlockCost) data[h.id + "Unlocked"] = h.unlocked;
  for (const h of Object.values(HABITATS)) data[h.id] = h.list.map(pick);
  data.decor = placed;
  data.supplies = supplies;
  data.avatar = avatar;
  data.chessLevel = chessSave.level;
  data.chessThemes = chessThemes;
  data.needs = entities.filter(e => e.need).map(e => ({habitat:e.habitat.id, id:e.id, tier:e.tier, need:e.need}));
  return data;
}

function saveGame() {
  if (resetting) return;
  try {
    localStorage.setItem("djurspel_save", JSON.stringify(buildSaveData()));
  } catch(e) {}
}

function loadGame() {
  try {
    const raw = localStorage.getItem("djurspel_save");
    if (!raw) return;
    const data = JSON.parse(raw);
    // Gamla sparfiler har bara coins, då blir stars och sand 0.
    for (const k of Object.keys(wallet)) wallet[k] = data[k] || 0;
    // Visa upplåsta hagar INNAN djuren sätts ut, så att hagen har en storlek.
    for (const h of Object.values(HABITATS)) {
      if (!h.unlockCost) continue;
      h.unlocked = !!data[h.id + "Unlocked"];
      if (h.unlocked) showHabitat(h);
    }
    const restoreList = (savedArr, habitat) => {
      if (!savedArr) return;
      savedArr.forEach(s => {
        const a = habitat.list.find(x => x.id === s.id);
        if (a) {
          a.count = s.count || 0;
          a.bronzeCount = s.bronzeCount || 0;
          a.silverCount = s.silverCount || 0;
          a.goldCount = s.goldCount || 0;
          a.robotCount = s.robotCount || 0;
          a.cost = s.cost || a.cost;
          const normalCount = Math.max(0, a.count - a.bronzeCount - a.silverCount - a.goldCount - a.robotCount);
          let rem = 10;
          const spawnRobot = Math.min(a.robotCount, rem); rem -= spawnRobot;
          const spawnGold = Math.min(a.goldCount, rem); rem -= spawnGold;
          const spawnSilver = Math.min(a.silverCount, rem); rem -= spawnSilver;
          const spawnBronze = Math.min(a.bronzeCount, rem); rem -= spawnBronze;
          const spawnNormal = Math.min(normalCount, rem);
          for (let i = 0; i < spawnRobot; i++) spawnEntity(a, habitat, "robot");
          for (let i = 0; i < spawnGold; i++) spawnEntity(a, habitat, "gold");
          for (let i = 0; i < spawnSilver; i++) spawnEntity(a, habitat, "silver");
          for (let i = 0; i < spawnBronze; i++) spawnEntity(a, habitat, "bronze");
          for (let i = 0; i < spawnNormal; i++) spawnEntity(a, habitat, "normal");
        }
      });
    };
    // Gamla sparfiler som saknar en hage hoppas över av restoreList.
    for (const h of Object.values(HABITATS)) restoreList(data[h.id], h);
    // Ställ ut dekorationerna igen. Okända saker och konstiga värden hoppas över.
    for (const h of Object.values(HABITATS)) {
      for (const p of (data.decor && data.decor[h.id]) || []) {
        if (!DECORATIONS[h.id].some(d => d.id === p.id) || !Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
        placed[h.id].push({id: p.id, x: p.x, y: p.y});
        showDecor(h, placed[h.id].at(-1));
      }
    }
    restoreAvatar(data.avatar);
    restoreChessThemes(data.chessThemes);
    if (Number.isInteger(data.chessLevel) && data.chessLevel >= 1) chessSave.level = data.chessLevel;
    for (const h of Object.keys(supplies)) {
      for (const k of Object.keys(supplies[h])) {
        const n = data.supplies?.[h]?.[k];
        if (Number.isInteger(n) && n >= 0) supplies[h][k] = n;
      }
    }
    // Djur som behövde hjälp gör det fortfarande efter en omladdning.
    for (const n of data.needs || []) {
      const e = entities.find(e => !e.need && e.habitat.id === n.habitat && e.id === n.id && e.tier === n.tier);
      if (e && Object.hasOwn(NEEDS, n.need)) setNeed(e, n.need);
    }
    // En gammal sparfil kan ha en upplåst hage utan djur. Då fanns ingen egen
    // valuta när hagen öppnades, så ge startsumman nu.
    for (const h of Object.values(HABITATS)) {
      if (h.unlockCost && h.unlocked && wallet[h.currency] === 0 && h.list.every(a => a.count === 0)) {
        wallet[h.currency] = h.list[0].cost;
      }
    }
  } catch(e) {}
}

// Egen ruta i spelet i stället för confirm(), som vissa webbläsare blockerar.
function resetSave() {
  document.getElementById("reset-dialog").style.display = "flex";
}
function closeResetDialog() {
  document.getElementById("reset-dialog").style.display = "none";
}
// ---- Flytta gården mellan enheter med en sparkod ----
// Koden är sparfilen som text, med ett prefix så att vi kan se att den är vår.
const CODE_PREFIX = "DJURSPEL1:";

// Kontrollsumma: ett tal som räknas ut av texten + en hemlig sträng.
// Ändrar man ens en bokstav i koden blir summan fel, och koden avvisas.
// (Helt säkert blir det aldrig i en webbläsare, för koden syns. Men man
// kan inte längre bara byta en siffra och få 999 999 mynt.)
const CODE_SECRET = "abbes-djurgard-hemlig-sträng";
function checksum(text) {
  const str = CODE_SECRET + text;
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// Koden ser ut så här:  DJURSPEL1:<sparfilen som text>.<kontrollsumma>
function makeSaveCode() {
  const payload = btoa(JSON.stringify(buildSaveData()));
  return CODE_PREFIX + payload + "." + checksum(payload);
}

// Returnerar sparfilen om koden är giltig och orörd, annars null.
function readSaveCode(text) {
  try {
    text = text.trim();
    if (!text.startsWith(CODE_PREFIX)) return null;
    const body = text.slice(CODE_PREFIX.length);
    const dot = body.lastIndexOf(".");
    if (dot < 0) return null;
    const payload = body.slice(0, dot);
    if (checksum(payload) !== body.slice(dot + 1)) return null;
    const data = JSON.parse(atob(payload));
    // stars och sand finns inte i koder från före de egna valutorna.
    const moneyOk = k => data[k] === undefined || (Number.isFinite(data[k]) && data[k] >= 0);
    const ok = Number.isFinite(data.coins) && data.coins >= 0 && moneyOk("stars") && moneyOk("sand") && Array.isArray(data.farm) && Array.isArray(data.space);
    return ok ? data : null;
  } catch(e) {
    return null;
  }
}

function openTransferDialog() {
  document.getElementById("transfer-code").value = makeSaveCode();
  setTransferMessage("");
  document.getElementById("transfer-dialog").style.display = "flex";
}
function closeTransferDialog() {
  document.getElementById("transfer-dialog").style.display = "none";
}
function setTransferMessage(text, isError) {
  const m = document.getElementById("transfer-msg");
  m.textContent = text;
  m.style.color = isError ? "#d32f2f" : "#2e7d32";
}

function copySaveCode() {
  const box = document.getElementById("transfer-code");
  box.value = makeSaveCode();
  box.select();
  const done = () => setTransferMessage("Koden är kopierad! Klistra in den på den andra enheten.");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(box.value).then(done, () => setTransferMessage("Markera koden och kopiera den själv.", true));
  } else {
    setTransferMessage("Markera koden och kopiera den själv.", true);
  }
}

function loadSaveCode() {
  const data = readSaveCode(document.getElementById("transfer-code").value);
  if (!data) {
    setTransferMessage("Det där är ingen giltig sparkod, eller så har den ändrats. Kopiera hela koden, den börjar med DJURSPEL1:", true);
    return;
  }
  resetting = true; // sluta spara, annars skriver spelet över den inlästa gården
  try { localStorage.setItem("djurspel_save", JSON.stringify(data)); } catch(e) {}
  location.reload();
}

function confirmReset() {
  resetting = true; // hindra att spelet sparar om sig själv innan sidan laddas om
  try { localStorage.removeItem("djurspel_save"); } catch(e) {}
  location.reload();
}

function spawnEntity(item, habitat, tier = "normal") {
  document.getElementById(habitat.emptyId).style.display = "none";

  const box = document.getElementById(habitat.pastureId);
  const existing = entities.filter(e => e.habitat === habitat);
  const priority = {normal:0, bronze:1, silver:2, gold:3, robot:4};
  if (existing.length >= 60) {
    if (tier !== "normal") {
      let lowestIdx = -1;
      let lowestPrio = priority[tier];
      entities.forEach((e, idx) => {
        if (e.habitat === habitat && priority[e.tier] < lowestPrio) {
          lowestPrio = priority[e.tier];
          lowestIdx = idx;
        }
      });
      if (lowestIdx !== -1) {
        entities[lowestIdx].el.remove();
        entities.splice(lowestIdx, 1);
      } else {
        return;
      }
    } else {
      return;
    }
  }

  const el = document.createElement("div");
  el.className = "entity" + (tier !== "normal" ? " " + tier : "");
  el.style.width = item.size + "px";
  el.style.height = Math.round(item.size * 0.78) + "px";
  const svgMarkup = tier === "robot" ? svgs.robot : svgs[item.id];
  el.innerHTML = `<div class="body-wrap">${svgMarkup}</div>`;

  const x = 20 + Math.random() * Math.max(40, box.clientWidth - item.size - 30);
  const y = 25 + Math.random() * Math.max(40, box.clientHeight - item.size - 20);
  const ent = {id:item.id, income:item.income * TIER_MULT[tier], need:null, el, box, x, y, tx:x, ty:y, speed:0.35+Math.random()*0.55, wait:Math.floor(Math.random()*50), habitat, tier};

  el.onclick = () => {
    if (ent.need) return helpAnimal(ent);
    const pop = document.createElement("div");
    pop.className = "pop";
    pop.innerText = tier === "robot" ? "🤖⚡" : (tier === "gold" ? "🥇✨" : (tier === "silver" ? "🥈✨" : (tier === "bronze" ? "🥉✨" : habitat.popIcon)));
    pop.style.left = (ent.x + item.size*0.35) + "px";
    pop.style.top = (ent.y - 10) + "px";
    box.appendChild(pop);
    wallet[habitat.currency] += habitat.clickValue * TIER_MULT[tier];
    updateUI();
    setTimeout(() => pop.remove(), 900);
  };

  el.style.left = x + "px";
  el.style.top = y + "px";
  el.style.zIndex = Math.round(y);
  box.appendChild(el);
  entities.push(ent);
}

// Hur många "steg" som gått sedan förra bilden. Ett steg = 1/60 sekund, så
// spelet går lika fort på en 60 Hz-skärm som på en 120 Hz-skärm.
// Max 3 steg, så att djuren inte hoppar långt när man byter flik och kommer tillbaka.
function stepsSince(last, now) {
  return Math.min(3, (now - last) / (1000 / 60));
}

let lastEntityTime = performance.now();
function loopEntities(now = performance.now()) {
  const dt = stepsSince(lastEntityTime, now);
  lastEntityTime = now;
  entities.forEach(e => {
    const maxX = Math.max(40, e.box.clientWidth - 75);
    const maxY = Math.max(40, e.box.clientHeight - 65);
    const moveClass = e.habitat.moveClass;
    if (e.need === "sick") {          // sjuka djur ligger still
      e.el.classList.remove(moveClass);
      return;
    }

    if (e.wait > 0) {
      e.el.classList.remove(moveClass);
      e.wait -= dt;
      if (e.wait <= 0) {
        e.wait = 0;
        e.tx = 15 + Math.random() * (maxX - 15);
        e.ty = 20 + Math.random() * (maxY - 20);
      }
      return;
    }
    const dx = e.tx - e.x, dy = e.ty - e.y, d = Math.hypot(dx, dy);
    if (d < 3) {
      e.el.classList.remove(moveClass);
      e.wait = 45 + Math.floor(Math.random() * 140);
    } else {
      e.el.classList.add(moveClass);
      const step = Math.min(d, e.speed * dt);
      e.x += (dx / d) * step;
      e.y += (dy / d) * step;
      e.el.style.left = e.x + "px";
      e.el.style.top = e.y + "px";
      e.el.style.zIndex = Math.round(e.y);
      e.el.style.transform = dx > 0 ? "scaleX(-1)" : "scaleX(1)";
      e.el.style.setProperty("--flip", dx > 0 ? -1 : 1);  // så att bubblan inte spegelvänds
    }
  });
  requestAnimationFrame(loopEntities);
}

// Visar en upplåst hage och döljer rutan med upplåsningsknappen.
function showHabitat(h) {
  document.getElementById(h.unlockBoxId).style.display = "none";
  document.getElementById(h.sectionId).style.display = "block";
  document.getElementById(h.shopWrapId).style.display = "block";
  document.getElementById("jobs-" + h.id).style.display = "block";
  document.getElementById("wallet-" + h.currency).style.display = "inline";
}

// Att låsa upp en hage kostar valutan i unlockCurrency. Sedan får man en startsumma i
// hagens egen valuta så att man kan köpa sitt första djur.
function unlockHabitat(id) {
  const h = HABITATS[id];
  if (h.unlocked || wallet[h.unlockCurrency] < h.unlockCost) return;
  wallet[h.unlockCurrency] -= h.unlockCost;
  h.unlocked = true;
  const gift = h.list[0].cost;
  wallet[h.currency] += gift;
  showGiftBanner(`🎁 ${h.name} är öppen! Du fick ${fmt(gift)} ${CURRENCIES[h.currency].icon} ${CURRENCIES[h.currency].name} att börja med.`);
  showHabitat(h);
  saveGame();
  updateUI();
}

// Bygger jobbknapparna, en grupp per hage. Grupperna för låsta hagar göms.
function buildJobs() {
  const box = document.getElementById("job-buttons");
  for (const h of Object.values(HABITATS)) {
    const cur = CURRENCIES[h.currency];
    const group = document.createElement("div");
    group.id = "jobs-" + h.id;
    group.className = "job-group";
    if (h.unlockCost) group.style.display = "none";
    group.innerHTML = `<h4>${h.jobsLabel} <small>· tjänar ${cur.icon} ${cur.name}</small></h4><div class="job-row"></div>`;
    const row = group.querySelector(".job-row");
    JOBS.filter(j => j.habitat === h.id).forEach(job => {
      const b = document.createElement("button");
      b.className = h.jobClass;
      b.innerHTML = `<span>${job.icon}</span><strong>${job.name}</strong><small>${job.hint}</small>`;
      b.onclick = () => startJob(job);
      row.appendChild(b);
    });
    box.appendChild(group);
  }
}

function startJob(job) {
  if (activeJob) return;
  currentJob = job;
  const type = job.kind;
  activeJob = type;
  document.getElementById("job-buttons").style.display = "none";
  document.getElementById("work-feedback").innerText = "";
  document.querySelectorAll(".panel").forEach(p => p.style.display = "none");

  if (type === "wood") {
    document.getElementById("game-wood").style.display = "block";
    document.getElementById("wood-title").innerText = job.title;
    document.getElementById("wood-btn").innerText = job.button;
    tWidth = Math.floor(Math.random()*8)+18;
    tStart = Math.floor(Math.random()*(90-tWidth))+5;
    spd = 1.5 + Math.random()*0.8;
    const tz = document.getElementById("target-zone");
    tz.style.left = tStart+"%"; tz.style.width = tWidth+"%";
    mPos = 0; dir = 1; lastWoodTime = performance.now(); animWood();
  } else if (type === "weed") {
    document.getElementById("game-weed").style.display = "block";
    document.getElementById("weed-title").innerText = job.title;
    weeds = 0; document.getElementById("weed-score").innerText = "0";
    const g = document.getElementById("weed-grid"); g.innerHTML = "";
    for(let i=0;i<9;i++){
      const c = document.createElement("div"); c.className="weed-cell"; c.id="w-"+i;
      c.onclick = () => clickWeed(i); g.appendChild(c);
    }
    nextWeed();
    let t = 6.0; document.getElementById("weed-time").innerText = t.toFixed(1);
    timer = setInterval(()=>{ t-=0.1; if(t<=0) endJob(false,"⏰ Tiden tog slut!"); else document.getElementById("weed-time").innerText=t.toFixed(1); },100);
  } else if (type === "water") {
    document.getElementById("game-water").style.display = "block";
    document.getElementById("water-title").innerText = job.title;
    document.getElementById("pump-btn").innerText = job.button;
    water = 0; document.getElementById("pump-fill").style.width = "0%";
    let t = 5.0; document.getElementById("water-time").innerText = t.toFixed(1);
    timer = setInterval(()=>{
      t-=0.1; water=Math.max(0,water-1.2); document.getElementById("pump-fill").style.width=water+"%";
      if(t<=0) endJob(false,"⏰ Tiden tog slut!"); else document.getElementById("water-time").innerText=t.toFixed(1);
    },100);
  } else if (type === "market") {
    document.getElementById("game-market").style.display = "block";
    document.getElementById("math-title").innerText = job.title;
    const a = Math.floor(Math.random()*14)+6, b = Math.floor(Math.random()*14)+4;
    mathAns = a + b;
    document.getElementById("math-q").innerText = `${a} ${job.item} + ${b} ${job.item} = ?`;
    const opts = new Set([mathAns]);
    while(opts.size<3){ const o = mathAns + (Math.floor(Math.random()*7)+1)*(Math.random()>.5?1:-1); if(o>0) opts.add(o); }
    const od = document.getElementById("math-opts"); od.innerHTML = "";
    Array.from(opts).sort(()=>Math.random()-.5).forEach(v=>{
      const b = document.createElement("button"); b.className="btn"; b.style.background="#1976d2"; b.innerText=v;
      b.onclick = ()=> endJob(v===mathAns, v===mathAns?job.ok:"❌ Fel svar!", 1.6);
      od.appendChild(b);
    });
    let t = 7.0; document.getElementById("math-time").innerText = t.toFixed(1);
    timer = setInterval(()=>{ t-=0.1; if(t<=0) endJob(false,"⏰ Tiden tog slut!"); else document.getElementById("math-time").innerText=t.toFixed(1); },100);
  }
}

function endJob(ok, msg, mult=1) {
  clearInterval(timer); cancelAnimationFrame(frame); activeJob = null;
  document.querySelectorAll(".panel").forEach(p => p.style.display = "none");
  document.getElementById("job-buttons").style.display = "block";
  const fb = document.getElementById("work-feedback");
  if (ok) {
    // Jobbet ger hagens egen valuta, och mer ju mer hagens djur redan ger.
    const h = HABITATS[currentJob.habitat];
    const rew = Math.round((5 + Math.floor(habitatIncome(h)*0.10))*mult);
    wallet[h.currency] += rew; fb.style.color = "#2e7d32"; fb.innerText = `${msg} (+${fmt(rew)} ${CURRENCIES[h.currency].icon})`;
    saveGame();
  } else {
    fb.style.color = "#d32f2f"; fb.innerText = msg;
  }
  updateUI();
}

let lastWoodTime = 0;
function animWood(now = performance.now()){
  if(activeJob!=="wood") return;
  const dt = stepsSince(lastWoodTime, now);
  lastWoodTime = now;
  mPos += spd*dir*dt; if(mPos>=97){mPos=97;dir=-1;} else if(mPos<=0){mPos=0;dir=1;}
  document.getElementById("marker").style.left = mPos+"%";
  frame = requestAnimationFrame(animWood);
}
function stopWood(){ if(activeJob==="wood"){ const hit = mPos+1.5>=tStart && mPos+1.5<=tStart+tWidth; endJob(hit, hit?currentJob.ok:currentJob.miss, 1.2); } }
function nextWeed(){ for(let i=0;i<9;i++) document.getElementById("w-"+i).innerText=""; let n; do{n=Math.floor(Math.random()*9);}while(n===weedIdx); weedIdx=n; document.getElementById("w-"+n).innerText=currentJob.cell; }
function clickWeed(i){ if(activeJob==="weed" && i===weedIdx){ weeds++; document.getElementById("weed-score").innerText=weeds; if(weeds>=6) endJob(true,currentJob.ok,1.4); else nextWeed(); } }
function pump(){ if(activeJob==="water"){ water+=11; document.getElementById("pump-fill").style.width=Math.min(100,water)+"%"; if(water>=100) endJob(true,currentJob.ok,1.0); } }

function buy(habitat, idx) {
  const item = habitat.list[idx];
  if (wallet[habitat.currency] >= item.cost) {
    wallet[habitat.currency] -= item.cost;
    item.count++;
    const roll = Math.random();
    let tier = "normal";
    if (roll < 1e-9) {
      tier = "robot";
      item.robotCount++;
      showRarityBanner(item.name, "robot");
    } else if (roll < 1e-9 + 0.001) {
      tier = "gold";
      item.goldCount++;
      showRarityBanner(item.name, "gold");
    } else if (roll < 1e-9 + 0.011) {
      tier = "silver";
      item.silverCount++;
      showRarityBanner(item.name, "silver");
    } else if (roll < 1e-9 + 0.061) {
      tier = "bronze";
      item.bronzeCount++;
      showRarityBanner(item.name, "bronze");
    }
    item.cost = Math.round(item.cost * 1.25);
    spawnEntity(item, habitat, tier);
    saveGame();
    updateUI();
  }
}

// Hur många gånger mer ett sällsynt djur ger, både per sekund och per klick.
const TIER_MULT = {normal:1, bronze:2, silver:5, gold:20, robot:1000};

function animalIncome(a) {
  const normal = a.count - a.bronzeCount - a.silverCount - a.goldCount - a.robotCount;
  return a.income * (normal * TIER_MULT.normal + a.bronzeCount * TIER_MULT.bronze + a.silverCount * TIER_MULT.silver + a.goldCount * TIER_MULT.gold + a.robotCount * TIER_MULT.robot);
}

// Hur mycket hagens djur ger per sekund, i hagens egen valuta.
function habitatIncome(h) {
  const all = h.list.reduce((s,a)=>s + animalIncome(a), 0);
  // Djur som behöver hjälp ger ingenting just nu.
  const needy = entities.reduce((s,e)=>s + (e.habitat === h && e.need ? e.income : 0), 0);
  return all - needy;
}

// ---- Skötsel ----
function setNeed(ent, need) {
  ent.need = need;
  ent.el.classList.add("needs-" + need);
  const bubble = document.createElement("div");
  bubble.className = "need-bubble";
  bubble.textContent = NEEDS[need].icon;
  ent.el.appendChild(bubble);
}

// Trycker man på ett djur som behöver hjälp startar ett minispel. Har man
// ingen mat/tvål/medicin får man först köpa det.
function helpAnimal(ent) {
  const need = NEEDS[ent.need];
  if (supplies[ent.habitat.id][need.supply] < 1) {
    const pop = document.createElement("div");
    pop.className = "pop note";
    pop.innerText = `Köp ${need.name.toLowerCase()}!`;
    pop.style.left = (ent.x + 15) + "px";
    pop.style.top = (ent.y - 10) + "px";
    ent.box.appendChild(pop);
    setTimeout(() => pop.remove(), 900);
    return;
  }
  openCare(ent);
}

// ---- Skötselminispelen ----
// care är det pågående spelet, eller null. Saken går åt först när man klarar
// spelet, så misslyckas eller avbryter man kostar det ingenting.
let care = null;   // {ent, timer, frame, ...}

function openCare(ent) {
  closeCare();
  care = {ent};
  const need = NEEDS[ent.need];
  document.getElementById("care-title").textContent = `${need.icon} ${need.title}`;
  document.getElementById("care-msg").textContent = "";
  document.getElementById("care-dialog").style.display = "flex";
  startCareGame();
}

function startCareGame() {
  const area = document.getElementById("care-area");
  area.innerHTML = "";
  clearInterval(care.timer);
  cancelAnimationFrame(care.frame);
  document.getElementById("care-retry").style.display = "none";
  NEEDS[care.ent.need].game(area);
}

function closeCare() {
  if (!care) return;
  clearInterval(care.timer);
  cancelAnimationFrame(care.frame);
  care = null;
  document.getElementById("care-dialog").style.display = "none";
}

function careCountdown(seconds) {
  let t = seconds;
  const msg = document.getElementById("care-msg");
  const show = () => { msg.textContent = `⏱️ ${t.toFixed(1)} s`; };
  show();
  care.timer = setInterval(() => {
    t -= 0.1;
    if (t > 0) return show();
    clearInterval(care.timer);
    msg.textContent = "⏰ Tiden tog slut!";
    document.getElementById("care-area").innerHTML = "";
    document.getElementById("care-retry").style.display = "inline-block";
  }, 100);
}

// Mata: tryck på äpplet 5 gånger medan det hoppar runt.
function feedGame(area) {
  const grid = document.createElement("div");
  grid.className = "care-grid";
  const cells = Array.from({length:9}, () => {
    const c = document.createElement("div");
    c.className = "weed-cell";
    grid.appendChild(c);
    return c;
  });
  let fed = 0, at = -1;
  const next = () => {
    let n;
    do { n = Math.floor(Math.random()*9); } while (n === at);
    at = n;
    cells.forEach((c, i) => { c.textContent = i === at ? "🍎" : ""; });
  };
  cells.forEach((c, i) => { c.onclick = () => { if (i !== at) return; if (++fed >= 5) finishCare(); else next(); }; });
  area.appendChild(grid);
  next();
  careCountdown(7);
}

// Tvätta: tryck bort alla smutsfläckar på djuret.
function washGame(area) {
  const tub = document.createElement("div");
  tub.className = "care-tub";
  tub.innerHTML = `<div class="care-animal">${svgs[care.ent.id]}</div>`;
  let left = 8;
  for (let i = 0; i < left; i++) {
    const spot = document.createElement("button");
    spot.className = "care-dirt";
    spot.setAttribute("aria-label", "smutsfläck");
    // En fläck i varje ruta av ett 4x2-rutnät, så att de inte hamnar på varandra.
    spot.style.left = (i % 4 * 23 + 6 + Math.random()*8) + "%";
    spot.style.top = (Math.floor(i / 4) * 42 + 8 + Math.random()*15) + "%";
    spot.onclick = () => {
      spot.textContent = "🫧";
      spot.classList.add("clean");
      spot.disabled = true;
      if (--left === 0) finishCare();
    };
    tub.appendChild(spot);
  }
  area.appendChild(tub);
  careCountdown(8);
}

// Medicin: stoppa den röda markören i det gröna. Missar man får man försöka igen.
function medicineGame(area) {
  const width = 22, start = 5 + Math.random() * (90 - width);
  area.innerHTML = `<div id="care-track"><div id="care-zone" style="left:${start}%;width:${width}%"></div><div id="care-marker"></div></div><button class="btn" style="background:#ff9800">💊 Ge medicin!</button>`;
  const marker = area.querySelector("#care-marker");
  let pos = 0, way = 1, last = performance.now();
  const move = (now = performance.now()) => {
    pos += 1.4 * way * stepsSince(last, now);
    last = now;
    if (pos >= 97) { pos = 97; way = -1; } else if (pos <= 0) { pos = 0; way = 1; }
    marker.style.left = pos + "%";
    care.frame = requestAnimationFrame(move);
  };
  area.querySelector("button").onclick = () => {
    if (pos + 1.5 >= start && pos + 1.5 <= start + width) finishCare();
    else document.getElementById("care-msg").textContent = "❌ Miss! Försök igen.";
  };
  move();
}

function finishCare() {
  const ent = care.ent;
  const need = NEEDS[ent.need];
  closeCare();
  supplies[ent.habitat.id][need.supply]--;
  ent.el.classList.remove("needs-" + ent.need);
  ent.el.querySelector(".need-bubble").remove();
  if (ent.need === "sick") ent.immuneUntil = Date.now() + IMMUNE_MS;
  ent.need = null;
  const pop = document.createElement("div");
  pop.className = "pop";
  pop.innerText = need.done;
  pop.style.left = (ent.x + 15) + "px";
  pop.style.top = (ent.y - 10) + "px";
  ent.box.appendChild(pop);
  setTimeout(() => pop.remove(), 900);
  saveGame();
  updateUI();
}

function buySupply(habitat, need) {
  const price = SUPPLY_PRICES[habitat.id][need.supply];
  if (wallet[habitat.currency] < price) return;
  wallet[habitat.currency] -= price;
  supplies[habitat.id][need.supply]++;
  saveGame();
  updateUI();
}

// En rad med knappar under varje hage. Den ligger i samma ruta som hagen och
// syns därför bara när hagen är upplåst.
const supplyButtons = [];
function buildSupplyShop(habitat) {
  const row = document.createElement("div");
  row.id = habitat.id + "-care";
  row.className = "care-row";
  for (const need of Object.values(NEEDS)) {
    const btn = document.createElement("button");
    btn.className = habitat.buttonClass;
    btn.onclick = () => buySupply(habitat, need);
    row.appendChild(btn);
    supplyButtons.push({habitat, need, btn});
  }
  document.getElementById(habitat.pastureId).after(row);
}

function updateSupplyShop() {
  supplyButtons.forEach(({habitat, need, btn}) => {
    const price = SUPPLY_PRICES[habitat.id][need.supply];
    setText(btn, `${need.icon} ${need.name} (har ${supplies[habitat.id][need.supply]}) · ${fmt(price)} ${CURRENCIES[habitat.currency].icon}`);
    btn.disabled = wallet[habitat.currency] < price;
  });
}

// Sjuka djur kan smitta friska djur i samma hage, så bota dem snabbt!
function spreadSickness() {
  for (const h of Object.values(HABITATS)) {
    const here = entities.filter(e => e.habitat === h);
    let sick = here.filter(e => e.need === "sick").length;
    // Räknas innan loopen, så att nysmittade inte smittar vidare samma sekund.
    for (let i = sick; i > 0 && sick < MAX_SICK; i--) {
      if (Math.random() >= SPREAD_CHANCE) continue;
      const healthy = here.filter(e => !e.need && !(e.immuneUntil > Date.now()));
      if (!healthy.length) break;
      const victim = healthy[Math.floor(Math.random() * healthy.length)];
      setNeed(victim, "sick");
      sick++;
      const pop = document.createElement("div");
      pop.className = "pop note";
      pop.innerText = "🤒 Smittad!";
      pop.style.left = victim.x + "px";
      pop.style.top = (victim.y - 40) + "px";
      victim.box.appendChild(pop);
      setTimeout(() => pop.remove(), 900);
    }
  }
}

// Körs varje sekund: kanske börjar något djur behöva hjälp.
function rollNeeds() {
  for (const h of Object.values(HABITATS)) {
    const here = entities.filter(e => e.habitat === h);
    const healthy = here.filter(e => !e.need);
    if (here.length - healthy.length >= MAX_NEEDY) continue;
    if (Math.random() >= healthy.length * NEED_CHANCE) continue;
    const kinds = Object.keys(NEEDS);
    setNeed(healthy[Math.floor(Math.random() * healthy.length)], kinds[Math.floor(Math.random() * kinds.length)]);
  }
}

function updateUI() {
  const sum = (list, field) => list.reduce((s,a)=>s+a[field],0);
  document.getElementById("total-animals").innerText = sum(HABITATS.farm.list, "count");
  document.getElementById("total-aliens").innerText = sum(HABITATS.space.list, "count");
  document.getElementById("total-aquatic").innerText = sum(HABITATS.aquarium.list, "count");
  const totalBronze = sum(allAnimals(), "bronzeCount");
  const totalSilver = sum(allAnimals(), "silverCount");
  const totalGold = sum(allAnimals(), "goldCount");
  const totalRobot = sum(allAnimals(), "robotCount");
  document.getElementById("total-bronze").innerText = totalBronze;
  document.getElementById("total-silver").innerText = totalSilver;
  document.getElementById("total-gold").innerText = totalGold;
  document.getElementById("total-robot").innerText = totalRobot;

  for (const h of Object.values(HABITATS)) {
    setText(document.getElementById("cur-" + h.currency), fmt(wallet[h.currency]));
    setText(document.getElementById("inc-" + h.currency), fmt(habitatIncome(h)));
    if (h.unlockCost && !h.unlocked) document.getElementById(h.unlockBtnId).disabled = wallet[h.unlockCurrency] < h.unlockCost;
  }

  const renderBadges = (a) => {
    let badges = "";
    if (a.bronzeCount > 0 || a.silverCount > 0 || a.goldCount > 0 || a.robotCount > 0) badges += "<br>";
    if (a.bronzeCount > 0) badges += `<span class="bronze-tag">🥉 ${a.bronzeCount}</span>`;
    if (a.silverCount > 0) badges += `<span class="silver-tag">🥈 ${a.silverCount}</span>`;
    if (a.goldCount > 0) badges += `<span class="gold-tag">🥇 ${a.goldCount}</span>`;
    if (a.robotCount > 0) badges += `<span class="robot-tag">🤖 ${a.robotCount}</span>`;
    return badges;
  };

  // Uppdatera bara siffrorna i korten. Om vi byggde om hela affären varje
  // sekund kunde knappen bytas ut mitt i ett klick, och då hände ingenting.
  shopCards.forEach(c => {
    const a = c.animal;
    setText(c.count, a.count);
    const badges = renderBadges(a);
    if (c.badges.innerHTML !== badges) c.badges.innerHTML = badges;
    setText(c.btn, `Köp (${fmt(a.cost)} ${c.icon})`);
    c.btn.disabled = wallet[c.currency] < a.cost;
  });
  updateDecorShop();
  updateSupplyShop();
  updateAvatarShop();
  updateChessShop();
  const needy = entities.filter(e => e.need).length;
  setText(document.getElementById("needy-count"), needy);
  document.getElementById("needy").style.display = needy ? "inline" : "none";
}

function setText(el, text) {
  text = String(text);
  if (el.textContent !== text) el.textContent = text;
}

// Bygger korten i affären EN gång när spelet startar.
const shopCards = [];
function buildShop(habitat) {
  const shop = document.getElementById(habitat.shopId);
  const cur = CURRENCIES[habitat.currency];
  shop.innerHTML = "";
  habitat.list.forEach((a, i) => {
    const card = document.createElement("div");
    card.className = habitat.cardClass;
    card.innerHTML = `<div class="art">${svgs[a.id]}</div><strong>${a.name}</strong> (x<span class="count"></span>)<span class="badges"></span><br><small>+${fmt(a.income)} ${cur.icon}/sek</small><br><br><button class="${habitat.buttonClass}"></button>`;
    const btn = card.querySelector("button");
    btn.onclick = () => buy(habitat, i);
    shop.appendChild(card);
    shopCards.push({animal: a, currency: habitat.currency, icon: cur.icon, count: card.querySelector(".count"), badges: card.querySelector(".badges"), btn});
  });
}

// ---- Dekorationer ----
function decorCost(habitat, item) {
  let cost = item.cost;
  const owned = placed[habitat.id].filter(p => p.id === item.id).length;
  for (let i = 0; i < owned; i++) cost = Math.round(cost * 1.25);
  return cost;
}

// Ställer ut en sak i hagen. Saker längre ner ligger framför, och djuren som
// går nedanför en sak går framför den.
const PASTURE_HEIGHT = 260;   // samma som .pasture i style.css

function showDecor(habitat, p) {
  const item = DECORATIONS[habitat.id].find(d => d.id === p.id);
  const el = document.createElement("div");
  el.className = "decoration";
  el.innerHTML = item.svg;
  el.style.width = item.w + "px";
  el.style.height = decorHeight(item) + "px";
  el.placedAs = p;            // så att vi vet vilken sak man trycker på
  positionDecor(el, item, p);
  document.getElementById(habitat.pastureId).appendChild(el);
}

function decorHeight(item) {
  const [, , w, h] = item.svg.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
  return Math.round(item.w * h / w);
}

function positionDecor(el, item, p) {
  const height = decorHeight(item);
  // calc gör att saken alltid ryms inne i hagen, även på en smal telefon.
  el.style.left = `calc((100% - ${item.w}px) * ${p.x})`;
  const top = Math.round((PASTURE_HEIGHT - height) * p.y);
  el.style.top = top + "px";
  el.style.zIndex = Math.max(0, top + height - 45);
}

// ---- Välja plats ----
// När man köper eller flyttar en sak väntar spelet på att man trycker i hagen.
// Man betalar först när saken ställs ner, så att det går att ångra sig.
let placing = null;       // {habitat, item, el}. el är saken man flyttar, annars null.
let movingIn = null;      // hagen där "Flytta saker" är på

function startPlacing(habitat, item, el = null) {
  stopPlacing();
  placing = {habitat, item, el};
  if (el) el.classList.add("picked");
  const pasture = document.getElementById(habitat.pastureId);
  pasture.classList.add("placing");
  pasture.scrollIntoView({behavior: "smooth", block: "center"});
  document.getElementById("place-text").textContent = `Tryck i hagen där ${item.name.toLowerCase()} ska stå`;
  document.getElementById("place-bar").style.display = "flex";
}

function stopPlacing() {
  if (!placing) return;
  if (placing.el) placing.el.classList.remove("picked");
  document.getElementById(placing.habitat.pastureId).classList.remove("placing");
  document.getElementById("place-bar").style.display = "none";
  placing = null;
}

// Ställer ner saken där man tryckte: nederkanten i mitten hamnar under fingret.
function placeAt(clientX, clientY) {
  const {habitat, item, el} = placing;
  const pasture = document.getElementById(habitat.pastureId);
  const rect = pasture.getBoundingClientRect();
  const clamp = v => Math.min(1, Math.max(0, v));
  const x = clamp((clientX - rect.left - pasture.clientLeft - item.w / 2) / (pasture.clientWidth - item.w));
  const y = clamp((clientY - rect.top - pasture.clientTop - decorHeight(item)) / (PASTURE_HEIGHT - decorHeight(item)));
  if (el) {
    Object.assign(el.placedAs, {x, y});
    positionDecor(el, item, el.placedAs);
  } else {
    const cost = decorCost(habitat, item);
    if (placed[habitat.id].length < MAX_DECOR && wallet[habitat.currency] >= cost) {
      wallet[habitat.currency] -= cost;
      const p = {id: item.id, x, y};
      placed[habitat.id].push(p);
      showDecor(habitat, p);
    }
  }
  stopPlacing();
  saveGame();
  updateUI();
}

// Trycken i hagen. Fångas före djuren (capture), så att man inte råkar klicka
// på ett djur när man ska ställa ner något.
function setupPlacing(habitat) {
  const pasture = document.getElementById(habitat.pastureId);
  pasture.addEventListener("click", e => {
    if (placing && placing.habitat === habitat) {
      e.stopImmediatePropagation();    // så att figuren inte också går dit
      placeAt(e.clientX, e.clientY);
    } else if (movingIn === habitat) {
      e.stopImmediatePropagation();
      const el = e.target.closest(".decoration");
      if (el) startPlacing(habitat, DECORATIONS[habitat.id].find(d => d.id === el.placedAs.id), el);
    }
  }, true);
}

function toggleMoving(id) {
  const next = movingIn === HABITATS[id] ? null : HABITATS[id];
  stopPlacing();
  movingIn = next;
  for (const h of Object.values(HABITATS)) {
    document.getElementById(h.pastureId).classList.toggle("moving-decor", movingIn === h);
    document.getElementById(h.id + "-move-btn").textContent = movingIn === h ? "✔️ Klar" : "✋ Flytta saker";
  }
  if (movingIn) document.getElementById(movingIn.pastureId).scrollIntoView({behavior: "smooth", block: "center"});
}

function buyDecor(habitat, item) {
  if (placed[habitat.id].length >= MAX_DECOR || wallet[habitat.currency] < decorCost(habitat, item)) return;
  startPlacing(habitat, item);
}

const decorCards = [];
function buildDecorShop(habitat) {
  const shop = document.getElementById(habitat.id + "-decor-shop");
  const cur = CURRENCIES[habitat.currency];
  DECORATIONS[habitat.id].forEach(item => {
    const card = document.createElement("div");
    card.className = habitat.cardClass;
    card.innerHTML = `<div class="art">${item.svg}</div><strong>${item.name}</strong> (x<span class="count"></span>)<br><br><button class="${habitat.buttonClass}"></button>`;
    const btn = card.querySelector("button");
    btn.onclick = () => buyDecor(habitat, item);
    shop.appendChild(card);
    decorCards.push({habitat, item, icon: cur.icon, count: card.querySelector(".count"), btn});
  });
}

function updateDecorShop() {
  decorCards.forEach(c => {
    const list = placed[c.habitat.id];
    const cost = decorCost(c.habitat, c.item);
    const full = list.length >= MAX_DECOR;
    setText(c.count, list.filter(p => p.id === c.item.id).length);
    setText(c.btn, full ? "Hagen är full" : `Köp (${fmt(cost)} ${c.icon})`);
    c.btn.disabled = full || wallet[c.habitat.currency] < cost;
  });
}

for (const h of Object.values(HABITATS)) buildShop(h);
for (const h of Object.values(HABITATS)) buildDecorShop(h);
for (const h of Object.values(HABITATS)) setupPlacing(h);
for (const h of Object.values(HABITATS)) buildSupplyShop(h);
buildJobs();
buildAvatar();
buildChessShop();
loadGame();
setInterval(()=>{ rollNeeds(); spreadSickness(); for (const h of Object.values(HABITATS)) wallet[h.currency] += habitatIncome(h); saveGame(); updateUI(); }, 1000);
updateUI();
loopEntities();
startWalker();

// ---- Uppdateringsknapp ----
// Appen sparar en egen kopia av spelet (se sw.js). När servern har en nyare
// version säger sw.js till, och då visas knappen "Ny version finns".
function showUpdateButton() {
  document.getElementById("update-btn").style.display = "block";
}

// Ber sw.js hämta alla nya filer och laddar sedan om sidan. Gården sparas först.
// (sw och reload kan bytas ut när man testar.)
function applyUpdate(sw = navigator.serviceWorker, reload = () => location.reload()) {
  const btn = document.getElementById("update-btn");
  btn.disabled = true;
  btn.textContent = "⏳ Uppdaterar…";
  saveGame();
  let finished = false;
  const done = ok => {
    if (finished) return;
    finished = true;
    sw.removeEventListener("message", onMessage);
    if (ok) {
      reload();
    } else {
      btn.disabled = false;
      btn.textContent = "🔄 Det gick inte – tryck för att försöka igen";
    }
  };
  const onMessage = e => { if (e.data && e.data.type === "REFRESHED") done(e.data.ok); };
  sw.addEventListener("message", onMessage);
  if (!sw.controller) return done(false);
  sw.controller.postMessage({type: "REFRESH"});
  setTimeout(() => done(false), 15000); // ge upp om inget svar kommer
}

function setupUpdates(sw = navigator.serviceWorker) {
  sw.addEventListener("message", e => {
    if (e.data && e.data.type === "UPDATE_AVAILABLE") showUpdateButton();
  });
  // En app kan ligga öppen i flera dagar, så fråga då och då om det finns en ny
  // version: när man kommer tillbaka till appen och var tionde minut.
  // (Hämtningen går genom sw.js, som jämför med det som ligger sparat.)
  const check = () => fetch("game.js", {cache: "no-cache"}).catch(() => {});
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  setInterval(check, 10 * 60 * 1000);
}

// Registrera service worker så att spelet fungerar offline och kan installeras.
// (Bara på riktiga webbadresser, inte när man öppnar filen direkt.)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  setupUpdates();
}
