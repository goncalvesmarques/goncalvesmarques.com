// Single source of truth for the site's content, in every language.
// Values in [brackets] are placeholders to replace before launch.

export type Lang = 'en' | 'pt-br';

export const langs: Lang[] = ['en', 'pt-br'];

export const htmlLang: Record<Lang, string> = { en: 'en', 'pt-br': 'pt-BR' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', 'pt-br': 'pt_BR' };
export const homePath: Record<Lang, string> = { en: '/', 'pt-br': '/pt-br/' };

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'pt-br' : 'en';
}

/** Facts that do not change with the language. */
export const profile = {
  url: 'https://goncalvesmarques.com',
  name: 'Victor Gonçalves',
  email: 'hello@goncalvesmarques.com',
  github: 'https://github.com/goncalvesmarques',
  linkedin: 'https://www.linkedin.com/in/[your-handle]',
  cvPath: '/cv.pdf',
  languages: ['English', 'Portuguese'],
  knowsAbout: ['Node.js', 'TypeScript', 'Python', 'Kubernetes', 'Terraform', 'RAG', 'LLM agents', 'MCP'],
};

const en = {
  role: 'Backend Engineer',
  title: 'Victor Gonçalves — Backend Engineer',
  description:
    'Backend engineer building reliable APIs, microservices and AI-powered products with Node.js, TypeScript and Python on Kubernetes.',
  headline: 'Backend engineer building reliable APIs and AI‑powered products.',
  intro:
    'I design services in Node.js, TypeScript and Python, run them on Kubernetes, and ship LLM features that hold up in production.',
  location: 'Brazil · UTC−3',
  availability: 'Open to remote roles',
  skip: 'Skip to content',
  nav: { work: 'Work', experience: 'Experience', writing: 'Writing', contact: 'Contact', main: 'Main' },
  ui: {
    search: 'Search',
    openMenu: 'Open command menu',
    theme: 'Theme',
    themeSystem: 'System theme',
    themeLight: 'Light theme',
    themeDark: 'Dark theme',
    langSwitch: 'Language',
  },
  hero: { cv: 'Download CV', terminalLabel: 'Terminal showing a sample API response with my profile', openTo: 'remote · LATAM / US / EU' },
  servicesLabel: 'Live services',
  services: [
    { host: 'api.', note: 'Public REST API with OpenAPI docs you can try in the browser.', status: 'planned' },
    { host: 'docs.', note: 'Chat With Your Docs — live RAG demo: upload a PDF and ask.', status: 'planned' },
    { host: 'status.', note: 'Uptime and latency for everything above, measured from outside.', status: 'planned' },
  ],
  status: { up: 'up', planned: 'soon' },
  sections: { work: 'Selected work', experience: 'Experience', writing: 'Writing', stack: 'Stack' },
  labels: { decision: 'Decision', result: 'Result', caseStudy: 'Case study →', repo: 'Repo', live: 'Live', minutes: 'min' },
  projects: [
    {
      name: 'Chat With Your Docs',
      summary: 'RAG app: upload documents, ask questions, get answers with citations to the source passage.',
      flow: 'ingest → chunk → embed → retrieve → answer',
      decision: '[Why this vector store and chunking strategy]',
      result: '[p95 latency, answer accuracy]',
      stack: ['Node.js', 'TypeScript', 'LLM', 'vector DB'],
      links: { caseStudy: '#work', repo: 'https://github.com/victorgmrqs/chat-with-your-docs', live: '' },
    },
    {
      name: 'SkillCraft',
      summary: '[One-line pitch.] Full-stack product split into an API service and a web client.',
      flow: 'sc-frontend → sc-api → [database]',
      decision: '[Key architecture trade-off]',
      result: '[Users, throughput or outcome]',
      stack: ['Node.js', 'TypeScript', '[frontend]'],
      links: { caseStudy: '#work', repo: '', live: '' },
    },
    {
      name: 'Demo platform',
      summary: 'On-demand demos on a VPS, AWS or my homelab, provisioned with Terraform and gone within an hour.',
      flow: 'request → Terraform → k3s + tunnel → teardown',
      decision: 'No inbound ports anywhere: every target is reached through a Cloudflare Tunnel.',
      result: '[Time to ready, cost per demo]',
      stack: ['Terraform', 'Kubernetes', 'Cloudflare', 'GitHub Actions'],
      links: { caseStudy: '#work', repo: 'https://github.com/goncalvesmarques/demo-platform', live: '' },
    },
  ],
  experience: [
    {
      period: '[2023 — 2026]',
      role: 'Backend Engineer',
      company: '[Company]',
      summary: 'Microservices on Kubernetes, GitLab CI/CD pipelines and AI tooling — [one measurable impact].',
    },
    { period: '[2020 — 2023]', role: '[Role]', company: '[Company]', summary: '[What you owned and the result.]' },
    { period: '[YYYY — YYYY]', role: '[Role]', company: '[Company]', summary: '[What you owned and the result.]' },
  ],
  posts: [
    { date: '[Mon 2026]', minutes: 6, title: 'Generating technical docs from GitLab MR diffs with MCP and an LLM', href: '#writing' },
    { date: '[Mon 2026]', minutes: 8, title: 'An agentic loop that works through a Jira backlog — what broke first', href: '#writing' },
    { date: '[Mon 2026]', minutes: 5, title: 'Running a Kubernetes homelab for portfolio demos', href: '#writing' },
  ],
  stack: [
    { group: 'Languages', items: 'TypeScript, Node.js, Python' },
    { group: 'Backend', items: 'REST, microservices, [queues], [ORM]' },
    { group: 'Data', items: '[PostgreSQL], [Redis], vector stores' },
    { group: 'Infra', items: 'Kubernetes, Docker, Terraform, GitLab CI/CD' },
    { group: 'AI', items: 'RAG, MCP servers, LLM agents' },
  ],
  contact: {
    title: 'Hiring for a backend or AI engineering role?',
    sub: 'I usually reply within a day. English or Portuguese.',
    cv: 'CV (PDF)',
  },
  footer: { builtWith: 'Built with Astro + TypeScript', source: 'source' },
  palette: {
    label: 'Command menu',
    placeholder: 'Type a command or search…',
    inputLabel: 'Type a command',
    empty: 'No results.',
    goWork: 'Go to work',
    goExperience: 'Go to experience',
    goWriting: 'Go to writing',
    goStack: 'Go to stack',
    contact: 'Contact',
    cv: 'Download CV',
    github: 'Open GitHub',
    linkedin: 'Open LinkedIn',
    theme: 'Switch theme',
    language: 'Ver em português',
  },
  // Shown on a page in the OTHER language to suggest this one.
  banner: { question: 'Prefer English?', action: 'Switch to English', dismiss: 'Dismiss' },
  notFound: { title: 'This page does not exist.', back: 'Back to home' },
};

type Content = typeof en;

const ptBr: Content = {
  role: 'Engenheiro Backend',
  title: 'Victor Gonçalves — Engenheiro Backend',
  description:
    'Engenheiro backend que constrói APIs confiáveis, microsserviços e produtos com IA usando Node.js, TypeScript e Python no Kubernetes.',
  headline: 'Engenheiro backend que constrói APIs confiáveis e produtos com IA.',
  intro:
    'Desenho serviços em Node.js, TypeScript e Python, rodo tudo no Kubernetes e coloco em produção funcionalidades com LLM que aguentam o uso real.',
  location: 'Brasil · UTC−3',
  availability: 'Aberto a vagas remotas',
  skip: 'Pular para o conteúdo',
  nav: { work: 'Projetos', experience: 'Experiência', writing: 'Artigos', contact: 'Contato', main: 'Principal' },
  ui: {
    search: 'Buscar',
    openMenu: 'Abrir menu de comandos',
    theme: 'Tema',
    themeSystem: 'Tema do sistema',
    themeLight: 'Tema claro',
    themeDark: 'Tema escuro',
    langSwitch: 'Idioma',
  },
  hero: {
    cv: 'Baixar currículo',
    terminalLabel: 'Terminal mostrando uma resposta de API de exemplo com o meu perfil',
    openTo: 'remoto · LATAM / EUA / Europa',
  },
  servicesLabel: 'Serviços no ar',
  services: [
    { host: 'api.', note: 'API REST pública com documentação OpenAPI para testar no navegador.', status: 'planned' },
    { host: 'docs.', note: 'Chat With Your Docs — demo de RAG ao vivo: envie um PDF e pergunte.', status: 'planned' },
    { host: 'status.', note: 'Disponibilidade e latência de tudo acima, medidas de fora.', status: 'planned' },
  ],
  status: { up: 'no ar', planned: 'em breve' },
  sections: { work: 'Projetos em destaque', experience: 'Experiência', writing: 'Artigos', stack: 'Stack' },
  labels: { decision: 'Decisão', result: 'Resultado', caseStudy: 'Estudo de caso →', repo: 'Repositório', live: 'Ao vivo', minutes: 'min' },
  projects: [
    {
      name: 'Chat With Your Docs',
      summary: 'App de RAG: envie documentos, faça perguntas e receba respostas citando o trecho de origem.',
      flow: 'ingestão → chunking → embeddings → busca → resposta',
      decision: '[Por que este banco vetorial e esta estratégia de chunking]',
      result: '[Latência p95, precisão das respostas]',
      stack: ['Node.js', 'TypeScript', 'LLM', 'banco vetorial'],
      links: { caseStudy: '#work', repo: 'https://github.com/victorgmrqs/chat-with-your-docs', live: '' },
    },
    {
      name: 'SkillCraft',
      summary: '[Descrição em uma linha.] Produto full-stack dividido em um serviço de API e um cliente web.',
      flow: 'sc-frontend → sc-api → [banco de dados]',
      decision: '[Principal trade-off de arquitetura]',
      result: '[Usuários, throughput ou resultado]',
      stack: ['Node.js', 'TypeScript', '[frontend]'],
      links: { caseStudy: '#work', repo: '', live: '' },
    },
    {
      name: 'Plataforma de demos',
      summary: 'Demos sob demanda numa VPS, na AWS ou no meu homelab, criadas com Terraform e apagadas em até uma hora.',
      flow: 'pedido → Terraform → k3s + túnel → remoção',
      decision: 'Nenhuma porta de entrada aberta: todo acesso passa por um Cloudflare Tunnel.',
      result: '[Tempo até ficar pronta, custo por demo]',
      stack: ['Terraform', 'Kubernetes', 'Cloudflare', 'GitHub Actions'],
      links: { caseStudy: '#work', repo: 'https://github.com/goncalvesmarques/demo-platform', live: '' },
    },
  ],
  experience: [
    {
      period: '[2023 — 2026]',
      role: 'Engenheiro Backend',
      company: '[Empresa]',
      summary: 'Microsserviços no Kubernetes, pipelines de CI/CD no GitLab e ferramentas de IA — [um impacto mensurável].',
    },
    { period: '[2020 — 2023]', role: '[Cargo]', company: '[Empresa]', summary: '[Pelo que você era responsável e o resultado.]' },
    { period: '[AAAA — AAAA]', role: '[Cargo]', company: '[Empresa]', summary: '[Pelo que você era responsável e o resultado.]' },
  ],
  posts: [
    { date: '[mês 2026]', minutes: 6, title: 'Gerando documentação técnica a partir de diffs de MR no GitLab com MCP e LLM', href: '#writing' },
    { date: '[mês 2026]', minutes: 8, title: 'Um loop de agentes que trabalha um backlog do Jira — o que quebrou primeiro', href: '#writing' },
    { date: '[mês 2026]', minutes: 5, title: 'Um homelab com Kubernetes para demos de portfólio', href: '#writing' },
  ],
  stack: [
    { group: 'Linguagens', items: 'TypeScript, Node.js, Python' },
    { group: 'Backend', items: 'REST, microsserviços, [filas], [ORM]' },
    { group: 'Dados', items: '[PostgreSQL], [Redis], bancos vetoriais' },
    { group: 'Infra', items: 'Kubernetes, Docker, Terraform, GitLab CI/CD' },
    { group: 'IA', items: 'RAG, servidores MCP, agentes com LLM' },
  ],
  contact: {
    title: 'Contratando para uma vaga de backend ou engenharia de IA?',
    sub: 'Costumo responder em até um dia. Em português ou inglês.',
    cv: 'Currículo (PDF)',
  },
  footer: { builtWith: 'Feito com Astro + TypeScript', source: 'código-fonte' },
  palette: {
    label: 'Menu de comandos',
    placeholder: 'Digite um comando ou busque…',
    inputLabel: 'Digite um comando',
    empty: 'Nenhum resultado.',
    goWork: 'Ir para projetos',
    goExperience: 'Ir para experiência',
    goWriting: 'Ir para artigos',
    goStack: 'Ir para stack',
    contact: 'Contato',
    cv: 'Baixar currículo',
    github: 'Abrir GitHub',
    linkedin: 'Abrir LinkedIn',
    theme: 'Trocar tema',
    language: 'View in English',
  },
  banner: { question: 'Prefere ler em português?', action: 'Ver em português', dismiss: 'Fechar' },
  notFound: { title: 'Esta página não existe.', back: 'Voltar ao início' },
};

export const content: Record<Lang, Content> = { en, 'pt-br': ptBr };
