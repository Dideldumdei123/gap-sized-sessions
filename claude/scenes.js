// Made-up content. Every picture is drawn in code: no photos, no real people, no real accounts.
const svg = (w, h, label, body) =>
  `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${body}</svg>`;
const post = (label, body) => svg(360, 420, label, body);
const clip = (label, body) => svg(360, 560, label, body);
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const PICTURES = {
  hill: post('Sunrise behind a rocky hill, one person at the top', `
    <defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#31446e"/><stop offset=".45" stop-color="#d9775a"/><stop offset=".72" stop-color="#f7c873"/></linearGradient></defs>
    <rect width="360" height="420" fill="url(#hs)"/>
    <circle cx="246" cy="228" r="40" fill="#fff0c2"/>
    <path d="M40 96h74M66 108h90M232 70h60M214 82h50" stroke="#f3a583" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <path d="M0 290 60 262l50 14 70-34 60 26 54-18 66 30v150H0z" fill="#a85a5c"/>
    <path d="M0 330l46-24 36-58 22-12 16 10 26-8 34 46 40 22 60 8 80 26v80H0z" fill="#5d3a55"/>
    <path d="M0 372l70-30 90 14 80-12 120 34v42H0z" fill="#2f2440"/>
    <g fill="#1d1730"><circle cx="112" cy="217" r="5"/><path d="M107 238l2-14q3-3 6 0l2 14z"/></g>`),

  ramen: post('A bowl of ramen from above', `
    <rect width="360" height="420" fill="#c98b55"/>
    <path d="M0 84h360M0 186h360M0 290h360M0 388h360" stroke="#b27643" stroke-width="3"/>
    <ellipse cx="188" cy="226" rx="142" ry="140" fill="#8f5a30" opacity=".45"/>
    <circle cx="180" cy="212" r="140" fill="#26405c"/><circle cx="180" cy="212" r="124" fill="#f3ead9"/><circle cx="180" cy="212" r="114" fill="#d8893a"/>
    <g fill="none" stroke="#f9dc94" stroke-width="7" stroke-linecap="round">${rep(7, i => `<path d="M${84 + i * 4} ${196 + i * 13}q40 -26 84 ${i % 2 ? 6 : -4}t${88 - i * 5} ${i % 2 ? -8 : 6}"/>`)}</g>
    <g><ellipse cx="136" cy="152" rx="32" ry="26" fill="#fffaf0"/><circle cx="136" cy="153" r="14" fill="#f2951f"/><ellipse cx="196" cy="138" rx="32" ry="26" fill="#fffaf0"/><circle cx="196" cy="139" r="14" fill="#f2951f"/></g>
    <path d="M240 138l44 14-12 78-42-12z" fill="#1f3a30"/><path d="M246 152l30 9M242 172l30 9M238 192l30 9" stroke="#31584a" stroke-width="3"/>
    <g fill="none" stroke="#5f9a3e" stroke-width="5">${[[120, 264], [150, 284], [184, 272], [214, 290], [228, 258], [166, 248]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
    <path d="M270 400 338 30M292 404 352 42" stroke="#5b2a1c" stroke-width="8" stroke-linecap="round"/>`),

  cake: post('A birthday cake with lit candles', `
    <rect width="360" height="420" fill="#3b2a4f"/>
    <circle cx="180" cy="170" r="170" fill="#5a3b66"/><circle cx="180" cy="160" r="112" fill="#7d4c74"/>
    <path d="M0 26q90 56 180 14T360 30" fill="none" stroke="#241832" stroke-width="3"/>
    ${[[26, 41, '#f2951f'], [78, 58, '#62b6a8'], [130, 56, '#f2d16b'], [184, 38, '#e2674a'], [238, 24, '#62b6a8'], [292, 20, '#f2951f'], [336, 26, '#f2d16b']].map(([x, y, c]) => `<path d="M${x - 13} ${y}h26l-13 27z" fill="${c}"/>`).join('')}
    <rect y="346" width="360" height="74" fill="#241832"/>
    <ellipse cx="180" cy="346" rx="142" ry="17" fill="#e8dfeb"/>
    <path d="M70 246h220v84q-110 26-220 0z" fill="#f6d3c4"/><path d="M70 288q110 26 220 0v12q-110 26-220 0z" fill="#e2674a"/>
    <ellipse cx="180" cy="246" rx="110" ry="24" fill="#fff4ea"/>
    <path d="M70 246q4 34 20 34t18-18q8 34 26 34t20-26q10 22 26 22t22-22q6 30 24 28t20-30q8 20 22 18t22-40z" fill="#fff4ea"/>
    ${[110, 145, 180, 215, 250].map((x, i) => `<g transform="translate(${x} ${i % 2 ? 190 : 183})"><rect x="-4" width="8" height="58" rx="3" fill="${['#62b6a8', '#f2d16b', '#e2674a'][i % 3]}"/><circle cy="-13" r="21" fill="#ffd98a" opacity=".25"/><path d="M0-26q10 13 0 23q-10-10 0-23z" fill="#ffd25e"/></g>`).join('')}`),

  bike: post('An old bicycle leaning against a painted wall', `
    <rect width="360" height="420" fill="#e9b44c"/><rect y="322" width="360" height="98" fill="#8d8f93"/><rect y="312" width="360" height="13" fill="#6f7176"/>
    <path d="M0 352h360" stroke="#7c7e83" stroke-width="3"/>
    <g fill="#dca43a"><rect x="20" y="40" width="64" height="24"/><rect x="292" y="66" width="68" height="24"/><rect x="250" y="38" width="62" height="24"/><rect x="0" y="180" width="46" height="24"/><rect x="304" y="208" width="56" height="24"/></g>
    <rect x="112" y="34" width="116" height="128" fill="#24506b"/><path d="M170 34v128M112 96h116" stroke="#f3ead9" stroke-width="7"/><rect x="112" y="34" width="116" height="128" fill="none" stroke="#f3ead9" stroke-width="10"/>
    <g fill="none" stroke="#22272f"><circle cx="98" cy="294" r="56" stroke-width="7"/><circle cx="262" cy="294" r="56" stroke-width="7"/><g stroke-width="1.5" opacity=".55">${rep(8, i => { const a = i * Math.PI / 8, c = Math.cos(a) * 54, s = Math.sin(a) * 54; return `<path d="M${98 - c} ${294 - s}L${98 + c} ${294 + s}M${262 - c} ${294 - s}L${262 + c} ${294 + s}"/>`; })}</g></g>
    <g fill="none" stroke="#b8371f" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M98 294 140 216h96l-64 78zM140 216l32 78M262 294 232 198"/></g>
    <path d="M140 216l-7-20M232 198l-4-16h28q10 4 4 14" fill="none" stroke="#22272f" stroke-width="7" stroke-linecap="round"/><path d="M110 190h46q6 10-8 11h-28q-10-2-10-11z" fill="#4a2d1e"/>
    <circle cx="172" cy="294" r="13" fill="#22272f"/><path d="M172 294l15 23h12" stroke="#22272f" stroke-width="5" fill="none"/>
    <path d="M242 204h44l-6 38h-34z" fill="#c9905a"/><path d="M244 216h40M246 229h36" stroke="#a87142" stroke-width="3"/>`),

  library: post('A desk by a rainy window with books and a mug', `
    <rect width="360" height="420" fill="#d8d2c4"/><rect x="36" y="24" width="288" height="252" fill="#6d8aa0"/>
    <path d="M36 210h34v-50h26v-34l16-22 16 22v62h34v-30h44v46h30v-70h28v34h60v108H36z" fill="#4d677d"/>
    <path d="M36 246q60-34 120-12t168-10v52H36z" fill="#3b5a52"/>
    <g stroke="#b9cddb" stroke-width="2.5" stroke-linecap="round" opacity=".75">${rep(26, i => `<path d="M${48 + (i * 47) % 266} ${38 + (i * 71) % 206}l-4 15"/>`)}</g>
    <path d="M180 24v252M36 124h288" stroke="#f3efe4" stroke-width="8"/><rect x="36" y="24" width="288" height="252" fill="none" stroke="#f3efe4" stroke-width="13"/><rect x="22" y="276" width="316" height="13" fill="#f3efe4"/>
    <rect y="334" width="360" height="86" fill="#8a5a3a"/><rect y="334" width="360" height="9" fill="#a26c47"/>
    <g><rect x="44" y="312" width="120" height="22" rx="2" fill="#b8371f"/><rect x="54" y="290" width="104" height="22" rx="2" fill="#24506b"/><rect x="48" y="270" width="96" height="20" rx="2" fill="#e9b44c"/><path d="M58 316v14M66 294v14M60 274v12" stroke="#fff" stroke-width="3" opacity=".6"/></g>
    <path d="M182 366l58-13 58 13v28l-58-11-58 11z" fill="#fffaf0"/><path d="M240 353v30M196 371l34-8M196 380l34-8M250 363l34 8M250 372l34 8" stroke="#b5ab98" stroke-width="2.5"/>
    <path d="M240 290h46v34q0 12-12 12h-22q-12 0-12-12z" fill="#fff"/><path d="M286 300q20 0 18 13t-20 11" fill="none" stroke="#fff" stroke-width="6"/><path d="M254 280q-6-10 0-18t0-18M272 280q-6-10 0-18t0-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`),

  tent: post('A glowing tent under the stars', `
    <defs><linearGradient id="tn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1a36"/><stop offset="1" stop-color="#2f5570"/></linearGradient></defs>
    <rect width="360" height="420" fill="url(#tn)"/>
    <g fill="#f5efd8">${rep(46, i => `<circle cx="${(i * 83 + 17) % 360}" cy="${(i * 59 + 11) % 226}" r="${i % 7 === 0 ? 2.4 : 1.2}"/>`)}</g>
    <circle cx="286" cy="70" r="25" fill="#f5efd8"/><circle cx="276" cy="63" r="23" fill="#142341"/>
    <path d="M0 262l80-70 46 36 64-78 70 82 40-30 60 54v160H0z" fill="#1a3148"/><path d="M0 310q90-30 180-12t180-8v130H0z" fill="#14252f"/>
    <ellipse cx="180" cy="366" rx="150" ry="17" fill="#e9a53f" opacity=".25"/>
    <path d="M180 236 284 362H76z" fill="#f2a93c"/><path d="M180 236 222 362h-84z" fill="#ffd98a"/><path d="M180 248v114" stroke="#c97c1e" stroke-width="3"/><path d="M180 236 76 362M180 236l104 126" stroke="#d98a24" stroke-width="5" stroke-linecap="round"/>
    <path d="M76 362l-24 13M284 362l24 13" stroke="#c9d3d8" stroke-width="2"/>
    <g fill="#0d1a21"><path d="M26 336l19-72 19 72zM304 330l19-84 19 84z"/></g>`),

  dog: post('A brown dog asleep on a green sofa', `
    <rect width="360" height="420" fill="#f0e2cf"/><rect x="218" y="36" width="104" height="80" fill="#fff" stroke="#c9905a" stroke-width="7"/><path d="M226 108l28-38 20 22 14-14 26 30z" fill="#62b6a8"/>
    <rect y="356" width="360" height="64" fill="#c9905a"/>
    <rect x="22" y="176" width="316" height="146" rx="30" fill="#3f7a63"/><path d="M180 182v88" stroke="#33654f" stroke-width="4"/><rect x="8" y="226" width="54" height="126" rx="22" fill="#4b8d73"/><rect x="298" y="226" width="54" height="126" rx="22" fill="#4b8d73"/><rect x="52" y="274" width="256" height="72" rx="14" fill="#4b8d73"/><path d="M40 352v20M320 352v20" stroke="#4a2d1e" stroke-width="10"/>
    <path d="M122 280q8-62 82-58 74 2 76 58z" fill="#9a6036"/><path d="M276 270q26 2 18-26" fill="none" stroke="#9a6036" stroke-width="13" stroke-linecap="round"/>
    <path d="M78 258q0-40 42-40 44 0 46 34 0 30-34 30H98q-20 0-20-24z" fill="#ad7044"/><ellipse cx="90" cy="264" rx="22" ry="17" fill="#f3ddc4"/><ellipse cx="75" cy="257" rx="8" ry="6" fill="#2a1a12"/>
    <path d="M106 246q8 7 16 0" fill="none" stroke="#2a1a12" stroke-width="4" stroke-linecap="round"/><path d="M138 220q32 2 28 50-22 8-30-14-6-20 2-36z" fill="#6f4222"/>
    <path d="M120 282h74q8-14-8-16h-62q-12 4-4 16z" fill="#ad7044"/>
    <g fill="#8b98a8" font-family="system-ui,sans-serif" font-weight="700"><text x="62" y="200" font-size="22">z</text><text x="44" y="176" font-size="28">z</text></g>`),

  sea: post('Two swimmers in a grey-green sea', `
    <rect width="360" height="420" fill="#cfdcdf"/><path d="M0 100q60-24 130-10t230-16v60H0z" fill="#b6c8cd"/><path d="M0 144l70-18 50 8 80-20 60 18 100-10v30H0z" fill="#7d979f"/>
    ${rep(6, i => `<path d="M0 ${152 + i * 46}${rep(6, j => `q${15} ${i % 2 ? -13 : -9} 30 0t30 0`)}V420H0z" fill="${['#6fa3a6', '#5b9396', '#4a8387', '#3c7278', '#2f6068', '#244f58'][i]}"/>`)}
    <g><path d="M118 258q0-24 20-24t20 24z" fill="#e2674a"/><path d="M120 258q0 22 18 22t18-22z" fill="#e6b592"/><path d="M98 280h82" stroke="#e8f3f3" stroke-width="5" stroke-linecap="round"/></g>
    <g><path d="M222 232q0-21 18-21t18 21z" fill="#e9b44c"/><path d="M224 232q0 19 16 19t16-19z" fill="#8a5a3a"/><path d="M204 252h74M258 240l28-30" stroke="#e8f3f3" stroke-width="5" stroke-linecap="round"/><path d="M256 246l26-34" stroke="#8a5a3a" stroke-width="10" stroke-linecap="round"/></g>
    <path d="M54 62q10-11 18 0 8-11 18 0M274 42q8-9 15 0 7-9 15 0" fill="none" stroke="#4d677d" stroke-width="4" stroke-linecap="round"/>`),

  basil: post('A small basil plant on a windowsill', `
    <rect width="360" height="420" fill="#f7e6c8"/><rect x="60" y="0" width="240" height="306" fill="#bfe0e6"/><circle cx="236" cy="80" r="33" fill="#fff3c4"/><path d="M60 248q70-40 130-16t110-14v88H60z" fill="#9cc7a1"/>
    <path d="M180 0v306" stroke="#fff" stroke-width="9"/><path d="M60 0v306h240V0" fill="none" stroke="#fff" stroke-width="15"/><rect x="30" y="306" width="300" height="20" fill="#fff"/><rect x="30" y="326" width="300" height="8" fill="#dcc7a2"/>
    <path d="M134 226h92l-12 80h-68z" fill="#cf6a3f"/><rect x="126" y="212" width="108" height="24" rx="4" fill="#e07f52"/>
    <path d="M180 214q-4-60 0-96M180 188q-26-12-38-36M180 180q26-12 42-40" fill="none" stroke="#3f7a3a" stroke-width="6" stroke-linecap="round"/>
    <g fill="#5aa04c">${[[180, 106, 0], [140, 146, -50], [222, 136, 50], [152, 180, -75], [210, 178, 75], [166, 132, -28], [196, 128, 28]].map(([x, y, r], i) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 20q-25-22 0-46 25 24 0 46z" fill="${i % 2 ? '#4a8c3e' : '#68b257'}"/>`).join('')}</g>`),

  pancakes: post('A stack of pancakes with syrup', `
    <rect width="360" height="420" fill="#62b6a8"/><path d="M0 0h360v196H0z" fill="#76c4b6"/><g fill="#6bbcae">${rep(5, i => `<rect x="${i * 80 - 10}" width="36" height="196"/>`)}</g>
    <rect y="306" width="360" height="114" fill="#f3ead9"/><ellipse cx="180" cy="334" rx="146" ry="27" fill="#d9ccb2"/><ellipse cx="180" cy="324" rx="142" ry="25" fill="#fff"/>
    ${rep(7, i => { const y = 306 - i * 21, x = 180 + [0, 6, -5, 4, -6, 3, -1][i]; return `<rect x="${x - 98}" y="${y - 17}" width="196" height="23" rx="11.5" fill="#b86b2c"/><rect x="${x - 98}" y="${y - 20}" width="196" height="16" rx="8" fill="#eeb566"/>`; })}
    <path d="M102 164q0-13 78-13t78 13q4 14-10 14-6 0-6 18t-11 18-9-30-14-6-10 34-12 16-10-40-22-8-11 24-11 10-9-24-22-12q-13 2-11-14z" fill="#8a4316"/>
    <rect x="158" y="130" width="44" height="28" rx="5" fill="#fff0a8"/><path d="M158 144h44" stroke="#f0d774" stroke-width="3"/>`),

  canal: post('A quiet canal with a stone bridge', `
    <rect width="360" height="420" fill="#f3d9b1"/><circle cx="92" cy="84" r="30" fill="#fff0d0"/><path d="M0 190q50-54 110-32t120-26 130 16v92H0z" fill="#c78a4a"/><path d="M0 214q70-40 140-20t220-14v60H0z" fill="#7a8f4a"/>
    <path d="M30 246V190q150-54 300 0v56h-72q-10-58-78-58t-78 58z" fill="#a39a8c"/><path d="M30 190q150-54 300 0" fill="none" stroke="#8b8274" stroke-width="12"/><path d="M102 246q10-58 78-58t78 58" fill="none" stroke="#867d6f" stroke-width="9"/>
    <path d="M40 420 102 244h156l62 176z" fill="#4d7f86"/><path d="M114 250q8 40 66 40t66-40z" fill="#3c6870"/><path d="M96 330h86M188 366h100M80 396h80" stroke="#7aa8ac" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 420V250l102-6L40 420zM360 420V250l-102-6 62 176z" fill="#8a9b4e"/><path d="M258 244l26-1 76 100v77h-40z" fill="#d8c3a0"/>
    <g stroke="#5f7037" stroke-width="5" stroke-linecap="round">${rep(7, i => `<path d="M${12 + i * 9} ${352 + i * 2}l${-4 + i} ${-38 - (i % 3) * 9}"/>`)}</g>`),

  loaf: post('A round loaf of bread on a wooden board', `
    <rect width="360" height="420" fill="#3f6d7a"/><path d="M0 0h360v250H0z" fill="#4d7f8d"/><path d="M0 250h360" stroke="#35606c" stroke-width="5"/>
    <rect x="30" y="296" width="290" height="34" rx="12" fill="#c98b55"/><rect x="30" y="318" width="290" height="12" rx="6" fill="#a36d3d"/><circle cx="300" cy="308" r="6" fill="#a36d3d"/>
    <path d="M62 298q-10-122 114-126 122 4 112 126z" fill="#a8612b"/><path d="M76 284q0-100 100-102 98 2 98 102-98 20-198 0z" fill="#c67c3a"/>
    <g fill="none" stroke="#f6dcae" stroke-width="13" stroke-linecap="round"><path d="M122 270q-4-40 22-68"/><path d="M172 276q-4-44 18-78"/><path d="M222 272q0-36 8-58"/></g>
    <g fill="#fff4dd" opacity=".75">${rep(22, i => `<circle cx="${90 + (i * 53) % 172}" cy="${206 + (i * 31) % 74}" r="${1.6 + i % 3}"/>`)}</g>
    <path d="M40 372l150-16 4 14-152 16z" fill="#dfe6ea"/><rect x="190" y="350" width="96" height="20" rx="9" transform="rotate(-5 238 360)" fill="#2f2440"/>`),

  guitar: post('An acoustic guitar leaning against a wall', `
    <rect width="360" height="420" fill="#d98f74"/><rect y="346" width="360" height="74" fill="#7a4a3a"/><rect y="336" width="360" height="13" fill="#f3e3d3"/>
    <rect x="36" y="52" width="78" height="104" fill="#fffaf0"/><circle cx="75" cy="94" r="20" fill="#e9b44c"/><path d="M50 136h50" stroke="#24506b" stroke-width="7"/>
    <g transform="rotate(9 200 220)"><rect x="187" y="34" width="26" height="170" fill="#4a2d1e"/><path d="M182 6h36l-4 42h-28z" fill="#33201a"/><g fill="#f3ead9"><circle cx="178" cy="16" r="5"/><circle cx="178" cy="34" r="5"/><circle cx="222" cy="16" r="5"/><circle cx="222" cy="34" r="5"/></g>
    <path d="M200 168c44-6 60 22 50 52-4 14 0 20 12 34 30 40 2 104-62 104s-92-64-62-104c12-14 16-20 12-34-10-30 6-58 50-52z" fill="#8a4a20"/><path d="M200 176c38-5 52 18 43 45-5 17 0 25 12 39 24 34 0 90-55 90s-79-56-55-90c12-14 17-22 12-39-9-27 5-50 43-45z" fill="#e8ab57"/>
    <circle cx="200" cy="240" r="25" fill="#33201a"/><circle cx="200" cy="240" r="29" fill="none" stroke="#8a4a20" stroke-width="3"/><rect x="172" y="304" width="56" height="10" rx="3" fill="#4a2d1e"/><path d="M192 48v258M197.5 48v258M203 48v258M208 48v258" stroke="#fff4dd" stroke-width="1.5"/></g>`),

  snow: post('A snowman with a red scarf in a park', `
    <rect width="360" height="420" fill="#a9c3d6"/><path d="M0 250q80-46 170-20t190-24v214H0z" fill="#d5e3ec"/>
    ${[[52, 250, 1], [306, 240, 1.2], [262, 226, .7]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-6" width="12" height="26" fill="#5b3b2a"/><path d="M0-120 42-40H20L48 4H-48L-20-40H-42z" fill="#2f5a50"/><path d="M0-120 18-86Q0-96-18-86z" fill="#fff"/></g>`).join('')}
    <path d="M0 322q120-34 220-14t140-10v122H0z" fill="#f4f8fb"/><ellipse cx="188" cy="372" rx="104" ry="14" fill="#c6d7e3"/>
    <circle cx="184" cy="310" r="66" fill="#fff"/><circle cx="184" cy="214" r="46" fill="#fff"/><path d="M184 376a66 66 0 0 0 64-50q-40 30-90 44 12 6 26 6z" fill="#dfe9f1"/>
    <path d="M120 290 70 246M74 250l-20 2M76 252l-4-20M246 288l48-34M290 257l20 4M288 258l6-18" stroke="#5b3b2a" stroke-width="6" stroke-linecap="round"/>
    <path d="M142 244q42 24 84 0l4 18q-46 24-92 0z" fill="#c43f24"/><path d="M206 262l28-6 10 64-26 4z" fill="#a8321b"/>
    <g fill="#22272f"><circle cx="168" cy="204" r="5"/><circle cx="200" cy="204" r="5"/><circle cx="184" cy="292" r="5"/><circle cx="184" cy="318" r="5"/><rect x="140" y="168" width="88" height="10" rx="4"/><rect x="154" y="116" width="60" height="56" rx="4"/></g><path d="M184 214l38 10-38 4z" fill="#f2951f"/>
    <g fill="#fff">${rep(34, i => `<circle cx="${(i * 97 + 20) % 360}" cy="${(i * 67 + 14) % 300}" r="${2 + i % 3}"/>`)}</g>`),

  kite: post('A kite high above a sandy beach', `
    <rect width="360" height="420" fill="#8fcbd8"/><g fill="#fff" opacity=".85"><path d="M30 120q6-24 32-20 16-22 38-4 26-2 26 24z"/><path d="M236 190q4-18 26-16 14-16 30-2 22 0 22 18z"/></g>
    <rect y="286" width="360" height="54" fill="#3f8a9b"/><path d="M30 304h60M130 316h84M250 302h74" stroke="#9ed0d8" stroke-width="4" stroke-linecap="round"/><path d="M0 334q90-20 180-4t180-8v98H0z" fill="#f0d49c"/><path d="M0 366q120-14 220 2t140-6v58H0z" fill="#e4c283"/>
    <path d="M246 108Q196 220 106 330" fill="none" stroke="#fff" stroke-width="2"/>
    <g transform="rotate(24 246 84)"><path d="M246 14 292 74 246 154 200 74z" fill="#e2674a"/><path d="M246 14 292 74H246z" fill="#f2d16b"/><path d="M246 154 200 74h46z" fill="#7d4c74"/><path d="M246 14v140M200 74h92" stroke="#fff" stroke-width="3"/></g>
    <path d="M214 156q-26 20-8 38t-8 40" fill="none" stroke="#b8371f" stroke-width="4"/><path d="M202 168l20 10-4-18zM196 206l22 4-10-16z" fill="#f2d16b"/>
    <g><path d="M92 376l8-34h8l8 34" fill="none" stroke="#24405c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 344q0-26 10-26t10 26z" fill="#b8371f"/><circle cx="104" cy="308" r="10" fill="#8a5a3a"/></g>`),

  chess: post('A chess board in the middle of a game', `
    <rect width="360" height="420" fill="#4a7a3e"/><path d="M0 0h360v110H0z" fill="#3c6733"/>
    <path d="M60 120h240l50 250H10z" fill="#5b3b2a"/><path d="M10 370h340v18H10z" fill="#422a1e"/>
    ${rep(6, r => rep(6, c => { const y = k => 132 + 226 * (k / 6) ** 1.12, x = (k, j) => { const p = (y(k) - 132) / 226; return 180 + (j - 3) * (36 + 16 * p); }; return `<path d="M${x(r, c).toFixed(1)} ${y(r).toFixed(1)}L${x(r, c + 1).toFixed(1)} ${y(r).toFixed(1)}L${x(r + 1, c + 1).toFixed(1)} ${y(r + 1).toFixed(1)}L${x(r + 1, c).toFixed(1)} ${y(r + 1).toFixed(1)}z" fill="${(r + c) % 2 ? '#a36d3d' : '#f3dfb8'}"/>`; }))}
    ${[[124, 190, .8, 0], [200, 184, .8, 0], [238, 226, .9, 0], [160, 268, 1, 1], [256, 306, 1.15, 1], [88, 340, 1.25, 1]].map(([x, y, k, w]) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${w ? '#fffaf0' : '#22272f'}"><ellipse cy="2" rx="19" ry="7"/><path d="M-14 0q10-12 7-34H7q-3 22 7 34z"/><circle cy="-42" r="13"/></g>`).join('')}
    <g transform="translate(196 344) scale(1.2)" fill="#fffaf0"><ellipse cy="2" rx="21" ry="7"/><path d="M-16 0q12-18 7-62H9q-5 44 7 62z"/><path d="M-15-62h30l5-20-12 8-8-14-8 14-12-8z"/><circle cy="-92" r="4"/></g>`)
};

// Short animated "videos". They only move while .playing is set by the player.
const CLIPS = {
  train: clip('View from a train window', `
    <rect width="360" height="560" fill="#f4c99a"/><circle cx="262" cy="150" r="42" fill="#fff0c9"/>
    <g class="a pan" style="--d:20s"><path d="M0 300l60-70 60 50 70-90 80 90 90-40 60-40 60 70 60-50 70-20 50 60 60-20V560H0z" fill="#c98577"/></g>
    <g class="a pan" style="--d:9s"><path d="M0 350q90-70 180-20t180 10 180-30 180 40V560H0z" fill="#7d8f5a"/>${rep(12, i => `<path d="M${i * 60 + 18} 356v-26" stroke="#4a3a28" stroke-width="5"/><circle cx="${i * 60 + 18}" cy="322" r="${14 + (i % 3) * 4}" fill="#5f7444"/>`)}</g>
    <g class="a pan" style="--d:3s"><rect y="410" width="760" height="150" fill="#566b3a"/>${rep(8, i => `<path d="M${i * 90 + 20} 440v-150M${i * 90 + 4} 304h32" stroke="#33281c" stroke-width="7"/>`)}<path d="M0 310q45 22 90 0t90 0 90 0 90 0 90 0 90 0 90 0 90 0" fill="none" stroke="#33281c" stroke-width="2"/></g>
    <path d="M0 0h360v560H0zM34 60v360q0 24 24 24h244q24 0 24-24V60q0-24-24-24H58q-24 0-24 24z" fill="#29405a" fill-rule="evenodd"/><rect x="34" y="36" width="292" height="408" rx="24" fill="none" stroke="#9fb0bf" stroke-width="6"/>
    <rect y="474" width="360" height="18" fill="#9fb0bf"/><path d="M236 474v-44h38v44z" fill="#fff"/><path d="M232 430h46v-8h-46z" fill="#b8371f"/>`),

  lemons: clip('Two hands juggling three lemons', `
    <rect width="360" height="560" fill="#24506b"/><circle cx="180" cy="300" r="190" fill="#2d6080"/>
    ${rep(3, i => `<g class="a jx" style="--del:${-i * .8}s"><g class="a jy" style="--del:${-i * .8}s"><g transform="translate(96 396)"><ellipse rx="27" ry="21" fill="#f2d16b"/><ellipse rx="33" ry="7" fill="#f2d16b"/><path d="M-12-9q8-6 16-4" stroke="#fff3b8" stroke-width="4" fill="none" stroke-linecap="round"/></g></g></g>`)}
    <g fill="#e6b592"><path d="M52 424h88q4 38-30 42v94H78v-94q-30-6-26-42z"/><path d="M220 424h88q4 38-26 42v94h-32v-94q-34-4-30-42z"/></g><path d="M66 500h56v60H66zM238 500h56v60h-56z" fill="#e2674a"/>`),

  record: clip('A record turning on a player', `
    <rect width="360" height="560" fill="#b8371f"/><rect x="24" y="110" width="312" height="340" rx="18" fill="#8a5a3a"/><rect x="36" y="122" width="288" height="316" rx="10" fill="#d9ab78"/>
    <g class="a spin"><circle cx="164" cy="284" r="120" fill="#1b1d24"/><g fill="none" stroke="#333844" stroke-width="2">${[108, 96, 84, 72, 60].map(r => `<circle cx="164" cy="284" r="${r}"/>`).join('')}</g><path d="M164 284 92 202A108 108 0 0 1 130 182z M164 284l72 82a108 108 0 0 1-38 20z" fill="#fff" opacity=".09"/><circle cx="164" cy="284" r="42" fill="#62b6a8"/><path d="M140 272h48M146 296h36" stroke="#1b1d24" stroke-width="4" stroke-linecap="round"/></g><circle cx="164" cy="284" r="5" fill="#f3ead9"/>
    <circle cx="296" cy="162" r="21" fill="#f3ead9"/><path d="M296 162l6 136-56 48" fill="none" stroke="#f3ead9" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M254 338l-18 18" stroke="#22272f" stroke-width="15" stroke-linecap="round"/><circle cx="296" cy="404" r="15" fill="#22272f"/>`),

  boat: clip('A paper boat on moving water in the rain', `
    <rect width="360" height="560" fill="#8ea5b5"/><path d="M0 120q70-40 160-16t200-20v110H0z" fill="#7d96a8"/>
    <g class="a rain" stroke="#dbe6ee" stroke-width="3" stroke-linecap="round">${rep(40, i => `<path d="M${(i * 67) % 370} ${(i * 103) % 620 - 60}l-5 22"/>`)}</g>
    <g class="a pan" style="--d:12s"><path d="M0 330${rep(12, () => 'q15-16 30 0t30 0')}V560H0z" fill="#557f93"/></g>
    <g class="a bob"><path d="M92 306h176l-40 62h-96z" fill="#fff"/><path d="M180 208l58 98H122z" fill="#f4f1ea"/><path d="M180 208v98h58z" fill="#dcd8ce"/><path d="M92 306l88 22 88-22-40 62h-96z" fill="#eae6dc"/></g>
    <g class="a pan" style="--d:7s"><path d="M0 366${rep(12, () => 'q15-18 30 0t30 0')}V560H0z" fill="#3f6a80"/></g><g class="a pan" style="--d:4.5s"><path d="M0 430${rep(12, () => 'q15-20 30 0t30 0')}V560H0z" fill="#2d5468"/></g>`),

  kettle: clip('A kettle coming to the boil on a stove', `
    <rect width="360" height="560" fill="#f0e2cf"/><g fill="#e4d3ba">${rep(20, i => `<rect x="${(i % 4) * 92 + 4}" y="${Math.floor(i / 4) * 84 + 4}" width="84" height="76" rx="3"/>`)}</g>
    <g fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"><path class="a steam" d="M84 214q-22-26 0-52t0-52"/><path class="a steam" style="--del:-1.1s" d="M58 218q-22-26 0-52t0-52"/></g>
    <g class="a shake"><path d="M112 264q68-94 136 0" fill="none" stroke="#22272f" stroke-width="13" stroke-linecap="round"/><path d="M124 300 74 232l-18 8 34 100z" fill="#c43f24"/><path d="M104 400q-12-132 76-132t76 132q0 14-14 14H118q-14 0-14-14z" fill="#e2674a"/><path d="M128 388q-6-84 30-100" fill="none" stroke="#f3a583" stroke-width="10" stroke-linecap="round"/><circle cx="180" cy="262" r="11" fill="#22272f"/></g>
    <rect x="76" y="424" width="208" height="12" rx="4" fill="#22272f"/><g class="a flame" fill="#3f8fc9">${rep(7, i => `<path d="M${108 + i * 24} 446q9-13 0-22q-9 9 0 22z"/>`)}</g><rect y="446" width="360" height="114" fill="#4a5563"/><g fill="#d5dbe2"><circle cx="90" cy="500" r="17"/><circle cx="180" cy="500" r="17"/><circle cx="270" cy="500" r="17"/></g>`),

  mill: clip('A windmill turning in the evening', `
    <rect width="360" height="560" fill="#f2b27a"/><path d="M0 0h360v170H0z" fill="#e8956c"/><circle cx="286" cy="330" r="46" fill="#fff0c9"/>
    <path d="M0 400q90-40 190-14t170-18v192H0z" fill="#8a7a4a"/><path d="M112 520l22-250q30-34 60 0l22 250z" fill="#f3ead9"/><path d="M164 520h52l-22-250q-14-16-30-17z" fill="#dccdb4"/><path d="M128 276q6-46 36-46t36 46z" fill="#5b3b2a"/>
    <rect x="150" y="466" width="30" height="54" rx="15" fill="#5b3b2a"/><rect x="154" y="352" width="22" height="30" rx="3" fill="#24506b"/>
    <path d="M0 506q120-26 220-6t140-8v68H0z" fill="#5f6a34"/><g>${rep(13, i => `<path d="M${14 + i * 28} ${548 - i % 3 * 8}v-24" stroke="#3c4a22" stroke-width="4"/><circle cx="${14 + i * 28}" cy="${520 - i % 3 * 8}" r="8" fill="${['#e2674a', '#f2d16b', '#b8371f'][i % 3]}"/>`)}</g>
    <g class="a spin" style="animation-duration:9s">${rep(4, i => `<g transform="rotate(${i * 90 + 20} 164 284)"><path d="M164 284V128" stroke="#33201a" stroke-width="7" stroke-linecap="round"/><path d="M168 138h34v112h-34z" fill="#fffaf0" stroke="#33201a" stroke-width="4"/><path d="M168 166h34M168 194h34M168 222h34M185 138v112" stroke="#33201a" stroke-width="2.5"/></g>`)}<circle cx="164" cy="284" r="13" fill="#33201a"/></g>`),

  cat: clip('A cat on a windowsill watching a bird', `
    <rect width="360" height="560" fill="#d9775a"/><rect x="40" y="60" width="280" height="340" fill="#cfe4ea"/><path d="M40 330q80-50 150-20t130-20v110H40z" fill="#8db48e"/>
    <g class="a fly"><path d="M0 170q16-20 28 0 12-20 28 0" fill="none" stroke="#22272f" stroke-width="6" stroke-linecap="round"/></g>
    <path d="M180 60v340" stroke="#fff" stroke-width="9"/><rect x="40" y="60" width="280" height="340" fill="none" stroke="#fff" stroke-width="15"/><rect x="16" y="400" width="328" height="24" fill="#fff"/><rect y="424" width="360" height="136" fill="#c4644a"/>
    <g fill="#22272f"><path d="M136 400q-12-96 44-118 58 20 46 118z"/><path d="M144 290q-6-50 36-52t36 52q-4 26-36 26t-36-26z"/><path d="M146 264l-2-44 28 22zM214 264l2-44-28 22z"/></g>
    <path class="a tail" d="M216 396q34 20 30 66t26 50" fill="none" stroke="#22272f" stroke-width="15" stroke-linecap="round"/>`)
};

const FRIENDS = [
  { by: 'Mia', ago: '2 h', pic: 'hill', text: 'Up the hill before lectures. Worth the 6 am alarm.' },
  { by: 'Leo', ago: '3 h', pic: 'ramen', text: 'First ramen that did not come out of a packet.' },
  { by: 'Priya', ago: '5 h', pic: 'cake', text: 'Turned 21. The candles nearly won.' },
  { by: 'Sam', ago: '6 h', pic: 'bike', text: 'New to me, old to everyone else.' },
  { by: 'Noor', ago: '8 h', pic: 'library', text: 'Third floor, window seat. Come and find me.' },
  { by: 'Jonas', ago: '11 h', pic: 'tent', text: 'Two stoves, one working. Best night in weeks.' },
  { by: 'Ella', ago: '14 h', pic: 'dog', text: 'Biscuit has moved in on the new sofa.' },
  { by: 'Kai', ago: '19 h', pic: 'sea', text: 'Nine degrees. We went in anyway.' },
  { by: 'Ines', ago: '1 d', pic: 'basil', text: 'Basil update: still alive.' },
  { by: 'Mia', ago: '1 d', pic: 'loaf', text: 'First loaf. Dense, but mine.' },
  { by: 'Noor', ago: '1 d', pic: 'guitar', text: 'Three chords down. Sorry, neighbours.' },
  { by: 'Kai', ago: '2 d', pic: 'snow', text: 'He lasted until lunch.' },
  { by: 'Priya', ago: '2 d', pic: 'kite', text: 'Finally enough wind.' },
  { by: 'Jonas', ago: '2 d', pic: 'chess', text: 'Lost in nine moves. Rematch tomorrow.' }
];
const REELS = [
  { by: 'slow.railways', clip: 'train', text: 'Twenty seconds of nothing but hills' },
  { by: 'juggle.daily', clip: 'lemons', text: 'Day 40: three lemons' },
  { by: 'side.b', clip: 'record', text: 'The quiet bit before track one' },
  { by: 'paper.fleet', clip: 'boat', text: 'She floats' },
  { by: 'tea.first', clip: 'kettle', text: 'Wait for it' },
  { by: 'old.mills', clip: 'mill', text: 'Round and round' }
];
const EXTRA = [
  { by: 'Leo', ago: '3 d', pic: 'pancakes', text: 'Pancake count: seven.' },
  { by: 'Sam', ago: '3 d', pic: 'canal', text: 'Followed the canal until the snacks ran out.' },
  { by: 'window.cat', clip: 'cat', text: 'Bird television' }
];
