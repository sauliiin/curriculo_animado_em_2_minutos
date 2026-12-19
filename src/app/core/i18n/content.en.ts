import { SiteContent } from './content.model';

export const CONTENT_EN: SiteContent = {
  controls: {
    themeLabel: 'Toggle theme',
    langSwitch: 'PT 🇧🇷',
    langSwitchAria: 'Mudar para português',
  },

  home: {
    pageTitle: 'Saulo Hugo Rossi | Full Stack & Python Back-end Developer',
    nav: [
      { label: 'Home', fragment: 'hero' },
      { label: 'Summary', fragment: 'resumo' },
      { label: 'Projects', route: '/projetos' },
      { label: 'Skills', fragment: 'skills' },
      { label: 'Experience', fragment: 'experiences' },
    ],

    hero: {
      badge: 'Open to opportunities · Remote, hybrid or relocation',
      ctaPortfolio: 'See full portfolio',
      ctaContact: 'Get in touch',
      ctaCv: 'Download CV',
      title: 'My 2-minute animated resume',
      subtitle:
        'I am Saulo Hugo Rossi, with degrees in Law (UFMG), Systems Analysis and Development, and Computer Science (Newton Paiva).',
      subtitleAfter: 'Saulo Hugo Rossi: Full Stack & Python Back-end Developer | Systems Analyst',
      photoFunAlt: 'Fun photo (not Saulo)',
      photoRealAlt: 'Actual photo of Saulo',
      caption: 'Oops! Not really, this is me! Informal and always upbeat!',
      scrollHint: 'Scroll down',
    },

    snapshot: {
      title: 'In 30 seconds',
      summary:
        'Full Stack Developer with solid experience building web applications, RESTful APIs and high-performance data pipelines using Python (FastAPI, Flask), TypeScript, Angular, Node.js and SQL (MySQL, SQLite). Strong background in concurrent processing, automation/ETL, data extraction (OCR) and applied AI solutions (agents with tool calling and MCP, RAG, hybrid search, local LLMs), plus hands-on experience with AWS serverless, Terraform, Docker, CI/CD and observability (CloudWatch, Grafana/Loki).<br /><br />Graduated in Computer Science, Systems Analysis and Development, and Law, I combine scalable technical delivery with over 6 years of experience in business analysis, requirements (Scrum) and team leadership, translating complex rules into efficient software, as in the process redesign that cut average judgment time from 90 to 30 days. <strong>Fluent English.</strong>',
      stats: [
        { value: 8, prefix: '~', suffix: ' years', label: 'at Belo Horizonte City Hall, from analyst to developer' },
        { value: 15, label: 'people on the multidisciplinary team I led' },
        { from: 90, value: 30, suffix: ' days', label: 'average judgment time after digitization' },
        { value: 449, suffix: '+', label: 'judgment sessions indexed by my pipeline' },
        { value: 38, suffix: 'k+', label: 'records extracted from PDFs with up to 16 workers' },
        { value: 70, suffix: 'k', label: 'lines of Kotlin in the OmniStream Android apps' },
      ],
      facts: [
        { label: 'Role', value: 'Full Stack & Python Back-end' },
        { label: 'Location', value: 'Belo Horizonte, Brazil' },
        { label: 'Work model', value: 'Remote, hybrid or relocation' },
        { label: 'Languages', value: 'Native Portuguese · Fluent English' },
      ],
    },

    featured: {
      title: 'Featured projects',
      subtitle: 'Real products, published and in use.',
      details: 'Details',
      all: 'See all projects →',
      items: [
        {
          id: 'voto-assistente',
          title: 'Ruling Draft Assistant',
          metric: 'From notice to .docx ruling',
          text: 'Fetches the notices from the inspection system with the staff login, reads the PDFs, computes deadlines and weighs the defence against precedent before the AI writes the reasoning.',
          tags: ['Angular 22', 'FastAPI', 'AWS Lambda', 'LLM'],
          link: { label: 'Live', href: 'https://sauliiin.github.io/voto-assistente/' },
        },
        {
          id: 'jurisprudencia',
          title: 'OmniAI · Case Law',
          metric: '13,365 rulings · 16,165 notices',
          text: 'Daily Python pipeline on ECS Fargate and a site with semantic search, RAG and an AI agent that cites its sources, on serverless FastAPI on AWS.',
          tags: ['Python', 'FastAPI', 'AWS', 'RAG'],
          link: { label: 'omniailab.com.br', href: 'https://omniailab.com.br' },
        },
        {
          id: 'assistente-offline',
          title: 'Offline Case Law Assistant',
          metric: 'Local LLM · no paid API',
          text: 'Hybrid retrieval (BM25 + neural net, RRF fusion) and Qwen3.5 9B on the integrated GPU via llama.cpp, with citations checked in code.',
          tags: ['Python', 'RAG', 'llama.cpp', 'Vulkan'],
          link: { label: 'GitHub', href: 'https://github.com/sauliiin/AI-assistente-de-jurisprudencia' },
        },
        {
          id: 'omnistream',
          title: 'OmniStream',
          metric: '3.3 MB APK · opens in ~340 ms',
          text: 'Open source product on Android TV, Android, web and desktop. Kotlin/Compose apps with a custom Media3 player and a web version in Angular 22.',
          tags: ['Kotlin', 'Jetpack Compose', 'Angular 22', 'Electron'],
          link: { label: 'openstream.com.br', href: 'https://openstream.com.br' },
        },
        {
          id: 'dashboard',
          title: 'Infraction Notices Dashboard',
          metric: '38k+ records · 16 workers',
          text: 'Automated extraction from thousands of PDFs with Selenium and Python, feeding an interactive dashboard built with SVG and plain JavaScript.',
          tags: ['Python', 'Selenium', 'JavaScript', 'SVG'],
        },
        {
          id: 'carreiramais',
          title: 'CarreiraMais',
          metric: 'Explained recommendations',
          text: 'Recommends courses and jobs by matching skills, field, level, location and work model, showing the fit and the reason behind each suggestion.',
          tags: ['JavaScript', 'HTML5', 'CSS3', 'Vercel'],
          link: { label: 'match-job-tau.vercel.app', href: 'https://match-job-tau.vercel.app' },
        },
      ],
    },

    hobbies: {
      title: 'Always curious and passionate about IT:',
      prev: 'Previous slide',
      next: 'Next slide',
      goTo: 'Go to slide',
      slides: [
        {
          img: 'assets/img5.png',
          alt: 'Infraction notices dashboard',
          caption:
            'Python + frontend: extracting information from thousands of PDFs and turning that raw data into an interactive dashboard.',
        },
        { img: 'assets/img5a.png', alt: 'Judgment analysis', caption: 'Judgment data analysis' },
        {
          img: 'assets/img11.png',
          alt: 'Remote judgments',
          caption: 'I implemented the legislation and systems so in-person judgments could be carried out remotely.',
        },
        {
          img: 'assets/img6.png',
          alt: 'Vacation and hybrid work dashboard',
          caption:
            'Application for managing team vacations, hybrid work schedules and substitute assignments (CSS + JS + HTML + Firebase integrated).',
        },
        {
          img: 'assets/img7.png',
          alt: 'File transfer to the Steam Deck',
          caption: 'An .exe app for sending files via SSH from Windows to the Steam Deck (mostly in Python)',
        },
        { img: 'assets/img8.png', alt: 'Course hosting', caption: 'Free centralized hosting for course promotion' },
        {
          img: 'assets/img4.png',
          alt: 'BetterFlix',
          caption:
            'API integration (mdblist, TMDb, OMDb, IMDb and YouTube) to create a single complete streaming app (Python + XML)',
        },
        { img: 'assets/img10.png', alt: 'BetterFlix', caption: 'And more Python backend' },
        {
          img: 'assets/img4a.jpg',
          alt: 'ReShade plugin',
          caption:
            'A plugin to manage ReShade (image enhancer) on Steam Deck and similar portable Linux devices (Python + shell).',
        },
        {
          img: 'assets/img2.png',
          alt: 'Electric scooter firmware',
          caption: 'Firmware for an electric scooter, mostly in C and flashed via ST-Link',
        },
        {
          img: 'assets/img3.png',
          alt: 'Disassembled electric scooter',
          caption: 'Breaking an electric scooter after too much hacking 🥲',
        },
      ],
    },

    prefeitura: {
      title: "Now, let's talk about big projects 😎",
      intro:
        'In 2019, I led and actively participated in the development of a system for the City Hall of Belo Horizonte, enabling the digitization of processes that had previously been handled on paper.',
      realizedBefore: "That's when I realized",
      realizedTyped:
        ' with my solid legal background, I gained an analytical view of processes and the ability to develop efficient IT solutions 🦸🏻‍♂️',
      realizedAfter: ', and also started working as a systems analyst.',
      flowIntro: 'Simply put: this is the system flow where we judged more than <strong>20,000</strong> cases.',
      fluxoAlt: 'Process flow - compact version',
      processoAlt: 'Process view (detail)',
      mobileHint: 'Click on me 👆🏻!',
      popover: [
        'The citizen files a defense (deadline extension or cancellation).',
        'If cancellation → the Regional office attaches documents.',
        'Assigned to one of the 5 Boards (they may request expert assistance).',
        'Cancelled → goes to the Treasury.',
        'Denied without appeal → archived.',
        'If there is an appeal → goes to one of the Chambers.',
        'In case of error → returns to the Boards.',
      ],
    },

    services: {
      title:
        'In 2022, I led a larger team in creating and implementing a more robust workflow, responsible for integrating the following services into the SYDLE ONE platform:',
      links: [
        {
          label: 'Defense (1st Instance)',
          href: 'https://servicos.pbh.gov.br/i/5e5ecdfae1bf5e706b1c9d82/servicos+defesa-contra-autos-emitidos-pela-fiscalizacao',
        },
        {
          label: 'Appeal (2nd Instance)',
          href: 'https://servicos.pbh.gov.br/i/5eb40fabcf23934c43693261/servicos+recurso-contra-decisao-das-juntas-integradas-de-julgamento-fiscal-2-instancia',
        },
        {
          label: 'Withdrawal',
          href: 'https://servicos.pbh.gov.br/servicos/i/620571b74164c62f6499f715/5dc8470253fd6b5bbd99185f/servicos+desistencia-de-defesa-ou-recurso-referente-a-fiscalizacao-de-controle-urbanistico-e-ambiental?s=6279169d6e88713dfacba115',
        },
        {
          label: 'Attach Documents',
          href: 'https://servicos.pbh.gov.br/servicos+anexar-novos-documentos-de-defesa-ou-recurso-referentes-a-fiscalizacao-de-controle-urbanistico-e-ambiental+6364fec5e959e52d9a2c694e',
        },
      ],
    },

    fluxao: {
      title: 'The process that used to be digitized became fully digital.',
      paragraphs: [
        'The workflow grew, gained subflows and became clearer. Do not be fooled by its size: I am passionate about simplification, but simplifying does not mean reducing!',
        'Steps were automated and timers were created. This cut my team in half and the <strong>average judgment time dropped from 90 to 30 days.</strong>',
      ],
      stats: [
        { value: 20000, suffix: '+', label: 'cases judged' },
        { from: 90, value: 30, suffix: ' days', label: 'average judgment time' },
        { value: 4, label: 'services integrated into SYDLE ONE' },
      ],
      alt: 'Flow with subflow - zoomable',
      instruction:
        'The image "fluxao.png" includes a <strong>zoom</strong> option. Some sections were hidden for privacy and professional ethics reasons.',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      reset: 'Reset zoom',
    },

    about: {
      title: 'Projects, technology and solutions',
      text: 'My curiosity goes beyond code: I like optimizing systems, modifying hardware and creating automations on Android, Windows and Linux.',
      quote:
        'I am driven by curiosity, logic and the constant desire to learn. I believe technology amplifies ideas, but human creativity is what turns problems into solutions.',
    },

    skills: {
      title: 'Skills',
      groups: [
        {
          name: 'Front-end',
          icon: '🎨',
          items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Responsive interfaces'],
        },
        { name: 'Back-end', icon: '⚙️', items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'RESTful APIs'] },
        {
          name: 'Data',
          icon: '🗄️',
          items: ['SQL', 'MySQL', 'SQLite (FTS5)', 'Firebase/Firestore', 'ETL', 'pdfplumber', 'PyMuPDF', 'Selenium'],
        },
        { name: 'Mobile and desktop', icon: '📱', items: ['Kotlin', 'Jetpack Compose', 'Media3', 'Electron'] },
        {
          name: 'DevOps and tools',
          icon: '🚀',
          items: ['Docker', 'Docker Compose', 'Git', 'GitHub Actions', 'Vercel', 'Cloudflare Workers', 'Grafana', 'Loki'],
        },
        {
          name: 'Analysis',
          icon: '🧭',
          items: ['Requirements gathering', 'Process modeling', 'Business rules', 'Power BI'],
        },
      ],
    },

    experience: {
      title: 'Professional Experience',
      items: [
        {
          company: 'Belo Horizonte City Hall – PBH',
          role: 'Full Stack Web Developer',
          period: '08/2022–present',
          highlights: [
            'Built a real-time voting control web system (JavaScript and Firebase) for administrative judgment sessions, with access profiles for rapporteurs, secretariat and administrators.',
            'Created a web dashboard for team vacation and hybrid work planning, with business rules for substitute scheduling and real-time sync.',
            'Built a Python pipeline with concurrent processing (queues and workers) that indexes, downloads and classifies decisions from 449+ judgment sessions, published on OmniAI (omniailab.com.br) with AI search, RAG and an agent, on serverless FastAPI on AWS.',
            'Built the Ruling Draft Assistant (Angular 22 + FastAPI on AWS Lambda): fetches notices from the inspection system, reads the PDFs, computes deadlines and weighs the defence against precedent before the AI drafts the reasoning.',
            'Automated data extraction from infraction notice PDFs with up to 16 parallel workers, feeding an analytics dashboard with 38k+ records.',
          ],
        },
        {
          company: 'Belo Horizonte City Hall – PBH',
          role: 'Systems Analyst',
          period: '12/2018–present',
          highlights: [
            'Requirements gathering, process mapping and business rule definition for the SIGESP and BH Digital systems, bridging business areas and development teams.',
            'Acceptance testing of deliveries and workflow validation before deployment.',
            'Data extraction and processing with SQL, Excel and Power BI for management reports and KPIs.',
            'Led a 15-person multidisciplinary team, managing demands, priorities and deadlines.',
          ],
        },
        {
          company: 'A5 Labs · Remote · Contractor',
          role: 'Python Back-end Developer',
          period: '01/2025–12/2025',
          highlights: [
            'RESTful APIs in Flask and FastAPI for an online gaming platform, including endpoints, data validation and MySQL integration.',
            'ETL scripts to extract, clean and consolidate data from multiple systems and files.',
            'Standardized environments with Docker and Docker Compose.',
            'Job monitoring with Grafana and log queries in Loki (LogQL).',
          ],
        },
        {
          company: 'GAMAA Corporate Law',
          role: 'Senior Attorney',
          period: '02/2010–03/2016',
          highlights: [
            'Led the legal team: distributing work, reviewing filings and mentoring junior lawyers.',
            'Analyzed regulations and risks in complex corporate and administrative matters.',
          ],
        },
      ],
    },

    education: {
      title: 'Education and languages',
      items: [
        { course: 'B.Sc. in Computer Science', school: 'Newton Paiva University Center', period: '2022–2026' },
        {
          course: 'Associate Degree in Systems Analysis and Development',
          school: 'Newton Paiva University Center',
          period: '2022–2025',
        },
        { course: 'Bachelor of Laws (LL.B.)', school: 'Federal University of Minas Gerais (UFMG)', period: '2005–2009' },
      ],
      languagesTitle: 'Languages',
      languages: ['🇧🇷 Native Portuguese', '🇺🇸 Fluent English'],
    },

    cta: {
      title: 'This is me!',
      text: 'If you made it this far, you can open your gift!',
      button: '🎁 Click here',
      buttonAria: 'Open contact',
    },

    contact: {
      name: 'Saulo Hugo Rossi',
      title: 'Full Stack & Python Back-end Developer',
      location: 'Belo Horizonte, Brazil · Remote, hybrid or relocation',
      phoneLabel: 'Phone',
      phone: '+55 (31) 99105-4715',
      emailLabel: 'Email',
      email: 'saulohr@yahoo.com.br',
      copy: 'Copy',
      copied: 'Copied!',
      whatsapp: 'WhatsApp',
      whatsappMessage: 'Hi Saulo! I saw your portfolio and would like to talk.',
      sendEmail: 'Send email',
      close: 'Close',
      cv: 'Download CV (PDF)',
      cvHref: 'assets/Saulo_Rossi_FullStack_Developer_en.pdf',
      floating: 'Contact',
    },
  },

  projects: {
    pageTitle: 'Projects - Saulo Hugo Rossi',
    eyebrow: '// portfolio',
    title: 'Featured projects',
    subtitle: 'From PDF scraping to streaming platforms: how each solution was designed and built.',
    back: '← Back to Home',
    others: 'Others',
    projects: [
      {
        id: 'voto-assistente',
        nav: 'Ruling Assistant',
        title: 'Ruling Draft Assistant: from infraction notice to finished ruling',
        tags: ['Angular 22', 'TypeScript', 'Python', 'FastAPI', 'AWS Lambda', 'curl_cffi', 'pdfplumber', 'LLM'],
        links: [
          { label: 'Live', href: 'https://sauliiin.github.io/voto-assistente/' },
          { label: 'GitHub', href: 'https://github.com/sauliiin/voto-assistente' },
        ],
        blocks: [
          {
            type: 'p',
            html: 'A tool that helps the appeal board rapporteur draft first-instance rulings. City hall staff sign in with their own inspection-system login; the site fetches the notices cited in the case, reads the PDFs, computes the deadlines, weighs the defence against precedent and delivers the ruling as a Word file for review.',
          },
          {
            type: 'gallery',
            images: [
              {
                src: 'assets/shots/voto-acesso.webp',
                alt: 'Ruling assistant start window asking whether the user is city hall staff or an external user',
                caption: 'Staff access (automatic lookup in the inspection system) or external access (upload the PDFs).',
              },
              {
                src: 'assets/shots/voto-processo.webp',
                alt: 'Case data section with rapporteur, protocol, applicant and subject parsed from pasted text',
                caption: 'The pasted case text becomes fields; notice numbers are validated.',
              },
              {
                src: 'assets/shots/voto-precedentes.webp',
                alt: 'Summary of precedents with the same request and infraction, with the most common arguments',
                caption: 'Precedents with the same request and infraction, with the acceptance rate per argument.',
              },
              {
                src: 'assets/shots/voto-merito.webp',
                alt: 'Merits section with the reasoning written by the AI and editable by the rapporteur',
                caption: 'Reasoning written by the AI as a single text the rapporteur edits.',
              },
            ],
          },
          { type: 'heading', text: 'Flow' },
          {
            type: 'flow',
            steps: [
              'Case data',
              'OIDC login to the inspection system',
              'Notices and inspection reports in parallel',
              'PDF parsing (autos_pbh)',
              'Deadlines computed in code',
              'Precedents compared in code',
              'AI reasoning, checked',
              'Ruling as .docx',
            ],
          },
          { type: 'heading', text: 'Technical highlights' },
          {
            type: 'list',
            items: [
              '<strong>Browserless integration:</strong> OIDC + PKCE login to the city hall system with <code>curl_cffi</code>, which gets through the CDN by impersonating Chrome. The login is used for that request only: the API never stores or logs the password.',
              '<strong>In-house Python package (<code>autos_pbh</code>):</strong> parses the PDFs of the new and the legacy system (infraction, law, defence and compliance deadlines, inspector and findings), strictly typed with mypy and tested with synthetic PDFs.',
              '<strong>Fewer tokens, more control:</strong> precedents with the same request and infraction are compared in code; only arguments with a matching precedent go to the model. The text is checked in code and rewritten if it contradicts the decision.',
              '<strong>Deadlines in code:</strong> timeliness and extensions in calendar days, ending on a business day, following the boards\' manual.',
              '<strong>Front end:</strong> Angular 22 with signals, zoneless, tested with Vitest. The .docx is assembled in the browser from a Word template.',
              '<strong>AWS:</strong> a dedicated Lambda function behind CloudFront, CORS restricted to the site and 1 request per second on the AI routes.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>In short:</strong> legal business rules turned into testable code, with AI used only where it adds value: the text, always checked and editable by the rapporteur.',
          },
        ],
      },
      {
        id: 'jurisprudencia',
        nav: 'OmniAI',
        title: 'OmniAI · Case Law: an AI-powered rulings archive',
        tags: ['Python', 'FastAPI', 'AWS Lambda', 'CloudFront', 'RAG', 'Tool calling', 'MCP', 'NumPy', 'SQLite FTS5'],
        links: [
          { label: 'omniailab.com.br', href: 'https://omniailab.com.br' },
          { label: 'GitHub (site & API)', href: 'https://github.com/sauliiin/jurisprudencia-juntas' },
          { label: 'GitHub (extractor)', href: 'https://github.com/sauliiin/jurisprudencia-extrator' },
        ],
        blocks: [
          {
            type: 'p',
            html: 'Public site with the rulings of Belo Horizonte\'s tax and inspection appeal boards. A Python pipeline collects and organises the rulings every day; the site offers semantic search, questions answered from the boards\' guidelines and an AI agent that cites every source.',
          },
          {
            type: 'list',
            items: [
              '<strong>13,365</strong> first- and second-instance rulings',
              '<strong>16,165</strong> related infraction notices',
              'Technical opinions and municipal law split by article',
              'The offender\'s name is masked before publication',
            ],
          },
          {
            type: 'gallery',
            images: [
              {
                src: 'assets/shots/omni-busca.webp',
                alt: 'OmniAI home page with semantic search and the archive counts',
                caption: 'Semantic search with a neural net trained from scratch, running in the browser.',
              },
              {
                src: 'assets/shots/omni-pergunte.webp',
                alt: 'Ask the guidelines: the AI answers citing the Vade Mecum topic',
                caption: 'Ask the guidelines: RAG over the boards\' Vade Mecum, citing the topic used.',
              },
              {
                src: 'assets/shots/omni-agente.webp',
                alt: 'Agent answering with the exact count of rulings by outcome',
                caption: 'Agent: plans its own queries and answers with exact counts taken from the data.',
              },
            ],
          },
          { type: 'heading', text: '1. Extractor (data pipeline)' },
          {
            type: 'flow',
            steps: [
              'Google Drive (~22k files)',
              'Download and parsing (PDF, Word, Docs, OCR)',
              'Filter: rulings only',
              'Cited infraction notices',
              'Law and infraction of each notice',
              'Offender name masked',
              'Published index',
            ],
          },
          {
            type: 'list',
            items: [
              'Three concurrent stages linked by queues (indexing, download and parsing) with incremental sync: only what changed in Drive is read again.',
              'Runs daily at 3 a.m. in an <strong>ECS Fargate</strong> container scheduled by EventBridge and publishes the updated archive.',
              'Network-free tests: Drive, the notice source and PDF parsing are replaced by fakes.',
            ],
          },
          { type: 'heading', text: '2. AI in the browser' },
          {
            type: 'p',
            html: 'A small neural net, trained from scratch in NumPy on the rulings themselves, brings together rulings on the same subject: <strong>86%</strong> accuracy at predicting the infraction; <strong>81%</strong> of the suggested similar cases deal with the same infraction. The 8-bit weights run in the visitor\'s browser.',
          },
          { type: 'heading', text: '3. Ask and Agent' },
          {
            type: 'list',
            items: [
              '<strong>Ask:</strong> the AI answers only from the boards\' guidelines and shows the passage it used.',
              '<strong>Agent:</strong> a hand-written tool-calling loop with 4 read-only tools, step and time limits enforced in code and a fallback model. The same tools are exposed as an <strong>MCP</strong> server.',
              'Numbers come from the data, not the model, and citations are checked in code.',
            ],
          },
          { type: 'heading', text: '4. On AWS' },
          {
            type: 'p',
            html: '<strong>FastAPI</strong> on Lambda (Graviton) behind CloudFront, private S3, Route 53 and ACM, all described in CloudFormation/SAM and deployed by GitHub Actions over OIDC, with no stored keys. pytest (99% coverage) and ruff in CI.',
          },
          {
            type: 'summary',
            html: '<strong>In short:</strong> data engineering, AI trained from scratch, an LLM with tools and serverless infrastructure, in a product used by the boards.',
          },
        ],
      },
      {
        id: 'assistente-offline',
        nav: 'Offline Assistant',
        title: 'Case Law Assistant: local AI, no internet',
        tags: ['Python', 'NumPy', 'BM25', 'RRF', 'RAG', 'llama.cpp', 'Vulkan', 'PyInstaller'],
        links: [{ label: 'GitHub', href: 'https://github.com/sauliiin/AI-assistente-de-jurisprudencia' }],
        blocks: [
          {
            type: 'p',
            html: 'The same questions, answered with no internet and no paid API: retrieval and the language model run on the user\'s computer. Every answer cites the boards\' guidelines, the law, the technical opinions and the rulings it used.',
          },
          {
            type: 'gallery',
            images: [
              {
                src: 'assets/shots/assistente-offline.webp',
                alt: 'Offline assistant answering whether a public body can be fined, with its sources cited',
                caption: 'Answer generated by a local Qwen3.5 9B, with numbered sources.',
              },
            ],
          },
          {
            type: 'list',
            items: [
              'Hybrid retrieval: document BM25, passage BM25 and the archive neural net, fused with RRF.',
              'Qwen3.5 9B via llama.cpp on the integrated GPU (Vulkan), with CPU fallback.',
              'Exact counts come from the data; the program checks that every citation exists.',
              'Windows and Linux executables built by GitHub Actions on every tag.',
            ],
          },
        ],
      },
      {
        id: 'dashboard',
        nav: 'Dashboard',
        title: 'Interactive Infraction Notices Dashboard',
        tags: ['Python', 'Selenium', 'PapaParse', 'SVG', 'JavaScript'],
        blocks: [
          {
            type: 'p',
            html: 'The project turns infraction notice data into an interactive dashboard. It has two independent parts: a Python extractor and a static web interface.',
          },
          {
            type: 'p',
            html: 'Extraction runs with up to <strong>16 parallel workers</strong> and feeds an analytics dashboard with <strong>38k+ records</strong>.',
          },
          { type: 'video', src: 'assets/videos/dashboard.webm' },
          {
            type: 'flow',
            steps: [
              'Government system',
              'Selenium downloads the PDFs',
              'Python extracts the infraction description',
              'Enriched CSV',
              'JavaScript filters and presents the data',
            ],
          },
          { type: 'heading', text: '1. Data extraction' },
          { type: 'p', html: 'The main script is <strong>scrape_autos.py</strong>.' },
          { type: 'p', html: 'It:' },
          {
            type: 'list',
            items: [
              'Reads a monitoring CSV.',
              'Gets the notice numbers.',
              'Opens several Chrome instances with Selenium.',
              'Authenticates into the SIF system.',
              'Navigates to each notice and downloads its PDF.',
              'Fixes PDFs that come preceded by invalid HTML.',
              'Looks for the "ATO OU FATO CONSTITUTIVO DA INFRAÇÃO" field.',
              'Periodically saves the results as JSON.',
              'Generates another CSV with the infraction description added.',
            ],
          },
          { type: 'p', html: 'PDF extraction starts at line 221 and parallel processing starts at line 323.' },
          {
            type: 'p',
            html: 'If some notices are not extracted correctly, the <strong>retry_vazios.py</strong> script finds the empty rows and retries with different heuristics.',
          },
          {
            type: 'p',
            html: '<em>An important detail:</em> the scripts are configured with an absolute Windows path (<code>BASE_DIR = r"c:\\Users\\Saulin\\Downloads\\Data Science"</code>). So before running on another machine, <code>BASE_DIR</code> must be changed in both scripts.',
          },
          { type: 'heading', text: '2. Loading the dashboard' },
          {
            type: 'p',
            html: 'The main page is <strong>index.html</strong>. There is no React, backend or database: it is plain HTML, CSS and JavaScript.',
          },
          { type: 'p', html: 'When the page opens, <strong>app.js</strong> tries to load the data in this order:' },
          {
            type: 'list',
            items: [
              '<code>Input/monitoramento_com_infracoes.csv</code>',
              '<code>monitoramento_com_infracoes.csv</code>, at the root',
              'Precompiled data in <code>data.js</code>',
              'Manual upload through the page button',
            ],
          },
          {
            type: 'p',
            html: 'The CSV is parsed in the browser with PapaParse. The code assumes a <code>;</code> separator and the following main columns: Period, Request type, Decision, Notice number and Constitutive act or fact.',
          },
          { type: 'heading', text: '3. Filters and rendering' },
          {
            type: 'p',
            html: 'The current filter state lives in a JavaScript object inside <strong>app.js</strong>. Whenever a filter changes, the <code>render()</code> function:',
          },
          {
            type: 'list',
            items: [
              'Filters and sorts the records.',
              'Recalculates the indicators.',
              'Redraws the timeline.',
              'Redraws the decisions chart.',
              'Groups the request types.',
              'Computes the most frequent acts.',
              'Updates the paginated table.',
            ],
          },
          {
            type: 'p',
            html: 'The charts do not use Chart.js: they are built directly with SVG, CSS and HTML. The table shows 40 records per page.',
          },
          {
            type: 'p',
            html: 'The infraction text filter normalizes accents and casing to offer autocomplete, but once a suggestion is selected, filtering requires an exact match.',
          },
          { type: 'heading', text: '4. data.js' },
          {
            type: 'p',
            html: 'The <strong>build_data.ps1</strong> script converts a structured CSV into JavaScript and writes it to <code>data.js</code>, giving the dashboard an embedded cache. This file is currently about 7.6 MB, while the input CSV is roughly 8.2 MB.',
          },
          { type: 'heading', text: 'How to run only the dashboard' },
          { type: 'p', html: 'At the project root:<br><code>python -m http.server 8080</code>' },
          { type: 'p', html: 'Then open:<br><code>http://localhost:8080</code>' },
          {
            type: 'p',
            html: 'The local server matters because browsers usually block the CSV <code>fetch()</code> when the page is opened as a local file.',
          },
          {
            type: 'summary',
            html: '<strong>In short:</strong> Python collects and enriches the data; the CSV is the interface between the two parts; and JavaScript does all the analysis and visualization locally in the browser.',
          },
        ],
      },
      {
        id: 'omnistream',
        nav: 'OmniStream',
        title: 'OmniStream: Multiplatform Website and Apps',
        tags: ['Kotlin', 'Jetpack Compose', 'Media3', 'Angular 22', 'Cloudflare Workers', 'Electron'],
        links: [
          { label: 'openstream.com.br', href: 'https://openstream.com.br' },
          { label: 'GitHub', href: 'https://github.com/sauliiin' },
        ],
        blocks: [
          {
            type: 'p',
            html: 'Open source product published on <strong>Android TV, Android, web and desktop</strong>. It consumes the mdblist API and combines TMDB, OMDb and Wikipedia data into a single experience.',
          },
          { type: 'video', src: 'assets/videos/stremiolike.webm' },
          { type: 'heading', text: 'Android and Android TV' },
          {
            type: 'list',
            items: [
              'Apps in <strong>Kotlin and Jetpack Compose</strong> (about 70k lines), with a modular architecture (app, data and player).',
              'Unit and device tests, with automated builds on GitHub Actions.',
              'Custom player on <strong>Media3</strong>, with stall control, preloading and a memory budget to run on entry-level devices: <strong>3.3 MB APK, opening in about 340 ms</strong>.',
            ],
          },
          { type: 'heading', text: 'Web and desktop' },
          {
            type: 'list',
            items: [
              'Web version in <strong>Angular 22 and TypeScript</strong> (standalone components, signals, zoneless), with Cloudflare Workers proxies and automated deployment.',
              'Semantic search by theme, personalized recommendations and progress sync to keep watching.',
              'On-demand loading with <code>@defer</code>.',
              'Desktop version with <strong>Electron</strong> for Windows and Linux.',
            ],
          },
          { type: 'heading', text: 'Integrations' },
          {
            type: 'list',
            items: [
              '5 external APIs: mdblist, TMDB, OMDb, OpenSubtitles and Trakt.',
              'OAuth login via <em>device flow</em>.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>In short:</strong> one product across four platforms, with a custom player optimized for entry-level devices and a modern web version in Angular.',
          },
        ],
      },
      {
        id: 'carreiramais',
        nav: 'CarreiraMais',
        title: 'CarreiraMais: Course and Job Recommendations',
        tags: ['JavaScript', 'HTML5', 'CSS3', 'Vercel'],
        links: [{ label: 'match-job-tau.vercel.app', href: 'https://match-job-tau.vercel.app' }],
        blocks: [
          {
            type: 'p',
            html: 'Web application that recommends courses and jobs by matching <strong>skills, field, level, location and work model</strong>, showing the fit and the reason behind each recommendation.',
          },
          {
            type: 'summary',
            html: '<strong>Stack:</strong> JavaScript, HTML5 and CSS3, deployed on Vercel.',
          },
        ],
      },
      {
        id: 'jediflix',
        nav: 'Jediflix',
        title: 'Jediflix: Custom Streaming (Kodi)',
        tags: ['Python', 'XML', 'Kodi', 'REST APIs'],
        blocks: [
          {
            type: 'p',
            html: 'This project is a custom interface (skin) for the Kodi app, turning it into a complete, rich and unified streaming platform. Development combines <strong>Python</strong> for backend logic and requests, and <strong>XML</strong> for structuring the visual interface.',
          },
          { type: 'video', src: 'assets/videos/jediflix.webm' },
          { type: 'heading', text: 'Powerful API integration' },
          {
            type: 'p',
            html: 'To keep the catalog dynamic, detailed and always up to date, the app consumes data from several well-known sources at once:',
          },
          {
            type: 'list',
            items: [
              '<strong>MDBList & TMDb:</strong> Core movie and series metadata.',
              '<strong>OMDb & IMDb:</strong> Consolidated ratings and critic scores.',
              '<strong>Wikipedia:</strong> Contextual biographies and production history.',
              '<strong>YouTube:</strong> High-quality trailers and promotional videos.',
            ],
          },
          { type: 'heading', text: 'Main features' },
          {
            type: 'p',
            html: 'The app goes far beyond a simple video player, offering an immersive way to explore the catalog. You can:',
          },
          {
            type: 'list',
            items: [
              '<strong>Play movies:</strong> Direct, smooth access to the integrated videos.',
              '<strong>See actor information:</strong> Rich biographies fetched dynamically, keeping users engaged in the app.',
              '<strong>Browse filmographies:</strong> Interactive exploration of the cast and directors’ previous work.',
              '<strong>Read reviews and ratings:</strong> Aggregated real reviews and scores that help decide what to watch.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>In short:</strong> Orchestrating APIs with Python combined with the flexibility of Kodi’s XML delivers a level of polish and interconnected information comparable to the largest commercial streaming platforms.',
          },
        ],
      },
      {
        id: 'hybrid',
        nav: 'Hybrid Panel',
        title: 'Central Vacation and Hybrid Work Panel',
        tags: ['Firebase', 'Firestore', 'JavaScript', 'HTML/CSS'],
        blocks: [
          {
            type: 'p',
            html: 'A modern, interactive web application built to manage a team’s work schedules and time off dynamically and efficiently. Using <strong>Firebase (Firestore)</strong> as a real-time <em>serverless</em> backend and <strong>Vanilla JavaScript</strong> on the frontend, the tool tackles the challenge of organizing the team’s routine with touches of gamification and humor.',
          },
          { type: 'video', src: 'assets/videos/hybrid.webm' },
          { type: 'heading', text: '1. Smart profiles and permissions' },
          {
            type: 'p',
            html: 'The experience drops traditional login in favor of a fluid interface with customizable avatars and dropdown selection. Security and organization are kept through well-defined roles:',
          },
          {
            type: 'list',
            items: [
              '<strong>Administrator (Master Yoda):</strong> Password-protected profile with a global view of the history and the power to make manual team adjustments.',
              '<strong>Managers and Secretaries:</strong> Profiles with access to schedules and collaborative features based on their role.',
            ],
          },
          { type: 'heading', text: '2. Dynamic vacation management' },
          { type: 'p', html: 'The panel removes the bureaucracy of scheduling time off:' },
          {
            type: 'list',
            items: [
              'Booking up to 3 periods (limit of 25 business days), with weekends and holidays deducted automatically.',
              'Preventive visual alerts against scheduling conflicts (e.g. colleagues in essential roles away at the same time).',
              'A clean, intuitive <strong>General Vacation Map</strong>, smartly filtered to show only current and future events (except for the administrator, who has the full view).',
            ],
          },
          { type: 'heading', text: '3. Integrated hybrid calendar' },
          { type: 'p', html: 'Adapting to new work models is handled natively:' },
          {
            type: 'list',
            items: [
              'Support for multiple flexible arrangements (e.g. 3 days in the office and 2 remote, or fixed weekdays).',
              'Views split between each employee’s individual calendar and a consolidated panel ("Who Is In the Office This Week"), giving full transparency about the team’s presence.',
            ],
          },
          { type: 'heading', text: '4. The "Crazy Roulette" (substitution system)' },
          { type: 'p', html: 'To avoid operational gaps, the system has an automatic and fun mechanism:' },
          {
            type: 'list',
            items: [
              'When a key employee (such as a Secretary) books time off on a meeting day, the algorithm detects the gap automatically.',
              'The <strong>"Crazy Roulette"</strong> kicks in: it draws an eligible substitute based on a fair workload balance (prioritizing whoever covered fewer absences recently).',
              'The administrator can always manually override the drawn result if needed.',
            ],
          },
          {
            type: 'summary',
            html: '<strong>In short:</strong> Built with plain HTML/CSS and robust JavaScript logic, the tool turns what would be a complex spreadsheet into a gamified, highly functional productivity experience, perfectly orchestrated with Firebase’s scalability.',
          },
        ],
      },
    ],
  },
};
