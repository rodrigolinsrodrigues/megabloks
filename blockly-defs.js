/* ===========================================================
   MegaBloks — Definições Blockly (pt-BR) · renderer Zelos
   window.MBB = { defineAll, toolbox, theme, seed, COLORS }
   =========================================================== */
(function () {
  const C = {
    eventos: '#f4b740', movimento: '#3a86d9', aparencia: '#8b5cf6', som: '#e85aa0',
    controle: '#ef6f5c', sensores: '#2fa39c', operadores: '#4caf7d', variaveis: '#e8843a',
  };
  const VARS = ['pontos', 'vidas', 'tempo'];
  const BDS = ['Campo', 'Cidade', 'Espaço', 'Mar', 'Branco'];
  const dd = arr => arr.map(o => Array.isArray(o) ? o : [o, o]);

  // ---------- blocos de comando / reporters ----------
  const BLOCKS = [
    // movimento
    { type: 'mov_mover', colour: C.movimento, message0: 'mover %1 passos', args0: [{ type: 'input_value', name: 'PASSOS', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_girar_dir', colour: C.movimento, message0: 'girar ↻ %1 graus', args0: [{ type: 'input_value', name: 'GRAUS', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_girar_esq', colour: C.movimento, message0: 'girar ↺ %1 graus', args0: [{ type: 'input_value', name: 'GRAUS', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_ir', colour: C.movimento, message0: 'ir para x: %1 y: %2', args0: [{ type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_deslizar', colour: C.movimento, message0: 'deslizar %1 s até x: %2 y: %3', args0: [{ type: 'input_value', name: 'SEG', check: 'Number' }, { type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_apontar', colour: C.movimento, message0: 'apontar para %1 graus', args0: [{ type: 'input_value', name: 'DIR', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_mudar_x', colour: C.movimento, message0: 'mudar x em %1', args0: [{ type: 'input_value', name: 'DX', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_mudar_y', colour: C.movimento, message0: 'mudar y em %1', args0: [{ type: 'input_value', name: 'DY', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'mov_borda', colour: C.movimento, message0: 'se tocar na borda, volte', previousStatement: null, nextStatement: null },

    // aparência
    { type: 'look_diga_por', colour: C.aparencia, message0: 'diga %1 por %2 s', args0: [{ type: 'field_input', name: 'TEXTO', text: 'Olá!' }, { type: 'input_value', name: 'SEG', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'look_diga', colour: C.aparencia, message0: 'diga %1', args0: [{ type: 'field_input', name: 'TEXTO', text: 'Oi!' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'look_mudar_tam', colour: C.aparencia, message0: 'mudar tamanho em %1', args0: [{ type: 'input_value', name: 'D', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'look_def_tam', colour: C.aparencia, message0: 'definir tamanho como %1 %', args0: [{ type: 'input_value', name: 'T', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'look_mostrar', colour: C.aparencia, message0: 'mostrar', previousStatement: null, nextStatement: null },
    { type: 'look_esconder', colour: C.aparencia, message0: 'esconder', previousStatement: null, nextStatement: null },
    { type: 'look_cor', colour: C.aparencia, message0: 'mudar cor em %1', args0: [{ type: 'input_value', name: 'D', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'look_cenario', colour: C.aparencia, message0: 'mudar cenário para %1', args0: [{ type: 'field_dropdown', name: 'BD', options: dd(BDS) }], previousStatement: null, nextStatement: null, inputsInline: true },

    // som
    { type: 'som_nota', colour: C.som, message0: 'tocar nota %1 por %2 tempos', args0: [{ type: 'field_dropdown', name: 'NOTA', options: dd(['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si']) }, { type: 'input_value', name: 'T', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'som_som', colour: C.som, message0: 'tocar som %1', args0: [{ type: 'field_dropdown', name: 'SOM', options: dd(['pop', 'miau', 'batida', 'plim']) }], previousStatement: null, nextStatement: null, inputsInline: true },

    // controle
    { type: 'ctl_esperar', colour: C.controle, message0: 'esperar %1 segundos', args0: [{ type: 'input_value', name: 'SEG', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'ctl_repita', colour: C.controle, message0: 'repita %1 vezes %2 %3', args0: [{ type: 'input_value', name: 'VEZES', check: 'Number' }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'ctl_sempre', colour: C.controle, message0: 'sempre %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null },
    { type: 'ctl_se', colour: C.controle, message0: 'se %1 então %2 %3', args0: [{ type: 'input_value', name: 'COND', check: 'Boolean' }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'ctl_esperar_ate', colour: C.controle, message0: 'esperar até %1', args0: [{ type: 'input_value', name: 'COND', check: 'Boolean' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'ctl_parar', colour: C.controle, message0: 'parar %1', args0: [{ type: 'field_dropdown', name: 'ALVO', options: dd(['tudo', 'este script']) }], previousStatement: null, inputsInline: true },

    // sensores (reporters)
    { type: 'sens_borda', colour: C.sensores, message0: 'tocando na borda?', output: 'Boolean' },
    { type: 'sens_tecla', colour: C.sensores, message0: 'tecla %1 pressionada?', args0: [{ type: 'field_dropdown', name: 'TECLA', options: dd(['espaço', '→', '←', '↑', '↓']) }], output: 'Boolean', inputsInline: true },
    { type: 'sens_mouse', colour: C.sensores, message0: 'mouse pressionado?', output: 'Boolean' },
    { type: 'sens_tam', colour: C.sensores, message0: 'tamanho', output: 'Number' },

    // operadores (reporters)
    { type: 'op_soma', colour: C.operadores, message0: '%1 + %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Number', inputsInline: true },
    { type: 'op_sub', colour: C.operadores, message0: '%1 − %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Number', inputsInline: true },
    { type: 'op_mult', colour: C.operadores, message0: '%1 × %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Number', inputsInline: true },
    { type: 'op_rand', colour: C.operadores, message0: 'nº aleatório de %1 a %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Number', inputsInline: true },
    { type: 'op_gt', colour: C.operadores, message0: '%1 > %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Boolean', inputsInline: true },
    { type: 'op_lt', colour: C.operadores, message0: '%1 < %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Boolean', inputsInline: true },
    { type: 'op_eq', colour: C.operadores, message0: '%1 = %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], output: 'Boolean', inputsInline: true },

    // variáveis
    { type: 'var_get', colour: C.variaveis, message0: '%1', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(VARS) }], output: 'Number', inputsInline: true },
    { type: 'var_def', colour: C.variaveis, message0: 'definir %1 como %2', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(VARS) }, { type: 'input_value', name: 'VAL', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'var_mudar', colour: C.variaveis, message0: 'mudar %1 em %2', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(VARS) }, { type: 'input_value', name: 'VAL', check: 'Number' }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'var_mostrar', colour: C.variaveis, message0: 'mostrar %1', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(VARS) }], previousStatement: null, nextStatement: null, inputsInline: true },
    { type: 'var_esconder', colour: C.variaveis, message0: 'esconder %1', args0: [{ type: 'field_dropdown', name: 'VAR', options: dd(VARS) }], previousStatement: null, nextStatement: null, inputsInline: true },
  ];

  // eventos (hats) — definidos à parte para receber o "chapéu"
  const HATS = [
    { type: 'evt_bandeira', colour: C.eventos, message0: 'quando ⚑ for clicada', nextStatement: null },
    { type: 'evt_tecla', colour: C.eventos, message0: 'quando tecla %1 pressionada', args0: [{ type: 'field_dropdown', name: 'TECLA', options: dd(['espaço', '→ direita', '← esquerda', '↑ cima', '↓ baixo']) }], nextStatement: null, inputsInline: true },
    { type: 'evt_ator', colour: C.eventos, message0: 'quando este ator for clicado', nextStatement: null },
  ];

  function defineAll() {
    Blockly.defineBlocksWithJsonArray(BLOCKS.concat(HATS));
    HATS.forEach(h => {
      const base = Blockly.Blocks[h.type], oldInit = base.init;
      base.init = function () { oldInit.call(this); this.hat = 'cap'; };
    });
  }

  // ---------- categorias / toolbox ----------
  const num = (n) => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
  const blk = (type, inputs) => inputs ? { kind: 'block', type, inputs } : { kind: 'block', type };

  const categories = [
    { id: 'eventos', name: 'Eventos', colour: C.eventos, icon: '⚑', contents: [blk('evt_bandeira'), blk('evt_tecla'), blk('evt_ator')] },
    { id: 'movimento', name: 'Movimento', colour: C.movimento, icon: '→', contents: [
      blk('mov_mover', { PASSOS: num(10) }), blk('mov_girar_dir', { GRAUS: num(15) }), blk('mov_girar_esq', { GRAUS: num(15) }),
      blk('mov_ir', { X: num(0), Y: num(0) }), blk('mov_deslizar', { SEG: num(1), X: num(0), Y: num(0) }),
      blk('mov_apontar', { DIR: num(90) }), blk('mov_mudar_x', { DX: num(10) }), blk('mov_mudar_y', { DY: num(10) }), blk('mov_borda')] },
    { id: 'aparencia', name: 'Aparência', colour: C.aparencia, icon: '★', contents: [
      blk('look_diga_por', { SEG: num(2) }), blk('look_diga'), blk('look_mudar_tam', { D: num(10) }),
      blk('look_def_tam', { T: num(100) }), blk('look_mostrar'), blk('look_esconder'),
      blk('look_cor', { D: num(25) }), blk('look_cenario')] },
    { id: 'som', name: 'Som', colour: C.som, icon: '♪', contents: [blk('som_nota', { T: num(0.5) }), blk('som_som')] },
    { id: 'controle', name: 'Controle', colour: C.controle, icon: '↻', contents: [
      blk('ctl_esperar', { SEG: num(1) }), blk('ctl_repita', { VEZES: num(10) }), blk('ctl_sempre'),
      blk('ctl_se'), blk('ctl_esperar_ate'), blk('ctl_parar')] },
    { id: 'sensores', name: 'Sensores', colour: C.sensores, icon: '◎', contents: [blk('sens_borda'), blk('sens_tecla'), blk('sens_mouse'), blk('sens_tam')] },
    { id: 'operadores', name: 'Operadores', colour: C.operadores, icon: '+', contents: [
      blk('op_soma', { A: num(''), B: num('') }), blk('op_sub', { A: num(''), B: num('') }), blk('op_mult', { A: num(''), B: num('') }),
      blk('op_rand', { A: num(1), B: num(10) }), blk('op_gt', { A: num(''), B: num('') }), blk('op_lt', { A: num(''), B: num('') }), blk('op_eq', { A: num(''), B: num('') })] },
    { id: 'variaveis', name: 'Variáveis', colour: C.variaveis, icon: 'x', contents: [
      blk('var_get'), blk('var_def', { VAL: num(0) }), blk('var_mudar', { VAL: num(1) }), blk('var_mostrar'), blk('var_esconder')] },
  ];

  // flyout-only: a paleta fica sempre aberta; trocamos o conteúdo pelo menu lateral próprio
  const flyout = { kind: 'flyoutToolbox', contents: categories[0].contents };
  const toolbox = { kind: 'categoryToolbox', contents: categories.map(c => ({ kind: 'category', name: c.name, colour: c.colour, contents: c.contents })) };

  function theme() {
    return Blockly.Theme.defineTheme('megabloks', {
      base: Blockly.Themes.Classic,
      fontStyle: { family: "'Baloo 2', system-ui, sans-serif", weight: '600', size: 12 },
      componentStyles: {
        workspaceBackgroundColour: '#fcf6ef', toolboxBackgroundColour: '#fffdfa',
        toolboxForegroundColour: '#34303f', flyoutBackgroundColour: '#fff7ec',
        flyoutForegroundColour: '#6f6878', flyoutOpacity: 1,
        scrollbarColour: '#e3d4c4', insertionMarkerColour: '#34303f',
        insertionMarkerOpacity: 0.4, cursorColour: '#ef6f5c',
      },
    });
  }

  // ---------- projeto-semente do Bit ----------
  function seed() {
    const N = n => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
    const chain = (...blocks) => {
      let head = null;
      for (let i = blocks.length - 1; i >= 0; i--) {
        const b = Object.assign({}, blocks[i]);
        if (head) b.next = { block: head };
        head = b;
      }
      return head;
    };
    const inner = chain(
      { type: 'mov_mover', inputs: { PASSOS: N(60) } },
      { type: 'mov_girar_dir', inputs: { GRAUS: N(90) } },
      { type: 'ctl_esperar', inputs: { SEG: N(0.3) } }
    );
    const top = chain(
      { type: 'evt_bandeira' },
      { type: 'look_diga_por', fields: { TEXTO: 'Vamos lá!' }, inputs: { SEG: N(1) } },
      { type: 'ctl_repita', inputs: { VEZES: N(4), DO: { block: inner } } }
    );
    top.x = 40; top.y = 40;
    return { blocks: { languageVersion: 0, blocks: [top] } };
  }

  window.MBB = { defineAll, toolbox, flyout, categories, theme, seed, COLORS: C, VARS, BDS };
})();
