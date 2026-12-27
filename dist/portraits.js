/** Hand-drawn SVG portraits. All geometry and colors are local. */
let portraitSerial = 0;
export const PORTRAIT_CAST = {
  tank: { name:'大耳狗', color:'#00aca1', dark:'#422936', light:'#ffe4b9', skin:'#fffbef', accent:'#ffc247' },
  fighter: { name:'小元宝', color:'#ff5143', dark:'#542e39', light:'#ffac8b', skin:'#ffcea4', accent:'#ffbc40' },
  mage: { name:'美乐蒂', color:'#ff659b', dark:'#872f62', light:'#ffa0bc', skin:'#fffdf6', accent:'#54dcb1' },
  marksman: { name:'小黄鸭', color:'#009bd9', dark:'#225474', light:'#ffba19', skin:'#ffd119', body:'#ffd119', accent:'#ff8b21' },
  assassin: { name:'库洛米', color:'#853df2', dark:'#17152a', light:'#b39af7', skin:'#cdc2ff', body:'#17152a', accent:'#ff679d' },
};
const CAST = PORTRAIT_CAST;
const portraitId = id => typeof id === 'string' && Object.hasOwn(CAST,id) ? id : 'mage';
function safe(s) { return String(s).replace(/[^a-zA-Z0-9_-]/g,''); }

const oval = (x,y,rx,ry,fill,width=0) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke-width="${width}"/>`;
const path = (d,fill='none',width=5,stroke) =>
  `<path d="${d}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''} stroke-width="${width}"/>`;
const pair = draw => draw(false) + `<g transform="translate(320 0) scale(-1 1)">${draw(true)}</g>`;
const sparkle = (x,y,r) => `<path transform="translate(${x} ${y}) scale(${r})" d="M0 -1Q.12 -.12 1 0Q.12 .12 0 1Q-.12 .12 -1 0Q-.12 -.12 0 -1" fill="white" stroke="none"/>`;

function face(iris, wink=false) {
  return pair(right =>
    oval(88,234,20,11,'#ff99ab') + oval(right?95:81,231,6,3.5,'white') +
    (wink && right ? path('M92 205Q108 179 126 201','none',12) :
      oval(109,196,19,23,iris,4) + oval(109,208,11,6,'#ffffff40') +
      oval(right?115:103,187,8,8,'white'))
  );
}

function flower(g,x,y,size) {
  return `<use href="#${g}-flower" transform="translate(${x} ${y}) scale(${size})"/>`;
}

function flowerDefinition(g) {
  return `<g id="${g}-flower">
    ${[0,72,144,216,288].map(a => `<g transform="rotate(${a})">${oval(0,-20,15,19,'#fff9ef',3)}</g>`).join('')}
    ${oval(0,0,15,15,'#ffcd46',4)}${oval(-4,-6,5,3,'white')}</g>`;
}

function bodyTank(skin,h) {
  return pair(() => path('M97 119C32 87 37 168 18 227C1 303 82 321 93 247Z','#ac5523',8) +
    path('M32 243Q26 268 51 277','none',8,'#854637')) +
    oval(160,181,107,101,skin,8) +
    path('M134 95Q119 59 158 75Q180 44 193 85','#fff') +
    pair(() => oval(109,123,40,31,h.accent,7) + oval(109,123,29,21,h.color,4) +
      path('M99 130L118 113','none',9,'white')) +
    path('M148 123H172','none',10) +
    oval(160,231,36,25,'white') + face('#422936') +
    path('M139 224C136 239 156 242 160 228C164 242 184 239 181 224','none',9) +
    sparkle(61,248,12) +
    `<g data-part="cinnamon-shield" transform="translate(48 75) scale(.7)">${oval(160,338,81,70,h.accent,6)}
    ${oval(160,335,69,59,h.color,4)}
    ${path('M160 335C179 316 196 353 161 357C119 362 111 307 153 300C213 290 239 362 178 381','none',15,h.skin)}</g>` +
    pair(() => oval(96,312,24,22,skin,5));
}

function bodyFighter(skin,h) {
  return pair(() => oval(49,203,25,30,skin,5)) +
    oval(160,181,119,106,skin,8) +
    path('M52 136Q160 89 268 136L255 112Q160 64 65 112Z',h.color,4) +
    path('M105 103C101 64 163 76 171 66C239 76 191 124 156 114C127 104 149 79 164 94','#884735') +
    path('M122 92Q128 84 149 80','none',7,'#e7925f') +
    pair(() => path('M92 162Q104 153 117 160','none',7)) +
    face('#542e39') + path('M138 224Q160 231 182 224C181 259 139 259 138 224Z','#ff6470',7) +
    path('M151 230V239H169V229','white',2) +
    path('M113 281Q160 300 207 281L198 323Q160 363 122 323Z','#fffaf2') +
    path('M160 327C119 300 153 288 160 305C167 288 201 300 160 327Z',h.color,5) +
    pair(() => `<g data-part="bottle-hammer" transform="translate(69 322) scale(.9) rotate(-19) translate(-69 -307)">
      <rect x="37" y="268" width="64" height="76" rx="17" fill="#fffbeb" stroke-width="5"/>
      ${path('M47 266Q43 253 60 249C50 218 88 218 78 249Q95 253 91 266Z',h.accent)}
      <rect x="34" y="260" width="70" height="20" rx="9" fill="#16bdb8" stroke-width="5"/>
      ${path('M49 293H74M49 306H61M49 319H63','none',7,'#db603d')}
      ${path('M65 239L66 235','none',4,'white')}
      <rect x="37" y="329" width="64" height="15" rx="7" fill="${h.color}" stroke-width="4"/>
      ${oval(86,332,21,17,skin,5)}</g>`);
}


function bodyMage(skin,h,g) {
  return path('M87 127C-25 119 26 42 94 68Q129 78 124 111Z',h.skin) +
    path('M183 106C198 48 276 50 246 97L222 125Z',h.skin) +
    path('M48 90Q67 77 89 94M218 86L230 78','none',12,h.color) +
    oval(160,188,125,115,'#f12675',8) +
    path('M59 216Q51 172 85 155Q105 120 148 146Q185 121 214 153Q264 151 261 209C253 301 76 300 59 216Z',skin,7) +
    path('M124 93Q149 84 171 88','none',7,h.light) +
    path('M101 116Q105 81 136 91Q132 115 101 116Z',h.accent,4) + flower(g,83,120,1.12) + face('#66355f',true) +
    oval(160,219,10,7,'#df5a7a',3) + oval(157,217,3,2,'white') +
    path('M144 233Q160 253 176 233','none',8) +
    pair(() => path('M160 317Q89 257 109 336Q97 377 160 329Z',h.accent)) +
    oval(160,321,15,15,'#ffdb65',4) +
    path('M268 278L227 353','none',16) + path('M268 278L227 353','none',8,'#54dcb1') +
    path('M247 321Q283 328 282 295Q256 294 247 321Z',h.accent,4) +
    flower(g,265,272,1.05) + oval(230,340,23,20,skin,5) + oval(94,340,23,20,skin,5);
}

function bodyMarksman(skin,h) {
  return oval(160,187,118,106,skin,8) +
    path('M120 103Q76 53 142 78Q162 48 182 78Q240 53 201 105',skin) +
    path('M50 166Q130 95 272 150Q254 76 134 101Q69 108 50 166Z',h.color) +
    path('M68 140Q166 103 280 138Q305 166 246 160Q156 133 68 156Z','#65dfff',7) +
    sparkle(138,120,15) + face('#462035') +
    oval(160,239,42,22,'#e76522',7) +
    path('M105 229C101 217 131 219 141 208Q160 193 179 208C189 219 219 217 215 229Q160 252 105 229Z',h.accent,7) +
    path('M126 225L136 222','none',4,'#fffdd1') +
    oval(149,215,4,3,h.dark) + oval(171,215,4,3,h.dark) +
    `<g data-part="water-gun" transform="translate(0 -13) rotate(-9 160 332)">
      ${path('M87 320H247V354H141L133 365H98L98 351H87Z','#136bc1')}
      <rect x="95" y="290" width="114" height="41" rx="20" fill="${h.color}" stroke-width="5"/>
      <rect x="229" y="309" width="33" height="60" rx="9" fill="#ff8b21" stroke-width="5"/>
      ${path('M117 302H159','none',7,'white')}
      ${path('M143 330L147 338L156 342L147 346L143 354L139 346L130 342L139 338Z','white',0)}
      ${oval(81,339,28,23,skin,5)}${oval(193,358,29,20,skin,5)}</g>` +
    oval(277,240,6,6,'#80efff',3) + oval(290,227,4,4,'white') +
    path('M269 276Q283 236 294 255Q301 271 269 276Z','#80efff',4);
}

function bodyAssassin(skin,h) {
  return pair(() => path('M52 145L30 75Q79 71 124 105Z',h.color) +
    path('M53 91L67 96','none',11,h.accent) + oval(32,75,12,12,h.color) +
    oval(29,72,4,3,'#9889bc')) +
    oval(160,186,125,114,h.dark,8) +
    path('M60 203C60 131 114 126 160 173C206 126 260 131 260 203C260 307 60 307 60 203Z',skin,7) +
    oval(160,220,8,6,h.accent,2) +
    face('#371533') + pair(() => path('M84 162L121 176','none',10)) +
    path('M138 235Q161 247 183 225','none',8) + path('M158 238L170 251L174 232Z','white',3) +
    `<g data-part="skull-pin" transform="translate(160 115) scale(1.28)">
      ${path('M-18 16C-51 -31 48 -43 19 16L17 29H-17Z',h.accent)}
      ${oval(-11,-12,5,3,'#ffe3f3')}${oval(-11,1,8,10,h.dark)}${oval(11,1,8,10,h.dark)}${path('M-5 28V21M5 28V21', 'none',4)}</g>` +
    path('M78 285L160 306L242 285L211 337L159 320L111 337Z',h.color) +
    path('M160 291L179 313L160 335L141 313Z',h.accent) +
    path('M214 333Q282 306 292 236L207 306Z','#e2ffff') +
    path('M185 289L232 346','none',14,h.dark) + path('M185 289L232 346','none',7,h.accent) +
    path('M208 316L167 356','none',16) +
    oval(183,344,24,20,skin,5) + oval(93,338,25,22,skin,5);
}

// Square thumbnails show y=50…370. Keep the scene behind the silhouette
// and the frame charms in the open space beside the hands.
function mirrorScene(g, left) {
  return `<g id="${g}-left">${left}</g><use href="#${g}-left" transform="translate(320 0) scale(-1 1)"/>`;
}

const SCENES = {
  tank: {
    sky:'#69c7ff', base:'#ffe4ee',
    draw:g => mirrorScene(g,
      path('M0 99Q8 82 24 92C22 51 75 54 75 83Q103 75 108 109H0Z','#fff',0) +
      path('M0 332Q9 308 30 317C39 284 87 301 85 337L124 420H0Z','#fff',0) +
      sparkle(35,139,12) + sparkle(94,62,7)),
  },
  fighter: {
    sky:'#ffac9d', base:'#fff1bc',
    draw:g => mirrorScene(g, `<g transform="translate(43 99) rotate(-25)" stroke="#d77972">
      <rect x="-17" y="-13" width="34" height="44" rx="10" fill="#fffaf0" stroke-width="3"/>
      ${path('M-11 -16Q-12 -24 -5 -25C-10 -42 10 -42 5 -25Q12 -24 11 -16Z','#ffe379',3)}
      <rect x="-19" y="-18" width="38" height="10" rx="5" fill="#93eee6" stroke-width="3"/>
      ${path('M0 20C-22 6 -5 -1 0 7C5 -1 22 6 0 20','#ff8495',0)}</g>` +
      sparkle(89,78,11) + oval(26,151,5,5,'white') +
      path('M0 283Q46 240 87 288L116 420H0Z','#ffdbcb',0)),
  },
  mage: {
    sky:'#ffc2e2', base:'#fff6b9',
    draw:g => mirrorScene(g,
      path('M0 193Q14 167 32 189Q61 162 87 212V420H0Z','#a0ebc6',0) +
      path('M33 333Q9 209 37 158M27 247Q45 226 48 207','none',4,'#48b78e') +
      path('M27 216Q8 211 14 187Q32 196 27 216M29 292Q34 262 56 266Q51 288 29 292','#54cda0',0) +
      `<g stroke="#ec8199">${flower(g,32,157,.45)}${flower(g,39,257,.41)}${flower(g,51,346,.42)}</g>`),
  },
  marksman: {
    sky:'#9cefff', base:'#43b8ef',
    draw:g => mirrorScene(g,
      path('M0 143Q27 125 63 141T160 143V420H0Z','#62dfdb',0) +
      path('M19 172H58M26 182H42M18 298H65M24 309H39M39 368H73','none',4,'#d9fffb') +
      path('M46 112L18 105C32 87 85 93 82 111C79 131 15 132 15 114Z','#74d663',3,'#39ab95') +
      path('M49 108Q26 107 26 88L40 94L49 76L58 94L72 88Q72 107 49 108Z','#ffadd8',3,'#fff') +
      oval(49,103,7,4,'#ffea83') + sparkle(31,268,12)),
  },
  assassin: {
    sky:'#58449f', base:'#e8adff',
    draw:g => path('M120 75A15 15 0 1 1 102 56A15 15 0 0 0 120 75','#ffe68a',0) +
      mirrorScene(g, sparkle(73,65,9) + sparkle(29,133,13) + sparkle(42,269,8) +
        sparkle(59,302,14) + oval(23,236,3,3,'#ffed98') + oval(112,38,3,3,'white')),
  },
};

function frameCharms(h) {
  return pair(() =>
    path('M11 294V323Q11 347 30 349','none',3,'white') +
    oval(23,341,11,11,h.accent,3) + sparkle(23,341,8) +
    oval(11,307,3,3,'white'));
}

const BODIES={tank:bodyTank,fighter:bodyFighter,mage:bodyMage,marksman:bodyMarksman,assassin:bodyAssassin};
// Use the stage clock so freeze, hero changes and disposal need no extra RAF.
const rotatingStages = new WeakSet();
export function enableHeroShowcase(stage, secondsPerTurn=12) {
  if (!Number.isFinite(secondsPerTurn) || secondsPerTurn<=0) throw new RangeError('Invalid turn duration');
  if (rotatingStages.has(stage)) return;
  rotatingStages.add(stage);
  const sample=stage.getShowcaseState;
  const yawVel=2*Math.PI/secondsPerTurn;
  stage.getShowcaseState=function(t=this.clock) {
    const state=sample.call(this,t);
    const {baseYaw,swayAmp}=state.preset, phase=t*yawVel;
    state.yaw=baseYaw+swayAmp*Math.sin(phase);
    state.yawVel=swayAmp*yawVel*Math.cos(phase);
    return state;
  };
}

/** Hero illustration as an inline SVG. Every invocation namespaces its gradients. */
export function portraitSVG(heroId, {idPrefix='',full=false}={}) {
  const id=portraitId(heroId), h=CAST[id];
  const g=`sf-${safe(idPrefix)||'portrait'}-${id}-${++portraitSerial}`;
  const scene=SCENES[id];
  const bg=`<rect width="320" height="420" fill="url(#${g}-bg)"/>
    <g data-part="portrait-scene" opacity=".68" stroke-linecap="round" stroke-linejoin="round">${scene.draw(g)}</g>
    ${full ? sparkle(42,32,17)+sparkle(273,35,11)+sparkle(269,384,14)+sparkle(49,385,9) : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 420" role="img" aria-label="${h.name}" preserveAspectRatio="xMidYMid slice"><defs>
    <linearGradient id="${g}-bg" x2="0" y2="1"><stop stop-color="${scene.sky}"/><stop offset="1" stop-color="${scene.base}"/></linearGradient>
    <linearGradient id="${g}-skin" x2=".25" y2="1"><stop stop-color="${h.skin}"/><stop offset=".65" stop-color="${h.skin}"/><stop offset="1" stop-color="${h.light}"/></linearGradient>
    <radialGradient id="${g}-body" cx=".46" cy=".52" r=".55"><stop stop-color="white" stop-opacity=".14"/><stop offset=".6" stop-color="${h.body ?? h.color}" stop-opacity="0"/><stop offset="1" stop-color="${h.dark}" stop-opacity=".3"/></radialGradient>
    <linearGradient id="${g}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".88" stop-color="#080e1b" stop-opacity="0"/><stop offset="1" stop-color="#080e1b" stop-opacity=".36"/></linearGradient>
    <linearGradient id="${g}-rim" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${h.light}"/><stop offset=".48" stop-color="${h.accent}"/><stop offset="1" stop-color="${h.dark}"/></linearGradient>
    ${id==='mage' ? flowerDefinition(g) : ''}
  </defs>${bg}<ellipse cx="164" cy="413" rx="119" ry="18" fill="#030711" opacity=".5"/>
  <g stroke="${h.dark}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    ${oval(160,357,83,79,h.body ?? h.color,6)}
    ${oval(160,357,80,76,`url(#${g}-body)`)}
    ${BODIES[id](`url(#${g}-skin)`,h,g)}
  </g><rect width="320" height="420" fill="url(#${g}-fade)"/>
  <g data-part="portrait-frame" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="314" height="414" rx="10" stroke="#080e1b" stroke-width="6"/>
    <rect x="6" y="6" width="308" height="408" rx="7" stroke="url(#${g}-rim)" stroke-width="2" stroke-opacity=".8"/>
    <rect x="11" y="11" width="298" height="398" rx="4" stroke="${h.light}" stroke-opacity=".32"/>
    <g stroke="${h.dark}" stroke-linecap="round">${frameCharms(h)}</g>
  </g></svg>`;
}
const urls=new Map();
export function portraitURL(heroId) {
  heroId=portraitId(heroId);
  if(!urls.has(heroId)) urls.set(heroId,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(portraitSVG(heroId,{full:true,idPrefix:'url'}))}`);
  return urls.get(heroId);
}
const ICONS={
 impact:'<path d="M7 3L16 6L25 3V13L16 21L7 13ZM3 18L9 23L5 24M29 18L23 23L27 24M10 28H22"/>',
 chord:'<path d="M9 23V7L23 4V20M9 10L23 7"/><ellipse cx="6" cy="24" rx="3" ry="2"/><ellipse cx="20" cy="21" rx="3" ry="2"/><path d="M3 30Q9 26 16 29T29 27"/>',
 dash:'<path d="M2 10H11M2 16H8M3 22H11M11 6L26 16L11 26L16 16Z"/>',
 pull:'<path d="M2 16H12L7 11M12 16L7 21M30 16H20L25 11M20 16L25 21"/><circle cx="16" cy="16" r="2"/>',
 spin:'<path d="M25 10A11 11 0 1 0 26 21M26 4V11H19M10 18Q11 10 17 12T18 20"/>',
 volley:'<path d="M5 5L12 18M11 14L12 19L7 17M13 3L21 18M20 14L21 19L16 17M21 5L29 20M28 16L29 21L24 19"/>',
 fan:'<path d="M15 27L3 9L9 12ZM16 24L14 3L19 7ZM18 27L27 8L28 14Z"/>',
 sword:'<path d="M8 24L21 5L27 3L27 9L14 28M7 19L18 30M5 29L9 25"/>',
 axe:'<path d="M8 29L24 6M17 7L22 3L29 7L27 16L22 18L20 13L16 13L13 9Z"/>',
 shield:'<path d="M16 3L28 8L26 20L16 29L6 20L4 8Z"/><path d="M16 8V23M10 14H22"/>',
 magic:'<path d="M16 2L19 12L29 16L19 20L16 30L12 20L2 16L12 12Z"/><path d="M25 3V9M22 6H28"/>',
 bow:'<path d="M10 3Q30 16 10 29L14 16Z"/><path d="M4 16H28M23 12L29 16L23 20"/>',
 dagger:'<path d="M8 26L24 4L29 2L27 9L13 29M6 21L16 30M4 29L8 25"/>',
 boots:'<path d="M11 3H23L21 20L28 24V29H6V23L10 19Z"/><path d="M12 8H21M12 12H20M12 16H20"/>',
 armor:'<path d="M10 3L16 7L22 3L29 9L24 15L23 28H9L8 15L3 9Z"/><path d="M16 10V24M10 17H22"/>',
 cloak:'<path d="M11 3H21L29 28L16 23L3 28Z"/><path d="M11 3L16 12L21 3M16 12V23"/>',
 heart:'<path d="M16 28L4 16Q-1 5 8 4Q14 3 16 9Q19 3 25 4Q34 7 27 17Z"/>',
 ring:'<circle cx="16" cy="20" r="9"/><path d="M10 7L16 2L22 7L16 13Z"/>',
 wand:'<path d="M5 29L21 12M23 2L25 7L30 9L25 11L23 16L20 11L15 9L20 7Z"/>',
 spear:'<path d="M5 29L24 7M21 11L22 3L30 1L28 9Z"/>',
 book:'<path d="M3 5L14 8V28L3 24ZM29 5L18 8V28L29 24Z"/><path d="M14 8H18M14 28H18"/>',
 flash:'<path d="M18 2L5 18H14L11 30L28 12H18Z"/>',
 heal:'<path d="M12 3H20V12H29V20H20V29H12V20H3V12H12Z"/>',
 recall:'<path d="M8 9A11 11 0 1 1 5 21M3 3V12H12"/><path d="M12 15L16 11L20 15V23H12Z"/>',
 attack:'<path d="M5 27L25 7M21 4L28 4L28 11M3 20L12 29M6 30L2 26"/>',
 snow:'<path d="M16 2V30M4 9L28 23M4 23L28 9M11 5L16 10L21 5M11 27L16 22L21 27M5 14L11 13L10 7M22 25L21 19L27 18M5 18L11 19L10 25M22 7L21 13L27 14"/>',
 wave:'<path d="M3 11Q9 2 16 11T29 11M3 19Q9 10 16 19T29 19M3 27Q9 18 16 27T29 27"/>',
 flame:'<path d="M17 2Q26 12 22 16Q27 12 29 20Q31 29 17 30Q4 29 4 20Q4 13 10 10Q7 20 14 19Q20 16 17 2Z"/>',
 crosshair:'<circle cx="16" cy="16" r="9"/><path d="M16 1V8M16 24V31M1 16H8M24 16H31M13 16H19M16 13V19"/>',
 settings:'<path d="M12 3H20L21 8L26 10L30 16L26 22L21 24L20 29H12L11 24L6 22L2 16L6 10L11 8Z"/><circle cx="16" cy="16" r="5"/>',
 play:'<path d="M10 4L28 16L10 28Z"/>',
 sound:'<path d="M3 12H9L17 5V27L9 20H3ZM22 11Q28 16 22 21M25 5Q37 16 25 27"/>',
 coin:'<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="8"/><path d="M13 11H19V21H13Z"/>',
 tower:'<path d="M7 3H11V8H14V3H18V8H21V3H25V12L22 15V26H26V29H6V26H10V15L7 12Z"/><path d="M14 20H18V26H14Z"/>',
 home:'<path d="M3 15L16 3L29 15M7 12V29H25V12M13 29V19H19V29"/>',
 close:'<path d="M6 6L26 26M26 6L6 26"/>',
 pause:'<path d="M8 5H12V27H8ZM20 5H24V27H20Z"/>',
};
// Exact item IDs have their own silhouettes. Keep the generic glyphs for abilities and loose aliases.
const ITEM_ICONS={
 boots:'<path d="M4 16Q8 19 12 13L15 12L20 18L26 19Q29 20 29 25H4Z M4 22Q16 24 28 22"/><path d="M5 11C2 11 2 6 6 6C7 2 13 2 14 7C18 7 18 11 15 11Z"/>',
 boots_guard:'<path stroke-width="2" d="M4 17L3 23V28H9L10 26Q17 29 26 27Q30 26 29 23Q28 20 24 20L20 17 M4 23Q16 26 28 23"/><path stroke-width="2.1" d="M3 17C2 9 7 3 13 3Q22 3 23 16Q15 22 3 17Z M8 9L12 6.5L17 9V14L12 16.5L8 14Z M8 9L4 8 M17 9L20 6 M8 14L4 17 M17 14L21 17"/>',
 boots_arcane:'<path d="M4 3H18V15Q18 18 22 19L26 20Q30 21 30 25V28H15L9 26V28H3V23L5 18Z M4 23Q10 22 15 25H29"/><path d="M7 6H15M8 6Q8 9 11 11Q14 13 14 16H8Q8 13 11 11Q14 9 14 6 M7 16H15"/>',
 boots_fury:'<path d="M6 15Q2 4 5 3Q9 2 12 13C12 7 15 2 18 3Q21 5 15 15"/><path d="M5 15H16L19 20L25 20Q29 20 29 25Q28 28 23 28H5Z M8 23H13M9 19H14"/>',
 starfall_blade:'<path d="M3 8C10 0 21 1 26 7C33 16 26 26 16 23L14 18C22 21 27 14 21 9C16 5 10 5 3 8Z"/><path d="M14 18L17 22L7 29Q5 30 3 27Z M10.5 21.5L13.5 25"/>',
 sunchaser_bow:'<path d="M3 11H22V18H15L11 21L9 28H4L7 18H3Z M6 8H13Q15 8 15 11M19 11V18 M21 13H25V16H22"/><circle cx="27" cy="6" r="2.5"/><circle cx="29" cy="20" r="1.5"/>',
 blood_scythe:'<path d="M13 19C11 12 16 5 23 2C19 9 23 15 18 19Z M15 17Q15 12 18 9"/><path d="M3 15Q9 16 13 19H18Q23 16 29 15L26 22L23 20L20 24L18 22V28Q16 31 14 28V22L11 24L8 20L5 22Z"/>',
 piercing_spear:'<path d="M4 19L29 2L13 28 M8 16.3Q9.5 20.8 16 23.1 M13 12.9Q14.3 16.4 19.5 17.4 M18.5 9.1Q19.5 11.5 23 11.7"/><ellipse cx="8.5" cy="23.5" rx="6.4" ry="2.6" transform="rotate(45 8.5 23.5)"/>',
 phantom_edge:'<path d="M5 9C3 6 6 4 8 5C10 2 13 5 12 7C13 10 8 11 5 9Z M14 6C12 4 14 1 16 2C19 1 21 4 19 6Q18 10 14 6Z M21 9C20 6 22 4 24 5C28 3 30 7 27 9Q25 12 21 9Z"/><path d="M3 12H7V13H25V12H29V22H25V20H7V22H3Z M13 20L10 27Q10 30 13 30L18 20"/>',
 astral_staff:'<circle cx="16" cy="11" r="8"/><path d="M16 5v2M22 11h-2M16 17v-2M10 11h2M16 11V7M16 11l3 2M16 19v9"/>',
 void_crown:'<path d="M3 11L9 17L16 14L23 17L29 11L25 27H7Z M8 23H24"/><path d="M16 1.5L18.2 6L23 8L18.2 10L16 14.5L13.8 10L9 8L13.8 6Z"/>',
 winter_scepter:'<circle cx="20" cy="11" r="8.5"/><path d="M19.5 11.5C18.5 9 22.5 8.5 23 11C24 15 17.5 17 15.8 12C13.8 6 22 2.5 26.3 7.4 M15.6 18.3L7 29Q6 30 4.8 29Q3.7 28 4.7 26.8L13.4 16.4"/>',
 sage_codex:'<path d="M3 7Q10 5 16 11Q23 5 29 7V25Q21 23 16 28Q10 23 3 25Z M16 11V28"/><path d="M9.5 11.5Q11 14 9.5 16Q8 14 9.5 11.5Z M6.5 13.5Q9 14 10 16.5Q7.5 16.5 6.5 13.5Z M12.5 13.5Q11.5 16.5 9 16.5Q10 14 12.5 13.5Z M7 18.5Q9.5 17.5 10.5 19.5Q8 20.5 7 18.5Z M12 18.5Q11 20.5 8.5 19.5Q9.5 17.5 12 18.5Z"/><circle cx="9.5" cy="17" r="1.2"/><path d="M20 14L25 12M20 18L25 16"/>',
 guardian_plate:'<path d="M12 7Q12 2 16 2Q20 2 20 7 M10 7H22Q21 12 24 15L28 28Q16 31 4 28L8 15Q11 12 10 7Z M8 15L2 12 M24 15L30 12"/><path d="M19 17C15 20 10 17 12 12C14 8 20 9 20 13C20 16 15 17 15 14Q15 12 17 13 M10 21H22V23Q21 27 16 27Q11 27 10 23Z"/>',
 starweave_cloak:'<path d="M10 11C5 5 8 1 11 4L15 8M17 8L21 3Q25 2 23 10"/><path d="M9 12Q16 5 23 12L29 27Q25 25 22 28Q18 26 15 29Q11 26 5 28Z M10 12L16 17L22 12M16 17L12 25"/>',
 undying_heart:'<path d="M12 8V7Q12 5 14 5V4Q14 2 16 2Q18 2 18 4V5Q20 5 20 7V8 M9 8H23V12H9Z"/><path d="M11 12Q8 17 8 20V25Q8 29 12 29H20Q24 29 24 25V20Q24 17 21 12Z M18 17H23M20 21H24M18 25H23"/>',
 thorn_mail:'<path d="M16 5L20 3L21 7L27 5L26 10L30 10L27 19Q24 25 16 29Q7 25 5 19L2 10L7 11L6 5L12 8L13 3Z"/><path d="M8 18Q9 12 16 13L19 11V15L25 17L22 20Q13 25 8 18Z M19.5 17H19.6"/>',
};
/** Small line-art icons; accepts item and ability identifiers as loose aliases. */
export function iconSVG(name, {size=32,color='currentColor'}={}) {
  let key=String(name||'magic').toLowerCase();
  const item=typeof name==='string' && Object.hasOwn(ITEM_ICONS,name) ? ITEM_ICONS[name] : null;
  if(!item && !ICONS[key]) {
    if(/boot|shoe/.test(key)) key='boots'; else if(/plate|armor|mail|guard/.test(key)) key='armor';
    else if(/cloak|weave/.test(key)) key='cloak'; else if(/heart|blood|life|heal/.test(key)) key='heart';
    else if(/blade|sword|scythe/.test(key)) key='sword'; else if(/spear|pierc/.test(key)) key='spear';
    else if(/scepter|wand|frost|winter/.test(key)) key='wand'; else if(/book|tome/.test(key)) key='book';
    else if(/ring|orb/.test(key)) key='ring'; else if(/bow|arrow/.test(key)) key='bow'; else key='magic';
  }
  const s=Math.max(8,Math.min(256,Number(size)||32));
  const c=String(color).replace(/[<>"']/g,'');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item || ICONS[key]}</svg>`;
}

// Selection ratings from orig-ref/index.html, fH / Ad / hH.
export const RADAR_AXES = [
  { label: '生存', max: 10 }, { label: '输出', max: 10 },
  { label: '控制', max: 10 }, { label: '机动', max: 10 },
  { label: '上手', max: 10 },
];
const abilityScores = {
  tank: [9.6, 4.6, 9.4, 5.4, 9], fighter: [7.2, 7.6, 4.4, 7.4, 7],
  mage: [4.2, 9, 8, 2.6, 6.2], marksman: [3.8, 9.6, 5, 6.8, 6.6],
  assassin: [5.4, 9.2, 3.4, 9.6, 3.6],
};

export function heroRadarValues(hero) {
  return [...abilityScores[hero.id]];
}

// Applied to the HUD frame so both the WebGL bust and the SVG fallback use
// the same state. The centre-screen countdown remains the accessible source.
const portraitPresentation = `
#battle .hc-portrait,
#team-strip .ts-mate { transition: border-color .2s ease; }
#player-portrait > img,
#team-strip .ts-mate > img { transition: filter .2s ease; }
#battle.player-dead .hc-portrait,
#team-strip .ts-mate.down,
.modal .score-table .is-dead .score-avatar { border-color: #87909d; }
#battle.player-dead #player-portrait > img,
#team-strip .ts-mate.down > img,
.modal .score-table .is-dead .score-avatar > img { filter: grayscale(1) brightness(.55); }
.hc-portrait > .portrait-respawn { display: none; }
#battle.player-dead .portrait-respawn:not(:empty),
#team-strip .ts-mate.down > em {
  display: grid;
  place-items: center;
  pointer-events: none;
  color: #fff;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px 3px #000, 0 0 8px #000;
}
#battle .portrait-respawn { font-size: clamp(16px, 3.4vmin, 22px); font-weight: 800; }
#team-strip .ts-mate > em { display: none; }

#killfeed .feed-face.killer > img,
#kill-banner:not([hidden]) #kb-killer > img {
  animation: sf-portrait-kill .48s ease-out;
}
@keyframes sf-portrait-kill {
  0% { filter: brightness(1.65) sepia(.55); }
  100% { filter: none; }
}
#killfeed .feed-assists::after {
  content: "+";
  content: "+" / "助攻";
  margin-left: .28em;
  color: #ffe7a0;
  font-weight: 800;
}

#modal.result-modal .result-mvp .score-avatar {
  border-color: #ffdd86;
  box-shadow: 0 0 0 1px #f7c15d80, 0 0 9px #f7c15d80;
}
.result-mvp-label {
  display: inline-block;
  margin-inline-start: .35em;
  padding-inline: .25em;
  border-radius: .2em;
  background: #ffdd86;
  color: #372200;
  font-size: .75em;
  font-weight: 800;
}
@media (max-width: 560px) {
  .result-table .result-mvp th { white-space: normal; }
}

#hero-detail .radar [data-radar-scores] {
  font-size: 16px;
  paint-order: stroke;
  font-weight: 700;
  fill: #ffe098;
}
#hero-detail .radar:has(> [data-radar-foe]) [data-radar-scores] { fill: #8ed6ff; }
#hero-detail .radar [data-radar-foe-score] { fill: #ff9e94; }
#hero-detail .ability.radar-comparison { flex-wrap: wrap; }
#hero-detail .radar-compare {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .85em;
  flex: 0 0 100%;
  font-size: 12px;
}
.radar-compare > span { color: #8ed6ff; }
.radar-compare > label { color: #ff9e94; }
.radar-compare select {
  max-width: 100%;
  font: inherit;
  color: #f0f3ff;
  background: #14223a;
  border: 1px solid #7c5b66;
  border-radius: 4px;
}
#hero-detail .radar-comparison > svg.radar > polygon:last-of-type {
  fill: #55b9ff38;
  stroke: #8ed6ff;
}
#hero-detail .radar > [data-radar-foe] {
  fill: #ff776828;
  stroke: #ff9e94;
  stroke-width: 3;
  stroke-dasharray: 3 2;
  stroke-linejoin: round;
}
#hero-detail .radar > [data-radar-enter] {
  transform-box: view-box;
  transform-origin: 50% 52.38%;
  animation: sf-radar-enter .36s cubic-bezier(.2,.75,.3,1) both;
}
@keyframes sf-radar-enter {
  from { transform: scale(.15); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  #battle .hc-portrait, #team-strip .ts-mate,
  #player-portrait > img, #team-strip .ts-mate > img { transition: none; }
  #killfeed .feed-face.killer > img,
  #kill-banner:not([hidden]) #kb-killer > img { animation: none; }
  #hero-detail .radar > [data-radar-enter] { animation: none; }
}
`;

export function observePortraitStatus(root) {
  const battle = root.getElementById('battle');
  const timer = root.getElementById('respawn-time');
  const frame = root.getElementById('player-portrait')?.parentElement;
  if (!battle || !timer || !frame) return;
  const label = root.createElement('span');
  label.className = 'portrait-respawn';
  label.setAttribute('aria-hidden', 'true');
  frame.append(label);
  function refresh() {
    const seconds = !battle.hidden && battle.classList.contains('player-dead') ? timer.textContent : '';
    if (label.textContent !== seconds) label.textContent = seconds;
  }
  const observer = new MutationObserver(refresh);
  observer.observe(battle, { attributes: true, attributeFilter: ['class', 'hidden'] });
  observer.observe(timer, { childList: true, characterData: true, subtree: true });
  refresh();
  return observer;
}

// The result table exposes K/D/A and rounded damage totals. Apply the
// corresponding KH terms to the winner's rows, keeping their order for ties.
function resultMvpRow(rows) {
  const entries = Array.from(rows, row => {
    const [kills, deaths, assists] = row.cells[2].textContent.split('/').map(Number);
    return {
      row, kills, deaths, assists,
      damage: Array.from(row.querySelectorAll('.result-meter'), cell =>
        Number(cell.textContent.replace(/[,\s]/g, ''))),
    };
  });
  const kills = Math.max(1, entries.reduce((sum, hero) => sum + hero.kills, 0));
  const totals = [0, 1, 2].map(i =>
    Math.max(1, entries.reduce((sum, hero) => sum + hero.damage[i], 0)));
  let best, bestScore = -Infinity;
  for (const hero of entries) {
    const kda = (hero.kills + .6*hero.assists) / Math.max(1,hero.deaths);
    const participation = Math.min(1, (hero.kills + hero.assists) / kills);
    const contribution = [6, 3, 2.5].reduce((sum, weight, i) =>
      sum + weight*hero.damage[i]/totals[i], 0);
    const rating = Math.min(16, 4 + Math.min(4,.8*kda) + 2.5*participation + contribution);
    if (rating > bestScore) {
      best = hero.row;
      bestScore = rating;
    }
  }
  return best;
}

export function observeResultMvp(root) {
  const modal = root.getElementById('modal');
  if (!modal) return;
  function refresh() {
    if (!modal.classList.contains('result-modal') || modal.querySelector('.result-mvp')) return;
    const winner = modal.querySelector('.result-badge.win')?.closest('tbody');
    const row = winner && resultMvpRow(winner.rows);
    if (!row) return;
    row.classList.add('result-mvp');
    const badge = root.createElement('span');
    badge.className = 'result-mvp-label';
    badge.textContent = 'MVP';
    row.cells[0].append(badge);
  }
  const observer = new MutationObserver(refresh);
  observer.observe(modal, { childList: true });
  refresh();
  return observer;
}

export function observeRadarMotion(root) {
  const selection = root.getElementById('selection');
  const detail = root.getElementById('hero-detail');
  if (!selection || !detail) return;
  let lastHero;
  function refresh() {
    if (selection.hidden) {
      lastHero = undefined;
      return;
    }
    // render.js first replaces the app's temporary four-axis SVG. Animate
    // only the score polygon of the finished five-axis chart.
    const polygon = detail.querySelector('.ability > svg.radar[role="img"] > polygon:last-of-type');
    const hero = root.querySelector('#roster [data-hero][aria-selected="true"]')?.dataset.hero;
    if (!polygon || !hero || hero === lastHero) return;
    polygon.setAttribute('data-radar-enter', '');
    lastHero = hero;
  }
  const observer = new MutationObserver(refresh);
  observer.observe(selection, { attributes: true, attributeFilter: ['hidden'] });
  observer.observe(detail, { childList: true, subtree: true });
  refresh();
  return observer;
}

export function observeRadarComparison(root) {
  const detail = root.getElementById('hero-detail');
  if (!detail) return;
  const controls = root.createElement('div');
  controls.className = 'radar-compare';
  const options = Object.entries(CAST).map(([id, hero]) => `<option value="${id}">${hero.name}</option>`).join('');
  controls.innerHTML = `<span>我方</span><label>敌方 <select><option value="">仅显示我方</option>${options}</select></label>`;
  const select = controls.querySelector('select');
  const svgNS = 'http://www.w3.org/2000/svg';
  const foe = root.createElementNS(svgNS, 'polygon');
  foe.setAttribute('data-radar-foe', '');
  let activeChart, activeOpponent, ownLabel, scoreLabels;

  function refresh() {
    const chart = detail.querySelector('.ability > svg.radar[role="img"]');
    if (!chart || (chart === activeChart && select.value === activeOpponent)) return;
    if (chart !== activeChart) {
      ownLabel = chart.getAttribute('aria-label');
      const hero = root.querySelector('#roster [data-hero][aria-selected="true"]')?.dataset.hero;
      const ownScores = abilityScores[hero];
      if (ownScores) {
        // Reserve room above the grid and below the two lower labels.
        const box = chart.viewBox.baseVal;
        box.x -= 6;
        box.width += 12;
        box.y -= 6;
        box.height += 12;
      }
      scoreLabels = ownScores ? Array.from(chart.querySelectorAll('text'), (axis, i) => {
        if (i === 0) axis.setAttribute('y', Number(axis.getAttribute('y'))-14);
        const label = root.createElementNS(svgNS, 'tspan');
        label.setAttribute('data-radar-scores', '');
        label.setAttribute('x', axis.getAttribute('x'));
        const side = i === 1 || i === 4;
        if (side) label.setAttribute('dx', i === 1 ? '4' : '-4');
        label.setAttribute('dy', side ? '34' : '28');
        label.textContent = ownScores[i].toFixed(1);
        axis.append(label);
        return label;
      }) : [];
      const ability = chart.parentElement;
      ability.classList.add('radar-comparison');
      ability.append(controls);
    }
    activeChart = chart;
    activeOpponent = select.value;
    const scores = abilityScores[activeOpponent];
    scoreLabels.forEach((label, i) => {
      let enemy = label.querySelector('[data-radar-foe-score]');
      if (scores) {
        if (!enemy) {
          enemy = root.createElementNS(svgNS, 'tspan');
          enemy.setAttribute('data-radar-foe-score', '');
          label.append(enemy);
        }
        enemy.textContent = ` / ${scores[i].toFixed(1)}`;
      } else {
        enemy?.remove();
      }
    });
    if (!scores) {
      foe.remove();
      chart.setAttribute('aria-label', ownLabel);
      return;
    }

    // Use the existing axis endpoints so the comparison shares the chart's
    // center, scale and orientation. Insert before the animated own polygon.
    const points = Array.from(chart.querySelectorAll('line'), (line, i) => {
      const x = Number(line.getAttribute('x2')), y = Number(line.getAttribute('y2'));
      const ratio = scores[i] / RADAR_AXES[i].max;
      return `${(60+(x-60)*ratio).toFixed(1)},${(60+(y-60)*ratio).toFixed(1)}`;
    });
    foe.setAttribute('points', points.join(' '));
    chart.querySelector('polygon:last-of-type').before(foe);
    const description = RADAR_AXES.map(({label,max}, i) => `${label} ${scores[i].toFixed(1)}/${max}`).join('，');
    chart.setAttribute('aria-label', `我方 ${ownLabel}。敌方 ${CAST[activeOpponent].name} ${description}`);
  }

  select.addEventListener('change', refresh);
  const observer = new MutationObserver(refresh);
  observer.observe(detail, { childList: true, subtree: true });
  refresh();
  return observer;
}

// Style the existing slots so the same frame wraps either WebGL or SVG art.
const portraitFramePresentation = `
  #roster .card-portrait {
    background: radial-gradient(ellipse at 50% 34%, color-mix(in srgb, var(--hero) 32%, #252d40), #090f1e 78%);
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--hero) 58%, #8a9bbc);
  }
  #roster .hero-card[aria-selected="true"] .card-portrait {
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--hero) 48%, #ffe3a7), 0 0 8px color-mix(in srgb, var(--hero) 45%, transparent);
  }
  #roster .card-portrait::after {
    pointer-events: none;
    box-shadow: inset 0 0 0 2px #0a132491, inset 0 -12px 16px #03081980;
    background: linear-gradient(90deg, #ffe3a4, transparent 72%) left top / 34% 1px no-repeat,
                linear-gradient(270deg, #ffe3a4, transparent 72%) right bottom / 34% 1px no-repeat;
  }

  :is(.team-heading.blue + .score-table, .result-table .blue) .score-avatar,
  #player-portrait, .team-strip .ts-mate, .killfeed .feed-face:is(.ally,.me),
  #kill-banner.ally #kb-killer, #kill-banner.enemy #kb-victim {
    --portrait-team: #79c5ff;
    --portrait-depth: #1a3e68;
    --portrait-edge: solid;
  }
  :is(.team-heading.red + .score-table, .result-table .red) .score-avatar,
  .killfeed .feed-face.enemy, #kill-banner.enemy #kb-killer, #kill-banner.ally #kb-victim {
    --portrait-team: #ffa39a;
    --portrait-depth: #6b2d42;
    --portrait-edge: dashed;
  }
  :is(.team-heading + .score-table, .result-table) .score-avatar,
  #player-portrait, .team-strip .ts-mate, .killfeed .feed-face:is(.ally,.me,.enemy),
  #kill-banner .kb-face {
    background: radial-gradient(ellipse at 50% 35%, var(--portrait-depth, #3e3650), #0b1221 84%);
    outline: 1px var(--portrait-edge, solid) var(--portrait-team, #d4ad71);
    outline-offset: -1px;
    box-shadow: 0 0 0 1px #080f20, 0 1px 4px #030611aa;
  }
  .killfeed .feed-face.me {
    box-shadow: 0 0 0 1px #b7f36b, 0 1px 4px #030611aa;
  }

  #hero-detail .radar polygon:nth-of-type(-n+3) {
    stroke: #567299;
    stroke-width: .75;
    stroke-linejoin: round;
  }
  #hero-detail .radar polygon:nth-of-type(3) {
    fill: #172841;
    stroke: #8497b5;
  }
  #hero-detail .radar line {
    stroke: #7890b1;
    stroke-opacity: .65;
    stroke-width: .7;
  }
  #hero-detail .radar polygon:nth-of-type(4) {
    fill: #ddb868;
    fill-opacity: .38;
    stroke: #ffe0a0;
    stroke-width: 1.65;
    stroke-linejoin: round;
    filter: drop-shadow(0 0 2px #ffd57e70);
  }
  #hero-detail .radar text {
    fill: #e3eaf6;
    font-size: 21px;
    font-weight: 600;
    paint-order: stroke;
    stroke: #0d192e;
    stroke-width: 2px;
  }
  #hero-detail .radar text:last-of-type { fill: #f4d490; }
`;

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = portraitFramePresentation + '\n' + portraitPresentation;
  document.head.append(style);
  if (typeof MutationObserver !== 'undefined') {
    observePortraitStatus(document);
    observeResultMvp(document);
    observeRadarMotion(document);
    observeRadarComparison(document);
  }
}
