/* ===========================================================
   MegaBloks — Blocos de DESAFIO (Blockly, renderer Zelos)
   Movimento em grade + controle + lógica + poderes (sensores
   e atuadores de robótica). window.MBC
   =========================================================== */
(function () {
  const C = { eventos: '#f4b740', movimento: '#3a86d9', aparencia: '#8b5cf6', som: '#e85aa0', controle: '#ef6f5c', sensores: '#2fa39c', operadores: '#4caf7d', variaveis: '#cf7a2e', atuadores: '#e8843a' };
  const dd = a => a.map(o => Array.isArray(o) ? o : [o, o]);

  const BLOCKS = [
    // movimento em grade
    { type: 'mov_frente', colour: C.movimento, message0: 'andar para frente', previousStatement: null, nextStatement: null },
    { type: 'mov_dir', colour: C.movimento, message0: 'virar à direita ↻', previousStatement: null, nextStatement: null },
    { type: 'mov_esq', colour: C.movimento, message0: 'virar à esquerda ↺', previousStatement: null, nextStatement: null },
    // controle
    { type: 'ctl_repita', colour: C.controle, message0: 'repita %1 vezes %2 %3', args0: [{ type: 'input_value', name: 'VEZES', check: 'Number' }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'ctl_sempre', colour: C.controle, message0: 'sempre %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null },
    { type: 'ctl_se', colour: C.controle, message0: 'se %1 então %2 %3', args0: [{ type: 'input_value', name: 'COND', check: 'Boolean' }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, inputsInline: true },
    // operadores lógicos / comparação
    { type: 'op_nao', colour: C.operadores, message0: 'não %1', args0: [{ type: 'input_value', name: 'A', check: 'Boolean' }], output: 'Boolean', inputsInline: true },
    { type: 'op_e', colour: C.operadores, message0: '%1 e %2', args0: [{ type: 'input_value', name: 'A', check: 'Boolean' }, { type: 'input_value', name: 'B', check: 'Boolean' }], output: 'Boolean', inputsInline: true },
    { type: 'op_ou', colour: C.operadores, message0: '%1 ou %2', args0: [{ type: 'input_value', name: 'A', check: 'Boolean' }, { type: 'input_value', name: 'B', check: 'Boolean' }], output: 'Boolean', inputsInline: true },
    { type: 'op_maior', colour: C.operadores, message0: '%1 > %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Boolean', inputsInline: true },
    { type: 'op_menor', colour: C.operadores, message0: '%1 < %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Boolean', inputsInline: true },
    // sensores (poderes)
    { type: 'pwr_ultra', colour: C.sensores, message0: '📡 distância à frente (cm)', output: 'Number' },
    { type: 'pwr_toque', colour: C.sensores, message0: '👆 encostou em algo?', output: 'Boolean' },
    { type: 'pwr_linha', colour: C.sensores, message0: '🛤️ está na linha?', output: 'Boolean' },
    { type: 'pwr_cor_e', colour: C.sensores, message0: '🎨 cor do piso é %1 ?', args0: [{ type: 'field_dropdown', name: 'COR', options: dd(['vermelho', 'verde', 'azul', 'amarelo']) }], output: 'Boolean', inputsInline: true },
    { type: 'pwr_temp', colour: C.sensores, message0: '🌡️ temperatura (°C)', output: 'Number' },
    { type: 'pwr_umid', colour: C.sensores, message0: '💧 umidade (%)', output: 'Number' },
    { type: 'pwr_luz', colour: C.sensores, message0: '💡 luminosidade', output: 'Number' },
    // atuadores (poderes)
    { type: 'pwr_led', colour: C.atuadores, message0: '🔦 acender LED %1', args0: [{ type: 'field_dropdown', name: 'COR', options: dd(['vermelho', 'verde', 'azul', 'amarelo', 'apagar']) }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'pwr_garra', colour: C.atuadores, message0: '🦾 garra %1', args0: [{ type: 'field_dropdown', name: 'ACAO', options: dd(['pegar', 'soltar']) }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'pwr_buzzer', colour: C.atuadores, message0: '🔊 apitar', previousStatement: null, nextStatement: null },
    // aparência
    { type: 'look_diga', colour: C.aparencia, message0: '💬 diga %1', args0: [{ type: 'field_input', name: 'TEXTO', text: 'Oi!' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'look_mostrar', colour: C.aparencia, message0: '★ aparecer', previousStatement: null, nextStatement: null },
    { type: 'look_esconder', colour: C.aparencia, message0: '☆ desaparecer', previousStatement: null, nextStatement: null },
    // som
    { type: 'som_nota', colour: C.som, message0: '♪ tocar nota %1', args0: [{ type: 'field_dropdown', name: 'NOTA', options: dd(['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si']) }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'som_som', colour: C.som, message0: '🔉 tocar som %1', args0: [{ type: 'field_dropdown', name: 'SOM', options: dd(['pop', 'plim', 'batida']) }], previousStatement: null, nextStatement: null, inputsInline: true },
    // variáveis
    { type: 'var_def', colour: C.variaveis, message0: 'definir %1 como %2', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(['passos', 'contador', 'pontos']) }, { type: 'input_value', name: 'VAL', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'var_mudar', colour: C.variaveis, message0: 'mudar %1 em %2', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(['passos', 'contador', 'pontos']) }, { type: 'input_value', name: 'VAL', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'var_mostrar', colour: C.variaveis, message0: 'mostrar %1', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(['passos', 'contador', 'pontos']) }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'var_get', colour: C.variaveis, message0: '%1', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(['passos', 'contador', 'pontos']) }], output: 'Number', inputsInline: true },
  ];
  const HATS = [{ type: 'evt_bandeira', colour: C.eventos, message0: 'quando ▶ iniciar', nextStatement: null }];

  function defineAll() {
    if (Blockly.Blocks['mov_frente']) return; // já definido
    Blockly.defineBlocksWithJsonArray(BLOCKS.concat(HATS));
    HATS.forEach(h => { const b = Blockly.Blocks[h.type], old = b.init; b.init = function () { old.call(this); this.hat = 'cap'; }; });
  }

  const CATS = [
    { id: 'eventos', nome: 'Eventos', cor: C.eventos, icon: '▶', blocks: ['evt_bandeira'] },
    { id: 'movimento', nome: 'Movimento', cor: C.movimento, icon: '→', blocks: ['mov_frente', 'mov_dir', 'mov_esq'] },
    { id: 'aparencia', nome: 'Aparência', cor: C.aparencia, icon: '★', blocks: ['look_diga', 'look_mostrar', 'look_esconder'] },
    { id: 'som', nome: 'Som', cor: C.som, icon: '♪', blocks: ['som_nota', 'som_som'] },
    { id: 'controle', nome: 'Controle', cor: C.controle, icon: '↻', blocks: ['ctl_repita', 'ctl_sempre', 'ctl_se'] },
    { id: 'sensores', nome: 'Sensores', cor: C.sensores, icon: '◎', blocks: ['pwr_ultra', 'pwr_toque', 'pwr_linha', 'pwr_cor_e', 'pwr_temp', 'pwr_umid', 'pwr_luz'] },
    { id: 'operadores', nome: 'Operadores', cor: C.operadores, icon: '+', blocks: ['op_nao', 'op_e', 'op_ou', 'op_maior', 'op_menor'] },
    { id: 'variaveis', nome: 'Variáveis', cor: C.variaveis, icon: 'x', blocks: ['var_def', 'var_mudar', 'var_mostrar', 'var_get'] },
    { id: 'atuadores', nome: 'Atuadores', cor: C.atuadores, icon: '⚡', blocks: ['pwr_led', 'pwr_garra', 'pwr_buzzer'] },
  ];

  const NUM = n => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
  const SHADOWS = { ctl_repita: { VEZES: NUM(4) }, op_maior: { A: NUM(0), B: NUM(0) }, op_menor: { A: NUM(0), B: NUM(0) }, var_def: { VAL: NUM(0) }, var_mudar: { VAL: NUM(1) } };
  function blkEntry(type) { const s = SHADOWS[type]; return s ? { kind: 'block', type, inputs: s } : { kind: 'block', type }; }
  function catContents(catId, palette) {
    const cat = CATS.find(c => c.id === catId);
    return cat.blocks.filter(b => palette.includes(b)).map(blkEntry);
  }
  function visibleCats(palette) { return CATS.filter(c => c.blocks.some(b => palette.includes(b))); }

  // ---- Introdução PROGRESSIVA de blocos ----
  // A dificuldade cresce dentro de cada trilha (di 0..9) E entre trilhas (ti 0..3).
  // Usamos a posição absoluta a = ti*10 + di (0..39) para liberar grupos de blocos
  // de forma cumulativa, de modo que ao chegar nos últimos desafios TODOS os
  // blocos estão disponíveis. A paleta efetiva é sempre unida aos blocos que o
  // desafio declara (campo `palette`), garantindo que a solução nunca fique sem peça.
  const GRP = {
    BASE: ['evt_bandeira', 'mov_frente', 'mov_dir', 'mov_esq'],
    AP:   ['look_diga', 'look_mostrar', 'look_esconder'],
    SOM:  ['som_nota', 'som_som'],
    LOOP: ['ctl_repita'],
    VAR:  ['var_def', 'var_mudar', 'var_mostrar', 'var_get'],
    COND: ['ctl_se', 'ctl_sempre'],
    OP:   ['op_nao', 'op_e', 'op_ou', 'op_maior', 'op_menor'],
    SENB: ['pwr_toque', 'pwr_ultra', 'pwr_cor_e', 'pwr_linha'],
    SENA: ['pwr_temp', 'pwr_umid', 'pwr_luz'],
    ATU:  ['pwr_led', 'pwr_garra', 'pwr_buzzer'],
  };
  // marcos de liberação por posição absoluta (a = ti*10 + di)
  const SCHEDULE = [
    [0,  GRP.BASE],   // t1d1: começo — eventos + movimento
    [2,  GRP.AP],     // t1d3: aparência (expressão)
    [4,  GRP.SOM],    // t1d5: som
    [10, GRP.LOOP],   // t2d1: repetição (tema da trilha 2)
    [13, GRP.VAR],    // t2d4: variáveis
    [20, GRP.COND],   // t3d1: decisões (tema da trilha 3)
    [20, GRP.SENB],   // t3d1: sensores básicos
    [22, GRP.OP],     // t3d3: operadores lógicos/comparação
    [30, GRP.SENA],   // t4d1: sensores avançados (tema da trilha 4)
    [33, GRP.ATU],    // t4d4: atuadores → conjunto completo
  ];
  // paleta efetiva: progressão acumulada (ti,di) unida aos blocos exigidos pelo desafio
  function effectivePalette(ti, di, base) {
    const a = (ti || 0) * 10 + (di || 0);
    let p = [];
    SCHEDULE.forEach(([at, grp]) => { if (a >= at) p = p.concat(grp); });
    p = p.concat(base || []);          // garante as peças que o desafio precisa
    return Array.from(new Set(p));
  }
  // compat.: versão só por índice na trilha
  function progressivePalette(base, di) { return effectivePalette(0, di, base); }

  function theme() {
    return Blockly.Theme.defineTheme('mbc' + Math.floor(Math.random() * 99999), {
      base: Blockly.Themes.Classic,
      fontStyle: { family: "'Baloo 2', system-ui, sans-serif", weight: '600', size: 13 },
      componentStyles: { workspaceBackgroundColour: '#fcf6ef', flyoutBackgroundColour: '#fff7ec', flyoutForegroundColour: '#6f6878', flyoutOpacity: 1, scrollbarColour: '#e3d4c4', insertionMarkerColour: '#34303f', insertionMarkerOpacity: 0.4, cursorColour: '#ef6f5c' },
    });
  }

  window.MBC = { defineAll, CATS, catContents, visibleCats, progressivePalette, effectivePalette, theme };
})();
