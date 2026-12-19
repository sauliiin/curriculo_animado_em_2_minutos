import { SiteContent } from './content.model';

export const CONTENT_PT: SiteContent = {
  controls: {
    themeLabel: 'Alternar tema',
    langSwitch: 'EN 🇺🇸',
    langSwitchAria: 'Switch to English',
  },

  home: {
    pageTitle: 'Saulo Hugo Rossi | Desenvolvedor Full Stack e Back-end Python',
    nav: [
      { label: 'Início', fragment: 'hero' },
      { label: 'Resumo', fragment: 'resumo' },
      { label: 'Projetos', route: '/projetos' },
      { label: 'Skills', fragment: 'skills' },
      { label: 'Experiências', fragment: 'experiences' },
    ],

    hero: {
      badge: 'Aberto a oportunidades · Remoto, híbrido ou mudança de cidade',
      ctaPortfolio: 'Ver portfólio completo',
      ctaContact: 'Falar comigo',
      ctaCv: 'Baixar CV',
      title: 'Meu currículo animado em 2 minutos',
      subtitle:
        'Sou Saulo Hugo Rossi, formado em Direito (UFMG), Análise e Desenvolvimento de Sistemas e Ciência da Computação (Newton Paiva).',
      subtitleAfter: 'Saulo Hugo Rossi: Desenvolvedor Full Stack e Back-end Python | Analista de Sistemas',
      photoFunAlt: 'Foto divertida (não é o Saulo)',
      photoRealAlt: 'Foto real do Saulo',
      caption: 'Ops! Mentira, sou este! Informal e sempre animado!',
      scrollHint: 'Role para baixo',
    },

    snapshot: {
      title: 'Em 30 segundos',
      summary:
        'Desenvolvedor Full Stack com experiência sólida na construção de aplicações web, APIs RESTful e pipelines de dados de alta performance utilizando Python (FastAPI, Flask), TypeScript, Angular, Node.js e SQL (MySQL, SQLite). Forte atuação em processamento concorrente, automação/ETL, extração de dados (OCR) e soluções com IA aplicada (agentes com tool calling e MCP, RAG, busca híbrida, LLMs locais), além de vivência com AWS serverless, Terraform, Docker, CI/CD e observabilidade (CloudWatch, Grafana/Loki).<br /><br />Graduado em Ciência da Computação, Análise e Desenvolvimento de Sistemas e em Direito, combino entregas técnicas escaláveis com mais de 6 anos de experiência em análise de negócios, requisitos (Scrum) e liderança de equipes, traduzindo regras complexas em software eficiente, como no redesenho de processo que reduziu o prazo médio de julgamento de 90 para 30 dias. <strong>Inglês fluente.</strong>',
      stats: [
        { value: 8, prefix: '~', suffix: ' anos', label: 'na Prefeitura de BH, de analista a desenvolvedor' },
        { value: 15, label: 'pessoas na equipe multidisciplinar que liderei' },
        { from: 90, value: 30, suffix: ' dias', label: 'prazo médio de julgamento após a digitalização' },
        { value: 449, suffix: '+', label: 'sessões de julgamento indexadas pelo meu pipeline' },
        { value: 38, suffix: ' mil+', label: 'registros extraídos de PDFs com até 16 workers' },
        { value: 70, suffix: ' mil', label: 'linhas de Kotlin nos apps Android do OmniStream' },
      ],
      facts: [
        { label: 'Cargo', value: 'Full Stack e Back-end Python' },
        { label: 'Local', value: 'Belo Horizonte, MG' },
        { label: 'Modelo', value: 'Remoto, híbrido ou mudança' },
        { label: 'Idiomas', value: 'Português nativo · Inglês fluente' },
      ],
    },

    featured: {
      title: 'Projetos em destaque',
      subtitle: 'Produtos reais, publicados e em uso.',
      details: 'Detalhes',
      all: 'Ver todos os projetos →',
      items: [
        {
          id: 'voto-assistente',
          title: 'Voto Assistente',
          metric: 'Do auto ao voto em .docx',
          text: 'Busca os autos no sistema de fiscalização com o login do servidor, lê os PDFs, calcula os prazos e compara a defesa com os precedentes antes de a IA escrever a fundamentação.',
          tags: ['Angular 22', 'FastAPI', 'AWS Lambda', 'LLM'],
          link: { label: 'Site', href: 'https://sauliiin.github.io/voto-assistente/' },
        },
        {
          id: 'jurisprudencia',
          title: 'OmniAI · Jurisprudência',
          metric: '13.365 decisões · 16.165 autos',
          text: 'Pipeline diário em Python no ECS Fargate e site com busca por significado, RAG e um agente de IA que cita as fontes, com FastAPI serverless na AWS.',
          tags: ['Python', 'FastAPI', 'AWS', 'RAG'],
          link: { label: 'omniailab.com.br', href: 'https://omniailab.com.br' },
        },
        {
          id: 'assistente-offline',
          title: 'Assistente de Jurisprudência offline',
          metric: 'LLM local · sem API paga',
          text: 'Busca híbrida (BM25 + rede neural, fusão RRF) e Qwen3.5 9B rodando na GPU integrada via llama.cpp, com as citações conferidas em código.',
          tags: ['Python', 'RAG', 'llama.cpp', 'Vulkan'],
          link: { label: 'GitHub', href: 'https://github.com/sauliiin/AI-assistente-de-jurisprudencia' },
        },
        {
          id: 'omnistream',
          title: 'OmniStream',
          metric: 'APK de 3,3 MB · abre em ~340 ms',
          text: 'Produto open source em Android TV, Android, web e desktop. Apps em Kotlin/Compose com player próprio sobre o Media3 e versão web em Angular 22.',
          tags: ['Kotlin', 'Jetpack Compose', 'Angular 22', 'Electron'],
          link: { label: 'openstream.com.br', href: 'https://openstream.com.br' },
        },
        {
          id: 'dashboard',
          title: 'Dashboard de Autos de Infração',
          metric: '38 mil+ registros · 16 workers',
          text: 'Extração automatizada de milhares de PDFs com Selenium e Python, alimentando um painel interativo em SVG e JavaScript puro.',
          tags: ['Python', 'Selenium', 'JavaScript', 'SVG'],
        },
        {
          id: 'carreiramais',
          title: 'CarreiraMais',
          metric: 'Recomendação explicada',
          text: 'Recomenda cursos e vagas cruzando habilidades, área, nível, localização e modalidade, mostrando a compatibilidade e o motivo de cada sugestão.',
          tags: ['JavaScript', 'HTML5', 'CSS3', 'Vercel'],
          link: { label: 'match-job-tau.vercel.app', href: 'https://match-job-tau.vercel.app' },
        },
      ],
    },

    hobbies: {
      title: 'Sempre curioso e apaixonado por TI:',
      prev: 'Slide anterior',
      next: 'Próximo slide',
      goTo: 'Ir para o slide',
      slides: [
        {
          img: 'assets/img5.png',
          alt: 'Dashboard de autos de infração',
          caption:
            'Python + frontend: extrair informações de milhares de PDFs e transformar esses dados brutos em um dashboard interativo.',
        },
        { img: 'assets/img5a.png', alt: 'Análise de julgamentos', caption: 'Análise de dados dos Julgamentos' },
        {
          img: 'assets/img11.png',
          alt: 'Julgamentos remotos',
          caption:
            'Implementei a legislação e os sistemas para que os julgamentos presenciais fossem realizados de forma remota',
        },
        {
          img: 'assets/img6.png',
          alt: 'Painel de férias e trabalho híbrido',
          caption:
            'Aplicativo para gestão de férias da equipe, escalas de trabalho híbrido e designações de substitutos (CSS + JS + HTML + firebase integrated).',
        },
        {
          img: 'assets/img7.png',
          alt: 'Envio de arquivos para o Steam Deck',
          caption: 'Aplicativo .exe para envio de arquivos via SSH do Windows para o Steam Deck (mostly in python)',
        },
        {
          img: 'assets/img8.png',
          alt: 'Hospedagem de cursos',
          caption: 'Hospedagem gratuita e centralizada para divulgação de cursos',
        },
        {
          img: 'assets/img4.png',
          alt: 'BetterFlix',
          caption:
            'Integração com APIs (mdblist, tmdb, omdb, imdb e youtube) para criar um aplicativo único e completo de streaming (python + xml)',
        },
        { img: 'assets/img10.png', alt: 'BetterFlix', caption: 'E mais python backend' },
        {
          img: 'assets/img4a.jpg',
          alt: 'Plugin ReShade',
          caption:
            'Um plugin para gerenciar o ReShade (image enhancer) no Steam Deck e em dispositivos portáteis Linux semelhantes (python + shell).',
        },
        {
          img: 'assets/img2.png',
          alt: 'Firmware de patinete elétrico',
          caption: 'Firmware para patinete elétrico, principalmente em C e flasheado via ST-Link',
        },
        {
          img: 'assets/img3.png',
          alt: 'Patinete elétrico desmontado',
          caption: 'Estragando patinete após hackear demais 🥲',
        },
      ],
    },

    prefeitura: {
      title: "Now, let's talk about big projects 😎",
      intro:
        'Em 2019, conduzi e participei ativamente do desenvolvimento de um sistema para a Prefeitura de Belo Horizonte, viabilizando a digitalização de processos até então tramitados em papel.',
      realizedBefore: 'Foi então que percebi',
      realizedTyped:
        ' com minha sólida experiência jurídica, adquiri uma visão analítica de processos e a habilidade para desenvolver soluções de TI eficientes 🦸🏻‍♂️',
      realizedAfter: ', passando a atuar também como analista de sistemas.',
      flowIntro: 'Simplificando: este é o fluxo do sistema onde julgamos mais de <strong>20.000</strong> processos.',
      fluxoAlt: 'Fluxo do processo — versão compacta',
      processoAlt: 'Visão do processo (detalhe)',
      mobileHint: 'Click on me 👆🏻!',
      popover: [
        'O cidadão apresenta uma defesa (prazo ou cancelamento).',
        'Se cancelamento → Regional anexa docs.',
        'Distribuído para uma das 5 Juntas (podem pedir auxílio a experts).',
        'Cancelado → segue para a Fazenda.',
        'Indeferido sem recurso → arquivado.',
        'Se houver recurso → vai para uma das Turmas.',
        'Em caso de erro → retorna às Juntas.',
      ],
    },

    services: {
      title:
        'Em 2022, conduzi uma equipe maior para a criação e implementação de um fluxo mais robusto, responsável por integrar os seguintes serviços à plataforma SYDLE ONE:',
      links: [
        {
          label: 'Defesa (1ª Instância)',
          href: 'https://servicos.pbh.gov.br/i/5e5ecdfae1bf5e706b1c9d82/servicos+defesa-contra-autos-emitidos-pela-fiscalizacao',
        },
        {
          label: 'Recurso (2ª Instância)',
          href: 'https://servicos.pbh.gov.br/i/5eb40fabcf23934c43693261/servicos+recurso-contra-decisao-das-juntas-integradas-de-julgamento-fiscal-2-instancia',
        },
        {
          label: 'Desistência',
          href: 'https://servicos.pbh.gov.br/servicos/i/620571b74164c62f6499f715/5dc8470253fd6b5bbd99185f/servicos+desistencia-de-defesa-ou-recurso-referente-a-fiscalizacao-de-controle-urbanistico-e-ambiental?s=6279169d6e88713dfacba115',
        },
        {
          label: 'Anexar Documentos',
          href: 'https://servicos.pbh.gov.br/servicos+anexar-novos-documentos-de-defesa-ou-recurso-referentes-a-fiscalizacao-de-controle-urbanistico-e-ambiental+6364fec5e959e52d9a2c694e',
        },
      ],
    },

    fluxao: {
      title: 'O processo que era digitalizado, virou digital.',
      paragraphs: [
        'O fluxo cresceu, ganhou subfluxo e ficou mais claro. Não se engane pelo tamanho, sou apaixonado pela simplificação, mas simplificar não significa reduzir!',
        'Etapas foram automatizadas e timers foram criados. Isso reduziu minha equipe pela metade e o <strong>prazo médio de julgamento caiu de 90 para 30 dias.</strong>',
      ],
      stats: [
        { value: 20000, suffix: '+', label: 'processos julgados' },
        { from: 90, value: 30, suffix: ' dias', label: 'prazo médio de julgamento' },
        { value: 4, label: 'serviços integrados ao SYDLE ONE' },
      ],
      alt: 'fluxão com subfluxo — zoomável',
      instruction:
        'A imagem "fluxao.png", com opção de <strong>zoom</strong>. Alguns trechos foram ocultados por questões de privacidade e ética profissional.',
      zoomIn: 'Aproximar',
      zoomOut: 'Afastar',
      reset: 'Restaurar zoom',
    },

    about: {
      title: 'Projetos, tecnologia e soluções',
      text: 'Minha curiosidade vai além do código: gosto de otimizar sistemas, modificar hardware e criar automações no Android, Windows e Linux.',
      quote:
        'Sou movido pela curiosidade, pela lógica e pela vontade constante de aprender. Acredito que a tecnologia potencializa ideias, mas é a criatividade humana que transforma problemas em soluções.',
    },

    skills: {
      title: 'Skills',
      groups: [
        {
          name: 'Front-end',
          icon: '🎨',
          items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Interfaces responsivas'],
        },
        { name: 'Back-end', icon: '⚙️', items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'APIs RESTful'] },
        {
          name: 'Dados',
          icon: '🗄️',
          items: ['SQL', 'MySQL', 'SQLite (FTS5)', 'Firebase/Firestore', 'ETL', 'pdfplumber', 'PyMuPDF', 'Selenium'],
        },
        { name: 'Mobile e desktop', icon: '📱', items: ['Kotlin', 'Jetpack Compose', 'Media3', 'Electron'] },
        {
          name: 'DevOps e ferramentas',
          icon: '🚀',
          items: ['Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'Vercel', 'Cloudflare Workers', 'Grafana', 'Loki'],
        },
        {
          name: 'Análise',
          icon: '🧭',
          items: ['Levantamento de requisitos', 'Modelagem de processos', 'Regras de negócio', 'Power BI'],
        },
      ],
    },

    experience: {
      title: 'Experiências Profissionais',
      items: [
        {
          company: 'Prefeitura de Belo Horizonte – PBH',
          role: 'Desenvolvedor Web Full Stack',
          period: '08/2022–atual',
          highlights: [
            'Sistema web de controle de votação em tempo real (JavaScript e Firebase) para sessões de julgamento administrativo, com perfis de acesso para relatores, secretaria e administradores.',
            'Painel web de planejamento de férias e trabalho híbrido da equipe, com regras de negócio para escala de substitutos e sincronização em tempo real.',
            'Pipeline em Python com processamento concorrente (filas e workers) que indexa, baixa e classifica as decisões de mais de 449 sessões de julgamento, publicadas no OmniAI (omniailab.com.br) com busca por IA, RAG e um agente, em FastAPI serverless na AWS.',
            'Voto Assistente (Angular 22 + FastAPI no AWS Lambda): busca os autos no sistema de fiscalização, lê os PDFs, calcula os prazos e compara a defesa com os precedentes antes de a IA redigir a fundamentação.',
            'Extração automatizada de dados de autos de infração a partir de PDFs, com até 16 workers em paralelo, alimentando um painel de análise com mais de 38 mil registros.',
          ],
        },
        {
          company: 'Prefeitura de Belo Horizonte – PBH',
          role: 'Analista de Sistemas',
          period: '12/2018–atual',
          highlights: [
            'Levantamento de requisitos, mapeamento de processos e definição de regras de negócio dos sistemas SIGESP e BH Digital, fazendo a ponte entre áreas de negócio e equipes de desenvolvimento.',
            'Homologação de entregas e validação de fluxos antes da implantação.',
            'Extração e tratamento de dados com SQL, Excel e Power BI para relatórios e indicadores de gestão.',
            'Liderança de equipe multidisciplinar de 15 pessoas, com gestão de demandas, prioridades e prazos.',
          ],
        },
        {
          company: 'A5 Labs · Remoto · Terceirizado',
          role: 'Desenvolvedor Back-end Python',
          period: '01/2025–12/2025',
          highlights: [
            'APIs RESTful em Flask e FastAPI para uma plataforma de jogos online, com criação de endpoints, validação de dados e integração com MySQL.',
            'Scripts de ETL para extrair, tratar e consolidar dados de múltiplos sistemas e arquivos.',
            'Padronização de ambientes com Docker e Docker Compose.',
            'Monitoramento de rotinas com Grafana e consultas de logs no Loki (LogQL).',
          ],
        },
        {
          company: 'GAMAA Advocacia Empresarial',
          role: 'Advogado Sênior',
          period: '02/2010–03/2016',
          highlights: [
            'Liderança de equipe jurídica, com distribuição de demandas, revisão de peças e mentoria de advogados juniores.',
            'Análise de normas e riscos em questões empresariais e administrativas complexas.',
          ],
        },
      ],
    },

    education: {
      title: 'Formação e idiomas',
      items: [
        { course: 'Bacharelado em Ciência da Computação', school: 'Centro Universitário Newton Paiva', period: '2022–2026' },
        {
          course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
          school: 'Centro Universitário Newton Paiva',
          period: '2022–2025',
        },
        { course: 'Bacharelado em Direito', school: 'Universidade Federal de Minas Gerais (UFMG)', period: '2005–2009' },
      ],
      languagesTitle: 'Idiomas',
      languages: ['🇧🇷 Português nativo', '🇺🇸 Inglês fluente'],
    },

    cta: {
      title: 'Este sou eu!',
      text: 'Se vc chegou até aqui, pode abrir seu presente!',
      button: '🎁 Clique aqui',
      buttonAria: 'Abrir contato',
    },

    contact: {
      name: 'Saulo Hugo Rossi',
      title: 'Desenvolvedor Full Stack e Back-end Python',
      location: 'Belo Horizonte, MG · Remoto, híbrido ou mudança de cidade',
      phoneLabel: 'Telefone',
      phone: '+55 (31) 99105-4715',
      emailLabel: 'E-mail',
      email: 'saulohr@yahoo.com.br',
      copy: 'Copiar',
      copied: 'Copiado!',
      whatsapp: 'WhatsApp',
      whatsappMessage: 'Olá, Saulo! Vi seu portfólio e gostaria de conversar.',
      sendEmail: 'Enviar e-mail',
      close: 'Fechar',
      cv: 'Download CV (PDF)',
      cvHref: 'assets/Saulo_Rossi_FullStack_Developer.pdf',
      floating: 'Contato',
    },
  },

  projects: {
    pageTitle: 'Projetos - Saulo Hugo Rossi',
    eyebrow: '// portfólio',
    title: 'Projetos em destaque',
    subtitle: 'Do scraping de PDFs a plataformas de streaming: como cada solução foi pensada e construída.',
    back: '← Voltar para o Início',
    others: 'Outros',
    projects: [
      {
        id: 'voto-assistente',
        nav: 'Voto Assistente',
        title: 'Voto Assistente: do auto de infração ao voto pronto',
        tags: ['Angular 22', 'TypeScript', 'Python', 'FastAPI', 'AWS Lambda', 'curl_cffi', 'pdfplumber', 'LLM'],
        links: [
          { label: 'Site', href: 'https://sauliiin.github.io/voto-assistente/' },
          { label: 'GitHub', href: 'https://github.com/sauliiin/voto-assistente' },
        ],
        blocks: [
          {
            type: 'p',
            html: 'Ferramenta que ajuda o relator das Juntas a redigir o voto de 1ª instância. O servidor da prefeitura entra com o próprio login do sistema de fiscalização; o site busca os autos citados no processo, lê os PDFs, calcula os prazos, compara a defesa com os precedentes e entrega o voto em Word para revisão.',
          },
          {
            type: 'gallery',
            images: [
              {
                src: 'assets/shots/voto-acesso.webp',
                alt: 'Janela inicial do Voto Assistente perguntando se o acesso é de servidor ou de usuário externo',
                caption: 'Acesso de servidor (busca automática no sistema) ou de usuário externo (envia os PDFs).',
              },
              {
                src: 'assets/shots/voto-processo.webp',
                alt: 'Seção Dados do processo com relator, protocolo, solicitante e assunto extraídos do texto colado',
                caption: 'O texto colado do processo vira campos; os números dos autos são validados.',
              },
              {
                src: 'assets/shots/voto-precedentes.webp',
                alt: 'Resumo dos precedentes do mesmo pedido e da mesma infração, com os argumentos mais comuns',
                caption: 'Precedentes do mesmo pedido e da mesma infração, com a taxa de acolhimento por argumento.',
              },
              {
                src: 'assets/shots/voto-merito.webp',
                alt: 'Seção de mérito com a fundamentação escrita pela IA e editável pelo relator',
                caption: 'Fundamentação escrita pela IA num texto único, que o relator edita.',
              },
            ],
          },
          { type: 'heading', text: 'Fluxo' },
          {
            type: 'flow',
            steps: [
              'Dados do processo',
              'Login OIDC no sistema de fiscalização',
              'Autos e relatórios de vistoria em paralelo',
              'Leitura dos PDFs (autos_pbh)',
              'Prazos calculados em código',
              'Precedentes comparados em código',
              'Fundamentação pela IA, conferida',
              'Voto em .docx',
            ],
          },
          { type: 'heading', text: 'Destaques técnicos' },
          {
            type: 'list',
            items: [
              '<strong>Integração sem navegador:</strong> login OIDC com PKCE no sistema da prefeitura usando <code>curl_cffi</code>, que passa pela CDN imitando o Chrome. O login vale só para aquela requisição: a API não grava nem registra a senha.',
              '<strong>Pacote Python próprio (<code>autos_pbh</code>):</strong> lê os PDFs do sistema novo e do legado (infração, lei, prazos de defesa e de cumprimento, fiscal e considerações) com tipagem estrita no mypy e testes com PDFs sintéticos.',
              '<strong>Menos tokens, mais controle:</strong> os precedentes do mesmo pedido e da mesma infração são comparados em código; só os argumentos com precedente igual vão para o modelo. O texto é conferido em código e reescrito se contradisser a decisão.',
              '<strong>Prazos em código:</strong> tempestividade e prorrogação em dias corridos, com fim em dia útil, seguindo o manual das Juntas.',
              '<strong>Front-end:</strong> Angular 22 com signals, sem zone.js, e testes no Vitest. O .docx é montado no navegador a partir de um modelo Word.',
              '<strong>AWS:</strong> função Lambda própria atrás do CloudFront, com CORS restrito ao site e limite de 1 requisição por segundo nas rotas com IA.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>Em resumo:</strong> regras de negócio jurídicas viraram código testável, e a IA entra só onde agrega: no texto, sempre conferido e editável pelo relator.',
          },
        ],
      },
      {
        id: 'jurisprudencia',
        nav: 'OmniAI',
        title: 'OmniAI · Jurisprudência: acervo de decisões com IA',
        tags: ['Python', 'FastAPI', 'AWS Lambda', 'CloudFront', 'RAG', 'Tool calling', 'MCP', 'NumPy', 'SQLite FTS5'],
        links: [
          { label: 'omniailab.com.br', href: 'https://omniailab.com.br' },
          { label: 'GitHub (site e API)', href: 'https://github.com/sauliiin/jurisprudencia-juntas' },
          { label: 'GitHub (extrator)', href: 'https://github.com/sauliiin/jurisprudencia-extrator' },
        ],
        blocks: [
          {
            type: 'p',
            html: 'Site público que reúne as decisões das Juntas Integradas de Julgamento Fiscal de Belo Horizonte. Um pipeline em Python coleta e organiza os votos todos os dias; o site permite buscar pelo sentido, perguntar ao Entendimento das Juntas e pedir análises a um agente de IA que cita cada fonte.',
          },
          {
            type: 'list',
            items: [
              '<strong>13.365</strong> decisões de 1ª e 2ª instância',
              '<strong>16.165</strong> autos de infração relacionados',
              'Pareceres técnicos e legislação municipal divididos por artigo',
              'Nome do autuado mascarado antes da publicação',
            ],
          },
          {
            type: 'gallery',
            images: [
              {
                src: 'assets/shots/omni-busca.webp',
                alt: 'Página inicial do OmniAI com a busca por significado e as contagens do acervo',
                caption: 'Busca por significado com uma rede neural treinada do zero, rodando no navegador.',
              },
              {
                src: 'assets/shots/omni-pergunte.webp',
                alt: 'Pergunte ao Entendimento: a IA responde citando o tópico do Vade Mecum',
                caption: 'Pergunte ao Entendimento: RAG sobre o Vade Mecum das Juntas, com o tópico citado.',
              },
              {
                src: 'assets/shots/omni-agente.webp',
                alt: 'Agente respondendo com a contagem exata de decisões por resultado',
                caption: 'Agente: escolhe as consultas e responde com contagens exatas tiradas dos dados.',
              },
            ],
          },
          { type: 'heading', text: '1. Extrator (pipeline de dados)' },
          {
            type: 'flow',
            steps: [
              'Google Drive (~22 mil arquivos)',
              'Download e leitura (PDF, Word, Docs, OCR)',
              'Filtro: só decisões',
              'Autos de infração citados',
              'Lei e infração de cada auto',
              'Máscara do autuado',
              'Índice publicado',
            ],
          },
          {
            type: 'list',
            items: [
              'Três estágios concorrentes ligados por filas (indexação, download e leitura), com sincronização incremental: só o que mudou no Drive é lido de novo.',
              'Roda todo dia às 3h num contêiner no <strong>ECS Fargate</strong> agendado pelo EventBridge e publica o acervo atualizado.',
              'Testes sem rede: Drive, fonte de autos e leitura de PDF são substituídos por versões falsas.',
            ],
          },
          { type: 'heading', text: '2. IA no navegador' },
          {
            type: 'p',
            html: 'Uma rede neural pequena, treinada do zero em NumPy com as próprias decisões, aproxima os votos que tratam do mesmo assunto: <strong>86%</strong> de acerto ao indicar a infração; <strong>81%</strong> dos casos semelhantes sugeridos tratam da mesma infração. Os pesos, em 8 bits, rodam no navegador do visitante.',
          },
          { type: 'heading', text: '3. Pergunte e Agente' },
          {
            type: 'list',
            items: [
              '<strong>Pergunte:</strong> a IA responde só com base no Entendimento das Juntas e mostra o trecho usado para conferir.',
              '<strong>Agente:</strong> laço de tool calling escrito à mão, com 4 ferramentas somente leitura, limite de passos e de tempo em código e modelo reserva. As mesmas ferramentas existem como servidor <strong>MCP</strong>.',
              'Os números vêm dos dados, não do modelo, e as citações são conferidas em código.',
            ],
          },
          { type: 'heading', text: '4. Na AWS' },
          {
            type: 'p',
            html: 'API em <strong>FastAPI</strong> no Lambda (Graviton) atrás do CloudFront, S3 privado, Route 53 e ACM, tudo descrito em CloudFormation/SAM e publicado pelo GitHub Actions via OIDC, sem chaves guardadas. Testes com pytest (99% de cobertura) e ruff na CI.',
          },
          {
            type: 'summary',
            html: '<strong>Em resumo:</strong> engenharia de dados, IA treinada do zero, LLM com ferramentas e infraestrutura serverless, num produto em uso pelas Juntas.',
          },
        ],
      },
      {
        id: 'assistente-offline',
        nav: 'Assistente offline',
        title: 'Assistente de Jurisprudência: IA local, sem internet',
        tags: ['Python', 'NumPy', 'BM25', 'RRF', 'RAG', 'llama.cpp', 'Vulkan', 'PyInstaller'],
        links: [{ label: 'GitHub', href: 'https://github.com/sauliiin/AI-assistente-de-jurisprudencia' }],
        blocks: [
          {
            type: 'p',
            html: 'A mesma pergunta, respondida sem internet e sem API paga: a busca e o modelo de linguagem rodam no computador do usuário. Cada resposta cita o Entendimento das Juntas, a legislação, os pareceres e as decisões usadas.',
          },
          {
            type: 'gallery',
            images: [
              {
                src: 'assets/shots/assistente-offline.webp',
                alt: 'Assistente offline respondendo se órgão público pode ser autuado, com as fontes citadas',
                caption: 'Resposta gerada pelo Qwen3.5 9B local, com as fontes numeradas.',
              },
            ],
          },
          {
            type: 'list',
            items: [
              'Busca híbrida: BM25 por decisão, BM25 por trecho e a rede neural do acervo, fundidas com RRF.',
              'Qwen3.5 9B via llama.cpp na GPU integrada (Vulkan), com fallback para CPU.',
              'Contagens exatas vêm dos dados; o programa confere se cada citação existe.',
              'Executáveis para Windows e Linux gerados pelo GitHub Actions a cada tag.',
            ],
          },
        ],
      },
      {
        id: 'dashboard',
        nav: 'Dashboard',
        title: 'Dashboard Interativo de Autos de Infração',
        tags: ['Python', 'Selenium', 'PapaParse', 'SVG', 'JavaScript'],
        blocks: [
          {
            type: 'p',
            html: 'O projeto transforma dados de autos de infração em um dashboard interativo. Ele tem duas partes independentes: um extrator em Python e uma interface web estática.',
          },
          {
            type: 'p',
            html: 'A extração roda com até <strong>16 workers em paralelo</strong> e alimenta um painel de análise com <strong>mais de 38 mil registros</strong>.',
          },
          { type: 'video', src: 'assets/videos/dashboard.webm' },
          {
            type: 'flow',
            steps: [
              'Sistema governamental',
              'Selenium baixa os PDFs',
              'Python extrai a descrição da infração',
              'CSV enriquecido',
              'JavaScript filtra e apresenta os dados',
            ],
          },
          { type: 'heading', text: '1. Extração dos dados' },
          { type: 'p', html: 'O script principal é <strong>scrape_autos.py</strong>.' },
          { type: 'p', html: 'Ele:' },
          {
            type: 'list',
            items: [
              'Lê um CSV de monitoramento.',
              'Obtém os números dos autos.',
              'Abre várias instâncias do Chrome com Selenium.',
              'Autentica no sistema SIF.',
              'Navega até cada auto e baixa seu PDF.',
              'Corrige PDFs que venham precedidos por HTML inválido.',
              'Procura o campo "ATO OU FATO CONSTITUTIVO DA INFRAÇÃO".',
              'Salva os resultados periodicamente em JSON.',
              'Gera outro CSV com a descrição da infração acrescentada.',
            ],
          },
          {
            type: 'p',
            html: 'A extração do PDF começa na linha 221 e o processamento paralelo começa na linha 323.',
          },
          {
            type: 'p',
            html: 'Se alguns autos não forem extraídos corretamente, o script <strong>retry_vazios.py</strong> encontra as linhas vazias e tenta novamente com heurísticas diferentes.',
          },
          {
            type: 'p',
            html: '<em>Um detalhe importante:</em> os scripts estão configurados para um caminho absoluto do Windows (<code>BASE_DIR = r"c:\\Users\\Saulin\\Downloads\\Data Science"</code>). Portanto, antes de executar em outra máquina, é necessário alterar <code>BASE_DIR</code> nos dois scripts.',
          },
          { type: 'heading', text: '2. Carregamento no dashboard' },
          {
            type: 'p',
            html: 'A página principal é <strong>index.html</strong>. Não existem React, backend ou banco de dados: é HTML, CSS e JavaScript puro.',
          },
          { type: 'p', html: 'Ao abrir a página, o <strong>app.js</strong> tenta carregar os dados nesta ordem:' },
          {
            type: 'list',
            items: [
              '<code>Input/monitoramento_com_infracoes.csv</code>',
              '<code>monitoramento_com_infracoes.csv</code>, na raiz',
              'Dados pré-compilados em <code>data.js</code>',
              'Upload manual pelo botão da página',
            ],
          },
          {
            type: 'p',
            html: 'O CSV é lido no navegador com PapaParse. O código pressupõe separador <code>;</code> e as seguintes colunas principais: Período, Tipo de pedido, Decisão, Número do auto e Ato ou fato constitutivo.',
          },
          { type: 'heading', text: '3. Filtros e renderização' },
          {
            type: 'p',
            html: 'O estado atual dos filtros fica em um objeto JavaScript dentro de <strong>app.js</strong>. Sempre que um filtro muda, a função <code>render()</code>:',
          },
          {
            type: 'list',
            items: [
              'Filtra e ordena os registros.',
              'Recalcula os indicadores.',
              'Redesenha a linha do tempo.',
              'Redesenha o gráfico de decisões.',
              'Agrupa os tipos de pedido.',
              'Calcula os atos mais frequentes.',
              'Atualiza a tabela paginada.',
            ],
          },
          {
            type: 'p',
            html: 'Os gráficos não usam Chart.js: são produzidos diretamente com SVG, CSS e HTML. A tabela mostra 40 registros por página.',
          },
          {
            type: 'p',
            html: 'O filtro textual de infração normaliza acentos e maiúsculas para oferecer autocomplete, mas depois que uma sugestão é selecionada, a filtragem exige correspondência exata.',
          },
          { type: 'heading', text: '4. data.js' },
          {
            type: 'p',
            html: 'O script <strong>build_data.ps1</strong> converte um CSV estruturado em JavaScript e grava em <code>data.js</code>, permitindo que o dashboard tenha um cache embarcado. Atualmente esse arquivo tem cerca de 7,6 MB, enquanto o CSV de input tem aproximadamente 8,2 MB.',
          },
          { type: 'heading', text: 'Como rodar somente o dashboard' },
          { type: 'p', html: 'Na raiz do projeto:<br><code>python -m http.server 8080</code>' },
          { type: 'p', html: 'Depois, acesse:<br><code>http://localhost:8080</code>' },
          {
            type: 'p',
            html: 'O servidor local é importante porque o navegador normalmente bloqueia o <code>fetch()</code> do CSV quando acessado como arquivo local.',
          },
          {
            type: 'summary',
            html: '<strong>Em resumo:</strong> o Python coleta e enriquece os dados; o CSV é a interface entre as duas partes; e o JavaScript faz toda a análise e visualização localmente no navegador.',
          },
        ],
      },
      {
        id: 'omnistream',
        nav: 'OmniStream',
        title: 'OmniStream: Site e Apps Multiplataforma',
        tags: ['Kotlin', 'Jetpack Compose', 'Media3', 'Angular 22', 'Cloudflare Workers', 'Electron'],
        links: [
          { label: 'openstream.com.br', href: 'https://openstream.com.br' },
          { label: 'GitHub', href: 'https://github.com/sauliiin' },
        ],
        blocks: [
          {
            type: 'p',
            html: 'Produto open source publicado em <strong>Android TV, Android, web e desktop</strong>. Consome a API do mdblist e combina dados de TMDB, OMDb e Wikipedia em uma única experiência.',
          },
          { type: 'video', src: 'assets/videos/stremiolike.webm' },
          { type: 'heading', text: 'Android e Android TV' },
          {
            type: 'list',
            items: [
              'Apps em <strong>Kotlin e Jetpack Compose</strong> (cerca de 70 mil linhas), com arquitetura em módulos (app, dados e player).',
              'Testes unitários e de dispositivo e build automatizado no GitHub Actions.',
              'Player próprio sobre o <strong>Media3</strong>, com controle de travamentos, pré-carregamento e orçamento de memória para rodar em aparelhos de entrada: <strong>APK de 3,3 MB, abrindo em cerca de 340 ms</strong>.',
            ],
          },
          { type: 'heading', text: 'Web e desktop' },
          {
            type: 'list',
            items: [
              'Versão web em <strong>Angular 22 e TypeScript</strong> (standalone components, signals, zoneless), com proxies em Cloudflare Workers e deploy automatizado.',
              'Busca semântica por tema, recomendações personalizadas e sincronização de progresso para continuar assistindo.',
              'Carregamento sob demanda com <code>@defer</code>.',
              'Versão desktop com <strong>Electron</strong> para Windows e Linux.',
            ],
          },
          { type: 'heading', text: 'Integrações' },
          {
            type: 'list',
            items: [
              '5 APIs externas: mdblist, TMDB, OMDb, OpenSubtitles e Trakt.',
              'Login OAuth via <em>device flow</em>.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>Em resumo:</strong> um mesmo produto em quatro plataformas, com um player próprio otimizado para aparelhos de entrada e uma versão web moderna em Angular.',
          },
        ],
      },
      {
        id: 'carreiramais',
        nav: 'CarreiraMais',
        title: 'CarreiraMais: Recomendação de Cursos e Vagas',
        tags: ['JavaScript', 'HTML5', 'CSS3', 'Vercel'],
        links: [{ label: 'match-job-tau.vercel.app', href: 'https://match-job-tau.vercel.app' }],
        blocks: [
          {
            type: 'p',
            html: 'Aplicação web que recomenda cursos e vagas cruzando <strong>habilidades, área, nível, localização e modalidade</strong>, e mostra a compatibilidade e o motivo de cada recomendação.',
          },
          {
            type: 'summary',
            html: '<strong>Stack:</strong> JavaScript, HTML5 e CSS3, publicada na Vercel.',
          },
        ],
      },
      {
        id: 'jediflix',
        nav: 'Jediflix',
        title: 'Jediflix: Streaming Customizado (Kodi)',
        tags: ['Python', 'XML', 'Kodi', 'APIs REST'],
        blocks: [
          {
            type: 'p',
            html: 'Este projeto consiste em uma interface (skin) customizada para o aplicativo Kodi, transformando-o em uma plataforma de streaming completa, rica e unificada. O desenvolvimento combina <strong>Python</strong> para a lógica de backend e requisições, e <strong>XML</strong> para a estruturação da interface visual.',
          },
          { type: 'video', src: 'assets/videos/jediflix.webm' },
          { type: 'heading', text: 'Integração Poderosa de APIs' },
          {
            type: 'p',
            html: 'Para garantir que o catálogo seja dinâmico, rico em detalhes e sempre atualizado, o aplicativo consome dados simultaneamente de diversas fontes conceituadas:',
          },
          {
            type: 'list',
            items: [
              '<strong>MDBList & TMDb:</strong> Metadados principais de filmes e séries.',
              '<strong>OMDb & IMDb:</strong> Avaliações consolidadas e notas da crítica.',
              '<strong>Wikipédia:</strong> Biografias contextuais e histórico da produção.',
              '<strong>YouTube:</strong> Trailers e vídeos promocionais em alta qualidade.',
            ],
          },
          { type: 'heading', text: 'Principais Funcionalidades' },
          {
            type: 'p',
            html: 'A aplicação vai muito além de um simples reprodutor de vídeo, proporcionando uma experiência imersiva de exploração do catálogo. Você pode:',
          },
          {
            type: 'list',
            items: [
              '<strong>Reproduzir Filmes:</strong> Acesso direto e fluido aos vídeos integrados.',
              '<strong>Ver Informações de Atores:</strong> Biografias ricas extraídas dinamicamente, mantendo o usuário engajado no aplicativo.',
              '<strong>Navegar pela Filmografia:</strong> Exploração interativa pelos trabalhos anteriores do elenco e diretores.',
              '<strong>Acessar Reviews e Notas:</strong> Agregação de críticas reais e avaliações que auxiliam na escolha do que assistir.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>Em resumo:</strong> A orquestração de APIs utilizando Python aliada à flexibilidade do XML no Kodi entrega um nível de requinte e informação interligada comparável às maiores plataformas comerciais de streaming do mercado.',
          },
        ],
      },
      {
        id: 'hybrid',
        nav: 'Painel Híbrido',
        title: 'Painel Central de Férias e Trabalho Híbrido',
        tags: ['Firebase', 'Firestore', 'JavaScript', 'HTML/CSS'],
        blocks: [
          {
            type: 'p',
            html: 'Uma aplicação web moderna e interativa, desenvolvida para gerenciar escalas de trabalho e períodos de descanso de uma equipe de forma dinâmica e eficiente. Utilizando o <strong>Firebase (Firestore)</strong> como backend <em>serverless</em> em tempo real e <strong>JavaScript Vanilla</strong> para o frontend, a ferramenta resolve o desafio de organizar a rotina do time com toques de gamificação e humor.',
          },
          { type: 'video', src: 'assets/videos/hybrid.webm' },
          { type: 'heading', text: '1. Sistema Inteligente de Perfis e Permissões' },
          {
            type: 'p',
            html: 'A experiência abandona o login tradicional em prol de uma interface fluida com avatares customizáveis e seleção via dropdown. A segurança e organização são mantidas através de papéis bem definidos:',
          },
          {
            type: 'list',
            items: [
              '<strong>Administrador (Mestre Yoda):</strong> Perfil protegido por senha com visão global do histórico e poder de realizar ajustes manuais na gestão de equipe.',
              '<strong>Gerentes e Secretários:</strong> Perfis com acesso às escalas e funcionalidades colaborativas baseadas na função desempenhada.',
            ],
          },
          { type: 'heading', text: '2. Gestão Dinâmica de Férias' },
          { type: 'p', html: 'O painel elimina a burocracia do agendamento de descanso:' },
          {
            type: 'list',
            items: [
              'Marcação de até 3 períodos (limite de 25 dias úteis), com o sistema descontando automaticamente finais de semana e feriados.',
              'Alertas visuais preventivos contra conflitos de agenda (ex: ausência simultânea de colegas em funções essenciais).',
              'Um <strong>Mapa de Férias Geral</strong> limpo e intuitivo, filtrado inteligentemente para exibir apenas eventos presentes e futuros (exceto para o administrador, que possui visão completa).',
            ],
          },
          { type: 'heading', text: '3. Calendário Híbrido Integrado' },
          { type: 'p', html: 'A adaptação aos novos modelos de trabalho é tratada de forma nativa:' },
          {
            type: 'list',
            items: [
              'Suporte a múltiplos regimes flexíveis (ex: 3 dias presenciais e 2 remotos, ou dias fixos na semana).',
              'Visões divididas entre o calendário individual de cada funcionário e um painel consolidado ("Quem Está Presencial na Semana"), garantindo transparência total sobre a presença da equipe no escritório.',
            ],
          },
          { type: 'heading', text: '4. A "Roleta Maluca" (Sistema de Substituições)' },
          { type: 'p', html: 'Para evitar falhas na operação, o sistema traz um mecanismo automático e divertido:' },
          {
            type: 'list',
            items: [
              'Quando um funcionário crucial (como um Secretário) marca férias em um dia de reunião, o algoritmo detecta o desfalque automaticamente.',
              'A <strong>"Roleta Maluca"</strong> entra em ação: sorteia um substituto elegível baseando-se em um balanceamento justo da carga de trabalho (priorizando quem cobriu menos ausências recentemente).',
              'O administrador sempre tem o poder de substituir manualmente o resultado sorteado, caso seja necessário.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>Em resumo:</strong> Arquitetada com HTML/CSS puro e lógica robusta em JavaScript, a ferramenta transforma o que seria uma planilha complexa em uma experiência de produtividade gamificada e altamente funcional, perfeitamente orquestrada com a escalabilidade do Firebase.',
          },
        ],
      },
    ],
  },
};
