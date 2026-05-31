/* ===========================================================
   MegaBloks — Autenticação simples (protótipo, localStorage)
   Papéis: 'aluno' (vê só o próprio progresso) | 'professor' (turma)
   A home (trilhas) é pública; o login só é exigido ao JOGAR.
   window.MBAuth
   =========================================================== */
(function () {
  const KEY = 'megabloks.auth';
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function set(a) { localStorage.setItem(KEY, JSON.stringify(a)); }
  function logout() { localStorage.removeItem(KEY); location.href = 'index.html'; }

  function here() { return location.pathname.split('/').pop() + location.search; }

  // exige login conforme <body data-auth="any|professor">; manda de volta ao destino
  function guard() {
    const need = document.body ? document.body.getAttribute('data-auth') : null;
    if (!need) return get();
    const a = get();
    if (!a) { location.replace('login.html?redirect=' + encodeURIComponent(here())); return null; }
    if (need === 'professor' && a.role !== 'professor') { location.replace('index.html'); return null; }
    return a;
  }

  // chip do usuário (nome + sair) na .topbar
  function chip() {
    const a = get(); if (!a) return;
    const bar = document.querySelector('.topbar'); if (!bar) return;
    if (bar.querySelector('.auth-chip')) return;
    const host = bar.querySelector('.right') || bar;
    const wrap = document.createElement('div');
    wrap.className = 'auth-chip';
    wrap.innerHTML = `<span class="who"><b>${a.name || 'Usuário'}</b><small>${a.role === 'professor' ? 'Professor(a)' : ('Aluno' + (a.turma ? ' · ' + a.turma : ''))}</small></span>`
      + `<button class="logout" title="Sair da conta" aria-label="Sair">⎋</button>`;
    host.appendChild(wrap);
    wrap.querySelector('.logout').onclick = logout;
  }

  // mostra/esconde elementos conforme o estado de login
  //  .prof-only  -> só professor logado
  //  .auth-only  -> só logado (aluno ou professor)
  //  .guest-only -> só visitante (deslogado)
  function applyUI() {
    const a = get();
    const hide = el => { el.style.display = 'none'; };
    if (a) {
      document.querySelectorAll('.guest-only').forEach(hide);
      if (a.role !== 'professor') document.querySelectorAll('.prof-only').forEach(hide);
      chip();
    } else {
      document.querySelectorAll('.prof-only, .auth-only').forEach(hide);
    }
  }

  window.MBAuth = { get, set, logout, guard, chip, applyUI, here };
  document.addEventListener('DOMContentLoaded', () => { MBAuth.guard(); MBAuth.applyUI(); });
})();
