/* ===========================================================
   MegaBloks — Mundo Digital (motor de jogo, React)
   Histórias com o Bit + mecânicas variadas. Bit animado e reativo.
   =========================================================== */
const { useState, useRef, useEffect } = React;
const MM = window.MBMundo, PR = window.MBProg;

const FROTA = ['Acertou na mosca! 🎯', 'Você é fera! ⭐', 'Mandou bem demais! 🚀', 'Uhuul! 🎉', 'Boooa! 👏'];
const TENTA = ['Quase! Tenta de novo? 🤔', 'Opa, não foi essa… 😅', 'Hmm, pensa mais um pouquinho!', 'Errou feio, errou rude… brinca! Tenta outra! 😜'];
const rnd = a => a[Math.floor(Math.random() * a.length)];

function curGame() {
  const id = new URLSearchParams(location.search).get('a');
  return MM.getGame(id) || MM.getGame(MM.trilhas[0].jogos[0].id);
}

function Game() {
  const [{ tr, g }] = useState(curGame);
  const steps = useRef(buildSteps(g)).current;   // lista de "rounds"
  const [si, setSi] = useState(-1);              // -1 = intro
  const [mood, setMood] = useState('enter');     // enter|bob|festa|erro|pensa
  const [say, setSay] = useState(g.intro ? g.intro.fala : 'Bora jogar!');
  const [bubbleCls, setBubbleCls] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [win, setWin] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const t0 = useRef(Date.now()).current;

  useEffect(() => { const t = setTimeout(() => setMood('bob'), 700); return () => clearTimeout(t); }, []);

  function react(ok, okMsg, errMsg) {
    if (ok) { setMood('festa'); setBubbleCls('ok'); setSay(okMsg || rnd(FROTA)); burst(); setTimeout(() => setMood('bob'), 700); }
    else { setMistakes(m => m + 1); setMood('erro'); setBubbleCls('no'); setSay(errMsg || rnd(TENTA)); setTimeout(() => setMood('bob'), 600); }
  }
  function burst() { setConfetti(true); setTimeout(() => setConfetti(false), 1400); }

  function advance() {
    setBubbleCls('');
    if (si + 1 >= steps.length) finish();
    else { const ns = si + 1; setSi(ns); setMood('pensa'); setSay(steps[ns].prompt || 'E agora?'); setTimeout(() => setMood('bob'), 500); }
  }
  function finish() {
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    if (PR) PR.complete(g.id, { stars, blocks: 0, timeMs: Date.now() - t0, attempts: 1 });
    setMood('festa'); burst();
    setWin({ stars });
  }

  const start = () => advance();
  const step = steps[si];

  return (
    <div className="mg">
      {/* topo */}
      <div className="mg-top">
        <a className="mb-logo" href="index.html" style={{ gap: 8 }}><span className="mark"><span></span></span><span className="word" style={{ fontSize: 20 }}>Mega<b>Bloks</b></span></a>
        <div className="trail-tag" style={{ marginLeft: 8 }}><span className="ic" style={{ background: tr.cor }}>{tr.icon}</span>{tr.nome}</div>
        <span className="gname">· {g.nome}</span>
        <div className="right">
          <div className="steps-dots">
            {steps.map((_, i) => <b key={i} className={i < si ? 'done' : i === si ? 'on' : ''}></b>)}
          </div>
          <a href="index.html" className="btn btn-ghost" style={{ fontSize: 14, padding: '8px 14px' }}>Sair</a>
        </div>
      </div>

      {/* corpo */}
      <div className="mg-body">
        {confetti && <Confetti />}
        <div className="stage-card">
          <div className="bit-row">
            <div className={'bit-holder ' + mood} dangerouslySetInnerHTML={{ __html: bitSVG(120, { eyes: mood === 'festa' ? 'happy' : mood === 'erro' ? 'blink' : (g.intro && g.intro.eyes) || 'happy', wave: mood === 'festa' }) }} />
            <div className={'bubble ' + bubbleCls}>{say}</div>
          </div>

          {si < 0
            ? <div className="mg-foot"><button className="btn btn-coral" style={{ fontSize: 19, padding: '15px 34px' }} onClick={start}>Começar ▶</button></div>
            : <StepView step={step} onResult={react} onNext={advance} />}
        </div>
      </div>

      {win && <WinModal tr={tr} g={g} win={win} next={MM.nextGame(g.id)} />}
    </div>
  );
}

/* ---- monta os "rounds" de cada jogo conforme o tipo ---- */
function buildSteps(g) {
  if (g.tipo === 'quiz') return g.perguntas.map(p => ({ kind: 'quiz', prompt: p.q, data: p }));
  if (g.tipo === 'vf') return g.perguntas.map(p => ({ kind: 'vf', prompt: p.q, data: p }));
  if (g.tipo === 'classificar') return [{ kind: 'classificar', prompt: g.instrucao, data: g }];
  if (g.tipo === 'ordenar') return [{ kind: 'ordenar', prompt: g.instrucao, data: g }];
  if (g.tipo === 'parear') return [{ kind: 'parear', prompt: g.instrucao, data: g }];
  if (g.tipo === 'pixel') return [{ kind: 'pixel', prompt: g.instrucao, data: g }];
  if (g.tipo === 'montar') return [{ kind: 'montar', prompt: g.instrucao, data: g }];
  if (g.tipo === 'interruptores') return [{ kind: 'interruptores', prompt: g.instrucao, data: g }];
  return [];
}

function StepView({ step, onResult, onNext }) {
  switch (step.kind) {
    case 'quiz': return <Quiz key={step.prompt} p={step.data} onResult={onResult} onNext={onNext} />;
    case 'vf': return <VF key={step.prompt} p={step.data} onResult={onResult} onNext={onNext} />;
    case 'classificar': return <Classificar g={step.data} onResult={onResult} onNext={onNext} />;
    case 'ordenar': return <Ordenar g={step.data} onResult={onResult} onNext={onNext} />;
    case 'parear': return <Parear g={step.data} onResult={onResult} onNext={onNext} />;
    case 'pixel': return <Pixel g={step.data} onResult={onResult} onNext={onNext} />;
    case 'montar': return <Montar g={step.data} onResult={onResult} onNext={onNext} />;
    case 'interruptores': return <Interruptores g={step.data} onResult={onResult} onNext={onNext} />;
    default: return null;
  }
}

/* ===================== Mecânicas ===================== */
function Quiz({ p, onResult, onNext }) {
  const [picked, setPicked] = useState(-1);
  const done = picked === p.certa;
  return (
    <div>
      {p.emoji && <div className="q-emoji">{p.emoji}</div>}
      <div className="q-text">{p.q}</div>
      <div className="opts">
        {p.opcoes.map((o, i) => {
          let cls = 'opt';
          if (picked === i && i === p.certa) cls += ' correct';
          if (picked === i && i !== p.certa) cls += ' wrong';
          if (done && i === p.certa) cls += ' correct';
          return <button key={i} className={cls} disabled={done}
            onClick={() => { setPicked(i); onResult(i === p.certa, p.ok, p.erro); }}>{o}</button>;
        })}
      </div>
      {done && <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

function VF({ p, onResult, onNext }) {
  const [ans, setAns] = useState(null);
  const done = ans === p.resposta;
  return (
    <div>
      <div className="q-text">{p.q}</div>
      <div className="vf-row">
        <button className="vf-btn v" disabled={done} onClick={() => { setAns(true); onResult(p.resposta === true, p.ok, p.erro); }}><span className="big">✓</span> Verdade</button>
        <button className="vf-btn f" disabled={done} onClick={() => { setAns(false); onResult(p.resposta === false, p.ok, p.erro); }}><span className="big">✗</span> Mentira</button>
      </div>
      {done && <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

function Classificar({ g, onResult, onNext }) {
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);
  const item = g.itens[idx];
  function choose(bid) {
    const ok = bid === item.balde;
    onResult(ok, ok ? null : 'Essa vai na outra caixa! Tenta de novo. 😅', 'Essa vai na outra caixa! Tenta de novo. 😅');
    if (!ok) return;
    if (idx + 1 >= g.itens.length) { setDone(true); onResult(true, g.ok); }
    else setIdx(idx + 1);
  }
  return (
    <div>
      <div className="q-text" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-soft)' }}>{g.instrucao}</div>
      {!done && <div className="class-item">{item.t}</div>}
      {!done
        ? <div className="buckets">{g.baldes.map(b => <button key={b.id} className="bucket" onClick={() => choose(b.id)}><div className="be">{b.emoji}</div><div className="bn">{b.nome}</div></button>)}</div>
        : <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
      {!done && <div style={{ textAlign: 'center', marginTop: 12, fontWeight: 700, color: 'var(--ink-faint)', fontFamily: 'var(--font-display)' }}>{idx + 1} de {g.itens.length}</div>}
    </div>
  );
}

function Ordenar({ g, onResult, onNext }) {
  const [pool, setPool] = useState(() => shuffle(g.itens.map((t, i) => ({ t, i }))));
  const [answer, setAnswer] = useState([]);
  const [done, setDone] = useState(false);
  function pick(o) {
    const nextIdx = answer.length;
    const ok = o.i === nextIdx;
    if (!ok) { onResult(false, null, 'Esse não é o próximo passo! 🤔'); return; }
    const na = answer.concat(o);
    setAnswer(na); setPool(pool.filter(x => x.i !== o.i));
    if (na.length === g.itens.length) { setDone(true); onResult(true, g.ok); }
    else onResult(true, 'Isso! E o próximo? 👉');
  }
  return (
    <div>
      <div className="q-text" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-soft)' }}>{g.instrucao}</div>
      <div className="ord-answer">{answer.map((o, n) => <div key={o.i} className="ord-slot"><span className="n">{n + 1}</span>{o.t}</div>)}</div>
      {!done
        ? <div className="ord-pool">{pool.map(o => <button key={o.i} className="ord-chip" onClick={() => pick(o)}>{o.t}</button>)}</div>
        : <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

function Parear({ g, onResult, onNext }) {
  const left = g.pares.map((p, i) => ({ x: p.a, i }));
  const right = useRef(shuffle(g.pares.map((p, i) => ({ x: p.b, i })))).current;
  const [selL, setSelL] = useState(null);
  const [bad, setBad] = useState(null);
  const [matched, setMatched] = useState([]);
  const done = matched.length === g.pares.length;
  function clickR(r) {
    if (selL == null || matched.includes(r.i)) return;
    if (r.i === selL) { const nm = matched.concat(r.i); setMatched(nm); setSelL(null); if (nm.length === g.pares.length) onResult(true, g.ok); else onResult(true, 'Ligou certinho! 🔗'); }
    else { setBad(r.i); onResult(false, null, 'Esses dois não combinam! 😅'); setTimeout(() => setBad(null), 450); }
  }
  return (
    <div>
      <div className="q-text" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-soft)' }}>{g.instrucao}</div>
      <div className="pair-cols">
        <div className="pair-col">{left.map(l => <button key={l.i} className={'pair-btn' + (selL === l.i ? ' sel' : '') + (matched.includes(l.i) ? ' done' : '')} disabled={matched.includes(l.i)} onClick={() => setSelL(l.i)}>{l.x}</button>)}</div>
        <div className="pair-col">{right.map(r => <button key={r.i} className={'pair-btn' + (matched.includes(r.i) ? ' done' : '') + (bad === r.i ? ' bad' : '')} disabled={matched.includes(r.i)} onClick={() => clickR(r)}>{r.x}</button>)}</div>
      </div>
      {done && <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

function Pixel({ g, onResult, onNext }) {
  const rows = g.alvo.length, cols = g.alvo[0].length;
  const [grid, setGrid] = useState(() => g.alvo.map(r => r.map(() => 0)));
  const [done, setDone] = useState(false);
  function toggle(r, c) {
    if (done) return;
    const ng = grid.map(row => row.slice()); ng[r][c] = ng[r][c] ? 0 : 1; setGrid(ng);
    const match = ng.every((row, ri) => row.every((v, ci) => v === g.alvo[ri][ci]));
    if (match) { setDone(true); onResult(true, g.ok); }
  }
  const cell = Math.min(40, Math.floor(280 / cols));
  return (
    <div>
      <div className="q-text" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-soft)' }}>{g.instrucao}</div>
      <div className="pixel-wrap">
        <div className="pixel-block">
          <h5>🎯 Alvo</h5>
          <div className="pgrid target" style={{ gridTemplateColumns: `repeat(${cols},${cell}px)` }}>
            {g.alvo.flatMap((row, r) => row.map((v, c) => <div key={r + '-' + c} className={'pcell' + (v ? ' on' : '')} style={{ width: cell, height: cell }}></div>))}
          </div>
        </div>
        <div className="pixel-block">
          <h5>✏️ A sua</h5>
          <div className="pgrid" style={{ gridTemplateColumns: `repeat(${cols},${cell}px)` }}>
            {grid.flatMap((row, r) => row.map((v, c) => <div key={r + '-' + c} className={'pcell' + (v ? ' on' : '')} style={{ width: cell, height: cell }} onClick={() => toggle(r, c)}></div>))}
          </div>
        </div>
      </div>
      {done && <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

function Montar({ g, onResult, onNext }) {
  const [sel, setSel] = useState(null);          // peça selecionada (índice)
  const [placed, setPlaced] = useState({});       // slotId -> peça.t
  const [bad, setBad] = useState(null);
  const pecas = useRef(shuffle(g.pecas.map((p, i) => ({ ...p, i })))).current;
  const usados = Object.values(placed);
  const done = Object.keys(placed).length === g.slots.length;
  function clickSlot(slotId) {
    if (sel == null) return;
    const p = pecas[sel];
    if (p.slot === slotId) {
      const np = { ...placed, [slotId]: p.t }; setPlaced(np); setSel(null);
      if (Object.keys(np).length === g.slots.length) onResult(true, g.ok); else onResult(true, 'Encaixou! Próxima peça! 🔧');
    } else { setBad(slotId); onResult(false, null, 'Essa peça não é desse encaixe! 😅'); setTimeout(() => setBad(null), 450); }
  }
  return (
    <div>
      <div className="q-text" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-soft)' }}>{g.instrucao}</div>
      <div className="slots">
        {g.slots.map(s => (
          <button key={s.id} className={'slot' + (placed[s.id] ? ' filled' : '') + (bad === s.id ? ' bad' : '')} disabled={!!placed[s.id]} onClick={() => clickSlot(s.id)}>
            <div className="slot-name">{s.nome}</div>
            <div className="slot-drop">{placed[s.id] || '＋'}</div>
          </button>
        ))}
      </div>
      {!done
        ? <div className="parts-pool">{pecas.map((p, i) => usados.includes(p.t) ? null : (
            <button key={p.i} className={'part-chip' + (sel === i ? ' sel' : '')} onClick={() => setSel(i)}>{p.t}</button>
          ))}</div>
        : <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

function Interruptores({ g, onResult, onNext }) {
  const [sw, setSw] = useState(() => g.alvo.map(() => 0));
  const [done, setDone] = useState(false);
  function flip(i) {
    if (done) return;
    const ns = sw.slice(); ns[i] = ns[i] ? 0 : 1; setSw(ns);
    if (ns.every((v, k) => v === g.alvo[k])) { setDone(true); onResult(true, g.ok); }
  }
  const Lamp = ({ on }) => (
    <div className={'lamp' + (on ? ' on' : '')}><span className="bulb">{on ? '💡' : '⚫'}</span><span className="bit01">{on ? '1' : '0'}</span></div>
  );
  return (
    <div>
      <div className="q-text" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink-soft)' }}>{g.instrucao}</div>
      <div className="switch-game">
        <div className="sw-row">
          <span className="sw-label">🎯 Alvo</span>
          <div className="lamps">{g.alvo.map((v, i) => <Lamp key={i} on={v === 1} />)}</div>
        </div>
        <div className="sw-row">
          <span className="sw-label">🔌 Você</span>
          <div className="lamps">{sw.map((v, i) => (
            <button key={i} className="switch" onClick={() => flip(i)}>
              <Lamp on={v === 1} />
              <span className="toggle">{v ? 'desligar' : 'ligar'}</span>
            </button>
          ))}</div>
        </div>
      </div>
      {done && <div className="mg-foot"><button className="btn btn-coral" onClick={onNext}>Continuar →</button></div>}
    </div>
  );
}

/* ===================== auxiliares ===================== */
function Confetti() {
  const items = Array.from({ length: 26 }, (_, i) => i);
  const emo = ['🎉', '⭐', '✨', '🎊', '💫'];
  return <div className="confetti">{items.map(i => <span key={i} style={{ left: Math.random() * 100 + '%', animationDuration: (1 + Math.random()) + 's', animationDelay: (Math.random() * .3) + 's' }}>{emo[i % emo.length]}</span>)}</div>;
}

function WinModal({ tr, g, win, next }) {
  const star = on => <svg key={Math.random()} width="46" height="46" viewBox="0 0 24 24" fill={on ? '#f4b740' : '#e7dccd'}><path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.4 5.8 20.9l1.6-6.8L2.2 9.5l6.9-.6z" /></svg>;
  return (
    <div className="modal-bg">
      <div className="modal" style={{ textAlign: 'center', maxWidth: 440 }}>
        <div style={{ width: 96, margin: '0 auto 4px' }} dangerouslySetInnerHTML={{ __html: bitSVG(96, { wave: true }) }} />
        <h3 style={{ fontSize: 26, fontFamily: 'var(--font-display)' }}>Jogo concluído!</h3>
        <div className="win-stars">{[0, 1, 2].map(i => star(i < win.stars))}</div>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <span style={{ background: '#eef4fb', border: '1.5px solid #d4e3f7', borderRadius: 999, padding: '6px 14px', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 12, color: '#2a66ab' }}>✓ Eixo Mundo Digital · {g.topico}</span>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <a href="index.html" className="btn btn-ghost">Trilhas</a>
          {next ? <a href={'mundo.html?a=' + next.id} className="btn btn-coral">Próximo jogo →</a>
                : <a href="index.html" className="btn btn-coral">Concluir trilha 🎉</a>}
        </div>
      </div>
    </div>
  );
}

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

ReactDOM.createRoot(document.getElementById('root')).render(<Game />);
