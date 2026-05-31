/* ===========================================================
   MegaBloks — Definições de blocos (pt-BR) · v2
   kind: 'hat' | 'stack' | 'c' | 'cap' | 'reporter'
   reporters têm rtype: 'num' | 'bool'
   label: array de partes — string OU campo:
     { f, type:'num'|'text'|'select'|'flag'|'bool', def, opts?, w? }
   campos 'num' e 'bool' são SLOTS (aceitam reporters arrastados)
   =========================================================== */
(function () {
  const CATS = [
    { id: 'eventos',    nome: 'Eventos',    cor: '#f4b740', cor2:'#dd9c1f', icon:'⚑' },
    { id: 'movimento',  nome: 'Movimento',  cor: '#3a86d9', cor2:'#2a66ab', icon:'→' },
    { id: 'aparencia',  nome: 'Aparência',  cor: '#8b5cf6', cor2:'#6f43d6', icon:'★' },
    { id: 'som',        nome: 'Som',        cor: '#e85aa0', cor2:'#c43f80', icon:'♪' },
    { id: 'controle',   nome: 'Controle',   cor: '#ef6f5c', cor2:'#d8543f', icon:'↻' },
    { id: 'sensores',   nome: 'Sensores',   cor: '#2fa39c', cor2:'#1f827c', icon:'◎' },
    { id: 'operadores', nome: 'Operadores', cor: '#4caf7d', cor2:'#388a5e', icon:'+' },
    { id: 'variaveis',  nome: 'Variáveis',  cor: '#e8843a', cor2:'#c46a26', icon:'x' },
  ];
  const VARS = ['pontos', 'vidas', 'tempo'];
  const BACKDROPS = ['Campo', 'Cidade', 'Espaço', 'Mar', 'Branco'];

  const DEFS = [
    // ---------------- EVENTOS (hats) ----------------
    { op:'quando_bandeira', cat:'eventos', kind:'hat', label:['quando ', {f:'flag', type:'flag'}, ' for clicada'] },
    { op:'quando_tecla', cat:'eventos', kind:'hat', label:['quando tecla ', {f:'tecla', type:'select', def:'espaço', opts:['espaço','→ direita','← esquerda','↑ cima','↓ baixo']}, ' pressionada'] },
    { op:'quando_ator_clicado', cat:'eventos', kind:'hat', label:['quando este ator for clicado'] },

    // ---------------- MOVIMENTO ----------------
    { op:'mover', cat:'movimento', kind:'stack', label:['mover ', {f:'passos', type:'num', def:10}, ' passos'] },
    { op:'girar_dir', cat:'movimento', kind:'stack', label:['girar ↻ ', {f:'graus', type:'num', def:15}, ' graus'] },
    { op:'girar_esq', cat:'movimento', kind:'stack', label:['girar ↺ ', {f:'graus', type:'num', def:15}, ' graus'] },
    { op:'ir_para', cat:'movimento', kind:'stack', label:['ir para x: ', {f:'x', type:'num', def:0}, ' y: ', {f:'y', type:'num', def:0}] },
    { op:'deslizar', cat:'movimento', kind:'stack', label:['deslizar ', {f:'seg', type:'num', def:1}, ' seg até x: ', {f:'x', type:'num', def:0}, ' y: ', {f:'y', type:'num', def:0}] },
    { op:'apontar', cat:'movimento', kind:'stack', label:['apontar para ', {f:'dir', type:'num', def:90}, ' graus'] },
    { op:'mudar_x', cat:'movimento', kind:'stack', label:['mudar x em ', {f:'dx', type:'num', def:10}] },
    { op:'mudar_y', cat:'movimento', kind:'stack', label:['mudar y em ', {f:'dy', type:'num', def:10}] },
    { op:'se_borda', cat:'movimento', kind:'stack', label:['se tocar na borda, volte'] },

    // ---------------- APARÊNCIA ----------------
    { op:'diga_por', cat:'aparencia', kind:'stack', label:['diga ', {f:'texto', type:'text', def:'Olá!', w:60}, ' por ', {f:'seg', type:'num', def:2}, ' seg'] },
    { op:'diga', cat:'aparencia', kind:'stack', label:['diga ', {f:'texto', type:'text', def:'Oi!', w:60}] },
    { op:'mudar_tam', cat:'aparencia', kind:'stack', label:['mudar tamanho em ', {f:'d', type:'num', def:10}] },
    { op:'def_tam', cat:'aparencia', kind:'stack', label:['definir tamanho como ', {f:'t', type:'num', def:100}, ' %'] },
    { op:'mostrar', cat:'aparencia', kind:'stack', label:['mostrar'] },
    { op:'esconder', cat:'aparencia', kind:'stack', label:['esconder'] },
    { op:'cor_efeito', cat:'aparencia', kind:'stack', label:['mudar cor em ', {f:'d', type:'num', def:25}] },
    { op:'mudar_cenario', cat:'aparencia', kind:'stack', label:['mudar cenário para ', {f:'bd', type:'select', def:'Cidade', opts:BACKDROPS}] },

    // ---------------- SOM ----------------
    { op:'tocar_nota', cat:'som', kind:'stack', label:['tocar nota ', {f:'nota', type:'select', def:'dó', opts:['dó','ré','mi','fá','sol','lá','si']}, ' por ', {f:'t', type:'num', def:0.5}, ' tempos'] },
    { op:'tocar_som', cat:'som', kind:'stack', label:['tocar som ', {f:'som', type:'select', def:'pop', opts:['pop','miau','batida','plim']}] },

    // ---------------- CONTROLE ----------------
    { op:'esperar', cat:'controle', kind:'stack', label:['esperar ', {f:'seg', type:'num', def:1}, ' segundos'] },
    { op:'repita', cat:'controle', kind:'c', label:['repita ', {f:'vezes', type:'num', def:10}, ' vezes'] },
    { op:'sempre', cat:'controle', kind:'c', label:['sempre'] },
    { op:'se', cat:'controle', kind:'c', label:['se ', {f:'cond', type:'bool', def:null}, ' então'] },
    { op:'esperar_ate', cat:'controle', kind:'stack', label:['esperar até ', {f:'cond', type:'bool', def:null}] },
    { op:'parar', cat:'controle', kind:'cap', label:['parar ', {f:'alvo', type:'select', def:'tudo', opts:['tudo','este script']}] },

    // ---------------- SENSORES (reporters) ----------------
    { op:'sens_borda', cat:'sensores', kind:'reporter', rtype:'bool', label:['tocando na borda?'] },
    { op:'sens_tecla', cat:'sensores', kind:'reporter', rtype:'bool', label:['tecla ', {f:'tecla', type:'select', def:'espaço', opts:['espaço','→','←','↑','↓']}, ' pressionada?'] },
    { op:'sens_mouse', cat:'sensores', kind:'reporter', rtype:'bool', label:['mouse pressionado?'] },
    { op:'sens_tam', cat:'sensores', kind:'reporter', rtype:'num', label:['tamanho'] },

    // ---------------- OPERADORES (reporters) ----------------
    { op:'op_soma', cat:'operadores', kind:'reporter', rtype:'num', label:[{f:'a', type:'num', def:''}, ' + ', {f:'b', type:'num', def:''}] },
    { op:'op_sub', cat:'operadores', kind:'reporter', rtype:'num', label:[{f:'a', type:'num', def:''}, ' − ', {f:'b', type:'num', def:''}] },
    { op:'op_mult', cat:'operadores', kind:'reporter', rtype:'num', label:[{f:'a', type:'num', def:''}, ' × ', {f:'b', type:'num', def:''}] },
    { op:'op_rand', cat:'operadores', kind:'reporter', rtype:'num', label:['nº aleatório de ', {f:'a', type:'num', def:1}, ' a ', {f:'b', type:'num', def:10}] },
    { op:'op_gt', cat:'operadores', kind:'reporter', rtype:'bool', label:[{f:'a', type:'num', def:''}, ' > ', {f:'b', type:'num', def:''}] },
    { op:'op_lt', cat:'operadores', kind:'reporter', rtype:'bool', label:[{f:'a', type:'num', def:''}, ' < ', {f:'b', type:'num', def:''}] },
    { op:'op_eq', cat:'operadores', kind:'reporter', rtype:'bool', label:[{f:'a', type:'num', def:''}, ' = ', {f:'b', type:'num', def:''}] },

    // ---------------- VARIÁVEIS ----------------
    { op:'var_get', cat:'variaveis', kind:'reporter', rtype:'num', label:[{f:'v', type:'select', def:'pontos', opts:VARS}] },
    { op:'def_var', cat:'variaveis', kind:'stack', label:['definir ', {f:'v', type:'select', def:'pontos', opts:VARS}, ' como ', {f:'val', type:'num', def:0}] },
    { op:'mudar_var', cat:'variaveis', kind:'stack', label:['mudar ', {f:'v', type:'select', def:'pontos', opts:VARS}, ' em ', {f:'val', type:'num', def:1}] },
    { op:'mostrar_var', cat:'variaveis', kind:'stack', label:['mostrar ', {f:'v', type:'select', def:'pontos', opts:VARS}] },
    { op:'esconder_var', cat:'variaveis', kind:'stack', label:['esconder ', {f:'v', type:'select', def:'pontos', opts:VARS}] },
  ];

  const byCat = {}; CATS.forEach(c => byCat[c.id] = []);
  DEFS.forEach(d => byCat[d.cat].push(d));
  const defOf = {}; DEFS.forEach(d => defOf[d.op] = d);
  const catOf = {}; CATS.forEach(c => catOf[c.id] = c);

  window.MB = Object.assign(window.MB || {}, { CATS, DEFS, byCat, defOf, catOf, VARS, BACKDROPS });
})();
