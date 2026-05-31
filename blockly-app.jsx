/* ===========================================================
   MegaBloks — Editor com Blockly (renderer Zelos)
   Workspace Blockly + palco/robôs/cenários/salvar/Tweaks.
   =========================================================== */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "blockStyle": "arredondado (Scratch)",
  "zoom": 0.85,
  "layout": "padrão",
  "canvasBg": "#fcf6ef",
  "bigText": false
}/*EDITMODE-END*/;
const RENDERER = { 'arredondado (Scratch)': 'zelos', 'clássico': 'geras', 'minimalista': 'minimalist' };
const TKEY = { 'espaço': ' ', '→ direita': 'ArrowRight', '← esquerda': 'ArrowLeft', '↑ cima': 'ArrowUp', '↓ baixo': 'ArrowDown', '→': 'ArrowRight', '←': 'ArrowLeft', '↑': 'ArrowUp', '↓': 'ArrowDown' };
let themeSeq = 0;
const nid = () => 'b' + (themeSeq++) + Math.floor(Math.random() * 9999) + Date.now() % 9999;

function seedSprites() {
  return [{ id: nid(), name: 'Bit', shape: 'bit', x: 0, y: 0, dir: 90, size: 100, visible: true, fx: 0, say: null, program: window.MBB.seed() }];
}

function Editor() {
  const { useState, useRef, useEffect, useCallback } = React;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [sprites, setSprites] = useState(seedSprites);
  const [selId, setSelId] = useState(() => null);
  const [activeCat, setActiveCat] = useState('eventos');
  const [backdrop, setBackdrop] = useState('Campo');
  const [vars, setVars] = useState({ pontos: 0, vidas: 3, tempo: 0 });
  const [shownVars, setShownVars] = useState({ pontos: true, vidas: false, tempo: false });
  const [running, setRunning] = useState(false);
  const [projId, setProjId] = useState(() => nid());
  const [projName, setProjName] = useState('Meu projeto sem título');
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(null);

  const sel = sprites.find(s => s.id === selId) || sprites[0];
  const selRealId = sel ? sel.id : null;

  const divRef = useRef(null), wsRef = useRef(null), loadingRef = useRef(false);
  const runningRef = useRef(false), keysRef = useRef({}), mouseRef = useRef(false);
  const spritesRef = useRef(sprites); useEffect(() => { spritesRef.current = sprites; }, [sprites]);
  const varsRef = useRef(vars); useEffect(() => { varsRef.current = vars; }, [vars]);
  const selRef = useRef(selRealId); useEffect(() => { selRef.current = selRealId; }, [selRealId]);
  const activeCatRef = useRef('eventos'); useEffect(() => { activeCatRef.current = activeCat; }, [activeCat]);

  function showCat(id) {
    const ws = wsRef.current; if (!ws || !ws.getFlyout) return;
    const fly = ws.getFlyout(); if (!fly) return;
    const c = window.MBB.categories.find(x => x.id === id) || window.MBB.categories[0];
    try { fly.show(c.contents); } catch (e) {}
  }
  function selectCat(id) { setActiveCat(id); showCat(id); }

  /* ---------- Blockly inject (re-injeta ao mudar renderer/layout/cor/texto) ---------- */
  useEffect(() => {
    if (!divRef.current) return;
    let saved = null;
    if (wsRef.current) { try { saved = Blockly.serialization.workspaces.save(wsRef.current); } catch (e) {} wsRef.current.dispose(); }
    const theme = Blockly.Theme.defineTheme('mb' + (themeSeq++), {
      base: Blockly.Themes.Classic,
      fontStyle: { family: "'Baloo 2', system-ui, sans-serif", weight: '600', size: t.bigText ? 15 : 12 },
      componentStyles: { workspaceBackgroundColour: t.canvasBg, toolboxBackgroundColour: '#fffdfa', toolboxForegroundColour: '#34303f', flyoutBackgroundColour: '#fff7ec', flyoutForegroundColour: '#6f6878', flyoutOpacity: 1, scrollbarColour: '#e3d4c4', insertionMarkerColour: t.canvasBg === '#2b2838' ? '#fff' : '#34303f', insertionMarkerOpacity: 0.4, cursorColour: '#ef6f5c' },
    });
    const ws = Blockly.inject(divRef.current, {
      toolbox: window.MBB.flyout, renderer: RENDERER[t.blockStyle] || 'zelos', theme,
      toolboxPosition: t.layout === 'espelhado' ? 'end' : 'start',
      zoom: { controls: false, wheel: true, startScale: t.zoom, maxScale: 2, minScale: 0.5, scaleSpeed: 1.15 },
      move: { scrollbars: true, drag: true, wheel: false }, trashcan: false, sounds: false,
      grid: { spacing: 26, length: 2, colour: 'rgba(52,48,63,.09)', snap: false },
    });
    wsRef.current = ws;
    loadingRef.current = true;
    const prog = saved || (sel && sel.program);
    try { if (prog && prog.blocks) Blockly.serialization.workspaces.load(prog, ws); } catch (e) {}
    loadingRef.current = false;
    showCat(activeCatRef.current);
    ws.addChangeListener(ev => {
      if (loadingRef.current || ev.isUiEvent || ev.type === Blockly.Events.VIEWPORT_CHANGE) return;
      const data = Blockly.serialization.workspaces.save(ws);
      setSprites(prev => prev.map(s => s.id === selRef.current ? { ...s, program: data } : s));
    });
    const ro = new ResizeObserver(() => Blockly.svgResize(ws));
    ro.observe(divRef.current);
    return () => ro.disconnect();
  }, [t.blockStyle, t.layout, t.canvasBg, t.bigText]);

  useEffect(() => { if (wsRef.current) wsRef.current.setScale(t.zoom); }, [t.zoom]);

  // trocar de ator → carrega o programa dele
  useEffect(() => {
    const ws = wsRef.current; if (!ws) return;
    loadingRef.current = true; ws.clear();
    const p = spritesRef.current.find(s => s.id === selRealId);
    try { if (p && p.program && p.program.blocks) Blockly.serialization.workspaces.load(p.program, ws); } catch (e) {}
    loadingRef.current = false;
  }, [selRealId]);

  useEffect(() => {
    const dn = e => keysRef.current[e.key] = true, up = e => keysRef.current[e.key] = false;
    const md = () => mouseRef.current = true, mu = () => mouseRef.current = false;
    window.addEventListener('keydown', dn); window.addEventListener('keyup', up);
    window.addEventListener('mousedown', md); window.addEventListener('mouseup', mu);
    return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up); window.removeEventListener('mousedown', md); window.removeEventListener('mouseup', mu); };
  }, []);

  useEffect(() => {
    const id = new URLSearchParams(location.search).get('proj');
    if (id && window.MBStore) { const p = window.MBStore.get(id); if (p) loadProject(p); }
  }, []);

  /* ===================== MOTOR ===================== */
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function tween(ms, fn) { return new Promise(res => { const t0 = performance.now(); (function step(tt) { if (!runningRef.current) return res(); const k = Math.min(1, (tt - t0) / ms); fn(k); k < 1 ? requestAnimationFrame(step) : res(); })(performance.now()); }); }
  const getSprite = id => spritesRef.current.find(s => s.id === id) || spritesRef.current[0];
  function setSpriteRT(id, upd) { setSprites(prev => { const ns = prev.map(s => s.id === id ? { ...s, ...upd(s) } : s); spritesRef.current = ns; return ns; }); }
  const Nn = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
  function edge(s) { return Math.abs(s.x) > 205 || Math.abs(s.y) > 150; }
  function evalNum(b, name, sid) { const t = b.getInputTargetBlock(name); return t ? (Number(evalRep(t, sid)) || 0) : 0; }
  function evalBool(b, name, sid) { const t = b.getInputTargetBlock(name); return t ? !!evalRep(t, sid) : false; }
  function evalRep(b, sid) {
    const A = () => evalNum(b, 'A', sid), B = () => evalNum(b, 'B', sid);
    switch (b.type) {
      case 'math_number': return Number(b.getFieldValue('NUM')) || 0;
      case 'op_soma': return A() + B(); case 'op_sub': return A() - B(); case 'op_mult': return A() * B();
      case 'op_rand': { const lo = A(), hi = B(); return Math.floor(Math.random() * (hi - lo + 1)) + lo; }
      case 'op_gt': return A() > B(); case 'op_lt': return A() < B(); case 'op_eq': return A() === B();
      case 'sens_borda': return edge(getSprite(sid));
      case 'sens_tecla': return !!keysRef.current[TKEY[b.getFieldValue('TECLA')] || b.getFieldValue('TECLA')];
      case 'sens_mouse': return mouseRef.current;
      case 'sens_tam': return getSprite(sid).size;
      case 'var_get': return Nn(varsRef.current[b.getFieldValue('VAR')]);
      default: return 0;
    }
  }
  function beep(note, dur) { try { const ac = beep.ac || (beep.ac = new (window.AudioContext || window.webkitAudioContext)()); const f = { 'dó': 261.6, 'ré': 293.7, 'mi': 329.6, 'fá': 349.2, 'sol': 392, 'lá': 440, 'si': 493.9, pop: 600, miau: 380, batida: 120, plim: 880 }[note] || 440; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.type = 'triangle'; o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.18, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + dur); o.start(); o.stop(ac.currentTime + dur); } catch (e) {} }

  async function execBlock(b, sid) {
    if (!runningRef.current) return;
    const fv = n => b.getFieldValue(n);
    switch (b.type) {
      case 'mov_mover': { const s = getSprite(sid), n = evalNum(b, 'PASSOS', sid), rad = (90 - s.dir) * Math.PI / 180, tx = s.x + n * Math.cos(rad), ty = s.y + n * Math.sin(rad), x0 = s.x, y0 = s.y; await tween(220, k => setSpriteRT(sid, () => ({ x: x0 + (tx - x0) * k, y: y0 + (ty - y0) * k }))); break; }
      case 'mov_girar_dir': setSpriteRT(sid, s => ({ dir: s.dir + evalNum(b, 'GRAUS', sid) })); await wait(160); break;
      case 'mov_girar_esq': setSpriteRT(sid, s => ({ dir: s.dir - evalNum(b, 'GRAUS', sid) })); await wait(160); break;
      case 'mov_apontar': setSpriteRT(sid, () => ({ dir: evalNum(b, 'DIR', sid) })); await wait(120); break;
      case 'mov_ir': setSpriteRT(sid, () => ({ x: evalNum(b, 'X', sid), y: evalNum(b, 'Y', sid) })); await wait(150); break;
      case 'mov_mudar_x': { const dx = evalNum(b, 'DX', sid), x0 = getSprite(sid).x; await tween(200, k => setSpriteRT(sid, () => ({ x: x0 + dx * k }))); break; }
      case 'mov_mudar_y': { const dy = evalNum(b, 'DY', sid), y0 = getSprite(sid).y; await tween(200, k => setSpriteRT(sid, () => ({ y: y0 + dy * k }))); break; }
      case 'mov_deslizar': { const s = getSprite(sid), x0 = s.x, y0 = s.y, tx = evalNum(b, 'X', sid), ty = evalNum(b, 'Y', sid); await tween(Math.max(120, evalNum(b, 'SEG', sid) * 1000), k => setSpriteRT(sid, () => ({ x: x0 + (tx - x0) * k, y: y0 + (ty - y0) * k }))); break; }
      case 'mov_borda': { const s = getSprite(sid); let nx = s.x, ny = s.y, nd = s.dir; if (Math.abs(nx) > 205) { nx = Math.sign(nx) * 205; nd = -nd; } if (Math.abs(ny) > 150) { ny = Math.sign(ny) * 150; nd = 180 - nd; } setSpriteRT(sid, () => ({ x: nx, y: ny, dir: nd })); await wait(60); break; }
      case 'look_diga_por': setSpriteRT(sid, () => ({ say: fv('TEXTO') })); await wait(evalNum(b, 'SEG', sid) * 1000); setSpriteRT(sid, () => ({ say: null })); break;
      case 'look_diga': setSpriteRT(sid, () => ({ say: fv('TEXTO') || null })); await wait(150); break;
      case 'look_mudar_tam': { const d = evalNum(b, 'D', sid), s0 = getSprite(sid).size; await tween(200, k => setSpriteRT(sid, () => ({ size: Math.max(20, s0 + d * k) }))); break; }
      case 'look_def_tam': setSpriteRT(sid, () => ({ size: Math.max(20, evalNum(b, 'T', sid)) })); await wait(120); break;
      case 'look_mostrar': setSpriteRT(sid, () => ({ visible: true })); await wait(80); break;
      case 'look_esconder': setSpriteRT(sid, () => ({ visible: false })); await wait(80); break;
      case 'look_cor': setSpriteRT(sid, s => ({ fx: (s.fx + evalNum(b, 'D', sid)) % 360 })); await wait(120); break;
      case 'look_cenario': setBackdrop(fv('BD')); await wait(120); break;
      case 'som_nota': beep(fv('NOTA'), evalNum(b, 'T', sid) * 0.5 + 0.1); await wait(evalNum(b, 'T', sid) * 350); break;
      case 'som_som': beep(fv('SOM'), 0.3); await wait(260); break;
      case 'ctl_esperar': await wait(evalNum(b, 'SEG', sid) * 1000); break;
      case 'ctl_repita': { const n = evalNum(b, 'VEZES', sid), body = b.getInputTargetBlock('DO'); for (let i = 0; i < n && runningRef.current; i++) { await interp(body, sid); if (!body) await wait(30); } break; }
      case 'ctl_sempre': { const body = b.getInputTargetBlock('DO'); let g = 0; while (runningRef.current && g < 100000) { await interp(body, sid); if (!body) await wait(30); g++; } break; }
      case 'ctl_se': if (evalBool(b, 'COND', sid)) await interp(b.getInputTargetBlock('DO'), sid); break;
      case 'ctl_esperar_ate': { let g = 0; while (runningRef.current && !evalBool(b, 'COND', sid) && g < 600) { await wait(50); g++; } break; }
      case 'ctl_parar': if (fv('ALVO') === 'tudo') stopAll(); return;
      case 'var_def': setVars(v => { const nv = { ...v, [fv('VAR')]: evalNum(b, 'VAL', sid) }; varsRef.current = nv; return nv; }); await wait(60); break;
      case 'var_mudar': setVars(v => { const nv = { ...v, [fv('VAR')]: Nn(v[fv('VAR')]) + evalNum(b, 'VAL', sid) }; varsRef.current = nv; return nv; }); await wait(60); break;
      case 'var_mostrar': setShownVars(s => ({ ...s, [fv('VAR')]: true })); await wait(40); break;
      case 'var_esconder': setShownVars(s => ({ ...s, [fv('VAR')]: false })); await wait(40); break;
      default: await wait(30);
    }
  }
  async function interp(first, sid) { let b = first; while (b && runningRef.current) { await execBlock(b, sid); b = b.getNextBlock(); } }

  function headless(prog) { const ws = new Blockly.Workspace(); try { if (prog && prog.blocks) Blockly.serialization.workspaces.load(prog, ws); } catch (e) {} return ws; }
  function runHats(pred) {
    runningRef.current = true; setRunning(true);
    const tasks = [], wss = [];
    spritesRef.current.forEach(sp => { const ws = headless(sp.program); wss.push(ws); ws.getTopBlocks(false).forEach(b => { if (pred(b)) tasks.push(interp(b.getNextBlock(), sp.id)); }); });
    Promise.all(tasks).then(() => { runningRef.current = false; setRunning(false); wss.forEach(w => { try { w.dispose(); } catch (e) {} }); });
  }
  function greenFlag() { runHats(b => b.type === 'evt_bandeira'); }
  function stopAll() { runningRef.current = false; setRunning(false); setSprites(prev => { const ns = prev.map(s => ({ ...s, say: null })); spritesRef.current = ns; return ns; }); }
  function clickSprite(id) {
    if (running) return;
    const sp = getSprite(id), ws = headless(sp.program);
    const tasks = []; ws.getTopBlocks(false).forEach(b => { if (b.type === 'evt_ator') tasks.push(interp(b.getNextBlock(), id)); });
    if (tasks.length) { runningRef.current = true; setRunning(true); Promise.all(tasks).then(() => { runningRef.current = false; setRunning(false); try { ws.dispose(); } catch (e) {} }); } else try { ws.dispose(); } catch (e) {}
  }
  useEffect(() => {
    function dn(e) { spritesRef.current.forEach(sp => { const ws = headless(sp.program); let any = false; ws.getTopBlocks(false).forEach(b => { if (b.type === 'evt_tecla' && TKEY[b.getFieldValue('TECLA')] === e.key) { any = true; runningRef.current = true; setRunning(true); interp(b.getNextBlock(), sp.id); } }); if (!any) try { ws.dispose(); } catch (er) {} }); }
    window.addEventListener('keydown', dn); return () => window.removeEventListener('keydown', dn);
  }, []);

  /* ---------- atores ---------- */
  function addSprite() { const shapes = window.SPRITE_SHAPES, shape = shapes[sprites.length % shapes.length], id = nid(); setSprites(prev => [...prev, { id, name: 'Robô ' + (prev.length + 1), shape, x: (Math.random() * 160 - 80) | 0, y: (Math.random() * 120 - 60) | 0, dir: 90, size: 100, visible: true, fx: 0, say: null, program: {} }]); setSelId(id); }
  function delSprite(id) { setSprites(prev => { const n = prev.filter(s => s.id !== id); if (selRealId === id) setSelId(n[0] ? n[0].id : null); return n.length ? n : prev; }); }

  /* ---------- salvar / abrir ---------- */
  function serialize() {
    let cur = null; try { cur = wsRef.current ? Blockly.serialization.workspaces.save(wsRef.current) : null; } catch (e) {}
    const sps = sprites.map(s => ({ id: s.id, name: s.name, shape: s.shape, x: s.x, y: s.y, dir: s.dir, size: s.size, visible: s.visible, program: s.id === selRealId && cur ? cur : s.program }));
    return { id: projId, name: projName, backdrop, vars, shownVars, sprites: sps, thumb: { backdrop, shape: sprites[0] ? sprites[0].shape : 'bit' } };
  }
  function saveProject() { if (!window.MBStore) return; window.MBStore.upsert(serialize()); setToast('Projeto salvo! ✔'); setTimeout(() => setToast(null), 1800); }
  function loadProject(p) {
    setProjId(p.id); setProjName(p.name); setBackdrop(p.backdrop || 'Campo'); setVars(p.vars || { pontos: 0, vidas: 3, tempo: 0 }); setShownVars(p.shownVars || { pontos: true });
    const sps = (p.sprites || []).map(s => ({ ...s, fx: 0, say: null, program: s.program || {} }));
    const list = sps.length ? sps : seedSprites();
    spritesRef.current = list; setSprites(list); setSelId(list[0].id); setModal(false);
    const ws = wsRef.current; if (ws) { loadingRef.current = true; ws.clear(); try { if (list[0].program && list[0].program.blocks) Blockly.serialization.workspaces.load(list[0].program, ws); } catch (e) {} loadingRef.current = false; }
  }
  function newProject() { setProjId(nid()); setProjName('Meu projeto sem título'); setBackdrop('Campo'); setVars({ pontos: 0, vidas: 3, tempo: 0 }); setShownVars({ pontos: true }); const s = seedSprites(); spritesRef.current = s; setSprites(s); setSelId(s[0].id); const ws = wsRef.current; if (ws) { loadingRef.current = true; ws.clear(); try { Blockly.serialization.workspaces.load(s[0].program, ws); } catch (e) {} loadingRef.current = false; } }

  /* ===================== RENDER ===================== */
  return (
    <div className={'ed' + (t.bigText ? ' bigtext' : '')}>
      <TopBar onFlag={greenFlag} onStop={stopAll} projName={projName} setProjName={setProjName} onSave={saveProject} onOpen={() => setModal(true)} onNew={newProject} />
      <div className="ed-body">
        <div className="cats">
          {window.MBB.categories.map(c => (
            <button key={c.id} className={'cat' + (activeCat === c.id ? ' active' : '')} onClick={() => selectCat(c.id)}>
              <span className="dot" style={{ background: c.colour }}>{c.icon}</span>
              <span className="nm">{c.name}</span>
            </button>))}
        </div>
        <div className="bk-area"><div className="bk-div" ref={divRef}></div></div>
        <StagePanel sprites={sprites} selId={selRealId} backdrop={backdrop} setBackdrop={setBackdrop} vars={vars} shownVars={shownVars} onFlag={greenFlag} onStop={stopAll} running={running} onSelect={setSelId} onAdd={addSprite} onDel={delSprite} onSpriteClick={clickSprite} />
      </div>
      {modal && <OpenModal onClose={() => setModal(false)} onPick={loadProject} />}
      {toast && <div className="toast-save">{toast}</div>}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Blocos" />
        <TweakRadio label="Estilo (renderer)" value={t.blockStyle} options={['arredondado (Scratch)', 'clássico', 'minimalista']} onChange={v => setTweak('blockStyle', v)} />
        <TweakSlider label="Zoom dos blocos" value={t.zoom} min={0.6} max={1.4} step={0.05} onChange={v => setTweak('zoom', v)} />
        <TweakToggle label="Texto grande (sala/projetor)" value={t.bigText} onChange={v => setTweak('bigText', v)} />
        <TweakSection label="Layout" />
        <TweakRadio label="Posição da paleta" value={t.layout} options={['padrão', 'espelhado']} onChange={v => setTweak('layout', v)} />
        <TweakColor label="Fundo da área de código" value={t.canvasBg} options={['#fcf6ef', '#eef4fb', '#f0f7f2', '#2b2838']} onChange={v => setTweak('canvasBg', v)} />
      </TweaksPanel>
    </div>
  );
}

/* ---------- Top bar ---------- */
function TopBar({ onFlag, onStop, projName, setProjName, onSave, onOpen, onNew }) {
  const { useState, useEffect, useRef } = React;
  const [open, setOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { function h(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); } window.addEventListener('click', h); return () => window.removeEventListener('click', h); }, []);
  const item = (label, ic, fn) => <button onClick={() => { setOpen(false); fn(); }}>{ic} {label}</button>;
  return (
    <div className="ed-top">
      <a className="mb-logo" href="index.html" style={{ gap: 8 }}><span className="mark"><span></span></span><span className="word" style={{ fontSize: 20 }}>Mega<b>Bloks</b></span></a>
      <div className="menu">
        <div className="menu-wrap" ref={ref}>
          <button onClick={() => setOpen(o => !o)}>📄 Arquivo ▾</button>
          {open && <div className="menu-pop">{item('Novo projeto', '✦', onNew)}{item('Salvar', '💾', onSave)}{item('Abrir…', '📂', onOpen)}</div>}
        </div>
        <a href="index.html">🧭 Trilhas</a>
      </div>
      <input className="ed-proj" value={projName} onChange={e => setProjName(e.target.value)} aria-label="Nome do projeto" />
      <div className="ed-run">
        <button className="run-btn run-go" title="Jogar" onClick={onFlag}><svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 3v18" stroke="#4caf7d" strokeWidth="2.6" strokeLinecap="round"/><path d="M6 4c4-2 7 1 11-1v8c-4 2-7-1-11 1z" fill="#4caf7d"/></svg></button>
        <button className="run-btn run-stop" title="Parar" onClick={onStop}><svg width="18" height="18" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="4" fill="#ef6f5c"/></svg></button>
        <a href="perfil.html" className="btn btn-ghost" style={{ fontSize: 15, padding: '9px 16px', marginLeft: 6 }}>Meu perfil</a>
      </div>
    </div>
  );
}

/* ---------- Palco ---------- */
function StagePanel({ sprites, selId, backdrop, setBackdrop, vars, shownVars, onFlag, onStop, running, onSelect, onAdd, onDel, onSpriteClick }) {
  const { useState, useRef, useEffect } = React;
  const stageRef = useRef(null); const [dim, setDim] = useState({ w: 348, h: 261 });
  useEffect(() => { function u() { if (stageRef.current) { const r = stageRef.current.getBoundingClientRect(); setDim({ w: r.width, h: r.height }); } } u(); window.addEventListener('resize', u); return () => window.removeEventListener('resize', u); }, []);
  const toPx = s => ({ left: dim.w / 2 + s.x * (dim.w / 480), top: dim.h / 2 - s.y * (dim.h / 360), sz: (s.size / 100) * (dim.w / 480) * 86 });
  return (
    <div className="stage-col">
      <div className="stage-bar">
        <button className="run-btn run-go" style={{ width: 38, height: 38 }} onClick={onFlag} title="Jogar"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M6 4c4-2 7 1 11-1v8c-4 2-7-1-11 1z" fill="#4caf7d"/><path d="M5 3v18" stroke="#4caf7d" strokeWidth="2.4" strokeLinecap="round"/></svg></button>
        <button className="run-btn run-stop" style={{ width: 38, height: 38 }} onClick={onStop} title="Parar"><svg width="15" height="15" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14" rx="4" fill="#ef6f5c"/></svg></button>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--ink-soft)', fontSize: 14 }}>Palco</span>
      </div>
      <div className="stage-host">
        <div className="stage" ref={stageRef} style={{ background: window.backdropCSS(backdrop) }}>
          <div className="var-watch">{Object.keys(shownVars).filter(k => shownVars[k]).map(k => <div className="vw" key={k}>{k} <b>{vars[k]}</b></div>)}</div>
          {sprites.map(s => { if (!s.visible) return null; const p = toPx(s); return (
            <React.Fragment key={s.id}>
              {s.say && <div className="bubble" style={{ left: Math.min(dim.w - 150, p.left + p.sz * 0.4), top: Math.max(4, p.top - p.sz * 0.9) }}>{s.say}</div>}
              <div className="sprite" onClick={() => onSpriteClick(s.id)} style={{ left: p.left, top: p.top, width: p.sz, cursor: running ? 'default' : 'pointer', transform: `translate(-50%,-50%) rotate(${s.dir - 90}deg)`, filter: s.fx ? `hue-rotate(${s.fx}deg)` : 'none' }} dangerouslySetInnerHTML={{ __html: window.spriteSVG(s.shape, p.sz) }} />
            </React.Fragment>); })}
        </div>
      </div>
      <div className="bd-row">
        <span className="lbl">Cenário:</span>
        <div className="bd-swatches">{Object.keys(window.BACKDROPS_CSS).map(b => <button key={b} className={'bd-sw' + (b === backdrop ? ' on' : '')} title={b} style={{ background: window.backdropCSS(b) }} onClick={() => setBackdrop(b)} />)}</div>
      </div>
      <div className="sprites">
        <h5>Atores</h5>
        <div className="sprite-grid">
          {sprites.map(s => (
            <div key={s.id} className={'sprite-card' + (s.id === selId ? ' sel' : '')} onClick={() => onSelect(s.id)}>
              {sprites.length > 1 && <span className="del" onClick={e => { e.stopPropagation(); onDel(s.id); }}>✕</span>}
              <div style={{ width: 44, height: 44, display: 'grid', placeItems: 'center' }} dangerouslySetInnerHTML={{ __html: window.spriteSVG(s.shape, 42) }} />
              <span className="nm">{s.name}</span>
            </div>))}
          <button className="add-sprite" onClick={onAdd} title="Adicionar robô"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Modal abrir ---------- */
function OpenModal({ onClose, onPick }) {
  const { useState } = React;
  const [list, setList] = useState(() => (window.MBStore ? window.MBStore.load() : []));
  function del(e, id) { e.stopPropagation(); window.MBStore.remove(id); setList(window.MBStore.load()); }
  return (
    <div className="modal-bg" onClick={e => { if (e.target.className === 'modal-bg') onClose(); }}>
      <div className="modal">
        <h3>Abrir projeto</h3>
        {list.length === 0
          ? <p style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>Nenhum projeto salvo ainda. Crie algo e use <b>Arquivo → Salvar</b>!</p>
          : <div className="proj-list">{list.map(p => (
              <div key={p.id} className="proj-item" onClick={() => onPick(p)}>
                <div className="mini" style={{ background: window.backdropCSS(p.thumb ? p.thumb.backdrop : 'Campo') }} dangerouslySetInnerHTML={{ __html: window.spriteSVG(p.thumb ? p.thumb.shape : 'bit', 30) }} />
                <div><div className="nm">{p.name}</div><div className="dt">{new Date(p.updated).toLocaleDateString('pt-BR')}</div></div>
                <span className="x" onClick={e => del(e, p.id)}>🗑</span>
              </div>))}</div>}
        <div style={{ marginTop: 20, textAlign: 'right' }}><button className="btn btn-ghost" onClick={onClose}>Fechar</button></div>
      </div>
    </div>
  );
}

window.MBB.defineAll();
ReactDOM.createRoot(document.getElementById('root')).render(<Editor />);
