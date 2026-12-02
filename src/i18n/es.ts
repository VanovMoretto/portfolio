import type { Mensagens } from './pt'

const es: Mensagens = {
  meta: {
    titulo: 'Vanov Moretto | Desarrollador full-stack e implementación de software',
    descricao: 'Vanov Moretto, desarrollador full-stack (React, TypeScript, Supabase) que también implementa software: configuración, capacitación de equipos y seguimiento. Sistemas en producción en una red de hoteles. Abierto a puestos remotos, también internacionales, o híbridos en Rio Grande do Sul, Brasil.',
  },
  nav: { rotulo: 'Navegación principal', projetos: 'Proyectos', servicos: 'Cómo trabajo', sobre: 'Sobre mí', contato: 'Hablemos' },
  tema: { rotulo: 'Tema claro', escuro: 'Tema oscuro', claro: 'Tema claro' },
  idioma: { rotulo: 'Idioma', escolher: 'Elegir idioma' },

  abertura: { papel: 'Desarrollador full-stack e implementación de software' },

  modo: {
    paraBasico: { pergunta: '¿Sin tiempo?', acao: 'Mira la versión directa', curto: 'Versión directa' },
    paraOusado: { pergunta: '¿Quieres ver más?', acao: 'Mira la versión completa, con animaciones', curto: 'Versión completa' },
  },

  hero: {
    titulo: 'Desarrollo e implemento sistemas que los equipos usan todos los días.',
    intro: 'Soy Vanov Moretto, desarrollador full-stack (React, TypeScript, Supabase). Además de programar, llevo el sistema a la rutina: entiendo el proceso, lo configuro, capacito a quien lo usa y hago el seguimiento. Hace más de diez años uso sistemas como TOTVS, RD Station, Oracle MICROS y Bitrix24 del lado de quien opera, y hoy mis sistemas funcionan en una red de hoteles.',
    disponivel: 'Abierto a puestos de desarrollo e implementación',
    modelo: 'Remoto, abierto a puestos internacionales',
    contato: 'Hablemos',
    curriculo: 'Currículum (PDF)',
    verProjetos: 'Ver proyectos',
    vitrine: 'Ligno y Diretório de Serviços, dos de mis sistemas',
    prova: [
      'Guía del huésped en producción en los 4 hoteles de la red Swan, empezando por las 160 habitaciones de Novo Hamburgo',
      'CRM de eventos usado todos los días por un equipo comercial',
      'SaaS para carpinterías con 443 pruebas automáticas',
    ],
  },

  manifesto: 'El buen código es el que el equipo usa el *lunes por la mañana.* Lo desarrollo, lo *implemento,* capacito a quien lo usa y me quedo cerca hasta que se vuelve *rutina.*',

  stack: {
    React: ['Ligno', 'Diretório de Serviços', 'Verto', 'Gestão da Família', 'Irius Gastronomia'],
    TypeScript: ['Ligno', 'Diretório de Serviços', 'Verto', 'Gestão da Família', 'Irius Gastronomia', 'Este portafolio'],
    'Tailwind CSS': ['Ligno', 'Verto', 'Gestão da Família'],
    JavaScript: ['Totemize (escritorio)', 'Astrolábio (versión 1)'],
    'CSS Modules': ['Diretório de Serviços', 'Digital Concierge', 'Irius Gastronomia', 'Este portafolio'],
    i18next: ['Diretório de Serviços (4 idiomas)', 'Irius (3 idiomas)', 'Este portafolio (3 idiomas)'],
    Vite: ['Todos los proyectos desde 2025'],
    Supabase: ['Ligno: multiempresa, login y archivos', 'Verto: login, archivos y seguridad', 'Gestão da Família: tiempo real y notificaciones', 'Irius: pedidos en tiempo real'],
    PostgreSQL: ['Ligno: 22 migraciones y 133 pruebas', 'Verto: reglas de negocio en triggers y RLS', 'Gestão da Família', 'Irius Gastronomia'],
    'Node.js': ['Totemize: servidor local, FFmpeg y PDF'],
    'TOTVS Hotelaria': ['Reservas, check-in, facturación y auditoría nocturna en hoteles'],
    'RD Station': ['Leads de las campañas promocionales del hotel, paneles y gestión de ventas, junto al Verto'],
    'Oracle MICROS': ['Pedidos y cargos de huéspedes a bordo de Norwegian Cruise Line'],
    Bitrix24: ['CRM comercial: búsqueda y calificación de leads'],
  },

  projetos: {
    titulo: 'Proyectos que ya están funcionando',
    lead: 'No son ejercicios: cada uno resuelve un problema real y lo usa todos los días quien trabaja allí.',
    outros: 'Otros trabajos',
    verOnline: 'Ver en línea',
    codigo: 'Código',
    ver: 'Ver',
    privado: 'Código privado',
    captura: 'Captura de pantalla de {{nome}}',
    status: {
      producao: 'En producción',
      aprovado: 'Aprobado por la red',
      desenvolvimento: 'En desarrollo',
      uso: 'En uso diario',
      venda: 'Producto para hoteles',
      pessoal: 'Uso diario en casa',
      piloto: 'En piloto con una carpintería',
      final: 'Recta final',
      cliente: 'Cliente que paga',
      estudo: 'Proyecto de estudio',
    },
    ligno: {
      nome: 'Ligno',
      gancho: 'El sistema de la carpintería, del pedido de presupuesto a la posventa, en el celular del carpintero.',
      resumo: 'SaaS por suscripción para pequeñas carpinterías, donde cada una ve solo sus propios datos. El presupuesto toma el precio de las placas y herrajes de la tienda, con aviso de precio viejo, y el cliente aprueba por el enlace, firmando con el dedo. La aprobación se convierte en proyecto con cuotas, contrato, producción, entrega con acta firmada y posventa.',
      comoFunciona: 'Toda regla de seguridad vive en la base de datos: el montador usa la misma app y nunca ve un valor. Las operaciones con dinero corren de una sola vez en Postgres y se verifican con pruebas.',
      numeros: ['pruebas automáticas de las reglas de negocio', 'pruebas de la base en un Postgres descartable', 'migraciones versionadas de la base', 'roles con permisos en la propia base'],
      passos: [
        { t: 'Presupuesto con el precio de la tienda', d: 'Placas, cantos y herrajes salen del catálogo de la tienda, con aviso cuando el precio tiene más de 30 días.' },
        { t: 'Un enlace por WhatsApp', d: 'El cliente abre el presupuesto en el celular, sin descargar nada y sin crear cuenta.' },
        { t: 'Aprobado con el dedo', d: 'Firma en la pantalla y el presupuesto se vuelve proyecto al instante, con las cuotas armadas.' },
        { t: 'Nada queda sin cobrar', d: 'Atrasadas, vence hoy y próximos días, con recibo en PDF y recordatorio amable por WhatsApp.' },
      ],
      telas: 'Pantallas de Ligno en la computadora y el celular: presupuestos, por cobrar e inicio',
      ficticio: 'Imágenes del modo demostración, con datos ficticios.',
    },
    diretorio: {
      nome: 'Diretório de Serviços',
      gancho: 'La guía del huésped de la red Swan Hotéis, en el celular, con el código QR de la habitación.',
      resumo: 'Wi-Fi, teléfonos, horarios, menús, servicios y políticas del hotel en 4 idiomas. Empezó como el Astrolábio, vendido al Swan Novo Hamburgo, y la red contrató la app para tres hoteles más.',
      unidadesTitulo: 'Hoteles de la red',
      unidades: [
        { nome: 'Novo Hamburgo', detalhe: 'Astrolábio, la primera versión' },
        { nome: 'Porto Alegre', detalhe: 'Swan Generation' },
        { nome: 'Caxias do Sul', detalhe: 'Swan Caxias' },
        { nome: 'Rio Grande', detalhe: 'Swan Rio Grande' },
      ],
      comoFunciona: 'Un solo código genera el sitio de cada hotel, con sus propios colores, logo y contenido. Los textos y precios están en archivos que el equipo del hotel actualiza sin programar.',
      entregasTitulo: 'Además del código',
      entregas: ['Manual de mantenimiento con imágenes', 'Capacitación de 2 horas para el equipo', 'Garantía de 90 días'],
      concierge: {
        nome: 'Digital Concierge',
        resumo: 'La misma idea como producto para cualquier hotel: una guía lista, adaptada a los colores y la información de cada uno. Dos hoteles fuera de la red evalúan hoy versiones con su propia marca.',
      },
      telas: 'Una pantalla de cada hotel de la red: Novo Hamburgo, Generation, Caxias y Rio Grande',
      secoes: ['Inicio', 'Check-in y check-out', 'Desayuno', 'Restaurante'],
    },
    itens: {
      leadManager: {
        nome: 'Verto',
        gancho: 'Del pedido de presupuesto a la facturación del evento, sin planillas de por medio.',
        resumo: 'CRM del área de eventos de un hotel, usado todos los días por el equipo. Reconoce al cliente que vuelve y muestra su historial, sigue cada propuesta hasta el cierre, avisa cuando falta un seguimiento por WhatsApp y lleva el evento cerrado a la planilla de facturación. También tiene paneles de conversión e ingresos, encuesta de satisfacción posevento y mailing que respeta la LGPD. La demo en línea usa datos ficticios y entra con un clic.',
      },
      familia: {
        nome: 'Gestão da Família',
        gancho: 'Finanzas y agenda de la pareja en una app instalada en el celular, actualizada en vivo en los dos aparatos.',
        resumo: 'PWA que mi esposa y yo usamos todos los días: gastos, facturas de tarjeta, cuotas, presupuesto y ahorros, más una agenda compartida de turnos y compromisos con notificaciones push. El motor financiero tiene pruebas automatizadas, y cada persona solo ve los datos de su propia familia, por regla en la base de datos.',
      },
      totemize: {
        nome: 'Totemize',
        gancho: 'Cualquier persona del equipo arma el arte del tótem de eventos en minutos, siempre con el estándar del hotel.',
        resumo: 'Nació de una necesidad del hotel. El tótem guía a los invitados hasta la sala de cada evento y, al mismo tiempo, muestra todo lo que pasa en el hotel: es publicidad de la empresa e invita a otras a hacer sus eventos allí. Pero armar ese arte dependía de un responsable y de varios programas. Creé una app de escritorio, sin conexión, que genera el video del tótem y el cartel de la puerta de la sala de forma estandarizada y bien terminada, para que cualquiera lo haga en ausencia del responsable. Una segunda app, de la gerencia, mantiene la lista de salas y envía actualizaciones con firma digital.',
      },
      restmenu: {
        nome: 'Irius Gastronomia',
        gancho: 'El pedido que el huésped hace en el celular aparece al instante en la cocina.',
        resumo: 'Menú digital del restaurante del hotel en 3 idiomas, con pedidos de room service, pago con PIX y tarjeta en fase final de integración y un panel en vivo para recepción y cocina. El dueño edita platos y precios sin tocar código.',
      },
    },
  },

  letreiro: ['De la base a la interfaz', 'Implementación', 'Capacitación', 'Tiempo real', 'PWA', 'Pruebas automáticas', 'Tres idiomas'],

  servicos: {
    titulo: 'Lo que aporto al equipo',
    lead: 'De la base de datos al día en que el equipo empieza a usarlo: me encargo de todo el sistema y hablo con quien lo va a usar antes de escribir la primera línea.',
    itens: [
      {
        t: 'Implementación y capacitación',
        d: 'Llevo el sistema del código a la rutina: mapeo el proceso con el equipo, configuro cada unidad, capacito a quien lo usa y escribo el manual de mantenimiento.',
        exemplo: 'En el Diretório de Serviços',
      },
      {
        t: 'De la base a la interfaz',
        d: 'Modelo PostgreSQL con constraints, triggers y Row Level Security, y construyo encima la interfaz en React y TypeScript.',
        exemplo: 'En el Verto',
      },
      {
        t: 'Un producto SaaS completo',
        d: 'Varias empresas en la misma instalación, cada una viendo solo sus datos, con roles y permisos en la base, aprobación por enlace con firma, PDFs, notificaciones y 443 pruebas automáticas.',
        exemplo: 'En Ligno',
      },
      {
        t: 'Pantallas para el uso diario',
        d: 'Interfaces responsivas y accesibles, en varios idiomas, con tema claro y oscuro, hechas para equipos que no son de tecnología.',
        exemplo: 'En el Irius Gastronomia',
      },
      {
        t: 'Tiempo real y PWA',
        d: 'Datos que se actualizan en vivo, notificaciones push, app instalable en el celular y pruebas automatizadas en los cálculos que importan.',
        exemplo: 'En Gestão da Família',
      },
      {
        t: 'Más allá del navegador',
        d: 'Cuando el problema lo pide, apps de escritorio sin conexión: generación de video con FFmpeg, PDF y actualizaciones con firma digital.',
        exemplo: 'En el Totemize',
      },
    ],
    processoTitulo: 'Cómo trabajo',
    processo: [
      { t: 'Entrego en partes pequeñas', d: 'Versiones cortas, probadas en uso real, en lugar de una gran entrega al final.' },
      { t: 'Escucho a quien lo usa', d: 'Años en la operación de un hotel me enseñaron a entender el problema antes de abrir el editor.' },
      { t: 'Dejo todo documentado', d: 'README, manual de mantenimiento y código legible para quien venga después de mí.' },
    ],
  },

  sobre: {
    titulo: 'Conozco la operación desde adentro',
    lead: 'Trabajo en hotelería desde 2019 y hoy soy coordinador de eventos. Pasé años del lado de quien usa los sistemas, y con esa mirada desarrollo e implemento.',
    foto: 'Foto de Vanov Moretto',
    itens: [
      {
        t: 'Software en producción',
        d: 'La guía digital que hice para el Swan Novo Hamburgo se convirtió en el Diretório de Serviços, adoptado por la red en tres hoteles más.',
      },
      {
        t: 'Me encargo de todo el sistema',
        d: 'De la base de datos a la pantalla: login, archivos, datos en tiempo real y la interfaz que usa el equipo.',
      },
      {
        t: 'Conozco el lado de quien lo usa',
        d: 'Hace más de diez años uso sistemas de gestión en el trabajo, como TOTVS Hotelaria, RD Station, Oracle MICROS y el CRM Bitrix24. Sé dónde se traba el usuario y cómo explicarlo.',
      },
      {
        t: 'Trabajo en tres idiomas',
        d: 'Portugués nativo, inglés y español fluidos. Pasé casi 2 años atendiendo a huéspedes de todo el mundo en los barcos de Norwegian Cruise Line.',
      },
    ],
    stackTitulo: 'Herramientas que uso',
    orbita: 'Tecnologías que uso',
    nucleo: 'Mi stack',
    dica: 'Pasa el mouse o toca una tecnología',
    legendaFront: 'Interfaz',
    legendaSistemas: 'Sistemas que opero',
    legendaBack: 'Datos y servidor',
  },

  contato: {
    titulo: '¿Hablamos?',
    lead: 'Busco puestos remotos de desarrollador full-stack o de implementación de software, también internacionales. Respondo rápido, en español, portugués o inglés.',
    escrever: 'Escribir',
    curriculo: 'Descargar currículum (PDF)',
    whatsappValor: 'Mensaje directo',
    endereco: 'hello@vanovmoretto.com',
    assunto: 'Puesto de desarrollo o implementación de software',
    whatsappMensagem: '¡Hola, Vanov! Vi tu portafolio y quiero hablar sobre un puesto.',
  },
  social: { email: 'E-mail', whatsapp: 'WhatsApp' },
  rodape: '© {{ano}} {{nome}}. Desarrollador full-stack.',
}

export default es
