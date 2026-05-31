/* ===========================================================
   MegaBloks — Player de Desafio (React + Blockly)
   Blocos à esquerda · desafio (grade) à direita · Bit · sensores.
   =========================================================== */
const D = window.MBData, MBC = window.MBC, PR = window.MBProg;
const DV = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // N,E,S,W
const COLORNAME = { r: 'vermelho', g: 'verde', b: 'azul', y: 'amarelo' };
const CELLBG = { '.': '#eafaf4', 'S': '#eafaf4', 'G': '#d6f3df', '#': '#c2ad94', 'O': '#a89578', 'r': '#f6b3aa', 'g': '#b6e7c3', 'b': '#bcd6f6', 'y': '#f7e0a0', 'L': '#e7e0d4', '~': '#bfe9f5', 'T': '#f9cdb9', 'F': '#cfe6f5', 'N': '#dfe7ea', '*': '#eafaf4' };
const CELLICON = { 'G': '🚩', '~': '💧', 'T': '🌡️', 'F': '❄️', '*': '⭐', 'O': '📦' };

// Temas de Mundo Digital: dão "cara" de conteúdo à cena do desafio
const THEMES = {
  rede:     { sprite: '📦', goal: '🖥️', wall: '🧱', bg: '#e7f0fb', cena: 'Leve o pacote de dados até o servidor 🌐' },
  hardware: { sprite: 'bit', goal: '🧠', wall: '🔩', bg: '#e6f5f3', cena: 'Percorra o interior do computador 🖥️' },
  io:       { sprite: 'bit', goal: '🎚️', wall: '🔌', bg: '#fbf0e6', cena: 'Conduza a informação que entra e sai 🎮' },
  dados:    { sprite: 'bit', goal: '💾', wall: '🟪', bg: '#f1ebfb', cena: 'Percorra a grade de bits e pixels 🔢' },
};

function curChallenge() {
  const id = new URLSearchParams(location.search).get('c');
  const found = id && D.getChallenge && D.getChallenge(id);
  if (found) return { tr: found.grupo, d: found.d };
  return { tr: D.trilhas[0], d: D.trilhas[0].desafios[0] };
}
function nextChallenge(d) {
  const grp = D.getChallenge(d.id).grupo;
  const i = grp.desafios.findIndex(x => x.id === d.id);
  if (i + 1 < grp.desafios.length) return grp.desafios[i + 1];
  return null;
}

function ChallengePlayer() {
  const { useState, useRef, useEffect } = React;
  const [{ tr, d }] = useState(curChallenge);
  const env = useRef(D.parseGrid(d.grid)).current;
  const startBit = { col: env.start[0], row: env.start[1], face: 1, led: null, holding: false, crashed: false };

  // paleta PROGRESSIVA: cresce conforme a posição do desafio (trilha ti, índice di)
  // e é unida aos blocos que o desafio exige — ver MBC.effectivePalette.
  const palette = useRef((() => {
    const ix = D.challengeIndex[d.id] || { ti: 0, di: 0 };
    return MBC.effectivePalette(ix.ti, ix.di, d.palette);
  })()).current;

  const [activeCat, setActiveCat] = useState(() => MBC.visibleCats(palette)[0].id);
  const [bit, setBit] = useState(startBit);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('Monte o programa e clique em Testar ▶');
  const [showHint, setShowHint] = useState(false);
  const [win, setWin] = useState(null);

  const divRef = useRef(null), wsRef = useRef(null), injectedRef = useRef(false);
  const runningRef = useRef(false), bitRef = useRef(bit), collectedRef = useRef(new Set()), attemptsRef = useRef(0), t0Ref = useRef(Date.now());
  useEffect(() => { bitRef.current = bit; }, [bit]);

  /* ---------- Blockly ---------- */
  useEffect(() => {
    if (injectedRef.current) return;   // injeta uma única vez
    injectedRef.current = true;
    MBC.defineAll();
    divRef.current.innerHTML = '';
    const ws = Blockly.inject(divRef.current, {
      toolbox: { kind: 'flyoutToolbox', contents: MBC.catContents(activeCat, palette) },
      renderer: 'zelos', theme: MBC.theme(), trashcan: true, sounds: false,
      zoom: { controls: false, wheel: true, startScale: 0.9, maxScale: 1.6, minScale: 0.6 },
      move: { scrollbars: true, drag: true, wheel: false },
      grid: { spacing: 26, length: 2, colour: 'rgba(52,48,63,.09)', snap: false },
    });
    wsRef.current = ws;
    // bloco evento inicial já posto
    try { Blockly.serialization.workspaces.load({ blocks: { languageVersion: 0, blocks: [{ type: 'evt_bandeira', x: 30, y: 30 }] } }, ws); } catch (e) {}
    const ro = new ResizeObserver(() => Blockly.svgResize(ws)); ro.observe(divRef.current);
    return () => ro.disconnect();
  }, []);
  function showCat(id) { setActiveCat(id); const ws = wsRef.current; if (ws && ws.getFlyout()) try { ws.getFlyout().show(MBC.catContents(id, palette)); } catch (e) {} }

  /* ---------- ambiente / sensores ---------- */
  const cellAt = (c, r) => (r < 0 || c < 0 || r >= env.rows || c >= env.cols) ? '#' : env.cells[r][c];
  const blocked = (c, r) => { const ch = cellAt(c, r); return ch === '#' || ch === 'O'; };
  function distAhead() { let s = bitRef.current, [dx, dy] = DV[s.face], c = s.col, r = s.row, n = 0; while (true) { c += dx; r += dy; if (blocked(c, r)) break; n++; if (n > 20) break; } return n * 10; }
  function fwdBlocked() { const s = bitRef.current, [dx, dy] = DV[s.face]; return blocked(s.col + dx, s.row + dy); }
  function curCell() { const s = bitRef.current; return cellAt(s.col, s.row); }
  function temp() { const ch = curCell(); return ch === 'T' ? 40 : ch === 'F' ? 5 : 22; }
  function umid() { return curCell() === '~' ? 90 : 30; }
  function luz() { return curCell() === 'N' ? 10 : 80; }

  const wait = ms => new Promise(r => setTimeout(r, ms));
  function setBitRT(upd) { setBit(s => { const ns = { ...s, ...upd(s) }; bitRef.current = ns; return ns; }); }

  const fv = (b, n) => b.getFieldValue(n);
  function evalNum(b, name) { const t = b.getInputTargetBlock(name); return t ? (Number(evalRep(t)) || 0) : 0; }
  function evalBoolIn(b, name) { const t = b.getInputTargetBlock(name); return t ? !!evalRep(t) : false; }
  function evalRep(b) {
    switch (b.type) {
      case 'math_number': return Number(b.getFieldValue('NUM')) || 0;
      case 'op_nao': return !evalBoolIn(b, 'A');
      case 'op_e': return evalBoolIn(b, 'A') && evalBoolIn(b, 'B');
      case 'op_ou': return evalBoolIn(b, 'A') || evalBoolIn(b, 'B');
      case 'op_maior': return evalNum(b, 'A') > evalNum(b, 'B');
      case 'op_menor': return evalNum(b, 'A') < evalNum(b, 'B');
      case 'pwr_ultra': return distAhead();
      case 'pwr_toque': return fwdBlocked();
      case 'pwr_linha': return curCell() === 'L';
      case 'pwr_cor_e': return COLORNAME[curCell()] === fv(b, 'COR');
      case 'pwr_temp': return temp();
      case 'pwr_umid': return umid();
      case 'pwr_luz': return luz();
      default: return 0;
    }
  }
  function won() { const s = bitRef.current; const atGoal = (cellAt(s.col, s.row) === 'G'); const items = env.items.length === 0 || env.items.every(([c, r]) => collectedRef.current.has(c + ',' + r)); return atGoal && items; }

  async function stepForward() {
    const s = bitRef.current, [dx, dy] = DV[s.face], nc = s.col + dx, nr = s.row + dy;
    if (blocked(nc, nr)) { setBitRT(() => ({ crashed: true })); await wait(280); setBitRT(() => ({ crashed: false })); return; }
    setBitRT(() => ({ col: nc, row: nr })); await wait(270);
  }
  async function exec(b) {
    if (!runningRef.current) return;
    switch (b.type) {
      case 'mov_frente': await stepForward(); break;
      case 'mov_dir': setBitRT(s => ({ face: (s.face + 1) % 4 })); await wait(190); break;
      case 'mov_esq': setBitRT(s => ({ face: (s.face + 3) % 4 })); await wait(190); break;
      case 'pwr_led': setBitRT(() => ({ led: fv(b, 'COR') === 'apagar' ? null : fv(b, 'COR') })); await wait(160); break;
      case 'pwr_garra': { const a = fv(b, 'ACAO'); const s = bitRef.current; if (a === 'pegar' && env.items.some(([c, r]) => c === s.col && r === s.row)) { collectedRef.current.add(s.col + ',' + s.row); setBitRT(() => ({ holding: true })); } else if (a === 'soltar') setBitRT(() => ({ holding: false })); await wait(160); break; }
      case 'pwr_buzzer': beep(); await wait(170); break;
      case 'ctl_repita': { const n = evalNum(b, 'VEZES'), body = b.getInputTargetBlock('DO'); for (let i = 0; i < n && runningRef.current; i++) { await interp(body); if (!body) await wait(20); if (won()) break; } break; }
      case 'ctl_sempre': { const body = b.getInputTargetBlock('DO'); let g = 0; while (runningRef.current && g < 300) { await interp(body); if (!body) await wait(20); if (won()) break; g++; } break; }
      case 'ctl_se': if (evalBoolIn(b, 'COND')) await interp(b.getInputTargetBlock('DO')); break;
    }
  }
  async function interp(first) { let b = first; while (b && runningRef.current) { await exec(b); b = b.getNextBlock(); } }
  function beep() { try { const ac = beep.ac || (beep.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 660; o.type = 'square'; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.15, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .25); o.start(); o.stop(ac.currentTime + .25); } catch (e) {} }

  function reset() { collectedRef.current = new Set(); setBit(startBit); bitRef.current = startBit; }

  async function runProgram() {
    if (runningRef.current) return;
    reset(); await wait(60);
    attemptsRef.current++;
    runningRef.current = true; setRunning(true); setStatus('Executando…');
    const ws = wsRef.current; let head = null;
    ws.getTopBlocks(true).forEach(b => { if (b.type === 'evt_bandeira' && !head) head = b.getNextBlock(); });
    if (!head) { const tb = ws.getTopBlocks(true)[0]; if (tb) head = tb.type === 'evt_bandeira' ? tb.getNextBlock() : tb; }
    await interp(head);
    runningRef.current = false; setRunning(false);
    if (won()) finishWin(); else setStatus('Ainda não chegou na 🚩. Ajuste os blocos e tente de novo!');
  }
  function stop() { runningRef.current = false; setRunning(false); }

  function blocksUsed() { return wsRef.current.getAllBlocks(false).filter(b => !b.isShadow() && b.type !== 'evt_bandeira' && b.type !== 'math_number').length; }
  function finishWin() {
    const used = blocksUsed(), ratio = used / d.par;
    const stars = ratio <= 1.1 ? 3 : ratio <= 1.8 ? 2 : 1;
    const timeMs = Date.now() - t0Ref.current;
    if (PR) PR.complete(d.id, { stars, blocks: used, timeMs, attempts: 1 });
    setStatus('Desafio concluído! 🎉');
    setWin({ stars, used, attempts: attemptsRef.current });
  }

  /* ---------- render ---------- */
  const host = useRef(null); const [cell, setCell] = useState(52);
  useEffect(() => { function u() { if (host.current) { const w = host.current.clientWidth - 28, h = host.current.clientHeight - 28; setCell(Math.max(34, Math.min(60, Math.floor(w / env.cols), Math.floor(h / env.rows)))); } } u(); window.addEventListener('resize', u); return () => window.removeEventListener('resize', u); }, []);
  const cats = MBC.visibleCats(palette);
  const poderes = (d.poderes || []).map(id => D.powerById[id]);

  return (
    <div className="ed">
      {/* topo */}
      <div className="ed-top">
        <a className="mb-logo" href="index.html" style={{ gap: 8 }}><span className="mark"><span></span></span><span className="word" style={{ fontSize: 20 }}>Mega<b>Bloks</b></span></a>
        <div className="ch-top" style={{ display: 'flex', alignItems: 'center', gap: 14, marginLeft: 8 }}>
          <span className="trail-tag"><span className="ic" style={{ background: tr.cor }}>{tr.icon}</span>{tr.nome}</span>
          <span className="ch-name">{d.nome}</span>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
          <a href="index.html" className="btn btn-ghost" style={{ fontSize: 15, padding: '9px 16px' }}>← Trilhas</a>
          {window.MBAuth && MBAuth.get() && MBAuth.get().role === 'professor' &&
            <a href="professor.html" className="btn btn-ghost" style={{ fontSize: 15, padding: '9px 16px' }}>Painel do professor</a>}
          <button onClick={() => window.MBAuth && MBAuth.logout()} className="btn btn-ghost" title="Sair" style={{ fontSize: 16, padding: '9px 14px' }}>⎋</button>
        </div>
      </div>

      <div className="ed-body">
        {/* menu lateral */}
        <div className="cats">
          {cats.map(c => (
            <button key={c.id} className={'cat' + (activeCat === c.id ? ' active' : '')} onClick={() => showCat(c.id)}>
              <span className="dot" style={{ background: c.cor }}>{c.icon}</span><span className="nm">{c.nome}</span>
            </button>))}
        </div>
        {/* blockly */}
        <div className="bk-area"><div className="bk-div" ref={divRef}></div></div>

        {/* painel do desafio */}
        <div className="ch-panel">
          <div className="ch-sec">
            <div className="obj-head">
              <h3>🎯 {d.nome}</h3>
              <span className="bncc-chip tip" data-tip={'BNCC ' + d.bncc + ' — ' + (D.habilidades[d.bncc] || '')}>BNCC · {d.bncc} <span style={{ opacity: .7 }}>ⓘ</span></span>
            </div>
            <div className="obj-text">{d.objetivo}</div>
            {poderes.length > 0 && <div className="powers-row">{poderes.map(p => <span key={p.id} className="power-chip"><span className="pic">{p.icon}</span>{p.nome}</span>)}</div>}
            <button className="hint-btn" onClick={() => setShowHint(s => !s)}>{showHint ? '▲ Ocultar dica' : '▼ Mostrar dica'}</button>
            <div className={'hint' + (showHint ? ' show' : '')}>💡 {d.dica}</div>
          </div>

          <div className="grid-host" ref={host}>
            <GridStage env={env} bit={bit} cell={cell} collected={collectedRef.current} tema={d.tema} goalIcon={d.goalIcon} />
          </div>
          <div className="run-status"><span className={'dot-live' + (running ? ' on' : '')}></span>{status}</div>
          <div className="ch-actions">
            <button className="btn btn-ghost" onClick={() => { stop(); reset(); setStatus('Reiniciado. Clique em Testar ▶'); }}>↺ Reiniciar</button>
            <button className="btn btn-coral" onClick={runProgram} disabled={running}>▶ Testar</button>
          </div>
        </div>
      </div>

      {win && <WinModal d={d} win={win} next={nextChallenge(d)} />}
    </div>
  );
}

/* ---------- Grade ---------- */
function GridStage({ env, bit, cell, collected, tema, goalIcon }) {
  const th = THEMES[tema] || null;
  const goalEmoji = goalIcon || (th && th.goal) || null;
  const cells = [];
  for (let r = 0; r < env.rows; r++) for (let c = 0; c < env.cols; c++) {
    const ch = env.cells[r][c];
    const isItem = ch === '*' && !collected.has(c + ',' + r);
    const isWall = ch === '#' || ch === 'O';
    let icon = null;
    if (ch === 'G') icon = goalEmoji || CELLICON.G;
    else if (isWall && th) icon = th.wall;
    else if (CELLICON[ch] && !(ch === '*' && !isItem)) icon = CELLICON[ch];
    cells.push(
      <div key={c + '-' + r} className="cell" style={{ left: c * cell, top: r * cell, width: cell, height: cell, background: CELLBG[ch] || '#eafaf4', border: isWall ? '2px solid rgba(0,0,0,.12)' : '1px solid rgba(52,48,63,.06)' }}>
        {ch === 'L' && <div style={{ position: 'absolute', left: '38%', top: 0, width: '24%', height: '100%', background: '#5b5566' }}></div>}
        {ch === 'N' && <div style={{ position: 'absolute', inset: 0, background: 'rgba(40,38,60,.45)' }}></div>}
        {icon && <span className="ic">{icon}</span>}
      </div>
    );
  }
  const ax = bit.col * cell, ay = bit.row * cell;
  const arrowRot = bit.face * 90; // N=0 up
  const ledColor = { vermelho: '#ef6f5c', verde: '#4caf7d', azul: '#3a86d9', amarelo: '#f4b740' }[bit.led];
  const spriteEmoji = th && th.sprite !== 'bit' ? th.sprite : null;
  return (
    <div className="grid-stage" style={{ width: env.cols * cell, height: env.rows * cell, background: (th && th.bg) || '#eafaf4' }}>
      {th && <span className="cena-tag">{th.cena}</span>}
      {cells}
      {ledColor && <div className="led-glow" style={{ left: ax + cell * 0.1, top: ay + cell * 0.1, width: cell * 0.8, height: cell * 0.8, background: ledColor }}></div>}
      <div className={'bit-cell' + (bit.crashed ? ' crash' : '')} style={{ left: ax, top: ay, width: cell, height: cell, fontSize: cell * 0.6 }}>
        {spriteEmoji
          ? <span style={{ display: 'grid', placeItems: 'center', width: '100%', height: '100%' }}>{spriteEmoji}</span>
          : <span dangerouslySetInnerHTML={{ __html: window.spriteSVG('bit', cell * 0.84) }}></span>}
      </div>
      <div className="face-arrow" style={{ left: ax + cell / 2 - 7 + DV[bit.face][0] * cell * 0.34, top: ay + cell / 2 - 7 + DV[bit.face][1] * cell * 0.34, transform: `rotate(${arrowRot}deg)` }}>
        <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 3l7 9h-4v9h-6v-9H5z" fill="#34303f"/></svg>
      </div>
    </div>
  );
}

/* ---------- Sucesso ---------- */
function WinModal({ d, win, next }) {
  const star = (on) => <svg key={Math.random()} width="46" height="46" viewBox="0 0 24 24" fill={on ? '#f4b740' : '#e7dccd'}><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.4 5.8 20.9l1.6-6.8L2.2 9.5l6.9-.6z" /></svg>;
  return (
    <div className="modal-bg">
      <div className="modal" style={{ textAlign: 'center', maxWidth: 460 }}>
        <div style={{ width: 90, margin: '0 auto 6px' }} dangerouslySetInnerHTML={{ __html: window.spriteSVG('bit', 90, { wave: true }) }}></div>
        <h3 style={{ fontSize: 28 }}>Desafio concluído!</h3>
        <div className="win-stars">{[0, 1, 2].map(i => star(i < win.stars))}</div>
        <div className="win-metrics">
          <div className="win-metric"><div className="n">{win.used}</div><div className="l">blocos</div></div>
          <div className="win-metric"><div className="n">{d.par}</div><div className="l">meta</div></div>
          <div className="win-metric"><div className="n">{win.attempts}</div><div className="l">tentativas</div></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <span className="bncc-badge-bar">✓ Habilidade BNCC {d.bncc} praticada</span>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <a href="index.html" className="btn btn-ghost">Trilhas</a>
          {next ? <a href={'challenge.html?c=' + next.id} className="btn btn-coral">Próximo desafio →</a>
                : <a href="index.html" className="btn btn-coral">Concluir trilha 🎉</a>}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ChallengePlayer />);
