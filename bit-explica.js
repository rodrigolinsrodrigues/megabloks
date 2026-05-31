/* ===========================================================
   Bit explica o MegaBloks — animação por cenas (standalone)
   =========================================================== */
const stage = document.getElementById('stage');
const COR = { mov: '#3a86d9', evt: '#f4b740', ctl: '#ef6f5c', apar: '#8b5cf6' };

// escala o palco 960x540 para caber na viewport
function fit() {
  const k = Math.min(window.innerWidth / 960, (window.innerHeight - 120) / 540);
  stage.style.transform = `scale(${k})`;
}
window.addEventListener('resize', fit); fit();

// helper: cria elemento
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

/* cada cena: { bg, build(scene) } — devolve duração em ms */
const scenes = [
  // 1 — intro
  { bg: 'linear-gradient(180deg,#dff3f1,#eafaf4 60%,#fef3d6)', build(s) {
      s.appendChild(el('div', 'ground'));
      const bit = el('div', 'bit bob'); bit.style.left = '330px'; bit.style.bottom = '150px';
      bit.innerHTML = bitSVG(150, { wave: true }); s.appendChild(bit);
      const b = el('div', 'bubble', 'Olá! Eu sou o <b>Bit</b> 👋<br>Bem-vindo ao <b style="color:#ef6f5c">MegaBloks</b>!');
      b.style.left = '500px'; b.style.top = '170px'; s.appendChild(b);
      setTimeout(() => b.classList.add('show'), 350);
    } },
  // 2 — pensamento computacional / blocos
  { bg: 'linear-gradient(180deg,#fdeee0,#fef6ee)', build(s) {
      s.appendChild(el('div', 'title-pop', 'Programe em <span style="color:#ef6f5c">blocos!</span>'));
      const bit = el('div', 'bit bob'); bit.style.left = '120px'; bit.style.bottom = '120px'; bit.innerHTML = bitSVG(140, { eyes: 'happy' }); s.appendChild(bit);
      const stack = el('div'); stack.style.cssText = 'position:absolute; left:430px; top:150px; display:flex; flex-direction:column; gap:6px; align-items:flex-start;';
      const blocos = [['quando ▶ iniciar', COR.evt], ['andar para frente', COR.mov], ['repita 4 vezes', COR.ctl], ['virar à direita', COR.mov]];
      blocos.forEach((bl, i) => { const e = el('div', 'blk', bl[0]); e.style.background = bl[1]; e.style.animationDelay = (.5 + i * .35) + 's'; if (i === 2) e.style.marginLeft = '0'; stack.appendChild(e); });
      s.appendChild(stack);
      const b = el('div', 'bubble', 'Eu aprendo <b>pensamento computacional</b> montando blocos coloridos!');
      b.style.left = '300px'; b.style.top = '60px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 400);
    } },
  // 3 — resolver desafios (grade + movimento)
  { bg: 'linear-gradient(180deg,#e7f0fb,#eef6ff)', build(s) {
      s.appendChild(el('div', 'title-pop', 'Resolva <span style="color:#3a86d9">desafios</span>'));
      const wrap = el('div'); wrap.style.cssText = 'position:absolute; left:120px; top:150px;';
      const grid = el('div', 'mini-grid'); grid.style.gridTemplateColumns = 'repeat(5,46px)';
      for (let i = 0; i < 5; i++) { const gc = el('div', 'gc' + (i === 4 ? ' goal' : '')); if (i === 4) gc.textContent = '🚩'; grid.appendChild(gc); }
      wrap.appendChild(grid);
      const pkt = el('div', 'pkt', ''); pkt.innerHTML = bitSVG(40); pkt.style.left = '0px'; pkt.style.top = '3px'; wrap.appendChild(pkt);
      s.appendChild(wrap);
      [1, 2, 3, 4].forEach(n => setTimeout(() => { pkt.style.left = (n * 51) + 'px'; }, 700 + n * 650));
      const b = el('div', 'bubble', 'Você me programa e eu <b>ando até a bandeira</b>! 🎯');
      b.style.left = '430px'; b.style.top = '180px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 500);
    } },
  // 4 — trilhas / eixos BNCC
  { bg: 'linear-gradient(180deg,#f1ecfb,#f7f3ff)', build(s) {
      s.appendChild(el('div', 'title-pop', 'Trilhas por <span style="color:#8b5cf6">eixos da BNCC</span>'));
      const row = el('div'); row.style.cssText = 'position:absolute; left:50%; top:170px; transform:translateX(-50%); display:flex; gap:18px;';
      const cards = [['🧭', 'Pensamento Computacional', 'Blocos e algoritmos', '#3a86d9'], ['🌐', 'Mundo Digital', 'Hardware, dados e redes', '#2fa39c'], ['🔒', 'Cultura Digital', 'Uso seguro e ético', '#8b5cf6']];
      cards.forEach((c, i) => { const card = el('div', 'eixo-mini'); card.style.setProperty('--ec', c[3]); card.style.animationDelay = (.4 + i * .3) + 's'; card.innerHTML = `<div class="em">${c[0]}</div><h4>${c[1]}</h4><p>${c[2]}</p>`; row.appendChild(card); });
      s.appendChild(row);
      const b = el('div', 'bubble', 'Escolha uma <b>trilha</b> e avance de desafio em desafio!');
      b.style.left = '300px'; b.style.bottom = '40px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 1300);
    } },
  // 5 — mundo digital: pacote -> servidor
  { bg: 'linear-gradient(180deg,#e7f0fb,#eaf3ff)', build(s) {
      s.appendChild(el('div', 'title-pop', '<span style="color:#3a86d9">Mundo Digital</span>'));
      const road = el('div'); road.style.cssText = 'position:absolute; left:140px; top:280px; width:680px; height:8px; background:repeating-linear-gradient(90deg,#9cc2f0 0 18px,transparent 18px 34px); border-radius:4px;';
      s.appendChild(road);
      const server = el('div'); server.style.cssText = 'position:absolute; right:120px; top:225px; font-size:64px;'; server.textContent = '🖥️'; s.appendChild(server);
      const router = el('div'); router.style.cssText = 'position:absolute; left:430px; top:240px; font-size:46px;'; router.textContent = '📡'; s.appendChild(router);
      const pkt = el('div', 'pkt', '📦'); pkt.style.cssText = 'position:absolute; left:150px; top:248px; font-size:44px; transition:left 1s cubic-bezier(.4,0,.3,1);'; s.appendChild(pkt);
      setTimeout(() => pkt.style.left = '430px', 700);
      setTimeout(() => pkt.style.left = '720px', 1900);
      const b = el('div', 'bubble', 'No Mundo Digital eu viro um <b>pacote de dados</b> 📦 e viajo pela rede até o servidor!');
      b.style.left = '150px'; b.style.top = '70px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 400);
    } },
  // 6 — poderes de robótica
  { bg: 'linear-gradient(180deg,#fdeee0,#fff6ee)', build(s) {
      s.appendChild(el('div', 'title-pop', 'Poderes de <span style="color:#e8843a">robótica</span>'));
      const bit = el('div', 'bit bob'); bit.style.left = '110px'; bit.style.bottom = '130px'; bit.innerHTML = bitSVG(140, { eyes: 'happy' }); s.appendChild(bit);
      const grid = el('div'); grid.style.cssText = 'position:absolute; left:380px; top:150px; display:grid; grid-template-columns:1fr 1fr; gap:14px;';
      const chips = [['📡', 'Ultrassônico'], ['🎨', 'Sensor de cor'], ['🌡️', 'Temperatura'], ['🦾', 'Garra'], ['💡', 'Sensor de luz'], ['🔊', 'Buzzer']];
      chips.forEach((c, i) => { const e = el('div', 'pchip', `<span style="font-size:24px">${c[0]}</span> ${c[1]}`); e.style.animationDelay = (.4 + i * .22) + 's'; grid.appendChild(e); });
      s.appendChild(grid);
      const b = el('div', 'bubble', 'Desbloqueie <b>sensores e atuadores</b> para os desafios!');
      b.style.left = '250px'; b.style.bottom = '36px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 1600);
    } },
  // 7 — professor / BNCC
  { bg: 'linear-gradient(180deg,#e6f5f3,#eefaf7)', build(s) {
      s.appendChild(el('div', 'title-pop', 'O professor <span style="color:#2fa39c">acompanha tudo</span>'));
      const panel = el('div'); panel.style.cssText = 'position:absolute; left:130px; top:160px; background:#fff; border-radius:18px; padding:24px; box-shadow:0 14px 30px rgba(0,0,0,.14);';
      const bars = el('div', 'bar-row'); [60, 110, 80, 140, 100].forEach((h, i) => { const b = el('div', 'bar'); b.style.setProperty('--h', h + 'px'); b.style.animationDelay = (.4 + i * .15) + 's'; bars.appendChild(b); }); panel.appendChild(bars);
      const cap = el('div', null, '📊 Evolução da turma'); cap.style.cssText = 'font-family:var(--font-display); font-weight:700; color:var(--ink-soft); margin-top:12px; font-size:15px;'; panel.appendChild(cap);
      s.appendChild(panel);
      const bit = el('div', 'bit bob'); bit.style.left = '560px'; bit.style.bottom = '140px'; bit.innerHTML = bitSVG(130, { eyes: 'happy' }); s.appendChild(bit);
      const b = el('div', 'bubble', 'Tudo alinhado à <b>BNCC Computação</b>, e o professor vê o progresso! ✅');
      b.style.left = '470px'; b.style.top = '90px'; b.style.maxWidth = '320px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 700);
    } },
  // 8 — call to action
  { bg: 'linear-gradient(180deg,#ffe9d6,#fff3e6)', build(s) {
      const conf = el('div', 'confetti'); const emo = ['🎉', '⭐', '✨', '🧡', '💙'];
      for (let i = 0; i < 22; i++) { const sp = el('span', null, emo[i % emo.length]); sp.style.left = (Math.random() * 920) + 'px'; sp.style.animationDuration = (2 + Math.random() * 1.5) + 's'; sp.style.animationDelay = (Math.random()) + 's'; conf.appendChild(sp); }
      s.appendChild(conf);
      const bit = el('div', 'bit jump'); bit.style.left = '405px'; bit.style.bottom = '170px'; bit.innerHTML = bitSVG(170, { wave: true }); s.appendChild(bit);
      const b = el('div', 'bubble', 'Bora aprender brincando? <b>Vamos nessa!</b> 🚀'); b.style.left = '300px'; b.style.top = '90px'; s.appendChild(b); setTimeout(() => b.classList.add('show'), 400);
    } },
];

const DUR = [3800, 4600, 5200, 5200, 5200, 5200, 5200, 4200];

// ---- player ----
let idx = 0, timer = null, playing = true;
const dotsBox = document.getElementById('dots');
scenes.forEach((_, i) => { const d = el('i'); d.onclick = () => { go(i); }; dotsBox.appendChild(d); });

function render() {
  stage.innerHTML = '';
  const sc = scenes[idx];
  const node = el('div', 'scene'); node.style.background = sc.bg;
  node.appendChild(el('div', 'sky-dots'));
  stage.appendChild(node);
  // ativa via setTimeout (rAF é estrangulado quando a aba não está visível)
  sc.build(node);
  setTimeout(() => node.classList.add('on'), 30);
  [...dotsBox.children].forEach((d, i) => d.classList.toggle('on', i === idx));
  document.getElementById('counter').textContent = (idx + 1) + '/' + scenes.length;
  localStorage.setItem('bitExplica.scene', idx);
}
function schedule() { clearTimeout(timer); if (!playing) return; timer = setTimeout(() => { idx = (idx + 1) % scenes.length; render(); schedule(); }, DUR[idx]); }
function go(i) { idx = (i + scenes.length) % scenes.length; render(); schedule(); }
function setPlay(p) { playing = p; document.getElementById('play').textContent = p ? '⏸' : '▶'; if (p) schedule(); else clearTimeout(timer); }

document.getElementById('next').onclick = () => go(idx + 1);
document.getElementById('prev').onclick = () => go(idx - 1);
document.getElementById('play').onclick = () => setPlay(!playing);
document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); if (e.key === ' ') { e.preventDefault(); setPlay(!playing); } });

idx = parseInt(localStorage.getItem('bitExplica.scene') || '0', 10) || 0;
if (idx >= scenes.length) idx = 0;
render(); schedule();

// permite ao index pausar a animação ao fechar o overlay
window.addEventListener('message', e => { if (e.data && e.data.type === 'pause') setPlay(false); });
