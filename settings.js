/* ===========================================================
   MegaBloks — Configurações & Acessibilidade (global)
   Botão flutuante ⚙ + painel. Persiste em localStorage e
   aplica classes em <html>. window.MBSettings
   =========================================================== */
(function () {
  const KEY = 'megabloks.settings';
  const def = { contraste: false, semAnim: false, textao: false, idioma: 'pt' };
  function load() { try { return Object.assign({}, def, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return { ...def }; } }
  function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
  let s = load();

  function apply() {
    const h = document.documentElement;
    h.classList.toggle('mb-hc', s.contraste);
    h.classList.toggle('mb-noanim', s.semAnim);
    h.classList.toggle('mb-bigtext', s.textao);
  }

  function panel() {
    const btn = document.createElement('button');
    btn.className = 'mb-cfg-btn'; btn.setAttribute('aria-label', 'Configurações e acessibilidade'); btn.innerHTML = '⚙';
    const box = document.createElement('div');
    box.className = 'mb-cfg-panel';
    box.innerHTML = `
      <h4>♿ Acessibilidade</h4>
      <label class="mb-cfg-row"><span>Alto contraste</span><input type="checkbox" id="cfgHc"></label>
      <label class="mb-cfg-row"><span>Texto maior</span><input type="checkbox" id="cfgBig"></label>
      <label class="mb-cfg-row"><span>Reduzir animações</span><input type="checkbox" id="cfgAnim"></label>
      <h4 style="margin-top:14px">🌎 Idioma</h4>
      <div class="mb-cfg-lang">
        <button data-l="pt" class="on">Português</button>
        <button data-l="en">English</button>
      </div>
      <p class="mb-cfg-note">Tradução completa chega em breve 🚧</p>`;
    document.body.appendChild(btn); document.body.appendChild(box);
    const sync = () => {
      box.querySelector('#cfgHc').checked = s.contraste;
      box.querySelector('#cfgBig').checked = s.textao;
      box.querySelector('#cfgAnim').checked = s.semAnim;
      box.querySelectorAll('.mb-cfg-lang button').forEach(b => b.classList.toggle('on', b.dataset.l === s.idioma));
    };
    sync();
    btn.onclick = () => box.classList.toggle('open');
    document.addEventListener('click', e => { if (!box.contains(e.target) && e.target !== btn) box.classList.remove('open'); });
    box.querySelector('#cfgHc').onchange = e => { s.contraste = e.target.checked; save(s); apply(); };
    box.querySelector('#cfgBig').onchange = e => { s.textao = e.target.checked; save(s); apply(); };
    box.querySelector('#cfgAnim').onchange = e => { s.semAnim = e.target.checked; save(s); apply(); };
    box.querySelectorAll('.mb-cfg-lang button').forEach(b => b.onclick = () => { s.idioma = b.dataset.l; save(s); sync(); });
  }

  apply();
  document.addEventListener('DOMContentLoaded', () => { apply(); panel(); });
  window.MBSettings = { get: () => s, apply };
})();
