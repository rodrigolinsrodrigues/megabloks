/* ===========================================================
   MegaBloks — Editor v2 (app principal)
   Usa window.MBR (render) + window.MB (defs) + window.MBStore.
   =========================================================== */
const G = window.MB;
const MBR = window.MBR;
const mkInst = MBR.makeInst, locTree = MBR.locate, nuid = MBR.uid, dfield = MBR.defField;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "blockStyle": "clássico",
  "blockSize": 14.5,
  "layout": "padrão",
  "canvasBg": "#fcf6ef",
  "bigText": false
}/*EDITMODE-END*/;
const BSTYLE = { 'clássico': 'classico', 'arredondado': 'arredondado', 'chanfrado': 'chanfrado' };

const TECLA_KEY = { 'espaço': ' ', '→ direita': 'ArrowRight', '← esquerda': 'ArrowLeft', '↑ cima': 'ArrowUp', '↓ baixo': 'ArrowDown', '→': 'ArrowRight', '←': 'ArrowLeft', '↑': 'ArrowUp', '↓': 'ArrowDown' };

function seedSprites() {
  const flag = mkInst('quando_bandeira');
  const diga = mkInst('diga_por'); diga.inputs.texto = 'Vamos lá!'; diga.inputs.seg = 1;
  const repita = mkInst('repita'); repita.inputs.vezes = 4;
  const mover = mkInst('mover'); mover.inputs.passos = 60;
  const girar = mkInst('girar_dir'); girar.inputs.graus = 90;
  const esp = mkInst('esperar'); esp.inputs.seg = 0.3;
  repita.body = [mover, girar, esp];
  return [{ id: nuid(), name: 'Bit', shape: 'bit', x: 0, y: 0, dir: 90, size: 100, visible: true, fx: 0, say: null,
            scripts: [{ id: nuid(), x: 60, y: 46, stack: [flag, diga, repita] }] }];
}

function Editor() {
  const { useState, useRef, useEffect, useCallback } = React;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [activeCat, setActiveCat] = useState('eventos');
  const [sprites, setSprites] = useState(seedSprites);
  const [selId, setSelId] = useState(() => null);
  const [backdrop, setBackdrop] = useState('Campo');
  const [vars, setVars] = useState({ pontos: 0, vidas: 3, tempo: 0 });
  const [shownVars, setShownVars] = useState({ pontos: true, vidas: false, tempo: false });
  const [running, setRunning] = useState(false);
  const [drag, setDrag] = useState(null);
  const [snap, setSnap] = useState(null);
  const [overTrash, setOverTrash] = useState(false);
  const [coach, setCoach] = useState('Clique na bandeira verde ▶ para o Bit começar!');
  const [projId, setProjId] = useState(() => nuid());
  const [projName, setProjName] = useState('Meu projeto sem título');
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(null);

  const sel = sprites.find(s => s.id === selId) || sprites[0];
  const selRealId = sel ? sel.id : null;

  const canvasRef = useRef(null);
  const runningRef = useRef(false);
  const keysRef = useRef({});
  const mouseDownRef = useRef(false);
  const spritesRef = useRef(sprites); useEffect(() => { spritesRef.current = sprites; }, [sprites]);
  const varsRef = useRef(vars); useEffect(() => { varsRef.current = vars; }, [vars]);
  const bdRef = useRef(backdrop); useEffect(() => { bdRef.current = backdrop; }, [backdrop]);

  useEffect(() => {
    const dn = e => { keysRef.current[e.key] = true; };
    const up = e => { keysRef.current[e.key] = false; };
    const md = () => mouseDownRef.current = true, mu = () => mouseDownRef.current = false;
    window.addEventListener('keydown', dn); window.addEventListener('keyup', up);
    window.addEventListener('mousedown', md); window.addEventListener('mouseup', mu);
    return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up); window.removeEventListener('mousedown', md); window.removeEventListener('mouseup', mu); };
  }, []);

  // abrir projeto via ?proj=
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('proj');
    if (id && window.MBStore) { const p = window.MBStore.get(id); if (p) loadProject(p); }
  }, []);

  /* ---------- edição de scripts do ator selecionado ---------- */
  function mutateSel(fn) {
    setSprites(prev => prev.map(s => {
      if (s.id !== selRealId) return s;
      const scripts = structuredClone(s.scripts);
      fn(scripts);
      return { ...s, scripts: scripts.filter(x => x.stack.length > 0) };
    }));
  }
  const onField = useCallback((iid, f, v) => {
    mutateSel(scripts => { const loc = locTree(scripts, iid); if (loc && loc.kind === 'arr') loc.arr[loc.index].inputs[f] = v; });
  }, [selRealId]);

  /* ---------- drag ---------- */
  const pendingDragRef = useRef(null);
  useEffect(() => { if (pendingDragRef.current) { setDrag(pendingDragRef.current); pendingDragRef.current = null; } });

  const onGrab = useCallback((e, iid) => {
    if (e.button === 2) return;
    e.stopPropagation();
    setCoach(null);
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - rect.left, dy = e.clientY - rect.top;
    setSprites(prev => prev.map(s => {
      if (s.id !== selRealId) return s;
      const scripts = structuredClone(s.scripts);
      const loc = locTree(scripts, iid);
      if (!loc) return s;
      let removed;
      if (loc.kind === 'arr') removed = loc.arr.splice(loc.index);
      else { removed = [loc.parent.inputs[loc.field].r]; loc.parent.inputs[loc.field] = dfield(loc.parent.op, loc.field); }
      pendingDragRef.current = { stack: removed, dx, dy, x: e.clientX - dx, y: e.clientY - dy };
      return { ...s, scripts: scripts.filter(x => x.stack.length > 0) };
    }));
  }, [selRealId]);

  function grabFromPalette(e, op) {
    e.preventDefault(); setCoach(null);
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - rect.left, dy = e.clientY - rect.top;
    setDrag({ stack: [mkInst(op)], dx, dy, x: e.clientX - dx, y: e.clientY - dy });
  }

  const dragRef = useRef(drag); useEffect(() => { dragRef.current = drag; }, [drag]);
  const snapRef = useRef(snap); useEffect(() => { snapRef.current = snap; }, [snap]);
  const overTrashRef = useRef(overTrash); useEffect(() => { overTrashRef.current = overTrash; }, [overTrash]);

  useEffect(() => {
    if (!drag) return;
    const draggedDef = G.defOf[drag.stack[0].op];
    const isRep = draggedDef.kind === 'reporter';
    function move(e) {
      const x = e.clientX - drag.dx, y = e.clientY - drag.dy;
      const tr = document.getElementById('trashZone');
      let onTrash = false;
      if (tr) { const r = tr.getBoundingClientRect(); onTrash = e.clientX > r.left && e.clientY > r.top; }
      setOverTrash(onTrash);
      let best = null, bestD = isRep ? 40 : 36;
      const top = { x: x + 16, y: y + 12 };
      if (canvasRef.current && !onTrash) {
        if (isRep) {
          canvasRef.current.querySelectorAll('[data-slot]').forEach(elm => {
            if (elm.getAttribute('data-slottype') !== draggedDef.rtype) return;
            const r = elm.getBoundingClientRect();
            const d = Math.hypot(r.left + r.width / 2 - (x + 24), r.top + r.height / 2 - (y + 12));
            if (d < bestD) { bestD = d; const [iid, field] = elm.getAttribute('data-slot').split(':'); best = { kind: 'slot', iid, field, el: elm }; }
          });
        } else {
          canvasRef.current.querySelectorAll('[data-after]').forEach(elm => {
            const r = elm.getBoundingClientRect(), d = Math.hypot(r.left + 8 - top.x, r.bottom - top.y);
            if (d < bestD) { bestD = d; best = { kind: 'after', iid: elm.getAttribute('data-after'), px: r.left, py: r.bottom, w: r.width }; }
          });
          canvasRef.current.querySelectorAll('[data-mouth]').forEach(elm => {
            const r = elm.getBoundingClientRect(), d = Math.hypot(r.left + 8 - top.x, r.top - top.y);
            if (d < bestD) { bestD = d; best = { kind: 'mouth', iid: elm.getAttribute('data-mouth'), px: r.left + 6, py: r.top, w: 120 }; }
          });
        }
      }
      // realce de slot
      document.querySelectorAll('.slot.snap-on').forEach(s => s.classList.remove('snap-on'));
      if (best && best.kind === 'slot') best.el.classList.add('snap-on');
      setSnap(best); setDrag(d => d ? { ...d, x, y } : d);
    }
    function up() {
      const cur = dragRef.current; if (!cur) { clear(); return; }
      document.querySelectorAll('.slot.snap-on').forEach(s => s.classList.remove('snap-on'));
      if (overTrashRef.current) { clear(); return; }
      const snp = snapRef.current;
      if (snp && snp.kind === 'slot') {
        mutateSel(scripts => { const loc = locTree(scripts, snp.iid); if (loc && loc.kind === 'arr') loc.arr[loc.index].inputs[snp.field] = { r: cur.stack[0] }; });
      } else if (snp && snp.kind === 'after') {
        mutateSel(scripts => { const loc = locTree(scripts, snp.iid); if (loc && loc.kind === 'arr') loc.arr.splice(loc.index + 1, 0, ...cur.stack); });
      } else if (snp && snp.kind === 'mouth') {
        mutateSel(scripts => { const loc = locTree(scripts, snp.iid); if (loc && loc.kind === 'arr') loc.arr[loc.index].body.unshift(...cur.stack); });
      } else {
        const wrap = canvasRef.current.getBoundingClientRect();
        mutateSel(scripts => scripts.push({ id: nuid(), x: cur.x - wrap.left, y: cur.y - wrap.top, stack: cur.stack }));
      }
      clear();
    }
    function clear() { setDrag(null); setSnap(null); setOverTrash(false); }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
  }, [drag, selRealId]);

  /* ===================== MOTOR ===================== */
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function tween(ms, fn) {
    return new Promise(res => {
      const t0 = performance.now();
      (function step(tt) { if (!runningRef.current) return res(); const k = Math.min(1, (tt - t0) / ms); fn(k); k < 1 ? requestAnimationFrame(step) : res(); })(performance.now());
    });
  }
  const getSprite = id => spritesRef.current.find(s => s.id === id) || spritesRef.current[0];
  function setSpriteRT(id, upd) { setSprites(prev => { const ns = prev.map(s => s.id === id ? { ...s, ...upd(s) } : s); spritesRef.current = ns; return ns; }); }
  const Nn = v => { const n = parseFloat(v); return isNaN(n) ? 0 : n; };
  function evalNum(val, sid) { return (val && typeof val === 'object' && val.r) ? Number(evalRep(val.r, sid)) || 0 : Nn(val); }
  function evalBool(val, sid) { return (val && typeof val === 'object' && val.r) ? !!evalRep(val.r, sid) : false; }
  function edge(s) { return Math.abs(s.x) > 205 || Math.abs(s.y) > 150; }
  function evalRep(inst, sid) {
    const ip = inst.inputs, a = () => evalNum(ip.a, sid), b = () => evalNum(ip.b, sid);
    switch (inst.op) {
      case 'op_soma': return a() + b();
      case 'op_sub': return a() - b();
      case 'op_mult': return a() * b();
      case 'op_rand': { const lo = a(), hi = b(); return Math.floor(Math.random() * (hi - lo + 1)) + lo; }
      case 'op_gt': return a() > b();
      case 'op_lt': return a() < b();
      case 'op_eq': return a() === b();
      case 'sens_borda': return edge(getSprite(sid));
      case 'sens_tecla': return !!keysRef.current[TECLA_KEY[ip.tecla] || ip.tecla];
      case 'sens_mouse': return mouseDownRef.current;
      case 'sens_tam': return getSprite(sid).size;
      case 'var_get': return Nn(varsRef.current[ip.v]);
      default: return 0;
    }
  }
  function beep(note, dur) {
    try {
      const ac = beep.ac || (beep.ac = new (window.AudioContext || window.webkitAudioContext)());
      const f = { 'dó': 261.6, 'ré': 293.7, 'mi': 329.6, 'fá': 349.2, 'sol': 392, 'lá': 440, 'si': 493.9, pop: 600, miau: 380, batida: 120, plim: 880 }[note] || 440;
      const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; o.type = 'triangle';
      o.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(.18, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + dur); o.start(); o.stop(ac.currentTime + dur);
    } catch (e) {}
  }
  async function execBlock(inst, sid) {
    if (!runningRef.current) return;
    const ip = inst.inputs;
    switch (inst.op) {
      case 'mover': { const s = getSprite(sid), n = evalNum(ip.passos, sid), rad = (90 - s.dir) * Math.PI / 180, tx = s.x + n * Math.cos(rad), ty = s.y + n * Math.sin(rad), x0 = s.x, y0 = s.y; await tween(220, k => setSpriteRT(sid, () => ({ x: x0 + (tx - x0) * k, y: y0 + (ty - y0) * k }))); break; }
      case 'girar_dir': setSpriteRT(sid, s => ({ dir: s.dir + evalNum(ip.graus, sid) })); await wait(160); break;
      case 'girar_esq': setSpriteRT(sid, s => ({ dir: s.dir - evalNum(ip.graus, sid) })); await wait(160); break;
      case 'apontar': setSpriteRT(sid, () => ({ dir: evalNum(ip.dir, sid) })); await wait(120); break;
      case 'ir_para': setSpriteRT(sid, () => ({ x: evalNum(ip.x, sid), y: evalNum(ip.y, sid) })); await wait(150); break;
      case 'mudar_x': { const dx = evalNum(ip.dx, sid), x0 = getSprite(sid).x; await tween(200, k => setSpriteRT(sid, () => ({ x: x0 + dx * k }))); break; }
      case 'mudar_y': { const dy = evalNum(ip.dy, sid), y0 = getSprite(sid).y; await tween(200, k => setSpriteRT(sid, () => ({ y: y0 + dy * k }))); break; }
      case 'deslizar': { const s = getSprite(sid), x0 = s.x, y0 = s.y, tx = evalNum(ip.x, sid), ty = evalNum(ip.y, sid); await tween(Math.max(120, evalNum(ip.seg, sid) * 1000), k => setSpriteRT(sid, () => ({ x: x0 + (tx - x0) * k, y: y0 + (ty - y0) * k }))); break; }
      case 'se_borda': { const s = getSprite(sid); let nx = s.x, ny = s.y, nd = s.dir; if (Math.abs(nx) > 205) { nx = Math.sign(nx) * 205; nd = -nd; } if (Math.abs(ny) > 150) { ny = Math.sign(ny) * 150; nd = 180 - nd; } setSpriteRT(sid, () => ({ x: nx, y: ny, dir: nd })); await wait(60); break; }
      case 'diga_por': setSpriteRT(sid, () => ({ say: ip.texto })); await wait(evalNum(ip.seg, sid) * 1000); setSpriteRT(sid, () => ({ say: null })); break;
      case 'diga': setSpriteRT(sid, () => ({ say: ip.texto || null })); await wait(150); break;
      case 'mudar_tam': { const d = evalNum(ip.d, sid), s0 = getSprite(sid).size; await tween(200, k => setSpriteRT(sid, () => ({ size: Math.max(20, s0 + d * k) }))); break; }
      case 'def_tam': setSpriteRT(sid, () => ({ size: Math.max(20, evalNum(ip.t, sid)) })); await wait(120); break;
      case 'mostrar': setSpriteRT(sid, () => ({ visible: true })); await wait(80); break;
      case 'esconder': setSpriteRT(sid, () => ({ visible: false })); await wait(80); break;
      case 'cor_efeito': setSpriteRT(sid, s => ({ fx: (s.fx + evalNum(ip.d, sid)) % 360 })); await wait(120); break;
      case 'mudar_cenario': setBackdrop(ip.bd); bdRef.current = ip.bd; await wait(120); break;
      case 'tocar_nota': beep(ip.nota, evalNum(ip.t, sid) * 0.5 + 0.1); await wait(evalNum(ip.t, sid) * 350); break;
      case 'tocar_som': beep(ip.som, 0.3); await wait(260); break;
      case 'esperar': await wait(evalNum(ip.seg, sid) * 1000); break;
      case 'esperar_ate': { let g = 0; while (runningRef.current && !evalBool(ip.cond, sid) && g < 600) { await wait(50); g++; } break; }
      case 'repita': { const n = evalNum(ip.vezes, sid); for (let i = 0; i < n && runningRef.current; i++) { await execStack(inst.body, sid); if (!inst.body.length) await wait(30); } break; }
      case 'sempre': { let g = 0; while (runningRef.current && g < 100000) { await execStack(inst.body, sid); if (!inst.body.length) await wait(30); g++; } break; }
      case 'se': if (evalBool(ip.cond, sid)) await execStack(inst.body, sid); break;
      case 'parar': if (ip.alvo === 'tudo') stopAll(); return;
      case 'def_var': setVars(v => { const nv = { ...v, [ip.v]: evalNum(ip.val, sid) }; varsRef.current = nv; return nv; }); await wait(60); break;
      case 'mudar_var': setVars(v => { const nv = { ...v, [ip.v]: Nn(v[ip.v]) + evalNum(ip.val, sid) }; varsRef.current = nv; return nv; }); await wait(60); break;
      case 'mostrar_var': setShownVars(s => ({ ...s, [ip.v]: true })); await wait(40); break;
      case 'esconder_var': setShownVars(s => ({ ...s, [ip.v]: false })); await wait(40); break;
      default: await wait(40);
    }
  }
  async function execStack(stack, sid) { for (const inst of stack) { if (!runningRef.current) return; await execBlock(inst, sid); } }
  function runMatching(pred) {
    runningRef.current = true; setRunning(true);
    const tasks = [];
    spritesRef.current.forEach(sp => sp.scripts.forEach(scr => { const h = scr.stack[0]; if (h && pred(h, sp)) tasks.push(execStack(scr.stack.slice(1), sp.id)); }));
    if (!tasks.length) setCoach('Dica: comece com um bloco amarelo de Eventos.');
    Promise.all(tasks).then(() => { runningRef.current = false; setRunning(false); });
  }
  function greenFlag() { setCoach(null); runMatching(h => h.op === 'quando_bandeira'); }
  function stopAll() { runningRef.current = false; setRunning(false); setSprites(prev => { const ns = prev.map(s => ({ ...s, say: null })); spritesRef.current = ns; return ns; }); }
  function clickSprite(id) { if (!running) { runningRef.current = true; setRunning(true); const tasks = []; getSprite(id).scripts.forEach(scr => { const h = scr.stack[0]; if (h && h.op === 'quando_ator_clicado') tasks.push(execStack(scr.stack.slice(1), id)); }); Promise.all(tasks).then(() => { runningRef.current = false; setRunning(false); }); } }

  useEffect(() => {
    function dn(e) {
      [...sprites].forEach(sp => sp.scripts.forEach(scr => { const h = scr.stack[0]; if (h && h.op === 'quando_tecla' && TECLA_KEY[h.inputs.tecla] === e.key) { runningRef.current = true; setRunning(true); execStack(scr.stack.slice(1), sp.id).then(() => {}); } }));
    }
    window.addEventListener('keydown', dn); return () => window.removeEventListener('keydown', dn);
  }, [sprites]);

  /* ---------- atores ---------- */
  function addSprite() {
    const shapes = window.SPRITE_SHAPES;
    const shape = shapes[sprites.length % shapes.length];
    const id = nuid();
    setSprites(prev => [...prev, { id, name: 'Robô ' + (prev.length + 1), shape, x: (Math.random() * 160 - 80) | 0, y: (Math.random() * 120 - 60) | 0, dir: 90, size: 100, visible: true, fx: 0, say: null, scripts: [] }]);
    setSelId(id);
  }
  function delSprite(id) { setSprites(prev => { const n = prev.filter(s => s.id !== id); if (selRealId === id) setSelId(n[0] ? n[0].id : null); return n.length ? n : prev; }); }

  /* ---------- salvar / abrir ---------- */
  function serialize() {
    return { id: projId, name: projName, backdrop, vars, shownVars,
      sprites: sprites.map(s => ({ id: s.id, name: s.name, shape: s.shape, x: s.x, y: s.y, dir: s.dir, size: s.size, visible: s.visible, scripts: s.scripts })),
      thumb: { backdrop, shape: sprites[0] ? sprites[0].shape : 'bit' } };
  }
  function saveProject() { if (!window.MBStore) return; window.MBStore.upsert(serialize()); setToast('Projeto salvo! ✔'); setTimeout(() => setToast(null), 1800); }
  function loadProject(p) {
    setProjId(p.id); setProjName(p.name); setBackdrop(p.backdrop || 'Campo'); bdRef.current = p.backdrop || 'Campo';
    setVars(p.vars || { pontos: 0, vidas: 3, tempo: 0 }); setShownVars(p.shownVars || { pontos: true });
    const sp = (p.sprites || []).map(s => ({ ...s, fx: 0, say: null }));
    setSprites(sp.length ? sp : seedSprites()); setSelId(sp[0] ? sp[0].id : null); setModal(false);
  }
  function newProject() { setProjId(nuid()); setProjName('Meu projeto sem título'); setBackdrop('Campo'); setVars({ pontos: 0, vidas: 3, tempo: 0 }); setShownVars({ pontos: true }); const s = seedSprites(); setSprites(s); setSelId(s[0].id); }

  /* ===================== RENDER ===================== */
  const cat = G.catOf[activeCat];
  return (
    <div className={'ed' + (t.bigText ? ' bigtext' : '') + (t.layout === 'espelhado' ? ' layout-espelhado' : '')}
      data-bstyle={BSTYLE[t.blockStyle] || 'classico'} style={{ '--blk-fs': t.blockSize + 'px', '--canvas-bg': t.canvasBg }}>
      <TopBar onFlag={greenFlag} onStop={stopAll} projName={projName} setProjName={setProjName}
        onSave={saveProject} onOpen={() => setModal(true)} onNew={newProject} />
      <div className="ed-body">
        <div className="cats">
          {G.CATS.map(c => (
            <button key={c.id} className={'cat' + (c.id === activeCat ? ' active' : '')} onClick={() => setActiveCat(c.id)}>
              <span className="dot" style={{ background: c.cor }}>{c.icon}</span><span className="nm">{c.nome}</span>
            </button>))}
        </div>
        <div className="palette">
          <h4><span className="dot" style={{ width: 18, height: 18, borderRadius: 9, background: cat.cor, display: 'inline-block' }}></span>{cat.nome}</h4>
          {G.byCat[activeCat].map(d => (
            <div key={d.op} className="blk-row" onPointerDown={e => grabFromPalette(e, d.op)}><MBR.PaletteBlock op={d.op} /></div>))}
        </div>
        <div className="canvas-wrap">
          <div className="canvas" ref={canvasRef}>
            {sel && sel.scripts.map(sc => (
              <div key={sc.id} className="script" style={{ left: sc.x, top: sc.y }}>
                <MBR.Stack blocks={sc.stack} onField={onField} onGrab={onGrab} />
              </div>))}
          </div>
          {coach && <div className="coach">{coach}</div>}
          {snap && (snap.kind === 'after' || snap.kind === 'mouth') && <div className="snap-hint" style={hintStyle(snap, canvasRef)} />}
          <div className="zoom"><button onClick={() => setTweak('blockSize', Math.min(20, t.blockSize + 1))}>+</button><button onClick={() => setTweak('blockSize', Math.max(12, t.blockSize - 1))}>−</button></div>
          <div id="trashZone" className={'trash' + (overTrash ? ' hot' : '')}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>
          </div>
        </div>
        <StagePanel sprites={sprites} selId={selRealId} backdrop={backdrop} setBackdrop={setBackdrop}
          vars={vars} shownVars={shownVars} onFlag={greenFlag} onStop={stopAll} running={running}
          onSelect={setSelId} onAdd={addSprite} onDel={delSprite} onSpriteClick={clickSprite} />
      </div>

      {modal && <OpenModal onClose={() => setModal(false)} onPick={loadProject} />}
      {toast && <div className="toast-save">{toast}</div>}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Blocos" />
        <TweakRadio label="Estilo dos blocos" value={t.blockStyle} options={['clássico', 'arredondado', 'chanfrado']} onChange={v => setTweak('blockStyle', v)} />
        <TweakSlider label="Tamanho dos blocos" value={t.blockSize} min={12} max={20} step={0.5} unit="px" onChange={v => setTweak('blockSize', v)} />
        <TweakToggle label="Texto grande (sala/projetor)" value={t.bigText} onChange={v => setTweak('bigText', v)} />
        <TweakSection label="Layout" />
        <TweakRadio label="Posição do palco" value={t.layout} options={['padrão', 'espelhado']} onChange={v => setTweak('layout', v)} />
        <TweakColor label="Fundo da área de código" value={t.canvasBg} options={['#fcf6ef', '#eef4fb', '#f0f7f2', '#2b2838']} onChange={v => setTweak('canvasBg', v)} />
      </TweaksPanel>
    </div>
  );
}

function hintStyle(snap, ref) { const w = ref.current ? ref.current.getBoundingClientRect() : { left: 0, top: 0 }; return { left: snap.px - w.left, top: snap.py - w.top - 2, width: Math.max(60, (snap.w || 80) - 6) }; }

/* ---------- Top bar ---------- */
function TopBar({ onFlag, onStop, projName, setProjName, onSave, onOpen, onNew }) {
  const { useState, useEffect, useRef } = React;
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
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
        <a href="licao.html">💡 Tutoriais</a>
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
  const stageRef = useRef(null);
  const [dim, setDim] = useState({ w: 348, h: 261 });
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
          <button className="add-sprite" onClick={onAdd} title="Adicionar ator"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg></button>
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

ReactDOM.createRoot(document.getElementById('root')).render(<Editor />);
