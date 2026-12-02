const pt = {
  meta: {
    titulo: 'Vanov Moretto | Desenvolvedor full-stack e implantação de software',
    descricao: 'Vanov Moretto, desenvolvedor full-stack (React, TypeScript, Supabase) que também implanta software: configura, treina equipes e acompanha o uso. Sistemas em produção numa rede de hotéis. Aberto a vagas remotas, no Brasil ou no exterior, ou híbridas no RS.',
  },
  nav: { rotulo: 'Navegação principal', projetos: 'Projetos', servicos: 'Como trabalho', sobre: 'Sobre', contato: 'Fale comigo' },
  tema: { rotulo: 'Tema claro', escuro: 'Tema escuro', claro: 'Tema claro' },
  idioma: { rotulo: 'Idioma', escolher: 'Escolher idioma' },

  abertura: { papel: 'Desenvolvedor full-stack e implantação de software' },

  modo: {
    paraBasico: { pergunta: 'Sem tempo?', acao: 'Veja a versão direta', curto: 'Versão direta' },
    paraOusado: { pergunta: 'Quer ver mais?', acao: 'Veja a versão completa, com animações', curto: 'Versão completa' },
  },

  hero: {
    titulo: 'Desenvolvo e implanto sistemas que as equipes usam todo dia.',
    intro: 'Sou Vanov Moretto, desenvolvedor full-stack (React, TypeScript, Supabase). Além de programar, levo o sistema até a rotina: entendo o processo, configuro, treino quem vai usar e acompanho depois. Há mais de dez anos uso sistemas como TOTVS, RD Station, Oracle MICROS e Bitrix24 do lado de quem opera, e hoje meus sistemas rodam numa rede de hotéis.',
    disponivel: 'Aberto a vagas de desenvolvedor e de implantação',
    modelo: 'Remoto (Brasil e exterior) ou híbrido no RS',
    contato: 'Fale comigo',
    curriculo: 'Currículo (PDF)',
    verProjetos: 'Ver projetos',
    vitrine: 'O Ligno e o Diretório de Serviços, dois sistemas meus',
    prova: [
      'Guia do hóspede em produção nos 4 hotéis da rede Swan, a começar pelos 160 quartos do Novo Hamburgo',
      'CRM de eventos usado todo dia por uma equipe comercial',
      'SaaS para marcenarias com 443 testes automáticos',
    ],
  },

  manifesto: 'Código bom é o que a equipe usa na *segunda de manhã.* Eu desenvolvo, *implanto,* treino quem vai usar e fico por perto até o sistema virar *rotina.*',

  stack: {
    React: ['Ligno', 'Diretório de Serviços', 'Verto', 'Gestão da Família', 'Irius Gastronomia'],
    TypeScript: ['Ligno', 'Diretório de Serviços', 'Verto', 'Gestão da Família', 'Irius Gastronomia', 'Este portfólio'],
    'Tailwind CSS': ['Ligno', 'Verto', 'Gestão da Família'],
    JavaScript: ['Totemize (desktop)', 'Astrolábio (versão 1)'],
    'CSS Modules': ['Diretório de Serviços', 'Digital Concierge', 'Irius Gastronomia', 'Este portfólio'],
    i18next: ['Diretório de Serviços (4 idiomas)', 'Irius (3 idiomas)', 'Este portfólio (3 idiomas)'],
    Vite: ['Todos os projetos desde 2025'],
    Supabase: ['Ligno: multiempresa, login e arquivos', 'Verto: login, arquivos e segurança', 'Gestão da Família: tempo real e notificações', 'Irius: pedidos em tempo real'],
    PostgreSQL: ['Ligno: 22 migrações e 133 testes', 'Verto: regras de negócio em triggers e RLS', 'Gestão da Família', 'Irius Gastronomia'],
    'Node.js': ['Totemize: servidor local, FFmpeg e PDF'],
    'TOTVS Hotelaria': ['Reservas, check-in, faturamento e auditoria noturna em hotéis'],
    'RD Station': ['Leads das campanhas promocionais do hotel, painéis e gestão de vendas, junto com o Verto'],
    'Oracle MICROS': ['Pedidos e lançamentos de hóspedes a bordo da Norwegian Cruise Line'],
    Bitrix24: ['CRM comercial: busca e qualificação de leads'],
  },

  projetos: {
    titulo: 'Projetos que já estão funcionando',
    lead: 'Não são exercícios: cada um resolve um problema real e é usado todo dia por quem trabalha lá.',
    outros: 'Outros trabalhos',
    verOnline: 'Ver online',
    codigo: 'Código',
    ver: 'Ver',
    privado: 'Código privado',
    captura: 'Captura de tela do {{nome}}',
    status: {
      producao: 'Em produção',
      aprovado: 'Aprovado pela rede',
      desenvolvimento: 'Em desenvolvimento',
      uso: 'Em uso diário',
      venda: 'Produto para hotéis',
      pessoal: 'Uso diário em casa',
      piloto: 'Em piloto com uma marcenaria',
      final: 'Reta final',
      cliente: 'Cliente pagante',
      estudo: 'Projeto de estudo',
    },
    ligno: {
      nome: 'Ligno',
      gancho: 'O sistema da marcenaria, do pedido de orçamento ao pós-venda, no celular do marceneiro.',
      resumo: 'SaaS por assinatura para pequenas marcenarias, em que cada uma vê só os próprios dados. O orçamento puxa o preço das chapas e ferragens da loja, com aviso de preço velho, e o cliente aprova pelo link, assinando com o dedo. A aprovação vira projeto com parcelas, contrato, produção, entrega com termo assinado e pós-venda.',
      comoFunciona: 'Toda regra de segurança fica no banco: o montador usa o mesmo app e nunca vê um valor. As operações com dinheiro rodam de uma vez no Postgres e são conferidas por testes.',
      numeros: ['testes automáticos das regras de negócio', 'testes do banco, num Postgres descartável', 'migrações versionadas do banco', 'papéis com permissões no próprio banco'],
      passos: [
        { t: 'Orçamento com o preço da loja', d: 'Chapas, fitas e ferragens saem do catálogo da loja, com aviso quando o preço tem mais de 30 dias.' },
        { t: 'Um link pelo WhatsApp', d: 'O cliente abre o orçamento no celular, sem baixar nada e sem criar conta.' },
        { t: 'Aprovado com o dedo', d: 'Ele assina na tela e o orçamento vira projeto na hora, com as parcelas montadas.' },
        { t: 'Nada fica sem receber', d: 'Atrasadas, vence hoje e próximos dias, com recibo em PDF e lembrete educado pelo WhatsApp.' },
      ],
      telas: 'Telas do Ligno no computador e no celular: orçamentos, a receber e início',
      ficticio: 'Imagens do modo demonstração, com dados fictícios.',
    },
    diretorio: {
      nome: 'Diretório de Serviços',
      gancho: 'O guia do hóspede da rede Swan Hotéis, no celular, pelo QR Code do quarto.',
      resumo: 'Wi-Fi, telefones, horários, cardápios, serviços e políticas do hotel em 4 idiomas. Começou como o Astrolábio, vendido ao Swan Novo Hamburgo, e a rede contratou o app para mais três hotéis.',
      unidadesTitulo: 'Hotéis da rede',
      unidades: [
        { nome: 'Novo Hamburgo', detalhe: 'Astrolábio, a primeira versão' },
        { nome: 'Porto Alegre', detalhe: 'Swan Generation' },
        { nome: 'Caxias do Sul', detalhe: 'Swan Caxias' },
        { nome: 'Rio Grande', detalhe: 'Swan Rio Grande' },
      ],
      comoFunciona: 'Um único código gera o site de cada hotel, com cores, logo e conteúdo próprios. Os textos e preços ficam em arquivos que a equipe do hotel atualiza sem programar.',
      entregasTitulo: 'Além do código',
      entregas: ['Manual de manutenção com imagens', 'Treinamento de 2 horas para a equipe', 'Garantia de 90 dias'],
      concierge: {
        nome: 'Digital Concierge',
        resumo: 'A mesma ideia como produto para qualquer hotel: um guia pronto, adaptado às cores e às informações de cada um. Já ganhou versões com a marca de dois hotéis de fora da rede, hoje em avaliação.',
      },
      telas: 'Uma tela de cada hotel da rede: Novo Hamburgo, Generation, Caxias e Rio Grande',
      secoes: ['Início', 'Check-in e check-out', 'Café da manhã', 'Restaurante'],
    },
    itens: {
      leadManager: {
        nome: 'Verto',
        gancho: 'Do pedido de orçamento ao faturamento do evento, sem planilha no meio do caminho.',
        resumo: 'CRM do setor de eventos de um hotel, usado todo dia pela equipe. Reconhece o cliente que volta e mostra o histórico dele, acompanha cada proposta até fechar, avisa quando falta follow-up pelo WhatsApp e leva o evento fechado para a planilha de faturamento. Tem ainda painéis de conversão e receita, pesquisa de satisfação pós-evento e mailing que respeita a LGPD. A demo online usa dados fictícios e entra com um clique.',
      },
      familia: {
        nome: 'Gestão da Família',
        gancho: 'Finanças e agenda do casal num app instalado no celular, atualizado ao vivo nos dois aparelhos.',
        resumo: 'PWA que eu e minha esposa usamos todo dia: gastos, faturas de cartão, parcelas, orçamento e caixinhas, mais uma agenda compartilhada de escalas e compromissos com notificações push. O motor financeiro tem testes automatizados, e cada pessoa só enxerga os dados da própria família, por regra no banco.',
      },
      totemize: {
        nome: 'Totemize',
        gancho: 'Qualquer pessoa da equipe monta a arte do totem de eventos em minutos, sempre no padrão do hotel.',
        resumo: 'Nasceu de uma dor do hotel. O totem orienta os convidados até a sala de cada evento e, ao mesmo tempo, mostra tudo o que está acontecendo na casa: é propaganda da empresa e convite para que outras façam eventos ali. Só que montar essa arte dependia de um responsável e de vários programas. Criei um app de desktop, offline, que gera o vídeo do totem e a placa da porta da sala de forma padronizada e bem acabada, para qualquer pessoa fazer na ausência do responsável. Um segundo app, da gerência, mantém a lista de salas e envia atualizações com assinatura digital.',
      },
      restmenu: {
        nome: 'Irius Gastronomia',
        gancho: 'O pedido feito no celular do hóspede aparece na hora na cozinha.',
        resumo: 'Cardápio digital do restaurante do hotel em 3 idiomas, com pedidos de room service, pagamento por PIX e cartão em fase final de integração e um painel ao vivo para recepção e cozinha. O dono edita pratos e preços sem mexer em código.',
      },
    },
  },

  letreiro: ['Do banco à interface', 'Implantação', 'Treinamento', 'Tempo real', 'PWA', 'Testes automáticos', 'Três idiomas'],

  servicos: {
    titulo: 'O que eu levo para o time',
    lead: 'Do banco de dados ao dia em que a equipe começa a usar: cuido do sistema inteiro e converso com quem vai usar antes de escrever a primeira linha.',
    itens: [
      {
        t: 'Implantação e treinamento',
        d: 'Levo o sistema do código à rotina: mapeio o processo com a equipe, configuro cada unidade, treino quem vai usar e escrevo o manual de manutenção.',
        exemplo: 'No Diretório de Serviços',
      },
      {
        t: 'Do banco à interface',
        d: 'Modelo o PostgreSQL com constraints, triggers e Row Level Security, e construo em cima dele a interface em React e TypeScript.',
        exemplo: 'No Verto',
      },
      {
        t: 'Produto SaaS completo',
        d: 'Várias empresas na mesma instalação, cada uma vendo só os próprios dados, com papéis e permissões no banco, aprovação por link com assinatura, PDFs, notificações e 443 testes automáticos.',
        exemplo: 'No Ligno',
      },
      {
        t: 'Telas para quem usa todo dia',
        d: 'Interfaces responsivas e acessíveis, em vários idiomas, com tema claro e escuro, feitas para equipes que não são de tecnologia.',
        exemplo: 'No Irius Gastronomia',
      },
      {
        t: 'Tempo real e PWA',
        d: 'Dados que atualizam ao vivo, notificações push, app instalável no celular e testes automatizados nos cálculos que importam.',
        exemplo: 'Na Gestão da Família',
      },
      {
        t: 'Além do navegador',
        d: 'Quando o problema pede, apps de desktop offline: geração de vídeo com FFmpeg, PDF e atualizações com assinatura digital.',
        exemplo: 'No Totemize',
      },
    ],
    processoTitulo: 'Como eu trabalho',
    processo: [
      { t: 'Entrego em partes pequenas', d: 'Versões curtas, testadas em uso real, em vez de uma grande entrega no fim.' },
      { t: 'Ouço quem usa', d: 'Anos na operação de hotel me ensinaram a entender o problema antes de abrir o editor.' },
      { t: 'Deixo tudo documentado', d: 'README, manual de manutenção e código legível para quem vier depois de mim.' },
    ],
  },

  sobre: {
    titulo: 'Conheço a operação por dentro',
    lead: 'Trabalho com hotelaria desde 2019 e hoje sou coordenador de eventos. Passei anos do lado de quem usa sistema, e é com esse olhar que eu desenvolvo e implanto.',
    foto: 'Foto de Vanov Moretto',
    itens: [
      {
        t: 'Software em produção',
        d: 'O guia digital que fiz para o Swan Novo Hamburgo virou o Diretório de Serviços, adotado pela rede em mais três hotéis.',
      },
      {
        t: 'Cuido do sistema inteiro',
        d: 'Do banco de dados à tela: login, arquivos, dados em tempo real e a interface que a equipe usa.',
      },
      {
        t: 'Conheço o lado de quem usa',
        d: 'Há mais de dez anos uso sistemas de gestão no trabalho, como TOTVS Hotelaria, RD Station, Oracle MICROS e o CRM Bitrix24. Sei onde o usuário trava e como explicar.',
      },
      {
        t: 'Trabalho em três idiomas',
        d: 'Português nativo, inglês e espanhol fluentes. Foram quase 2 anos atendendo hóspedes do mundo todo em navios da Norwegian Cruise Line.',
      },
    ],
    stackTitulo: 'Ferramentas que uso',
    orbita: 'Tecnologias que uso',
    nucleo: 'Minha stack',
    dica: 'Passe o mouse ou toque em uma tecnologia',
    legendaFront: 'Interface',
    legendaSistemas: 'Sistemas que opero',
    legendaBack: 'Dados e servidor',
  },

  contato: {
    titulo: 'Vamos conversar?',
    lead: 'Procuro vagas de desenvolvedor full-stack ou de implantação de software, remotas (no Brasil ou no exterior) ou híbridas no Rio Grande do Sul. Respondo rápido, em português, inglês ou espanhol.',
    escrever: 'Escrever',
    curriculo: 'Baixar currículo (PDF)',
    whatsappValor: 'Mensagem direta',
    endereco: 'contato@vanovmoretto.com',
    assunto: 'Vaga de desenvolvimento ou implantação de software',
    whatsappMensagem: 'Olá, Vanov! Vi seu portfólio e quero conversar sobre uma vaga.',
  },
  social: { email: 'E-mail', whatsapp: 'WhatsApp' },
  rodape: '© {{ano}} {{nome}}. Desenvolvedor full-stack.',
}

export type Mensagens = typeof pt
export default pt
