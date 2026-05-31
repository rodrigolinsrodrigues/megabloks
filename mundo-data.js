/* ===========================================================
   MegaBloks — Mundo Digital (eixo BNCC)
   Trilhas de PUZZLES interativos com o Bit (sem quiz!).
   tipos: 'montar' | 'classificar' | 'parear' | 'ordenar'
        | 'pixel' | 'interruptores'
   window.MBMundo
   =========================================================== */
(function () {
  const trilhas = [
    {
      id: 'md1', nome: 'Por dentro da máquina', cor: '#2fa39c', icon: '🖥️',
      topico: 'Hardware', resumo: 'Monte o computador e descubra para que serve cada peça.',
      jogos: [
        { id: 'md1g1', nome: 'Montar PC', tipo: 'montar', topico: 'Hardware',
          intro: { fala: 'Meu computador desmontou todo! Encaixa cada peça no lugar certo pra mim? 🔧', eyes: 'normal' },
          instrucao: 'Toque numa peça e depois no encaixe certo.',
          slots: [{ id: 'cerebro', nome: 'O cérebro' }, { id: 'tela', nome: 'A tela' }, { id: 'digitar', nome: 'Para digitar' }, { id: 'apontar', nome: 'Para apontar' }],
          pecas: [{ t: '🧠 Processador', slot: 'cerebro' }, { t: '🖥️ Monitor', slot: 'tela' }, { t: '⌨️ Teclado', slot: 'digitar' }, { t: '🖱️ Mouse', slot: 'apontar' }],
          ok: 'Montou tudo! Agora sim meu computador liga! ⚡🤖' },
        { id: 'md1g2', nome: 'Hardware?', tipo: 'classificar', topico: 'Hardware x Software',
          intro: { fala: 'Tem coisa que eu pego com a mão e tem coisa que é só programa. Separa pra mim?' },
          instrucao: 'Dá pra pegar com a mão (hardware) ou é um programa (software)?',
          baldes: [{ id: 'hw', nome: 'Hardware', emoji: '✋' }, { id: 'sw', nome: 'Software', emoji: '💿' }],
          itens: [{ t: '⌨️ Teclado', balde: 'hw' }, { t: '🎮 Jogo', balde: 'sw' }, { t: '🖱️ Mouse', balde: 'hw' }, { t: '🎨 App de desenho', balde: 'sw' }, { t: '🖨️ Impressora', balde: 'hw' }, { t: '🌐 Navegador', balde: 'sw' }],
          ok: 'Mandou bem! Hardware eu toco, software eu executo! 🙌' },
        { id: 'md1g3', nome: 'Funções', tipo: 'parear', topico: 'Função das peças',
          intro: { fala: 'Liga cada peça com o que ela faz!' },
          instrucao: 'Toque numa peça e depois na sua função.',
          pares: [{ a: '⌨️ Teclado', b: 'Digitar letras' }, { a: '🖱️ Mouse', b: 'Apontar e clicar' }, { a: '🖥️ Monitor', b: 'Mostrar imagens' }, { a: '🔊 Caixa de som', b: 'Tocar sons' }],
          ok: 'Perfeito! Agora cada peça sabe o seu papel! 🎯' },
        { id: 'md1g4', nome: 'Ligar PC', tipo: 'ordenar', topico: 'Sequência',
          intro: { fala: 'Vou ligar o computador! Mas… qual é a ordem certa mesmo? Me ajuda!' },
          instrucao: 'Toque nos passos na ordem certa, do primeiro ao último.',
          itens: ['🔌 Conectar na tomada', '⏻ Apertar o botão de ligar', '💡 As luzes acendem', '🖥️ A área de trabalho aparece'],
          ok: 'Boooa! Computador ligado e pronto pra usar! 🖥️✨' },
        { id: 'md1g5', nome: 'Gabinete', tipo: 'classificar', topico: 'Gabinete',
          intro: { fala: 'Algumas peças ficam ESCONDIDAS dentro do gabinete e outras a gente vê de fora. Separa?' },
          instrucao: 'Essa peça fica DENTRO do gabinete ou FORA dele?',
          baldes: [{ id: 'in', nome: 'Dentro', emoji: '📦' }, { id: 'out', nome: 'Fora', emoji: '👀' }],
          itens: [{ t: '🧠 Processador', balde: 'in' }, { t: '🖥️ Monitor', balde: 'out' }, { t: '💾 Memória', balde: 'in' }, { t: '⌨️ Teclado', balde: 'out' }, { t: '🔋 Fonte de energia', balde: 'in' }, { t: '🖱️ Mouse', balde: 'out' }],
          ok: 'Show! Já sabe o que fica escondido lá dentro! 🔍' },
      ]
    },
    {
      id: 'md2', nome: 'Entra e Sai', cor: '#e8843a', icon: '🎮',
      topico: 'Entrada e saída', resumo: 'Descubra como a informação entra e sai do computador.',
      jogos: [
        { id: 'md2g1', nome: 'Entra/sai', tipo: 'classificar', topico: 'Dispositivos E/S',
          intro: { fala: 'Algumas peças mandam informação PRA DENTRO e outras mostram PRA FORA. Vamos separar!' },
          instrucao: 'É ENTRADA (manda info pro computador) ou SAÍDA (mostra info pra você)?',
          baldes: [{ id: 'in', nome: 'Entrada', emoji: '⬇️' }, { id: 'out', nome: 'Saída', emoji: '⬆️' }],
          itens: [{ t: '🎤 Microfone', balde: 'in' }, { t: '🖥️ Monitor', balde: 'out' }, { t: '⌨️ Teclado', balde: 'in' }, { t: '🖨️ Impressora', balde: 'out' }, { t: '📷 Câmera', balde: 'in' }, { t: '🔊 Alto-falante', balde: 'out' }],
          ok: 'Show! Entrada manda pra dentro, saída mostra pra fora! 🔁' },
        { id: 'md2g2', nome: 'Qual peça?', tipo: 'parear', topico: 'Uso dos dispositivos',
          intro: { fala: 'Pra cada coisa que eu quero fazer, preciso da peça certa. Liga pra mim!' },
          instrucao: 'Toque na ação e depois no dispositivo certo.',
          pares: [{ a: 'Ouvir música', b: '🔊 Alto-falante' }, { a: 'Falar com o PC', b: '🎤 Microfone' }, { a: 'Tirar foto', b: '📷 Câmera' }, { a: 'Ver o jogo', b: '🖥️ Monitor' }],
          ok: 'Isso! Cada tarefa com a peça certinha! 👏' },
        { id: 'md2g3', nome: 'Imprimir', tipo: 'ordenar', topico: 'Sequência E/S',
          intro: { fala: 'Fiz um desenho lindo e quero imprimir! Coloca os passos na ordem certa?' },
          instrucao: 'Toque nos passos na ordem certa, do primeiro ao último.',
          itens: ['🎨 Desenhar na tela', '🖱️ Clicar em "Imprimir"', '🖨️ A impressora recebe o pedido', '📄 O papel sai pronto'],
          ok: 'Perfeito! Da tela pro papel, na ordem certinha! 📄✨' },
        { id: 'md2g4', nome: 'A mesa', tipo: 'montar', topico: 'Periféricos',
          intro: { fala: 'Quero montar minha mesa de trabalho! Coloca cada coisa no lugar certo. 🪑' },
          instrucao: 'Toque num aparelho e depois no encaixe certo.',
          slots: [{ id: 'ver', nome: 'Para ver' }, { id: 'ouvir', nome: 'Para ouvir' }, { id: 'digitar', nome: 'Para digitar' }, { id: 'falar', nome: 'Para falar' }],
          pecas: [{ t: '🖥️ Monitor', slot: 'ver' }, { t: '🎧 Fone', slot: 'ouvir' }, { t: '⌨️ Teclado', slot: 'digitar' }, { t: '🎤 Microfone', slot: 'falar' }],
          ok: 'Que mesa irada! Agora é só trabalhar e jogar! 🎮' },
        { id: 'md2g5', nome: 'Foto', tipo: 'ordenar', topico: 'Sequência E/S',
          intro: { fala: 'Quero tirar uma selfie robótica! Qual a ordem certa? 📸' },
          instrucao: 'Coloque os passos na ordem certa.',
          itens: ['📷 Apontar a câmera', '😄 Sorrir!', '🖱️ Clicar no botão', '🖥️ Ver a foto na tela'],
          ok: 'Diga xis! Ficou linda essa foto! 📸✨' },
      ]
    },
    {
      id: 'md3', nome: 'A língua das máquinas', cor: '#8b5cf6', icon: '🔢',
      topico: 'Representação de dados', resumo: 'Brinque com bits, luzes e pixels como o computador faz.',
      jogos: [
        { id: 'md3g1', nome: 'Bits', tipo: 'interruptores', topico: 'Binário (0 e 1)',
          intro: { fala: 'Por dentro eu só uso 0 e 1: luz apagada ou acesa! Deixa as minhas luzes IGUAIS ao alvo. 💡' },
          instrucao: 'Toque nos interruptores para acender (1) ou apagar (0) e copiar o alvo.',
          alvo: [1, 0, 1, 1, 0], ok: 'Isso! Você falou a minha língua: 0 e 1! 🤖💛' },
        { id: 'md3g2', nome: 'Pinte o pixel', tipo: 'pixel', topico: 'Imagem = pixels',
          intro: { fala: 'As imagens são feitas de quadradinhos chamados PIXELS! Copia o meu desenho? 🎨' },
          instrucao: 'Toque nos quadradinhos para deixar a sua grade IGUAL ao alvo.',
          alvo: [[0, 1, 1, 0], [1, 1, 1, 1], [1, 0, 0, 1], [1, 0, 0, 1]],
          ok: 'Uau! Você desenhou pintando pixels, igual o computador faz! 🖌️' },
        { id: 'md3g3', nome: 'Carinha', tipo: 'pixel', topico: 'Pixels',
          intro: { fala: 'Bora desenhar uma carinha sorrindo, pixel por pixel! 😀' },
          instrucao: 'Pinte a grade igual ao alvo.',
          alvo: [[0, 1, 0, 1, 0], [0, 1, 0, 1, 0], [0, 0, 0, 0, 0], [1, 0, 0, 0, 1], [0, 1, 1, 1, 0]],
          ok: 'Hahaha que fofa! Você desenhou com pixels! 😄' },
        { id: 'md3g4', nome: 'Foto e nº', tipo: 'ordenar', topico: 'Dados',
          intro: { fala: 'Sabia que toda foto vira números aqui dentro? Põe na ordem como isso acontece!' },
          instrucao: 'Coloque os passos na ordem certa.',
          itens: ['📷 Tiro a foto', '🔲 A foto vira uma grade de pixels', '🔢 Cada pixel vira um número', '💾 Os números são guardados'],
          ok: 'Exato! Foto = grade de pixels = números! 🤯' },
        { id: 'md3g5', nome: 'Coração', tipo: 'pixel', topico: 'Pixels',
          intro: { fala: 'Último desafio dos pixels: faz um coração pra mim? ❤️' },
          instrucao: 'Pinte a grade igual ao alvo para revelar o desenho.',
          alvo: [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]],
          ok: 'Awnnn que lindo! O Bit te ama 3000! ❤️🤖' },
      ]
    },
    {
      id: 'md4', nome: 'Todos conectados', cor: '#3a86d9', icon: '🌐',
      topico: 'Redes e internet', resumo: 'Veja como as mensagens viajam pela internet até seus amigos.',
      jogos: [
        { id: 'md4g1', nome: 'Mensagem', tipo: 'ordenar', topico: 'Como a internet funciona',
          intro: { fala: 'Mandei "oi" pra minha amiga robô do outro lado do mundo! Coloca a viagem da mensagem em ordem?' },
          instrucao: 'Toque nos passos na ordem em que a mensagem viaja.',
          itens: ['✍️ O Bit escreve "oi"', '📦 A mensagem vira pacotinhos', '📡 Vai pelo roteador', '🌐 Viaja pela internet', '🤖 Chega na amiga'],
          ok: 'Uau! A sua mensagem viaja super rápido pelo mundo! 🌎💨' },
        { id: 'md4g2', nome: 'Símbolos', tipo: 'parear', topico: 'Símbolos da rede',
          intro: { fala: 'Liga cada ícone da internet com o que ele significa!' },
          instrucao: 'Toque num ícone e depois no seu significado.',
          pares: [{ a: '📶 Wi-Fi', b: 'Conexão sem fio' }, { a: '📡 Roteador', b: 'Espalha a internet' }, { a: '🔒 Cadeado', b: 'Site seguro' }, { a: '🌐 Globo', b: 'A web / internet' }],
          ok: 'Perfeito! Agora você lê os símbolos da internet! 🧠' },
        { id: 'md4g3', nome: 'Internet?', tipo: 'classificar', topico: 'Uso de redes',
          intro: { fala: 'Tem coisa que só funciona com internet e tem coisa que funciona sem. Separa pra mim?' },
          instrucao: 'Essa atividade PRECISA de internet ou funciona SEM internet?',
          baldes: [{ id: 'com', nome: 'Precisa', emoji: '🌐' }, { id: 'sem', nome: 'Não precisa', emoji: '✈️' }],
          itens: [{ t: '📹 Chamada de vídeo', balde: 'com' }, { t: '🧮 Calculadora', balde: 'sem' }, { t: '🔎 Pesquisar um site', balde: 'com' }, { t: '🎨 Desenhar offline', balde: 'sem' }, { t: '📧 Mandar e-mail', balde: 'com' }, { t: '⏰ Ver as horas', balde: 'sem' }],
          ok: 'Boa! Já sabe quando precisa de internet! 👍' },
        { id: 'md4g4', nome: 'Caminho', tipo: 'montar', topico: 'Caminho da internet',
          intro: { fala: 'Pra minha mensagem chegar na amiga, ela passa por uns lugares. Encaixa cada um no posto certo!' },
          instrucao: 'Toque numa peça e depois no posto certo do caminho.',
          slots: [{ id: 'p1', nome: '1º — sai daqui' }, { id: 'p2', nome: '2º — espalha o sinal' }, { id: 'p3', nome: '3º — a grande rede' }, { id: 'p4', nome: '4º — chega aqui' }],
          pecas: [{ t: '🤖 Bit', slot: 'p1' }, { t: '📡 Roteador', slot: 'p2' }, { t: '🌐 Internet', slot: 'p3' }, { t: '👧 Amiga', slot: 'p4' }],
          ok: 'Caminho montado! É por aí que a mensagem viaja! 🛣️' },
        { id: 'md4g5', nome: 'Segurança', tipo: 'classificar', topico: 'Segurança',
          intro: { fala: 'Na internet a gente se diverte, mas com cuidado! Isso eu posso fazer sozinho ou peço ajuda a um adulto?' },
          instrucao: 'Posso fazer sozinho ou é melhor PEDIR AJUDA a um adulto de confiança?',
          baldes: [{ id: 'ok', nome: 'Posso', emoji: '😀' }, { id: 'help', nome: 'Pedir ajuda', emoji: '🧑‍🦰' }],
          itens: [{ t: '🎮 Jogar um jogo educativo', balde: 'ok' }, { t: '💬 Falar com um estranho', balde: 'help' }, { t: '🔑 Compartilhar minha senha', balde: 'help' }, { t: '🎨 Desenhar num app', balde: 'ok' }, { t: '🛒 Comprar algo online', balde: 'help' }, { t: '📺 Ver um vídeo infantil', balde: 'ok' }],
          ok: 'Muito bem! Segurança em primeiro lugar na internet! 🛡️' },
      ]
    },
  ];

  /* ===================== TRANSVERSAL (computação + outras disciplinas) ===================== */
  const transversais = [
    {
      id: 'tx1', nome: 'Matemática + Computação', cor: '#3a86d9', icon: '🔢',
      topico: 'Matemática', resumo: 'Sequências, ordenação e padrões com números.',
      jogos: [
        { id: 'tx1g1', nome: 'Ordem crescente', tipo: 'ordenar', topico: 'Ordenação',
          intro: { fala: 'Computadores adoram colocar coisas em ordem! Me ajuda a ordenar do menor pro maior?' },
          instrucao: 'Toque nos números do MENOR para o MAIOR.',
          itens: ['1', '3', '5', '7', '9'],
          ok: 'Isso é um algoritmo de ordenação! Mandou bem! 🔢' },
        { id: 'tx1g2', nome: 'Par ou ímpar?', tipo: 'classificar', topico: 'Números',
          intro: { fala: 'Vamos separar os números: pares de um lado, ímpares do outro!' },
          instrucao: 'Esse número é PAR ou ÍMPAR?',
          baldes: [{ id: 'par', nome: 'Par', emoji: '🟢' }, { id: 'imp', nome: 'Ímpar', emoji: '🟠' }],
          itens: [{ t: '2', balde: 'par' }, { t: '5', balde: 'imp' }, { t: '8', balde: 'par' }, { t: '3', balde: 'imp' }, { t: '10', balde: 'par' }, { t: '7', balde: 'imp' }],
          ok: 'Boa! Pares e ímpares separadinhos! ➗' },
        { id: 'tx1g3', nome: 'Conte nas luzes', tipo: 'interruptores', topico: 'Contagem',
          intro: { fala: 'Acenda exatamente 3 luzes pra formar o padrão do alvo! 💡' },
          instrucao: 'Acenda os interruptores para copiar o alvo (e conte quantos ficam acesos!).',
          alvo: [1, 0, 1, 0, 1], ok: 'Três luzes acesas! Você contou certinho! ✨' },
        { id: 'tx1g4', nome: 'Conta e resultado', tipo: 'parear', topico: 'Operações',
          intro: { fala: 'Liga cada continha com o resultado certo!' },
          instrucao: 'Toque na conta e depois no resultado.',
          pares: [{ a: '2 + 3', b: '5' }, { a: '4 + 4', b: '8' }, { a: '10 − 6', b: '4' }, { a: '3 × 2', b: '6' }],
          ok: 'Matemática + lógica = você arrasou! 🎯' },
        { id: 'tx1g5', nome: 'Desenho simétrico', tipo: 'pixel', topico: 'Padrões e simetria',
          intro: { fala: 'Computadores reconhecem padrões! Copia esse desenho simétrico, pixel a pixel.' },
          instrucao: 'Pinte a grade igual ao alvo.',
          alvo: [[1, 0, 0, 0, 1], [0, 1, 0, 1, 0], [0, 0, 1, 0, 0], [0, 1, 0, 1, 0], [1, 0, 0, 0, 1]],
          ok: 'Que padrão lindo e simétrico! 🔷' },
      ]
    },
    {
      id: 'tx2', nome: 'Português + Computação', cor: '#e8843a', icon: '📖',
      topico: 'Língua Portuguesa', resumo: 'Sequência de ideias, letras e palavras.',
      jogos: [
        { id: 'tx2g1', nome: 'Monte a frase', tipo: 'ordenar', topico: 'Sequência de ideias',
          intro: { fala: 'As palavras precisam de ordem pra fazer sentido — igual um algoritmo! Monta a frase?' },
          instrucao: 'Toque nas palavras na ordem certa para formar a frase.',
          itens: ['O', 'Bit', 'gosta', 'de', 'aprender'],
          ok: 'Frase perfeita! Ordem certa = sentido certo! 📖' },
        { id: 'tx2g2', nome: 'Vogal ou consoante?', tipo: 'classificar', topico: 'Letras',
          intro: { fala: 'Vamos classificar as letras: vogais de um lado, consoantes do outro!' },
          instrucao: 'Essa letra é VOGAL ou CONSOANTE?',
          baldes: [{ id: 'v', nome: 'Vogal', emoji: '🅰️' }, { id: 'c', nome: 'Consoante', emoji: '🅱️' }],
          itens: [{ t: 'A', balde: 'v' }, { t: 'B', balde: 'c' }, { t: 'E', balde: 'v' }, { t: 'M', balde: 'c' }, { t: 'O', balde: 'v' }, { t: 'T', balde: 'c' }],
          ok: 'Boa! Vogais e consoantes organizadas! 🔤' },
        { id: 'tx2g3', nome: 'Começo, meio e fim', tipo: 'ordenar', topico: 'Narrativa',
          intro: { fala: 'Toda história tem uma ordem, como um programa! Organiza a historinha?' },
          instrucao: 'Coloque a história na ordem: começo, meio e fim.',
          itens: ['🌅 O Bit acordou', '🚀 Viveu uma aventura', '🌙 E foi dormir feliz'],
          ok: 'Começo, meio e fim na ordem certa! 📚' },
        { id: 'tx2g4', nome: 'Palavra e inicial', tipo: 'parear', topico: 'Letras',
          intro: { fala: 'Liga cada palavra com a letra que ela começa!' },
          instrucao: 'Toque na palavra e depois na letra inicial.',
          pares: [{ a: '🍎 Abacaxi', b: 'A' }, { a: '🐱 Gato', b: 'G' }, { a: '🌳 Árvore', b: 'Á' }, { a: '🤖 Bit', b: 'B' }],
          ok: 'Mandou bem nas iniciais! ✏️' },
        { id: 'tx2g5', nome: 'Desenhe a letra A', tipo: 'pixel', topico: 'Letras',
          intro: { fala: 'Letras também são desenhos de pixels! Faz a letra A pra mim?' },
          instrucao: 'Pinte a grade para formar a letra A.',
          alvo: [[0, 1, 1, 0], [1, 0, 0, 1], [1, 1, 1, 1], [1, 0, 0, 1], [1, 0, 0, 1]],
          ok: 'A de Arrasou! Que letra linda! 🅰️' },
      ]
    },
    {
      id: 'tx3', nome: 'Ciências + Computação', cor: '#2f9e7e', icon: '🔬',
      topico: 'Ciências', resumo: 'Classifique, ordene e investigue a natureza.',
      jogos: [
        { id: 'tx3g1', nome: 'Vivo ou não vivo?', tipo: 'classificar', topico: 'Seres vivos',
          intro: { fala: 'Cientistas classificam as coisas! Separa o que é ser vivo do que não é?' },
          instrucao: 'Isso é um SER VIVO ou NÃO VIVO?',
          baldes: [{ id: 'v', nome: 'Ser vivo', emoji: '🌱' }, { id: 'n', nome: 'Não vivo', emoji: '🪨' }],
          itens: [{ t: '🐶 Cachorro', balde: 'v' }, { t: '🪨 Pedra', balde: 'n' }, { t: '🌳 Árvore', balde: 'v' }, { t: '🚗 Carro', balde: 'n' }, { t: '🐝 Abelha', balde: 'v' }, { t: '💧 Água', balde: 'n' }],
          ok: 'Boa classificação, cientista! 🔬' },
        { id: 'tx3g2', nome: 'O ciclo da água', tipo: 'ordenar', topico: 'Ciclos da natureza',
          intro: { fala: 'A água faz uma viagem em ciclo, como um laço de programação! Põe na ordem?' },
          instrucao: 'Coloque o ciclo da água na ordem certa.',
          itens: ['☀️ O sol esquenta a água', '☁️ A água vira nuvem', '🌧️ Cai como chuva', '🏞️ Volta para o rio'],
          ok: 'Isso é um ciclo — repete sem parar, igual um laço! 🔁💧' },
        { id: 'tx3g3', nome: 'Cada animal, seu lar', tipo: 'parear', topico: 'Habitats',
          intro: { fala: 'Liga cada animal com o lugar onde ele vive!' },
          instrucao: 'Toque no animal e depois no seu lar.',
          pares: [{ a: '🐟 Peixe', b: '🌊 Mar' }, { a: '🐦 Pássaro', b: '🌳 Árvore' }, { a: '🐝 Abelha', b: '🌸 Flor' }, { a: '🐻 Urso', b: '🏔️ Floresta' }],
          ok: 'Cada um no seu cantinho! 🏡' },
        { id: 'tx3g4', nome: 'Coleta seletiva', tipo: 'classificar', topico: 'Meio ambiente',
          intro: { fala: 'Vamos cuidar do planeta! Isso dá pra reciclar ou é lixo comum?' },
          instrucao: 'Esse material é RECICLÁVEL ou LIXO comum?',
          baldes: [{ id: 'rec', nome: 'Recicla', emoji: '♻️' }, { id: 'lixo', nome: 'Lixo comum', emoji: '🗑️' }],
          itens: [{ t: '📰 Papel', balde: 'rec' }, { t: '🍌 Casca de banana', balde: 'lixo' }, { t: '🥤 Lata', balde: 'rec' }, { t: '🍕 Resto de comida', balde: 'lixo' }, { t: '🍾 Garrafa', balde: 'rec' }],
          ok: 'Planeta agradece! ♻️🌍' },
        { id: 'tx3g5', nome: 'Desenhe o sol', tipo: 'pixel', topico: 'Natureza',
          intro: { fala: 'O sol dá energia pra natureza toda! Desenha ele em pixels?' },
          instrucao: 'Pinte a grade para formar o sol.',
          alvo: [[1, 0, 1, 0, 1], [0, 1, 1, 1, 0], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [1, 0, 1, 0, 1]],
          ok: 'Que sol brilhante! ☀️ Boa, cientista!' },
      ]
    },
  ];

  const allTrilhas = trilhas.concat(transversais);

  // índice + cadeia de desbloqueio (1º jogo de cada trilha aberto)
  const index = {};
  allTrilhas.forEach(tr => { let prev = null; tr.jogos.forEach((g, gi) => { index[g.id] = { trailRef: tr, gi, trilha: tr.id, cor: tr.cor, trilhaNome: tr.nome, prevId: prev }; g.trilha = tr.id; prev = g.id; }); });

  function getGame(id) { for (const tr of allTrilhas) { const g = tr.jogos.find(x => x.id === id); if (g) return { tr, g }; } return null; }
  function nextGame(id) { const ix = index[id]; if (!ix) return null; return ix.trailRef.jogos[ix.gi + 1] || null; }
  function unlocked(id) { const ix = index[id]; if (!ix) return true; return !ix.prevId || !!(window.MBProg && MBProg.get(ix.prevId)); }
  function trailProgress(trilhaId) {
    const tr = allTrilhas.find(t => t.id === trilhaId);
    const done = tr.jogos.filter(g => window.MBProg && MBProg.get(g.id)).length;
    const stars = tr.jogos.reduce((s, g) => s + ((window.MBProg && MBProg.get(g.id) || {}).stars || 0), 0);
    return { done, total: tr.jogos.length, stars, pct: Math.round(done / tr.jogos.length * 100) };
  }

  window.MBMundo = { trilhas, transversais, allTrilhas, index, getGame, nextGame, unlocked, trailProgress };
})();
