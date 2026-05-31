/* ===========================================================
   MegaBloks — Editor v2 (React)
   Reporters + múltiplos atores + cenários + salvar.
   =========================================================== */
/* shared render module — sem hooks, só componentes controlados */
const MB = window.MB;

let _uid = 1;
const uid = () => 'b' + (_uid++) + Math.floor(Math.random() * 999);

function defField(op, f) {
  const def = MB.defOf[op];
  const p = def.label.find(p => p && p.f === f);
  return p ? p.def : '';
}
function makeInst(op) {
  const def = MB.defOf[op];
  const inputs = {};
  def.label.forEach(p => { if (p && p.f) inputs[p.f] = p.def; });
  const inst = { iid: uid(), op, inputs };
  if (def.kind === 'c') inst.body = [];
  return inst;
}

/* ---------- localizar / detach na árvore (stacks + body + slots) ---------- */
function locate(scripts, iid) {
  for (const sc of scripts) { const r = locArr(sc.stack, iid); if (r) return r; }
  return null;
}
function locArr(arr, iid) {
  for (let i = 0; i < arr.length; i++) {
    const inst = arr[i];
    if (inst.iid === iid) return { kind: 'arr', arr, index: i };
    const s = locInst(inst, iid); if (s) return s;
  }
  return null;
}
function locInst(inst, iid) {
  if (inst.body) { const r = locArr(inst.body, iid); if (r) return r; }
  for (const f in inst.inputs) {
    const v = inst.inputs[f];
    if (v && typeof v === 'object' && v.r) {
      if (v.r.iid === iid) return { kind: 'slot', parent: inst, field: f };
      const s = locInst(v.r, iid); if (s) return s;
    }
  }
  return null;
}

/* ===========================================================
   Campo / slot
   =========================================================== */
function Field({ part, inst, onField, onGrab }) {
  const stop = e => e.stopPropagation();
  const v = inst.inputs[part.f];

  if (part.type === 'flag')
    return <span className="flag-ic"><svg width="15" height="15" viewBox="0 0 24 24"><path d="M5 3v18" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"/><path d="M6 4c4-2 7 1 11-1v8c-4 2-7-1-11 1z" fill="#fff"/></svg></span>;

  if (part.type === 'select')
    return <select value={v} onPointerDown={stop} onChange={e => onField(inst.iid, part.f, e.target.value)}>
      {part.opts.map(o => <option key={o} value={o}>{o}</option>)}</select>;

  // SLOTS (num / bool) — aceitam reporters
  const isReporterVal = v && typeof v === 'object' && v.r;
  if (part.type === 'num') {
    return <span className="slot" data-slot={inst.iid + ':' + part.f} data-slottype="num">
      {isReporterVal
        ? <Block inst={v.r} onField={onField} onGrab={onGrab} />
        : <input className="pill-num" value={v == null ? '' : v} inputMode="decimal"
            onPointerDown={stop} onChange={e => onField(inst.iid, part.f, e.target.value.replace(/[^0-9.\-]/g, ''))} />}
    </span>;
  }
  if (part.type === 'bool') {
    return <span className="slot slot-bool" data-slot={inst.iid + ':' + part.f} data-slottype="bool">
      {isReporterVal ? <Block inst={v.r} onField={onField} onGrab={onGrab} /> : <span className="hex-empty"></span>}
    </span>;
  }
  // text
  return <input style={part.w ? { width: part.w } : undefined} value={v == null ? '' : v}
    onPointerDown={stop} onChange={e => onField(inst.iid, part.f, e.target.value)} />;
}

/* ===========================================================
   Bloco (recursivo)
   =========================================================== */
function Block({ inst, onField, onGrab }) {
  const def = MB.defOf[inst.op];
  const c = MB.catOf[def.cat];
  const bg = { background: c.cor };
  const parts = def.label.map((p, i) =>
    (p && p.f) ? <Field key={i} part={p} inst={inst} onField={onField} onGrab={onGrab} />
               : <span key={i}>{p}</span>);

  if (def.kind === 'reporter') {
    return <span className={'blk reporter' + (def.rtype === 'bool' ? ' bool' : '')} data-iid={inst.iid}
      style={bg} onPointerDown={e => onGrab(e, inst.iid)}>{parts}</span>;
  }

  if (def.kind === 'c') {
    return (
      <div className="cblk">
        <div className="c-top blk blk-notch" data-iid={inst.iid} style={{ ...bg, borderRadius: '8px 8px 0 0' }}
          onPointerDown={e => onGrab(e, inst.iid)}>{parts}</div>
        <div className="c-wrap">
          <div className="c-spine" style={bg}></div>
          <div className={'c-mouth' + (inst.body.length ? '' : ' c-mouth-empty')} data-mouth={inst.iid}
            style={inst.body.length ? {} : { background: 'rgba(0,0,0,.04)', borderRadius: 6 }}>
            <Stack blocks={inst.body} onField={onField} onGrab={onGrab} />
          </div>
        </div>
        <div className="c-bottom" data-after={inst.iid} style={bg}></div>
      </div>
    );
  }
  const cls = 'blk ' + (def.kind === 'hat' ? 'hat blk-bump' : def.kind === 'cap' ? 'cap blk-notch' : 'blk-notch blk-bump');
  return <div className={cls} data-iid={inst.iid} data-after={def.kind === 'cap' ? undefined : inst.iid}
    style={bg} onPointerDown={e => onGrab(e, inst.iid)}>{parts}</div>;
}

function Stack({ blocks, onField, onGrab }) {
  return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
    {blocks.map(b => <Block key={b.iid} inst={b} onField={onField} onGrab={onGrab} />)}
  </div>;
}

function PaletteBlock({ op }) {
  const inst = makeInst(op); inst.iid = 'pal_' + op;
  return <div style={{ pointerEvents: 'none' }}><Block inst={inst} onField={() => {}} onGrab={() => {}} /></div>;
}

window.MBR = { makeInst, locate, Field, Block, Stack, PaletteBlock, defField, uid };
