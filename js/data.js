/* ==========================================================================
   CAIO MOTTA STUDIO — Editorial Portfolio Structured Data (PT-BR)
   Case Studies, 10 Nielsen Heuristics, Design Tokens, Testimonials & Awards
   ========================================================================== */

window.PORTFOLIO_DATA = {
  projects: [
    {
      id: 'vespera-audio',
      number: '01',
      title: 'Vespera Audio',
      subtitle: 'Flagship E-commerce & Configurador Sensorial de Áudio',
      category: 'ecommerce',
      categoryLabel: 'Web & E-commerce',
      year: '2026',
      client: 'Vespera Acoustics · Zurique / SP',
      image: 'assets/images/vespera.jpg',
      alt: 'Fones de ouvido Vespera em alumínio anodizado e couro sobre pedra travertino',
      summary:
        'Redesenho completo da experiência de compra direta para linha de fones hi-fi. Coreografia de scroll sincronizada a especificações acústicas e checkout reduzido de 6 para 2 etapas.',
      tags: ['Direção de Arte', 'Motion System', 'Lei de Hick', 'CRO'],
      metrics: [
        { value: '+38%', label: 'Conversão no configurador' },
        { value: '1.1s', label: 'Largest Contentful Paint' },
        { value: '-52%', label: 'Abandono no carrinho' }
      ],
      challenge:
        'A loja anterior exibia 19 especificações técnicas simultâneas sem hierarquia visual, gerando paralisia de decisão (Lei de Hick) e uma taxa de rejeição de 64% em dispositivos móveis.',
      solution:
        'Aplicamos divulgação progressiva (Progressive Disclosure), tipografia fluida inspirada em equipamentos Dieter Rams e microinterações táteis que traduzem a materialidade do alumínio escovado para o navegador.',
      heuristics: [
        'Heurística #8 — Estética e design minimalista: remoção de 68% dos ruídos visuais na dobra principal.',
        'Lei de Fitts: botão de compra primário ancorado na zona ergonômica do polegar em telas mobile (altura 56px).',
        'Efeito Estética-Usabilidade: animações com curva spring transmitindo precisão industrial e confiança na marca.'
      ],
      beforeLabel: 'Antes · Overload técnico',
      afterLabel: 'Depois · Divulgação progressiva',
      beforePoints: [
        '19 atributos técnicos competindo na primeira tela',
        'Tempo médio até adicionar ao carrinho: 3m 42s',
        'Contraste de texto secundário: 3.1:1 (Falha WCAG)'
      ],
      afterPoints: [
        '3 camadas narrativas: Som, Materialidade e Acústica',
        'Tempo médio até adicionar ao carrinho: 1m 08s',
        'Contraste mínimo 7.4:1 (WCAG AAA) em toda a jornada'
      ],
      deliverables: ['Arquitetura de Informação', 'Design System Web', 'Protótipo de Motion 60fps', 'Front-end Spec']
    },
    {
      id: 'kora-fintech',
      number: '02',
      title: 'Kora Private',
      subtitle: 'Design System Multimarca & Experiência Bancária de Alta Confiança',
      category: 'product',
      categoryLabel: 'Produto & Design System',
      year: '2026',
      client: 'Kora Financial · São Paulo',
      image: 'assets/images/kora.jpg',
      alt: 'Cartões minimalistas em metal escuro e cerâmica clara ao lado de blocos de vidro arquitetônico',
      summary:
        'Sistema modular com 148 tokens semânticos, acessibilidade WCAG AAA nativa e fluxos de transferência redesenhados para eliminar erros de digitação sob estresse.',
      tags: ['Design System', 'WCAG AAA', 'Heurísticas de Nielsen', 'Tokens'],
      metrics: [
        { value: '148', label: 'Tokens semânticos ativos' },
        { value: '-61%', label: 'Chamados de erro em PIX' },
        { value: '4.9★', label: 'Avaliação pós-redesign' }
      ],
      challenge:
        'Seis squads entregavam telas inconsistentes entre web e mobile. Usuários hesitavam ao confirmar transferências de alto valor por falta de feedback de status claro e nomenclaturas ambíguas.',
      solution:
        'Consolidamos uma linguagem arquitetônica única baseada em grid de 8pt, estados determinísticos de confirmação em duas fases e prevenção ativa de erros antes da submissão.',
      heuristics: [
        'Heurística #1 — Visibilidade do status: feedback contínuo em cada etapa da liquidação financeira.',
        'Heurística #4 — Consistência e padrões: 100% dos componentes governados por tokens Figma ↔ CSS.',
        'Heurística #5 — Prevenção de erros: validação contextual de chave, destinatário e saldo em tempo real.'
      ],
      beforeLabel: 'Antes · Interface fragmentada',
      afterLabel: 'Depois · Sistema unificado',
      beforePoints: [
        '14 variações de botão primário sem padrão semântico',
        'Mensagens de erro genéricas ("Erro 402 — Tente novamente")',
        'Navegação por teclado incompleta no internet banking'
      ],
      afterPoints: [
        '3 níveis hierárquicos claros de ação com foco visível AAA',
        'Microcopy diagnóstico com ação imediata de recuperação',
        '100% operável por teclado e leitores de tela (NVDA/VoiceOver)'
      ],
      deliverables: ['Auditoria Heurística', 'Arquitetura de Tokens', 'Documentação Viva', 'Biblioteca de Componentes']
    },
    {
      id: 'norte-arquitetura',
      number: '03',
      title: 'Norte Arquitetura',
      subtitle: 'Galeria Editorial Espacial & Narrativa Interativa para Estúdio Modernista',
      category: 'editorial',
      categoryLabel: 'Editorial & Storytelling',
      year: '2025',
      client: 'Escritório Norte · Rio / Lisboa',
      image: 'assets/images/norte.jpg',
      alt: 'Pavilhão modernista brasileiro em concreto aparente, brises de madeira freijó e espelho d’água',
      summary:
        'Website editorial onde ritmo tipográfico, proporção áurea e transições espaciais traduzem a materialidade do concreto, da madeira freijó e da luz natural.',
      tags: ['Editorial Web', 'Grid Suíço', 'Scroll Choreography', 'Tipografia'],
      metrics: [
        { value: '4m 18s', label: 'Tempo médio de sessão' },
        { value: '3.4×', label: 'Solicitações de projeto' },
        { value: '60fps', label: 'Fluidez em scroll contínuo' }
      ],
      challenge:
        'Estúdios de arquitetura frequentemente sofrem com sites pesados, lentos e galerias genéricas que não respeitam a escala nem o silêncio espacial de cada obra.',
      solution:
        'Criamos uma grade assimétrica de 12 colunas baseada na tradição tipográfica suíça, com transições coreografadas em GPU (transform/clip-path) e leitura fluida que alterna panoramas amplos e notas técnicas.',
      heuristics: [
        'Princípio da Gestalt (Figura-Fundo & Espaço Negativo): 42% de área respirável guiando o olhar para a fotografia.',
        'Lei de Jakob: navegação previsível no topo e índice lateral silencioso sem sacrificar a expressão autoral.',
        'Performance como UX: carregamento progressivo e animações estritamente em propriedades compostas.'
      ],
      beforeLabel: 'Antes · Grade rígida e lenta',
      afterLabel: 'Depois · Ritmo arquitetônico',
      beforePoints: [
        'Carrossel horizontal sem indicador de progresso',
        'Imagens de 8MB travando o scroll em notebooks',
        'Tipografia sem contraste entre título, ficha técnica e ensaio'
      ],
      afterPoints: [
        'Narrativa vertical com índice vivo e ritmo editorial',
        'Otimização progressiva e zero Layout Shift (CLS 0.00)',
        'Escala modular 1.333 (Perfect Fourth) com leitura confortável'
      ],
      deliverables: ['Direção de Arte Digital', 'Sistema Tipográfico', 'Coreografia de Scroll', 'Desenvolvimento Front-end']
    },
    {
      id: 'pulso-saude',
      number: '04',
      title: 'Pulso Clínica Digital',
      subtitle: 'Triagem Inteligente & Monitoramento Biométrico Centrado no Humano',
      category: 'product',
      categoryLabel: 'Produto & Heurísticas',
      year: '2025',
      client: 'Pulso Healthtech · Curitiba',
      image: 'assets/images/pulso.jpg',
      alt: 'Sensor biométrico minimalista em cerâmica clara e alumínio verde sálvia sobre pedra calcária',
      summary:
        'Plataforma clínica e acompanhamento domiciliar projetada para reduzir ansiedade do paciente e erro operacional da equipe médica sob alta pressão.',
      tags: ['UX Research', 'Acessibilidade', 'Heurísticas', 'HealthTech'],
      metrics: [
        { value: '-47%', label: 'Erros de preenchimento clínico' },
        { value: '94%', label: 'Conclusão da triagem' },
        { value: 'AAA', label: 'Conformidade WCAG 2.2' }
      ],
      challenge:
        'Pacientes idosos e profissionais em plantões noturnos enfrentavam formulários extensos com baixa legibilidade, jargões médicos e perda de dados ao voltar de tela.',
      solution:
        'Quebramos a triagem em micro-decisões sequenciais (Lei de Miller — máximo de 4 blocos por tela), introduzimos linguagem humana acolhedora, salvamento automático e modo de alto conforto visual.',
      heuristics: [
        'Heurística #2 — Correspondência com o mundo real: substituição de códigos CID por sintomas descritos em linguagem natural.',
        'Heurística #3 — Controle e liberdade: desfazer instantâneo e retorno sem perda de estado.',
        'Heurística #6 — Reconhecimento em vez de memorização: histórico resumido visível ao lado da decisão atual.'
      ],
      beforeLabel: 'Antes · Formulário denso',
      afterLabel: 'Depois · Fluxo acolhedor',
      beforePoints: [
        '32 campos em uma única página sem agrupamento',
        'Jargão hospitalar sem explicação contextual',
        'Perda de respostas ao tocar em "Voltar" no navegador'
      ],
      afterPoints: [
        'Etapas progressivas com barra clara de avanço e tempo estimado',
        'Microcopy empático validado com 28 pacientes reais',
        'Persistência local contínua + confirmação reversível'
      ],
      deliverables: ['Pesquisa com Pacientes', 'Arquitetura de Fluxo', 'Testes de Usabilidade', 'UI Kit Acessível']
    },
    {
      id: 'savia-botanicals',
      number: '05',
      title: 'Savia Botanicals',
      subtitle: 'Identidade Digital Tátil, Tipografia Cinética & Loja Sensorial',
      category: 'ecommerce',
      categoryLabel: 'Web & E-commerce',
      year: '2025',
      client: 'Savia Lab · Belo Horizonte',
      image: 'assets/images/savia.jpg',
      alt: 'Frasco botânico em vidro âmbar com rótulo de algodão texturizado sobre pedra travertino e sombra de eucalipto',
      summary:
        'Direção de arte digital e storefront editorial para marca de cuidados botânicos, combinando diagnóstico guiado de pele e microinterações orgânicas.',
      tags: ['Branding Digital', 'Microinterações', 'Storytelling', 'E-commerce'],
      metrics: [
        { value: '+44%', label: 'Ticket médio com ritual guiado' },
        { value: '2.8×', label: 'Interação no diagnóstico' },
        { value: '98/100', label: 'Score Lighthouse Performance' }
      ],
      challenge:
        'Como traduzir textura, aroma e ritual botânico para uma tela plana sem cair em páginas sobrecarregadas de pop-ups e descontos agressivos?',
      solution:
        'Criamos uma experiência de ritmo sereno com paleta mineral quente, quiz diagnóstico em 3 perguntas com feedback imediato e carrinho lateral elástico com recomendação contextual sutil.',
      heuristics: [
        'Lei de Tesler (Conservação da Complexidade): absorvemos a lógica química dos ingredientes no diagnóstico guiado.',
        'Efeito Von Restorff: destaque cirúrgico apenas no ritual recomendado para o perfil do visitante.',
        'Efeito Pico-Fim: animação serena e memorável na confirmação do pedido com resumo tátil.'
      ],
      beforeLabel: 'Antes · Catálogo genérico',
      afterLabel: 'Depois · Curadoria sensorial',
      beforePoints: [
        'Grade de 40 frascos parecidos sem orientação de uso',
        'Pop-up de cupom bloqueando a leitura em 3 segundos',
        'Checkout externo quebrando identidade visual'
      ],
      afterPoints: [
        'Diagnóstico em 35 segundos gerando rotina personalizada',
        'Zero pop-ups intrusivos — convite elegante no contexto',
        'Experiência fluida de ponta a ponta com transições coesas'
      ],
      deliverables: ['Identidade Digital', 'Experiência E-commerce', 'Quiz Interativo', 'Guia de Microinterações']
    }
  ],

  heuristics: [
    {
      id: 'h1',
      num: '01',
      title: 'Visibilidade do status do sistema',
      en: 'Visibility of System Status',
      summary:
        'O design deve sempre manter as pessoas informadas sobre o que está acontecendo, por meio de feedback adequado e dentro de um tempo razoável.',
      application:
        'Barras de progresso reais, estados de carregamento determinísticos, confirmações de salvamento automático e indicadores de página ativa reduzem a ansiedade e constroem confiança.',
      demoType: 'status'
    },
    {
      id: 'h2',
      num: '02',
      title: 'Correspondência entre o sistema e o mundo real',
      en: 'Match Between System and the Real World',
      summary:
        'A interface deve falar o idioma das pessoas, com palavras, conceitos e metáforas familiares — nunca jargão interno de banco de dados ou engenharia.',
      application:
        'Trocar "Error 409: Payload conflict" por "Este arquivo foi atualizado por outra pessoa. Deseja revisar as diferenças?" alinha o modelo mental da interface ao humano.',
      demoType: 'language'
    },
    {
      id: 'h3',
      num: '03',
      title: 'Controle e liberdade do usuário',
      en: 'User Control and Freedom',
      summary:
        'Pessoas frequentemente executam ações por engano. Elas precisam de uma "saída de emergência" clara, sem passar por um fluxo burocrático.',
      application:
        'Oferecer "Desfazer" (Undo) imediato é quase sempre superior a modais intrusivos de "Tem certeza absoluta?" que treinam o usuário a clicar sem ler.',
      demoType: 'undo'
    },
    {
      id: 'h4',
      num: '04',
      title: 'Consistência e padrões',
      en: 'Consistency and Standards',
      summary:
        'Usuários não devem precisar adivinhar se palavras, situações ou ações diferentes significam a mesma coisa. Siga convenções internas e externas (Lei de Jakob).',
      application:
        'Design Systems com tokens semânticos garantem que um botão destrutivo, um foco de teclado e um estado desabilitado se comportem exatamente igual em todo o produto.',
      demoType: 'consistency'
    },
    {
      id: 'h5',
      num: '05',
      title: 'Prevenção de erros',
      en: 'Error Prevention',
      summary:
        'Boas mensagens de erro são importantes, mas o melhor design impede cuidadosamente que o problema aconteça antes mesmo do clique.',
      application:
        'Validação antecipada gentil, máscaras inteligentes, restrições de data inválidas e desabilitação contextual evitam deslizes (slips) e equívocos (mistakes).',
      demoType: 'prevention'
    },
    {
      id: 'h6',
      num: '06',
      title: 'Reconhecimento em vez de memorização',
      en: 'Recognition Rather Than Recall',
      summary:
        'Minimize a carga de memória do usuário tornando objetos, ações e opções visíveis ou facilmente recuperáveis no momento da decisão.',
      application:
        'Buscas recentes, pré-visualizações inline, atalhos visíveis e comparações lado a lado poupam a memória de trabalho limitada (Lei de Miller).',
      demoType: 'recognition'
    },
    {
      id: 'h7',
      num: '07',
      title: 'Flexibilidade e eficiência de uso',
      en: 'Flexibility and Efficiency of Use',
      summary:
        'Atalhos ocultos aos iniciantes podem acelerar drasticamente a interação para usuários experientes, permitindo que a interface atenda ambos os públicos.',
      application:
        'Paletas de comando (⌘K), atalhos de teclado, filtros rápidos e ações em lote elevam a produtividade sem poluir a primeira experiência.',
      demoType: 'shortcuts'
    },
    {
      id: 'h8',
      num: '08',
      title: 'Estética e design minimalista',
      en: 'Aesthetic and Minimalist Design',
      summary:
        'Interfaces não devem conter informações irrelevantes ou raramente necessárias. Cada unidade extra compete diretamente com o que importa e reduz sua visibilidade.',
      application:
        'Minimalismo funcional não é "página vazia" — é sinal alto e ruído baixo. Tipografia expressiva, hierarquia espacial e espaço negativo intencional.',
      demoType: 'minimalism'
    },
    {
      id: 'h9',
      num: '09',
      title: 'Ajuda para reconhecer, diagnosticar e recuperar erros',
      en: 'Help Users Recognize, Diagnose, and Recover from Errors',
      summary:
        'Mensagens de erro devem ser expressas em linguagem simples (sem códigos obscuros), indicar exatamente o problema e sugerir uma solução construtiva.',
      application:
        'Em vez de "Campo inválido", diga "Use um e-mail com @ e domínio — ex: nome@estudio.com" e posicione o aviso ao lado do campo.',
      demoType: 'recovery'
    },
    {
      id: 'h10',
      num: '10',
      title: 'Ajuda e documentação contextual',
      en: 'Help and Documentation',
      summary:
        'Mesmo quando o sistema é intuitivo, documentação concisa, pesquisável e contextualmente integrada no ponto de dúvida resolve casos complexos.',
      application:
        'Tooltips sob demanda, guias de primeiros passos dispensáveis e exemplos preenchidos reduzem fricção sem interromper quem já domina o fluxo.',
      demoType: 'help'
    }
  ],

  colorTokens: [
    { name: 'Alabaster Canvas', token: '--bg', hex: '#F6F4EF', hsl: '43° 29% 95%', role: 'Superfície editorial base' },
    { name: 'Travertine Surface', token: '--bg-elevated', hex: '#ECE8DF', hsl: '42° 24% 90%', role: 'Camada elevada sutil' },
    { name: 'Architectural Ink', token: '--ink', hex: '#141413', hsl: '60° 3% 8%', role: 'Tipografia primária (17.2:1)' },
    { name: 'Graphite Muted', token: '--ink-muted', hex: '#66635B', hsl: '44° 6% 38%', role: 'Legendas & metadados (5.6:1)' },
    { name: 'Swiss Vermilion', token: '--accent', hex: '#C93D24', hsl: '9° 70% 46%', role: 'Acento editorial & foco' },
    { name: 'Mineral Sage', token: '--sage', hex: '#27584B', hsl: '164° 39% 25%', role: 'Status positivo & WCAG AAA' }
  ],

  awards: [
    { year: '2026', org: 'Awwwards', title: 'Site of the Day · Developer Award', project: 'Vespera Audio' },
    { year: '2026', org: 'CSS Design Awards', title: 'Best UI, UX & Innovation', project: 'Kora Private' },
    { year: '2025', org: 'FWA of the Day', title: 'Editorial Choreography & Craft', project: 'Norte Arquitetura' },
    { year: '2025', org: 'Brasil Design Award', title: 'Ouro · Design Digital & Interfaces', project: 'Pulso Clínica Digital' },
    { year: '2025', org: 'Red Dot Concept', title: 'Shortlist · Interaction & Accessibility', project: 'Savia Botanicals' }
  ],

  testimonials: [
    {
      quote:
        'Raramente encontramos um designer que domina direção de arte de nível editorial e, ao mesmo tempo, defende cada decisão com pesquisa, métricas e heurísticas de usabilidade. Nossa conversão saltou 38% no primeiro trimestre.',
      author: 'Helena Vasconcelos',
      role: 'VP de Produto · Vespera Acoustics',
      project: 'Vespera Audio'
    },
    {
      quote:
        'O Design System transformou nossa velocidade de engenharia. Em vez de um Figma decorativo, recebemos uma arquitetura de tokens acessível, coerente e com microinterações pensadas para 60fps.',
      author: 'Rafael Mendonça',
      role: 'Head de Engenharia · Kora Financial',
      project: 'Kora Private'
    },
    {
      quote:
        'Nosso novo site finalmente tem o mesmo silêncio, proporção e rigor espacial das casas que projetamos. Os clientes chegam na primeira reunião comentando sobre o cuidado de cada transição.',
      author: 'Arq. Sofia Lemos',
      role: 'Sócia-Fundadora · Norte Arquitetura',
      project: 'Norte Arquitetura'
    }
  ]
};
