import type { Mensagens } from './pt'

const en: Mensagens = {
  meta: {
    titulo: 'Vanov Moretto | Full-stack developer and software implementation',
    descricao: 'Vanov Moretto, full-stack developer (React, TypeScript, Supabase) who also implements software: configuration, team training and follow-up. Systems in production at a hotel chain. Open to remote roles, including international ones.',
  },
  nav: { rotulo: 'Main navigation', projetos: 'Projects', servicos: 'How I work', sobre: 'About', contato: 'Get in touch' },
  tema: { rotulo: 'Light theme', escuro: 'Dark theme', claro: 'Light theme' },
  idioma: { rotulo: 'Language', escolher: 'Choose language' },

  abertura: { papel: 'Full-stack developer and software implementation' },

  modo: {
    paraBasico: { pergunta: 'Short on time?', acao: 'See the quick version', curto: 'Quick version' },
    paraOusado: { pergunta: 'Want to see more?', acao: 'See the full, animated version', curto: 'Full version' },
  },

  hero: {
    titulo: 'I build and roll out software teams use every day.',
    intro: "I'm Vanov Moretto, a full-stack developer (React, TypeScript, Supabase). Beyond coding, I take the system into the daily routine: I map the process, configure it, train the people who use it and follow up afterwards. For over ten years I've used business systems like TOTVS, RD Station, Oracle MICROS and Bitrix24 on the operations side, and today my systems run at a hotel chain.",
    disponivel: 'Open to developer and implementation roles',
    modelo: 'Remote, open to international roles',
    contato: 'Get in touch',
    curriculo: 'Résumé (PDF)',
    verProjetos: 'See projects',
    vitrine: 'Ligno and Diretório de Serviços, two of my systems',
    prova: [
      'Guest guide in production at all 4 Swan hotels, starting with 160 rooms in Novo Hamburgo',
      'Events CRM used every day by a sales team',
      'SaaS for woodworking shops with 443 automated tests',
    ],
  },

  manifesto: 'Good code is the code a team uses on *Monday morning.* I build it, *roll it out,* train the people who use it and stay close until it becomes *routine.*',

  stack: {
    React: ['Ligno', 'Diretório de Serviços', 'Verto', 'Gestão da Família', 'Irius Gastronomia'],
    TypeScript: ['Ligno', 'Diretório de Serviços', 'Verto', 'Gestão da Família', 'Irius Gastronomia', 'This portfolio'],
    'Tailwind CSS': ['Ligno', 'Verto', 'Gestão da Família'],
    JavaScript: ['Totemize (desktop)', 'Astrolábio (version 1)'],
    'CSS Modules': ['Diretório de Serviços', 'Digital Concierge', 'Irius Gastronomia', 'This portfolio'],
    i18next: ['Diretório de Serviços (4 languages)', 'Irius (3 languages)', 'This portfolio (3 languages)'],
    Vite: ['Every project since 2025'],
    Supabase: ['Ligno: multi-tenant, sign-in and files', 'Verto: sign-in, files and security', 'Gestão da Família: real time and notifications', 'Irius: real-time orders'],
    PostgreSQL: ['Ligno: 22 migrations and 133 tests', 'Verto: business rules in triggers and RLS', 'Gestão da Família', 'Irius Gastronomia'],
    'Node.js': ['Totemize: local server, FFmpeg and PDF'],
    'TOTVS Hotelaria': ['Reservations, check-in, billing and night audit at hotels'],
    'RD Station': ["Leads from the hotel's promotional campaigns, dashboards and sales management, alongside Verto"],
    'Oracle MICROS': ['Orders and guest charges aboard Norwegian Cruise Line'],
    Bitrix24: ['Sales CRM: lead sourcing and qualification'],
  },

  projetos: {
    titulo: 'Projects that are already working',
    lead: "They aren't exercises: each one solves a real problem and is used every day by the people who work there.",
    outros: 'Other work',
    verOnline: 'Live demo',
    codigo: 'Code',
    ver: 'View',
    privado: 'Private code',
    captura: 'Screenshot of {{nome}}',
    status: {
      producao: 'In production',
      aprovado: 'Approved by the chain',
      desenvolvimento: 'In development',
      uso: 'In daily use',
      venda: 'Product for hotels',
      pessoal: 'Daily use at home',
      piloto: 'Piloting with a woodworking shop',
      final: 'Final stage',
      cliente: 'Paying client',
      estudo: 'Study project',
    },
    ligno: {
      nome: 'Ligno',
      gancho: "The woodworking shop's system, from the quote request to after-sales, on the craftsman's phone.",
      resumo: "Subscription SaaS for small woodworking shops, where each shop sees only its own data. Quotes pull the supplier's sheet and hardware prices, with a warning when a price is old, and the client approves through a link, signing with a finger. Approval becomes a project with installments, contract, production, delivery with a signed handover and after-sales.",
      comoFunciona: 'Every security rule lives in the database: the installer uses the same app and never sees a price. Money operations run in a single Postgres transaction and are checked by tests.',
      numeros: ['automated tests of the business rules', 'database tests on a throwaway Postgres', 'versioned database migrations', 'roles with permissions in the database itself'],
      passos: [
        { t: "Quotes with the supplier's price", d: 'Sheets, edge banding and hardware come from the supplier catalog, with a warning when a price is over 30 days old.' },
        { t: 'One link on WhatsApp', d: 'The client opens the quote on the phone, with nothing to download and no account to create.' },
        { t: 'Approved with a finger', d: 'They sign on the screen and the quote becomes a project right away, with installments set up.' },
        { t: 'Nothing goes unpaid', d: 'Overdue, due today and coming up, with PDF receipts and a polite WhatsApp reminder.' },
      ],
      telas: 'Ligno screens on desktop and phone: quotes, receivables and home',
      ficticio: 'Images from the demo mode, with fictional data.',
    },
    diretorio: {
      nome: 'Diretório de Serviços',
      gancho: "Swan Hotels' guest guide, on the phone, from the QR code in the room.",
      resumo: "Wi-Fi, phone numbers, opening hours, menus, services and hotel policies in 4 languages. It started as Astrolábio, sold to Swan Novo Hamburgo, and the chain hired the app for three more hotels.",
      unidadesTitulo: 'Hotels in the chain',
      unidades: [
        { nome: 'Novo Hamburgo', detalhe: 'Astrolábio, the first version' },
        { nome: 'Porto Alegre', detalhe: 'Swan Generation' },
        { nome: 'Caxias do Sul', detalhe: 'Swan Caxias' },
        { nome: 'Rio Grande', detalhe: 'Swan Rio Grande' },
      ],
      comoFunciona: "One codebase builds each hotel's site, with its own colors, logo and content. Texts and prices live in files the hotel team updates without coding.",
      entregasTitulo: 'Beyond the code',
      entregas: ['Illustrated maintenance manual', '2-hour training for the team', '90-day warranty'],
      concierge: {
        nome: 'Digital Concierge',
        resumo: "The same idea as a product for any hotel: a ready-made guide, adapted to each one's colors and information. Two hotels outside the chain are now evaluating versions with their own branding.",
      },
      telas: 'One screen from each hotel in the chain: Novo Hamburgo, Generation, Caxias and Rio Grande',
      secoes: ['Home', 'Check-in and check-out', 'Breakfast', 'Restaurant'],
    },
    itens: {
      leadManager: {
        nome: 'Verto',
        gancho: 'From the quote request to the event invoice, with no spreadsheet in between.',
        resumo: "A CRM for a hotel's events department, used every day by its team. It recognizes returning clients and shows their history, follows each proposal until it closes, flags when a WhatsApp follow-up is overdue and moves closed events into the billing sheet. It also has conversion and revenue dashboards, a post-event satisfaction survey and LGPD-compliant mailing. The live demo uses fictional data and signs in with one click.",
      },
      familia: {
        nome: 'Gestão da Família',
        gancho: "A couple's finances and calendar in an app installed on the phone, updated live on both devices.",
        resumo: 'A PWA my wife and I use every day: expenses, credit card bills, installments, budget and savings goals, plus a shared calendar of work shifts and appointments with push notifications. The finance engine has automated tests, and each person only sees their own family\'s data, enforced by the database.',
      },
      totemize: {
        nome: 'Totemize',
        gancho: "Anyone on the team can build the event totem's artwork in minutes, always in the hotel's standard.",
        resumo: "It came from a real need at the hotel. The totem guides guests to each event's room and, at the same time, shows everything happening in the building: it advertises the company and invites others to host their events there. But building that artwork depended on one person and several programs. I built an offline desktop app that produces the totem video and the room door sign in a consistent, polished way, so anyone can do it when that person is away. A second app, kept by management, maintains the room list and sends digitally signed updates.",
      },
      restmenu: {
        nome: 'Irius Gastronomia',
        gancho: "An order placed on the guest's phone shows up in the kitchen right away.",
        resumo: "The hotel restaurant's digital menu in 3 languages, with room-service orders, PIX and card payments in final integration and a live board for the front desk and kitchen. The owner edits dishes and prices without touching code.",
      },
    },
  },

  letreiro: ['From database to interface', 'Implementation', 'Training', 'Real time', 'PWA', 'Automated tests', 'Three languages'],

  servicos: {
    titulo: 'What I bring to the team',
    lead: 'From the database to the day the team starts using it: I own the whole system and talk to its users before writing the first line.',
    itens: [
      {
        t: 'Implementation and training',
        d: 'I take the system from code to daily routine: I map the process with the team, configure each location, train the users and write the maintenance manual.',
        exemplo: 'In Diretório de Serviços',
      },
      {
        t: 'From database to interface',
        d: 'I model PostgreSQL with constraints, triggers and Row Level Security, and build the React and TypeScript interface on top of it.',
        exemplo: 'In Verto',
      },
      {
        t: 'A complete SaaS product',
        d: 'Many companies on one install, each seeing only its own data, with roles and permissions in the database, link approval with a signature, PDFs, notifications and 443 automated tests.',
        exemplo: 'In Ligno',
      },
      {
        t: 'Screens for everyday users',
        d: 'Responsive, accessible interfaces in several languages, with light and dark themes, built for teams outside tech.',
        exemplo: 'In Irius Gastronomia',
      },
      {
        t: 'Real time and PWA',
        d: 'Live-updating data, push notifications, an app installable on the phone and automated tests on the calculations that matter.',
        exemplo: 'In Gestão da Família',
      },
      {
        t: 'Beyond the browser',
        d: 'When the problem calls for it, offline desktop apps: video generation with FFmpeg, PDF and digitally signed updates.',
        exemplo: 'In Totemize',
      },
    ],
    processoTitulo: 'How I work',
    processo: [
      { t: 'I ship in small pieces', d: 'Short releases tested in real use, instead of one big delivery at the end.' },
      { t: 'I listen to users', d: 'Years in hotel operations taught me to understand the problem before opening the editor.' },
      { t: 'I document everything', d: 'README, maintenance manual and readable code for whoever comes after me.' },
    ],
  },

  sobre: {
    titulo: 'I know the operation from the inside',
    lead: "I've worked in hospitality since 2019 and I'm now an events coordinator. I spent years on the user side of business systems, and that's how I build and roll them out.",
    foto: 'Photo of Vanov Moretto',
    itens: [
      {
        t: 'Software in production',
        d: 'The digital guide I built for Swan Novo Hamburgo became Diretório de Serviços, adopted by the chain in three more hotels.',
      },
      {
        t: 'I handle the whole system',
        d: 'From the database to the screen: sign-in, files, real-time data and the interface the team uses.',
      },
      {
        t: 'I know the user side',
        d: "For over ten years I've used business systems at work, such as TOTVS Hotelaria, RD Station, Oracle MICROS and Bitrix24 CRM. I know where users get stuck and how to explain it.",
      },
      {
        t: 'I work in three languages',
        d: 'Native Portuguese, fluent English and Spanish. I spent almost 2 years serving guests from all over the world on Norwegian Cruise Line ships.',
      },
    ],
    stackTitulo: 'Tools I use',
    orbita: 'Technologies I use',
    nucleo: 'My stack',
    dica: 'Hover over or tap a technology',
    legendaFront: 'Interface',
    legendaSistemas: 'Business systems I operate',
    legendaBack: 'Data and server',
  },

  contato: {
    titulo: "Let's talk?",
    lead: "I'm looking for remote full-stack developer or software implementation roles, including international ones. I reply quickly, in English, Portuguese or Spanish.",
    escrever: 'Write',
    curriculo: 'Download résumé (PDF)',
    whatsappValor: 'Direct message',
    endereco: 'hello@vanovmoretto.com',
    assunto: 'Developer or software implementation role',
    whatsappMensagem: "Hi Vanov! I saw your portfolio and I'd like to talk about a role.",
  },
  social: { email: 'Email', whatsapp: 'WhatsApp' },
  rodape: '© {{ano}} {{nome}}. Full-stack developer.',
}

export default en
