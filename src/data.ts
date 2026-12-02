export const perfil = {
  nome: 'Vanov Moretto',
  github: 'https://github.com/VanovMoretto',
  linkedin: 'https://www.linkedin.com/in/vanovmoretto/',
  whatsapp: '5514991190427',
  // caminho em public/, ex.: 'vanov.webp'. Sem foto, aparece o monograma.
  foto: 'vanov.webp' as string | undefined,
  // currículo em PDF em public/, ex.: 'curriculo.pdf'. Sem arquivo, o botão não aparece.
  curriculo: undefined as string | undefined,
}

export const linkWhatsApp = (mensagem: string) => `https://wa.me/${perfil.whatsapp}?text=${encodeURIComponent(mensagem)}`

export type Tech = { nome: string; cor: string }

export const front: Tech[] = [
  { nome: 'React', cor: '#1fa9d6' },
  { nome: 'TypeScript', cor: '#3178c6' },
  { nome: 'Tailwind CSS', cor: '#0ea5c6' },
  { nome: 'JavaScript', cor: '#e0b400' },
  { nome: 'CSS Modules', cor: '#7c5cf0' },
  { nome: 'i18next', cor: '#1f9e8f' },
  { nome: 'Vite', cor: '#9b5cf6' },
]

// sistemas de gestão que ele opera no trabalho (diferencial para vagas de implantação)
export const sistemas: Tech[] = [
  { nome: 'TOTVS Hotelaria', cor: '#4f8df5' },
  { nome: 'RD Station', cor: '#19b8a6' },
  { nome: 'Oracle MICROS', cor: '#e0533d' },
  { nome: 'Bitrix24', cor: '#2fc6f6' },
]

export const back: Tech[] = [
  { nome: 'Supabase', cor: '#2fb37b' },
  { nome: 'PostgreSQL', cor: '#336791' },
  { nome: 'Node.js', cor: '#5fa04e' },
]

export type Status = 'producao' | 'aprovado' | 'desenvolvimento' | 'uso' | 'venda' | 'pessoal' | 'piloto' | 'final' | 'cliente' | 'estudo'

const gh = 'https://github.com/VanovMoretto/'

// Ligno: repositório privado e app só com login; imagens do modo demonstração (dados fictícios)
export const ligno = {
  status: 'piloto' as Status,
  tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Cloudflare Pages', 'PWA', 'Vitest'],
  imagem: 'projetos/ligno.webp',
  numeros: [310, 133, 22, 4],
  // uma tela para cada passo da história do orçamento
  telas: [
    'projetos/ligno/app-orcamentos.webp',
    'projetos/ligno/app-aprovar.webp',
    'projetos/ligno/app-assinar.webp',
    'projetos/ligno/app-receber.webp',
  ],
}

// Diretório de Serviços: só imagens e texto (sem demo nem código, por contrato)
export const diretorio = {
  tags: ['React', 'TypeScript', 'i18next', 'Vite', 'CSS Modules'],
  unidades: ['producao', 'producao', 'producao', 'producao'] as Status[],
  // uma tela de cada hotel, na ordem das unidades (sem telefones nem preços, por contrato)
  telas: [
    'projetos/diretorio/novo-hamburgo.webp',
    'projetos/diretorio/generation.webp',
    'projetos/diretorio-caxias/app-cafe.webp',
    'projetos/diretorio/rio-grande.webp',
  ],
  concierge: { status: 'venda' as Status, demo: 'https://digital-concierge-5rj.pages.dev/' },
}

export type ProjetoId = 'leadManager' | 'totemize' | 'familia' | 'restmenu'

export type Projeto = {
  id: ProjetoId
  tags: string[]
  status: Status
  repo?: string
  demo?: string
  imagem: string
}

export const projetos: Projeto[] = [
  {
    id: 'leadManager',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    status: 'uso',
    repo: gh + 'lead-manager',
    demo: 'https://lead-manager-demo.vercel.app/login',
    imagem: 'projetos/lead-manager.webp',
  },
  {
    // app de desktop entregue ao hotel: sem código nem link
    id: 'totemize',
    tags: ['Node.js', 'JavaScript', 'FFmpeg', 'Fluent UI'],
    status: 'uso',
    imagem: 'projetos/totemize.webp',
  },
  {
    // repositório privado com dados da família: só imagens com dados fictícios
    id: 'familia',
    tags: ['React', 'TypeScript', 'TanStack Query', 'Supabase', 'PWA', 'Vitest'],
    status: 'pessoal',
    imagem: 'projetos/gestao-familia.webp',
  },
  {
    id: 'restmenu',
    tags: ['React', 'TypeScript', 'Supabase', 'i18next'],
    status: 'final',
    repo: gh + 'RestMenu',
    demo: 'https://vanovmoretto.github.io/RestMenu/',
    imagem: 'projetos/restmenu.webp',
  },
]

// trabalhos menores, sem destaque (hoje nenhum: o Coworking era projeto de estudo e saiu)
export const outrosProjetos: Projeto[] = []
