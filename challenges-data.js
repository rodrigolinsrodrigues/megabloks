/* ===========================================================
   MegaBloks — Dados da plataforma de desafios
   Trilhas (BNCC Computação · eixo Pensamento Computacional),
   desafios em grade, poderes (sensores/atuadores de robótica).
   window.MBData
   =========================================================== */
(function () {

  /* ---------- BNCC ---------- */
  const eixos = [
    { id: 'pc', nome: 'Pensamento Computacional', cor: '#3a86d9', desc: 'Abstração, algoritmos, decomposição, reconhecimento de padrões.' },
    { id: 'md', nome: 'Mundo Digital', cor: '#2fa39c', desc: 'Representação de dados, hardware, software e redes.' },
    { id: 'cd', nome: 'Cultura Digital', cor: '#8b5cf6', desc: 'Uso ético, seguro e crítico das tecnologias.' },
  ];
  const habilidades = {
    'EF01CO02': 'Identificar e seguir sequências de passos para resolver problemas.',
    'EF01CO03': 'Reorganizar e criar sequências de passos (algoritmos).',
    'EF03CO01': "Associar 'verdadeiro' e 'falso' a sentenças lógicas, usando negação.",
    'EF15CO02': 'Construir e simular algoritmos com sequências, repetições e seleções condicionais.',
    'EF15CO03': "Operações de negação, conjunção e disjunção sobre valores 'verdadeiro' e 'falso'.",
    'EF04CO01': 'Representar objetos por matrizes (linhas e colunas).',
    'EF05CO04': 'Criar e simular algoritmos com sequências, repetições e seleções.',
    'EF06CO02': 'Elaborar algoritmos com instruções sequenciais, de repetição e de seleção.',
    'EF06CO04': 'Construir soluções usando decomposição e automatizá-las.',
    'EF02CO03': 'Reconhecer que máquinas executam conjuntos próprios de instruções.',
    'EF09CO03': 'Descrever comportamentos com autômatos / programação baseada em eventos.',
  };

  /* ---------- Poderes (sensores e atuadores de robótica) ---------- */
  const powers = [
    { id: 'ultrassonico', nome: 'Sensor ultrassônico', tipo: 'sensor', icon: '📡', cor: '#3a86d9', mede: 'distância (cm) até um obstáculo à frente', block: 'pwr_ultra' },
    { id: 'cor', nome: 'Sensor de cor', tipo: 'sensor', icon: '🎨', cor: '#e85aa0', mede: 'a cor do piso sob o Bit', block: 'pwr_cor_e' },
    { id: 'toque', nome: 'Sensor de toque', tipo: 'sensor', icon: '👆', cor: '#ef6f5c', mede: 'se o Bit encostou em algo à frente', block: 'pwr_toque' },
    { id: 'linha', nome: 'Sensor infravermelho', tipo: 'sensor', icon: '🛤️', cor: '#34303f', mede: 'se o Bit está sobre a linha', block: 'pwr_linha' },
    { id: 'temperatura', nome: 'Sensor de temperatura', tipo: 'sensor', icon: '🌡️', cor: '#e8843a', mede: 'a temperatura (°C) da zona atual', block: 'pwr_temp' },
    { id: 'umidade', nome: 'Sensor de umidade', tipo: 'sensor', icon: '💧', cor: '#2fa39c', mede: 'a umidade (%) da zona atual', block: 'pwr_umid' },
    { id: 'luz', nome: 'Sensor de luz', tipo: 'sensor', icon: '💡', cor: '#f4b740', mede: 'a luminosidade do local', block: 'pwr_luz' },
    { id: 'led', nome: 'Atuador LED', tipo: 'atuador', icon: '🔦', cor: '#f4b740', mede: 'acende uma luz colorida no Bit', block: 'pwr_led' },
    { id: 'garra', nome: 'Atuador garra', tipo: 'atuador', icon: '🦾', cor: '#8b5cf6', mede: 'pega ou solta um objeto', block: 'pwr_garra' },
    { id: 'buzzer', nome: 'Atuador buzzer', tipo: 'atuador', icon: '🔊', cor: '#e85aa0', mede: 'emite um bip sonoro', block: 'pwr_buzzer' },
  ];
  const powerById = {}; powers.forEach(p => powerById[p.id] = p);

  /* ---------- Legenda das células ----------
     . caminho   # parede   S início   G objetivo (bandeira)
     r/g/b/y piso colorido (vermelho/verde/azul/amarelo)
     L linha (infravermelho)   ~ água (umidade alta)
     T zona quente   F zona fria   O obstáculo (ultrassônico)
     * item para coletar   N noite (pouca luz)
  ------------------------------------------------------------- */

  // blocos básicos sempre disponíveis por categoria de desafio
  const BASIC = ['evt_bandeira', 'mov_frente', 'mov_dir', 'mov_esq'];
  const LOOPS = ['ctl_repita'];
  const COND = ['ctl_se', 'ctl_sempre', 'op_nao', 'op_e', 'op_ou'];

  /* ---------- Trilhas (10 desafios cada) ---------- */
  const _P1 = ['evt_bandeira', 'mov_frente', 'mov_dir', 'mov_esq'];
  const _P2 = _P1.concat('ctl_repita');
  const _P3 = _P2.concat('ctl_se', 'ctl_sempre', 'op_nao', 'op_e', 'op_ou', 'pwr_toque', 'pwr_ultra', 'pwr_cor_e');
  const _P4 = _P3.concat('pwr_temp', 'pwr_umid', 'pwr_luz', 'pwr_led', 'pwr_garra', 'pwr_buzzer', 'op_maior', 'op_menor');
  const trilhas = [
    { id: 't1', nome: 'Sequências', cor: '#3a86d9', icon: '🧭', bncc: ['EF01CO02', 'EF01CO03', 'EF15CO02'], resumo: 'Uma ordem por vez: programe os passos do Bit até a bandeira.', desafios: [
      { id: 't1d1', nome: 'Contorno', bncc: 'EF01CO02', par: 7, palette: _P1, objetivo: 'Contorne o bloco de paredes e chegue à bandeira.', dica: 'O Bit começa olhando para a direita. Vá até a borda, depois desça.', grid: ['S....', '.###.', '...#G'] },
      { id: 't1d2', nome: 'Zigue-zague', bncc: 'EF01CO02', par: 9, palette: _P1, objetivo: 'Desvie das paredes em zigue-zague até a bandeira.', dica: 'Ande até a parede, desça pela fresta e vire de novo.', grid: ['S..#.', '.#.#.', '.#.#.', '.#..G'] },
      { id: 't1d3', nome: 'Beco', bncc: 'EF01CO03', par: 11, palette: _P1, objetivo: 'Desça pelo beco e volte por baixo da parede.', dica: 'Decomponha o trajeto em trechos curtos: ande, vire, ande.', grid: ['S.#..', '..#..', '..#.G', '.....'] },
      { id: 't1d4', nome: 'Vai e volta', bncc: 'EF01CO03', par: 13, palette: _P1, objetivo: 'Suba e desça pelos corredores estreitos até a bandeira.', dica: 'A saída de cada corredor fica num canto diferente.', grid: ['S.#..', '..#.G', '..#.#', '....#', '####.'] },
      { id: 't1d5', nome: 'Serpente', bncc: 'EF15CO02', par: 14, palette: _P1, objetivo: 'Percorra a serpente: avance, desça e volte.', dica: 'Vá até o fim da pista, desça uma casa e siga no sentido contrário.', grid: ['S.....', '#####.', 'G.....'] },
      { id: 't1d6', nome: 'Espiral', bncc: 'EF15CO02', par: 15, palette: _P1, objetivo: 'Siga a espiral de paredes até a bandeira lá em cima.', dica: 'Cada volta exige uma nova virada — conte os passos de cada trecho.', grid: ['S.#..G', '..#.#.', '..#.#.', '....#.', '####..'] },
      { id: 't1d7', nome: 'Caracol', bncc: 'EF01CO03', par: 16, palette: _P1, objetivo: 'Atravesse os três corredores do caracol até a bandeira.', dica: 'Cada corredor termina em um lado oposto ao anterior.', grid: ['S.....', '#####.', '......', 'G#####'] },
      { id: 't1d8', nome: 'Labirinto', bncc: 'EF15CO02', par: 17, palette: _P1, objetivo: 'Encontre o caminho pelo labirinto fechado.', dica: 'Sempre há só uma fresta aberta — procure por onde passar.', grid: ['S.#..G', '..#.#.', '..#.#.', '..#.#.', '....#.'] },
      { id: 't1d9', nome: 'Serpente longa', bncc: 'EF01CO02', par: 22, palette: _P1, objetivo: 'Vença a serpente de quatro voltas sem bater nas paredes.', dica: 'Repare no padrão: avançar, descer, voltar — de novo e de novo.', grid: ['S.....', '#####.', '......', '.#####', '....G.'] },
      { id: 't1d10', nome: 'Grande labirinto', bncc: 'EF15CO02', par: 26, palette: _P1, objetivo: 'O desafio final: cruze todo o labirinto até a bandeira no canto.', dica: 'Planeje o trajeto inteiro antes: cada parede força uma virada.', grid: ['S......', '######.', '.......', '.######', '......G'] },
    ] },
    { id: 't2', nome: 'Repetição', cor: '#ef6f5c', icon: '🔁', bncc: ['EF05CO04', 'EF06CO02'], resumo: 'Repita ações com laços e resolva com menos blocos.', desafios: [
      { id: 't2d1', nome: 'Corredor', bncc: 'EF05CO04', par: 2, palette: _P2, objetivo: 'Chegue à bandeira usando um bloco "repita".', dica: 'Repita "andar para frente" várias vezes.', grid: ['.........', 'S.......G', '.........'] },
      { id: 't2d2', nome: 'Subindo', bncc: 'EF05CO04', par: 3, palette: _P2, objetivo: 'Suba até a bandeira repetindo "andar".', dica: 'Vire para cima e repita andar.', grid: ['G', '.', '.', '.', '.', '.', 'S'] },
      { id: 't2d3', nome: 'Escada', bncc: 'EF06CO02', par: 5, palette: _P2, objetivo: 'Suba a escada repetindo (andar, virar, andar, virar).', dica: 'Repita 4 vezes: andar, virar à direita, andar, virar à esquerda.', grid: ['S....', '.....', '.....', '.....', '....G'] },
      { id: 't2d4', nome: 'Avenida', bncc: 'EF05CO04', par: 2, palette: _P2, objetivo: 'Atravesse a avenida com um único laço.', dica: 'Repita "andar" o número certo de vezes.', grid: ['..........', 'S........G', '..........'] },
      { id: 't2d5', nome: 'Curva', bncc: 'EF06CO02', par: 4, palette: _P2, objetivo: 'Use um laço e depois vire para a bandeira.', dica: 'Repita andar, vire, ande mais um pouco.', grid: ['S.........', '..........', '.........G'] },
      { id: 't2d6', nome: 'Coluna', bncc: 'EF05CO04', par: 3, palette: _P2, objetivo: 'Desça a coluna até a bandeira.', dica: 'Vire para baixo e repita andar.', grid: ['S....', '.....', '.....', '.....', 'G....'] },
      { id: 't2d7', nome: 'Volta ao L', bncc: 'EF06CO02', par: 5, palette: _P2, objetivo: 'Faça o L usando laços nos dois trechos.', dica: 'Um repita para cada trecho do L.', grid: ['S......', '.......', '.......', '......G'] },
      { id: 't2d8', nome: 'Maratona', bncc: 'EF05CO04', par: 2, palette: _P2, objetivo: 'Percorra todo o corredor com um laço só.', dica: 'Conte as casas e repita.', grid: ['S..........', '...........', '..........G'] },
      { id: 't2d9', nome: 'Zigue-zague', bncc: 'EF06CO02', par: 6, palette: _P2, objetivo: 'Repita o padrão de zigue-zague até a bandeira.', dica: 'Procure o padrão que se repete.', grid: ['S....', '.....', '.....', '.....', '....G'] },
      { id: 't2d10', nome: 'Espiral', bncc: 'EF06CO02', par: 4, palette: _P2, objetivo: 'Volte ao topo à esquerda usando um laço.', dica: 'Vire para cima e repita andar.', grid: ['G....', '.....', '.....', 'S....'] },
    ] },
    { id: 't3', nome: 'Decisões & Sensores', cor: '#2fa39c', icon: '🔀', bncc: ['EF03CO01', 'EF15CO03', 'EF06CO02'], resumo: 'Use "se… então" com sensores e lógica (verdadeiro/falso).', poderesNovos: ['ultrassonico', 'toque', 'cor'], desafios: [
      { id: 't3d1', nome: 'Parede', bncc: 'EF06CO02', par: 5, palette: _P3, poderes: ['toque', 'ultrassonico'], objetivo: 'Use "sempre" + "se encostou em algo" para parar antes da parede e virar até a bandeira.', dica: 'O sensor de toque fica verdadeiro com parede à frente.', grid: ['.......', '.......', 'S....#G', '.....#.', '.......'] },
      { id: 't3d2', nome: 'Siga o azul', bncc: 'EF03CO01', par: 6, palette: _P3, poderes: ['cor'], objetivo: 'Avance pelo caminho azul até a bandeira.', dica: 'Use "se a cor do piso é azul?".', grid: ['bbbb...', '...b...', '...bbbG', '.......', 'S......'] },
      { id: 't3d3', nome: 'Lógica', bncc: 'EF15CO03', par: 8, palette: _P3, poderes: ['toque', 'cor'], objetivo: 'Use NÃO/E/OU para decidir o caminho seguro até a bandeira.', dica: 'Combine sensores com operadores lógicos.', grid: ['S.r#...', '..r#.#.', '..r..#G', '..r###.', '..rrrr.'] },
      { id: 't3d4', nome: 'Portão', bncc: 'EF06CO02', par: 7, palette: _P3, poderes: ['toque'], objetivo: 'Passe pelo único vão da parede até a bandeira.', dica: 'Encontre a abertura e atravesse.', grid: ['S....', '.....', '##.##', '.....', '....G'] },
      { id: 't3d5', nome: 'Trilha verde', bncc: 'EF03CO01', par: 6, palette: _P3, poderes: ['cor'], objetivo: 'Siga as casas verdes até a bandeira.', dica: 'Use "se a cor do piso é verde?".', grid: ['gggg.', '...g.', '..ggG', '.....', 'S....'] },
      { id: 't3d6', nome: 'Beco', bncc: 'EF06CO02', par: 8, palette: _P3, poderes: ['toque', 'ultrassonico'], objetivo: 'Contorne a parede e chegue à bandeira no topo.', dica: 'Use o ultrassônico para medir a distância à frente.', grid: ['S...#G', '....#.', '....#.', '....#.', '......'] },
      { id: 't3d7', nome: 'Desvio', bncc: 'EF15CO03', par: 8, palette: _P3, poderes: ['ultrassonico'], objetivo: 'Desvie dos obstáculos (📦) até a bandeira.', dica: 'Se a distância à frente for pequena, vire.', grid: ['S.O...', '......', '...O.G', '......', '..O...'] },
      { id: 't3d8', nome: 'Rio azul', bncc: 'EF03CO01', par: 7, palette: _P3, poderes: ['cor'], objetivo: 'Atravesse seguindo a faixa azul até a bandeira.', dica: 'Decida virar com base na cor do piso.', grid: ['S....', '.....', '.bbbb', '....b', '....G'] },
      { id: 't3d9', nome: 'E / OU', bncc: 'EF15CO03', par: 8, palette: _P3, poderes: ['toque', 'cor'], objetivo: 'Use "e" e "ou" para escolher quando virar até a bandeira.', dica: 'Junte duas condições com os operadores.', grid: ['S....', '.....', '..#..', '.....', '....G'] },
      { id: 't3d10', nome: 'Tesouro', bncc: 'EF06CO02', par: 9, palette: _P3, poderes: ['ultrassonico', 'toque'], objetivo: 'Entre pelo único acesso até a bandeira cercada.', dica: 'Use os sensores para encontrar a entrada.', grid: ['S....', '.###.', '.#G#.', '.#.#.', '.....'] },
    ] },
    { id: 't4', nome: 'Robótica & Poderes', cor: '#e8843a', icon: '🤖', bncc: ['EF02CO03', 'EF09CO03'], resumo: 'Desbloqueie poderes: temperatura, umidade, luz, cor, garra, LED e buzzer.', poderesNovos: ['temperatura', 'umidade', 'luz', 'led', 'garra', 'buzzer'], desafios: [
      { id: 't4d1', nome: 'Zona quente', bncc: 'EF02CO03', par: 6, palette: _P4, poderes: ['temperatura', 'led'], objetivo: 'Atravesse evitando a zona quente (🌡️) e acenda o LED ao chegar.', dica: 'Use "se temperatura > 35" para desviar.', grid: ['S..TT..', '......T', '..TT..G', '......T', '...TT..'] },
      { id: 't4d2', nome: 'Caçada', bncc: 'EF09CO03', par: 8, palette: _P4, poderes: ['garra'], objetivo: 'Pegue o item ⭐ com a garra e leve-o até a bandeira.', dica: 'Passe sobre o item e use "garra: pegar".', grid: ['S......', '..###..', '..#*#..', '..#.#..', '....G..'] },
      { id: 't4d3', nome: 'Sala escura', bncc: 'EF09CO03', par: 7, palette: _P4, poderes: ['luz', 'led', 'buzzer'], objetivo: 'No escuro (💡 baixa) acenda o LED e apite ao chegar.', dica: 'Use "se luminosidade < 30" para acender o LED.', grid: ['S.NNN..', '..N.N..', '..N.NNG', '..N....', '..NNNN.'] },
      { id: 't4d4', nome: 'Estufa', bncc: 'EF02CO03', par: 9, palette: _P4, poderes: ['umidade', 'temperatura', 'led'], objetivo: 'Atravesse a estufa desviando das poças (💧) até a bandeira.', dica: 'Use "se umidade > 70" para desviar.', grid: ['S..~~..', '......~', '..~~..G', '~.....~', '..~~...'] },
      { id: 't4d5', nome: 'Deserto', bncc: 'EF02CO03', par: 7, palette: _P4, poderes: ['temperatura', 'buzzer'], objetivo: 'Cruze o deserto quente e apite ao alcançar a bandeira.', dica: 'Monitore a temperatura enquanto anda.', grid: ['S.TT..', '...T..', '..TT.G', '......', '..TT..'] },
      { id: 't4d6', nome: 'Poças', bncc: 'EF09CO03', par: 7, palette: _P4, poderes: ['umidade', 'led'], objetivo: 'Chegue seco à bandeira evitando as poças.', dica: 'Acenda o LED azul quando passar perto da água.', grid: ['S..~..', '..~...', '...~.G', '.~....', '......'] },
      { id: 't4d7', nome: 'Floresta', bncc: 'EF09CO03', par: 7, palette: _P4, poderes: ['cor', 'led'], objetivo: 'Siga as folhas verdes 🌿 e acenda o LED verde no fim.', dica: 'Use o sensor de cor para seguir o verde.', grid: ['gggg..', '...g..', '...ggG', '......', 'S.....'] },
      { id: 't4d8', nome: 'Cofre', bncc: 'EF09CO03', par: 9, palette: _P4, poderes: ['garra', 'buzzer'], objetivo: 'Pegue o item ⭐ e leve-o até o cofre (bandeira), apitando ao chegar.', dica: 'Planeje o caminho até o item e depois até a 🚩.', grid: ['S..*..', '..###.', '..#.#.', '..#.#.', '...G..'] },
      { id: 't4d9', nome: 'Caverna', bncc: 'EF02CO03', par: 8, palette: _P4, poderes: ['luz', 'led'], objetivo: 'Acenda o LED para iluminar a caverna escura e chegue à bandeira.', dica: 'Use o sensor de luz para decidir quando acender.', grid: ['S....', '..NN.', '..NNG', '..NN.', '.....'] },
      { id: 't4d10', nome: 'Laboratório', bncc: 'EF09CO03', par: 10, palette: _P4, poderes: ['umidade', 'temperatura', 'led', 'buzzer'], objetivo: 'Desafio final: cruze o laboratório com água e calor, acenda o LED e apite na bandeira.', dica: 'Combine vários sensores e atuadores.', grid: ['S~T~.', '.~T~.', '.~T~G', '.~T~.', '.....'] },
    ] },
  ];

const transversais = [];

  /* ---------- Mundo Digital — desafios resolvidos com BLOCOS (grade) ----------
     Reaproveita grades já validadas como solucionáveis, com temas de hardware,
     entrada/saída, dados e redes. Palettes: _M* */
  const _MA = ['evt_bandeira', 'mov_frente', 'mov_dir', 'mov_esq'];
  const _MB = _MA.concat('ctl_repita');
  const _MC = _MB.concat('ctl_se', 'ctl_sempre', 'op_nao', 'op_e', 'op_ou', 'pwr_toque', 'pwr_ultra', 'pwr_cor_e');
  const mundoTrilhas = [
    { id: 'md1', nome: 'Por dentro da máquina', cor: '#2fa39c', icon: '🖥️', topico: 'Hardware', bncc: ['EF02CO03', 'EF15CO02'],
      resumo: 'Programe o Bit em blocos para percorrer o interior do computador.',
      desafios: [
        { id: 'md1d1', tema: 'hardware', nome: 'Até a CPU', bncc: 'EF02CO03', par: 4, palette: _MA, objetivo: 'Programe o Bit com blocos para levar o sinal até a CPU (bandeira).', dica: 'Conte as casas e use "andar para frente".', grid: ['.....', '.....', 'S...G', '.....'] },
        { id: 'md1d2', tema: 'hardware', nome: 'Placa-mãe', bncc: 'EF15CO02', par: 8, palette: _MA, objetivo: 'Atravesse a placa-mãe até a bandeira.', dica: 'Combine andar e virar.', grid: ['S....', '.....', '.....', '....G'] },
        { id: 'md1d3', tema: 'hardware', nome: 'Circuito', bncc: 'EF15CO02', par: 8, palette: _MA, objetivo: 'Siga as trilhas do circuito desviando das paredes.', dica: 'Ande, vire, ande...', grid: ['S..##', '##.##', '##..G'] },
        { id: 'md1d4', tema: 'hardware', nome: 'Cooler', bncc: 'EF15CO02', par: 11, palette: _MA, objetivo: 'Contorne o cooler até a bandeira.', dica: 'Desça, atravesse e suba.', grid: ['S.#..', '..#..', '..#.G', '.....'] },
        { id: 'md1d5', tema: 'hardware', nome: 'Memória', bncc: 'EF02CO03', par: 10, palette: _MA, objetivo: 'Chegue ao módulo de memória no canto.', dica: 'Pense no caminho mais curto.', grid: ['S....', '.....', '.....', '.....', '....G'] },
      ] },
    { id: 'md2', nome: 'Entra e Sai', cor: '#e8843a', icon: '🎮', topico: 'Entrada e saída', bncc: ['EF06CO02', 'EF05CO04'],
      resumo: 'Use blocos (e laços) para guiar a informação que entra e sai.',
      desafios: [
        { id: 'md2d1', tema: 'io', nome: 'Fila de dados', bncc: 'EF05CO04', par: 2, palette: _MB, objetivo: 'Leve o dado até a saída usando um bloco "repita".', dica: 'Repita "andar" várias vezes.', grid: ['.........', 'S.......G', '.........'] },
        { id: 'md2d2', tema: 'io', nome: 'Teclado', bncc: 'EF06CO02', par: 8, palette: _MA, objetivo: 'Leve o toque do teclado até o processador.', dica: 'Ande e vire na hora certa.', grid: ['S....', '.....', '.....', '....G'] },
        { id: 'md2d3', tema: 'io', nome: 'Impressora', bncc: 'EF05CO04', par: 5, palette: _MB, objetivo: 'Envie o desenho à impressora repetindo o padrão.', dica: 'Procure o padrão que se repete.', grid: ['S....', '.....', '.....', '.....', '....G'] },
        { id: 'md2d4', tema: 'io', nome: 'Microfone', bncc: 'EF06CO02', par: 4, palette: _MA, objetivo: 'Leve o som captado até a placa de áudio.', dica: 'Andar para frente.', grid: ['.....', '.....', 'S...G', '.....'] },
        { id: 'md2d5', tema: 'io', nome: 'Monitor', bncc: 'EF06CO02', par: 11, palette: _MA, objetivo: 'Leve a imagem até o monitor, contornando o obstáculo.', dica: 'Contorne a parede.', grid: ['S.#..', '..#..', '..#.G', '.....'] },
      ] },
    { id: 'md3', nome: 'A língua das máquinas', cor: '#8b5cf6', icon: '🔢', topico: 'Representação de dados', bncc: ['EF05CO04', 'EF15CO02'],
      resumo: 'Use laços de blocos para desenhar e percorrer grades de pixels.',
      desafios: [
        { id: 'md3d1', tema: 'dados', nome: 'Bits', bncc: 'EF05CO04', par: 2, palette: _MB, objetivo: 'Percorra a fileira de bits usando um laço.', dica: 'Repita "andar".', grid: ['.........', 'S.......G', '.........'] },
        { id: 'md3d2', tema: 'dados', nome: 'Pixels', bncc: 'EF05CO04', par: 5, palette: _MB, objetivo: 'Pinte a linha de pixels repetindo o caminho.', dica: 'Use repita para a escada.', grid: ['S....', '.....', '.....', '.....', '....G'] },
        { id: 'md3d3', tema: 'dados', nome: 'Grade', bncc: 'EF15CO02', par: 8, palette: _MB, objetivo: 'Atravesse a grade de pixels até o fim.', dica: 'Andar e virar.', grid: ['S....', '.....', '.....', '....G'] },
        { id: 'md3d4', tema: 'dados', nome: 'Linha longa', bncc: 'EF05CO04', par: 2, palette: _MB, objetivo: 'Preencha a linha inteira com um laço só.', dica: 'Conte e repita.', grid: ['S..........', '...........', '..........G'] },
        { id: 'md3d5', tema: 'dados', nome: 'Padrão', bncc: 'EF15CO02', par: 8, palette: _MB, objetivo: 'Repita o padrão pelo circuito de dados.', dica: 'Ache o padrão.', grid: ['S..##', '##.##', '##..G'] },
      ] },
    { id: 'md4', nome: 'Todos conectados', cor: '#3a86d9', icon: '🌐', topico: 'Redes e internet', bncc: ['EF15CO02', 'EF06CO02'],
      resumo: 'Programe o roteamento do pacote de dados com sensores e decisões.',
      desafios: [
        { id: 'md4d1', tema: 'rede', nome: 'Pacote', bncc: 'EF06CO02', par: 5, palette: _MC, poderes: ['toque', 'ultrassonico'], objetivo: 'Use "sempre" + "se encostou em algo" para o pacote parar na parede e virar até o servidor.', dica: 'O sensor de toque fica verdadeiro com parede à frente.', grid: ['.......', '.......', 'S....#G', '.....#.', '.......'] },
        { id: 'md4d2', tema: 'rede', nome: 'Rota azul', bncc: 'EF15CO02', par: 6, palette: _MC, poderes: ['cor'], objetivo: 'Siga o cabo azul até o servidor.', dica: 'Use "se a cor do piso é azul?".', grid: ['bbbb...', '...b...', '...bbbG', '.......', 'S......'] },
        { id: 'md4d3', tema: 'rede', nome: 'Roteador', bncc: 'EF06CO02', par: 7, palette: _MC, poderes: ['toque'], objetivo: 'Passe pelo único vão do firewall até o servidor.', dica: 'Encontre a abertura.', grid: ['S....', '.....', '##.##', '.....', '....G'] },
        { id: 'md4d4', tema: 'rede', nome: 'Sinal', bncc: 'EF06CO02', par: 5, palette: _MC, poderes: ['toque', 'ultrassonico'], objetivo: 'Leve o sinal até a antena parando antes da parede.', dica: 'Use o sensor de toque.', grid: ['.......', '.......', 'S....#G', '.....#.', '.......'] },
        { id: 'md4d5', tema: 'rede', nome: 'Rede', bncc: 'EF15CO02', par: 6, palette: _MC, poderes: ['cor'], objetivo: 'Conecte os nós seguindo o caminho azul.', dica: 'Siga a cor azul.', grid: ['bbbb...', '...b...', '...bbbG', '.......', 'S......'] },
      ] },
  ];

  /* ---------- Cultura Digital — apenas interface (sem jogos ainda) ---------- */
  const culturaTrilhas = [
    { id: 'cd1', nome: 'Segurança & Privacidade', cor: '#8b5cf6', icon: '🔒', topico: 'Uso seguro', bncc: ['Cultura Digital'],
      resumo: 'Senhas fortes, dados pessoais e links seguros.',
      desafios: [{ nome: 'Senha forte' }, { nome: 'Dados pessoais' }, { nome: 'Link seguro' }, { nome: 'Golpes online' }, { nome: 'Proteja-se' }] },
    { id: 'cd2', nome: 'Cidadania Digital', cor: '#d2477e', icon: '🤝', topico: 'Convivência', bncc: ['Cultura Digital'],
      resumo: 'Respeito, empatia e boa convivência na internet.',
      desafios: [{ nome: 'Respeito online' }, { nome: 'Cyberbullying' }, { nome: 'Direitos e deveres' }, { nome: 'Pegada digital' }, { nome: 'Boa conduta' }] },
    { id: 'cd3', nome: 'Pensamento Crítico', cor: '#2fa39c', icon: '🔎', topico: 'Informação', bncc: ['Cultura Digital'],
      resumo: 'Identificar fake news e checar as fontes.',
      desafios: [{ nome: 'Fato ou boato?' }, { nome: 'Cheque a fonte' }, { nome: 'Detetive de notícias' }, { nome: 'Publicidade' }, { nome: 'Compartilhar com cuidado' }] },
  ];

  /* ---------- Transversal — matérias do Ensino Fundamental (apenas interface) ---------- */
  const transversalTrilhas = [
    { id: 'tx1', nome: 'Matemática', cor: '#3a86d9', icon: '🔢', topico: 'Matemática', resumo: 'Sequências, padrões e lógica com a computação.',
      desafios: [{ nome: 'Sequências' }, { nome: 'Padrões' }, { nome: 'Coordenadas' }, { nome: 'Lógica' }, { nome: 'Gráficos' }] },
    { id: 'tx2', nome: 'Língua Portuguesa', cor: '#e8843a', icon: '📖', topico: 'Português', resumo: 'Ordem das ideias, sílabas e narrativas.',
      desafios: [{ nome: 'Ordem das ideias' }, { nome: 'Sílabas' }, { nome: 'Narrativa' }, { nome: 'Vocabulário' }, { nome: 'Revisão' }] },
    { id: 'tx3', nome: 'Ciências', cor: '#2f9e7e', icon: '🔬', topico: 'Ciências', resumo: 'Classificar, observar ciclos e investigar dados.',
      desafios: [{ nome: 'Classificar' }, { nome: 'Ciclos' }, { nome: 'Experimentos' }, { nome: 'Meio ambiente' }, { nome: 'Dados' }] },
    { id: 'tx4', nome: 'História', cor: '#c08a3e', icon: '🏛️', topico: 'História', resumo: 'Linha do tempo, fontes e causa e efeito.',
      desafios: [{ nome: 'Linha do tempo' }, { nome: 'Fontes' }, { nome: 'Causa e efeito' }, { nome: 'Civilizações' }, { nome: 'Pesquisa' }] },
    { id: 'tx5', nome: 'Geografia', cor: '#2fa39c', icon: '🗺️', topico: 'Geografia', resumo: 'Mapas, coordenadas e rotas.',
      desafios: [{ nome: 'Mapas' }, { nome: 'Coordenadas' }, { nome: 'Clima' }, { nome: 'Cidades' }, { nome: 'Rotas' }] },
    { id: 'tx6', nome: 'Arte', cor: '#d2477e', icon: '🎨', topico: 'Arte', resumo: 'Pixel art, cores, padrões e animação.',
      desafios: [{ nome: 'Pixel art' }, { nome: 'Cores' }, { nome: 'Padrões' }, { nome: 'Animação' }, { nome: 'Música' }] },
    { id: 'tx7', nome: 'Educação Física', cor: '#ef6f5c', icon: '🤸', topico: 'Ed. Física', resumo: 'Coreografias, regras e trajetos como algoritmos.',
      desafios: [{ nome: 'Coreografia' }, { nome: 'Passos' }, { nome: 'Regras do jogo' }, { nome: 'Trajetos' }, { nome: 'Ritmo' }] },
    { id: 'tx8', nome: 'Língua Inglesa', cor: '#8b5cf6', icon: '🌎', topico: 'Inglês', resumo: 'Palavras e comandos em inglês com blocos.',
      desafios: [{ nome: 'Words' }, { nome: 'Commands' }, { nome: 'Sequences' }, { nome: 'Vocabulary' }, { nome: 'Quiz' }] },
  ];

  /* ---------- índice unificado + cadeia de desbloqueio (prevId) ---------- */
  const challengeIndex = {};
  // núcleo: uma cadeia sequencial entre todas as trilhas de PC
  let prevCore = null;
  trilhas.forEach((tr, ti) => tr.desafios.forEach((d, di) => {
    challengeIndex[d.id] = { tipo: 'core', grupo: tr.id, grupoNome: tr.nome, cor: tr.cor, ti, di, prevId: prevCore };
    d.trilha = tr.id; prevCore = d.id;
  }));
  // transversais: cada matéria é uma cadeia independente, 1º desafio aberto
  transversais.forEach((tr, ti) => { let prev = null; tr.desafios.forEach((d, di) => {
    challengeIndex[d.id] = { tipo: 'transversal', grupo: tr.id, grupoNome: tr.nome, cor: tr.cor, ti, di, prevId: prev };
    d.trilha = tr.id; prev = d.id;
  }); });

  const allGroups = trilhas.concat(transversais).concat(mundoTrilhas);
  // Mundo Digital: cada trilha é uma cadeia independente (1º desafio aberto)
  mundoTrilhas.forEach((tr, ti) => { let prev = null; tr.desafios.forEach((d, di) => {
    challengeIndex[d.id] = { tipo: 'mundo', grupo: tr.id, grupoNome: tr.nome, cor: tr.cor, ti: 4 + ti, di, prevId: prev };
    d.trilha = tr.id; prev = d.id;
  }); });

  function getGroup(id) { return allGroups.find(g => g.id === id); }
  function getChallenge(cid) { for (const g of allGroups) { const d = g.desafios.find(x => x.id === cid); if (d) return { grupo: g, d }; } return null; }

  function parseGrid(rows) {
    const cells = rows.map(r => r.split(''));
    let start = [0, 0], goal = [0, 0], items = [];
    cells.forEach((row, r) => row.forEach((ch, c) => {
      if (ch === 'S') start = [c, r];
      if (ch === 'G') goal = [c, r];
      if (ch === '*') items.push([c, r]);
    }));
    return { cols: cells[0].length, rows: cells.length, cells, start, goal, items };
  }

  window.MBData = { eixos, habilidades, powers, powerById, trilhas, transversais, transversalTrilhas, mundoTrilhas, culturaTrilhas, allGroups, challengeIndex, getGroup, getChallenge, parseGrid, BASIC, LOOPS, COND };
})();
