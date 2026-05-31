/* ===========================================================
   MegaBloks — Progresso do aluno + turma (analytics)
   window.MBProg
   =========================================================== */
(function () {
  const KEY = 'megabloks.progress';
  const STUDENT = 'megabloks.student';

  function student() { return localStorage.getItem(STUDENT) || 'Você'; }
  function setStudent(n) { localStorage.setItem(STUDENT, n); }

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(o) { localStorage.setItem(KEY, JSON.stringify(o)); }

  // registra conclusão de um desafio (guarda o melhor resultado)
  function complete(challengeId, { stars, blocks, timeMs, attempts }) {
    const all = load();
    const prev = all[challengeId] || { stars: 0, attempts: 0, timeMs: 0, blocks: 0 };
    all[challengeId] = {
      stars: Math.max(prev.stars, stars),
      blocks: blocks,
      timeMs: (prev.timeMs || 0) + (timeMs || 0),
      attempts: (prev.attempts || 0) + (attempts || 1),
      completedAt: Date.now(),
    };
    save(all);
    return all[challengeId];
  }
  function get(challengeId) { return load()[challengeId] || null; }

  // desbloqueio via cadeia prevId (núcleo sequencial; transversais começam abertas)
  function unlocked(challengeId) {
    const D = window.MBData; if (!D) return true;
    const idx = D.challengeIndex[challengeId]; if (!idx) return true;
    return !idx.prevId || !!get(idx.prevId);
  }
  function trailProgress(trilhaId) {
    const D = window.MBData; const tr = (D.getGroup ? D.getGroup(trilhaId) : D.trilhas.find(t => t.id === trilhaId));
    const done = tr.desafios.filter(d => get(d.id)).length;
    const stars = tr.desafios.reduce((s, d) => s + ((get(d.id) || {}).stars || 0), 0);
    return { done, total: tr.desafios.length, stars, maxStars: tr.desafios.length * 3, pct: Math.round(done / tr.desafios.length * 100) };
  }
  function totalStars() { const all = load(); return Object.values(all).reduce((s, r) => s + (r.stars || 0), 0); }

  /* ---------- Turma sintética (para o dashboard do professor) ---------- */
  // determinística: mesma turma sempre. O aluno real entra como "Você".
  const NAMES = ['Ana Lima', 'Pedro Souza', 'Sofia Rocha', 'Lucas Dias', 'Maria Alves', 'João Pedro', 'Helena Cruz', 'Davi Melo', 'Laura Pinto', 'Gabriel Sá', 'Beatriz Reis', 'Rafael Gomes', 'Valentina', 'Miguel Costa', 'Cecília Ramos', 'Théo Barros'];
  function rng(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }

  function turma() {
    const D = window.MBData;
    const allCh = []; D.trilhas.forEach(t => t.desafios.forEach(d => allCh.push(d)));
    const total = allCh.length;
    const alunos = NAMES.map((nome, i) => {
      const r = rng(i * 977 + 13);
      const habilidade = 0.45 + r() * 0.5;          // aptidão do aluno
      const ritmo = 0.5 + r() * 0.9;
      const feitos = Math.max(1, Math.min(total, Math.round(total * (0.25 + habilidade * 0.7))));
      let stars = 0, tempo = 0, tentativas = 0;
      const porTrilha = {};
      allCh.forEach((d, idx) => {
        if (idx < feitos) {
          const st = Math.max(1, Math.round(1 + r() * 2 * habilidade));
          stars += st; tempo += Math.round((40 + r() * 160) / ritmo); tentativas += 1 + Math.round(r() * 3 * (1 - habilidade));
          porTrilha[d.trilha] = (porTrilha[d.trilha] || 0) + 1;
        }
      });
      // série de evolução (8 semanas)
      const evol = []; let acc = 0;
      for (let w = 0; w < 8; w++) { acc += Math.round((feitos / 8) * (0.6 + r() * 0.8)); evol.push(Math.min(feitos, acc)); }
      evol[7] = feitos;
      return { id: 'a' + i, nome, feitos, total, stars, maxStars: total * 3, tempoMin: tempo, tentativas, porTrilha, evol, habilidade: Math.round(habilidade * 100) };
    });
    return { alunos, totalDesafios: total, trilhas: D.trilhas };
  }

  window.MBProg = { student, setStudent, complete, get, unlocked, trailProgress, totalStars, turma };
})();
