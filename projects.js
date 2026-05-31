/* ===========================================================
   MegaBloks — Armazenamento de projetos (localStorage)
   =========================================================== */
(function () {
  const KEY = 'megabloks.projects';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
    catch (e) { return []; }
  }
  function saveAll(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function upsert(proj) {
    const list = load();
    const i = list.findIndex(p => p.id === proj.id);
    proj.updated = Date.now();
    if (i >= 0) list[i] = proj; else list.unshift(proj);
    saveAll(list);
    return proj;
  }
  function remove(id) { saveAll(load().filter(p => p.id !== id)); }
  function get(id) { return load().find(p => p.id === id) || null; }
  window.MBStore = { load, upsert, remove, get };
})();
