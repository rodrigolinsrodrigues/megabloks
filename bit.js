/* ===========================================================
   Bit — mascote robô do MegaBloks.
   Composto só de formas geométricas simples (retângulos
   arredondados, círculos, linhas). bitSVG(tamanho, opções).
   opções: {wave, white, eyes:'happy'|'normal'|'blink', dir}
   =========================================================== */
function bitSVG(size = 120, opts = {}) {
  const {
    bodyA = '#ef6f5c',     // cabeça/corpo principal
    bodyB = '#2fa39c',     // tronco
    accent = '#f4b740',    // antena
    screen = '#34303f',    // visor
    eyes = 'happy',
    wave = false,
    white = false
  } = opts;

  const ba = white ? '#ffffff' : bodyA;
  const bb = white ? 'rgba(255,255,255,.78)' : bodyB;
  const ac = white ? '#ffe9b8' : accent;
  const sc = white ? '#2b6f6a' : screen;
  const eyeFill = white ? '#2b6f6a' : '#fdf4ea';

  // olhos
  let eyeMarkup;
  if (eyes === 'happy') {
    eyeMarkup = `
      <path d="M44 56 q6 -7 12 0" stroke="${eyeFill}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M64 56 q6 -7 12 0" stroke="${eyeFill}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  } else if (eyes === 'blink') {
    eyeMarkup = `
      <line x1="44" y1="56" x2="56" y2="56" stroke="${eyeFill}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="64" y1="56" x2="76" y2="56" stroke="${eyeFill}" stroke-width="4.5" stroke-linecap="round"/>`;
  } else {
    eyeMarkup = `
      <circle cx="50" cy="55" r="5.5" fill="${eyeFill}"/>
      <circle cx="70" cy="55" r="5.5" fill="${eyeFill}"/>`;
  }

  const arm = wave
    ? `<g style="transform-origin:92px 92px; animation:bitwave 1.2s ease-in-out infinite;">
         <rect x="88" y="78" width="11" height="26" rx="5.5" fill="${bb}"/>
         <circle cx="93.5" cy="74" r="6.5" fill="${ba}"/>
       </g>`
    : `<rect x="88" y="86" width="11" height="22" rx="5.5" fill="${bb}"/>`;

  return `
  <svg viewBox="0 0 120 130" width="${size}" height="${size * 130 / 120}" xmlns="http://www.w3.org/2000/svg" aria-label="Bit, o robô">
    ${wave ? '<style>@keyframes bitwave{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-22deg)}}</style>' : ''}
    <!-- antena -->
    <line x1="60" y1="20" x2="60" y2="34" stroke="${bb}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="15" r="6.5" fill="${ac}"/>
    <!-- braço esquerdo -->
    <rect x="21" y="86" width="11" height="22" rx="5.5" fill="${bb}"/>
    <!-- braço direito (acena) -->
    ${arm}
    <!-- cabeça -->
    <rect x="26" y="32" width="68" height="54" rx="18" fill="${ba}"/>
    <!-- visor -->
    <rect x="36" y="44" width="48" height="30" rx="12" fill="${sc}"/>
    ${eyeMarkup}
    <!-- bochechas -->
    <circle cx="40" cy="66" r="3.5" fill="${white ? 'rgba(255,255,255,.35)' : '#f7a08f'}" opacity="${white ? 1 : .8}"/>
    <circle cx="80" cy="66" r="3.5" fill="${white ? 'rgba(255,255,255,.35)' : '#f7a08f'}" opacity="${white ? 1 : .8}"/>
    <!-- tronco -->
    <rect x="40" y="88" width="40" height="30" rx="11" fill="${bb}"/>
    <rect x="52" y="96" width="16" height="7" rx="3.5" fill="${white ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.45)'}"/>
    <!-- pés -->
    <rect x="44" y="116" width="13" height="9" rx="4" fill="${ba}"/>
    <rect x="63" y="116" width="13" height="9" rx="4" fill="${ba}"/>
  </svg>`;
}
/* --- Outros atores: TODOS robôs da família do Bit, em cores diferentes --- */
const ROBO_SKINS = {
  'bit':       { bodyA:'#ef6f5c', bodyB:'#2fa39c', accent:'#f4b740', eyes:'happy' },
  'robo-azul': { bodyA:'#3a86d9', bodyB:'#274f96', accent:'#f4b740', eyes:'normal' },
  'robo-verde':{ bodyA:'#4caf7d', bodyB:'#2f7d57', accent:'#f4d24a', eyes:'happy' },
  'robo-roxo': { bodyA:'#8b5cf6', bodyB:'#5b3fb0', accent:'#e85aa0', eyes:'normal' },
  'robo-rosa': { bodyA:'#e85aa0', bodyB:'#b03f78', accent:'#f4b740', eyes:'happy' },
};
function spriteSVG(shape, size = 90, opts = {}) {
  const skin = ROBO_SKINS[shape] || ROBO_SKINS['bit'];
  return bitSVG(size, Object.assign({}, skin, opts));
}
const SPRITE_SHAPES = ['bit', 'robo-azul', 'robo-verde', 'robo-roxo', 'robo-rosa'];

/* --- Cenários (backdrops) --- */
const BACKDROPS_CSS = {
  'Campo':  'linear-gradient(180deg,#dff3f1 0%,#eafaf4 55%,#fef3d6 100%)',
  'Cidade': 'linear-gradient(180deg,#cfe0f5 0%,#e6eefb 55%,#d8c9e8 100%)',
  'Espaço': 'radial-gradient(circle at 30% 25%, #4a3f80 0%, #2c2a4a 60%, #1a1830 100%)',
  'Mar':    'linear-gradient(180deg,#bfe9f5 0%,#7fc8e8 55%,#3a8fc4 100%)',
  'Branco': '#ffffff',
};
function backdropCSS(name) { return BACKDROPS_CSS[name] || BACKDROPS_CSS['Campo']; }

if (typeof window !== 'undefined') {
  window.bitSVG = bitSVG;
  window.spriteSVG = spriteSVG;
  window.SPRITE_SHAPES = SPRITE_SHAPES;
  window.backdropCSS = backdropCSS;
  window.BACKDROPS_CSS = BACKDROPS_CSS;
}
