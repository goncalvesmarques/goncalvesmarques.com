// Single source of truth for the site's content.
// Values in [brackets] are placeholders to replace before launch.

export const site = {
  url: 'https://goncalvesmarques.com',
  name: 'Victor Gonçalves',
  role: 'Backend Engineer',
  title: 'Victor Gonçalves — Backend Engineer',
  description:
    'Backend engineer building reliable APIs, microservices and AI-powered products with Node.js, TypeScript and Python on Kubernetes.',
  headline: 'Backend engineer building reliable APIs and AI‑powered products.',
  intro:
    'I design services in Node.js, TypeScript and Python, run them on Kubernetes, and ship LLM features that hold up in production.',
  location: 'Brazil · UTC−3',
  availability: 'Open to remote roles',
  email: 'hello@goncalvesmarques.com',
  github: 'https://github.com/goncalvesmarques',
  linkedin: 'https://www.linkedin.com/in/[your-handle]',
  cvPath: '/cv.pdf',
  languages: ['English', 'Portuguese'],
};

export const services = [
  {
    host: 'api.',
    note: 'Public REST API with OpenAPI docs you can try in the browser.',
    status: 'planned',
  },
  {
    host: 'docs.',
    note: 'Chat With Your Docs — live RAG demo: upload a PDF and ask.',
    status: 'planned',
  },
  {
    host: 'status.',
    note: 'Uptime and latency for everything above, measured from outside.',
    status: 'planned',
  },
];

export const projects = [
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
];

export const experience = [
  {
    period: '[2023 — 2026]',
    role: 'Backend Engineer',
    company: '[Company]',
    summary: 'Microservices on Kubernetes, GitLab CI/CD pipelines and AI tooling — [one measurable impact].',
  },
  {
    period: '[2020 — 2023]',
    role: '[Role]',
    company: '[Company]',
    summary: '[What you owned and the result.]',
  },
  {
    period: '[YYYY — YYYY]',
    role: '[Role]',
    company: '[Company]',
    summary: '[What you owned and the result.]',
  },
];

export const posts = [
  { date: '[Mon 2026]', minutes: 6, title: 'Generating technical docs from GitLab MR diffs with MCP and an LLM', href: '#writing' },
  { date: '[Mon 2026]', minutes: 8, title: 'An agentic loop that works through a Jira backlog — what broke first', href: '#writing' },
  { date: '[Mon 2026]', minutes: 5, title: 'Running a Kubernetes homelab for portfolio demos', href: '#writing' },
];

export const stack = [
  { group: 'Languages', items: 'TypeScript, Node.js, Python' },
  { group: 'Backend', items: 'REST, microservices, [queues], [ORM]' },
  { group: 'Data', items: '[PostgreSQL], [Redis], vector stores' },
  { group: 'Infra', items: 'Kubernetes, Docker, Terraform, GitLab CI/CD' },
  { group: 'AI', items: 'RAG, MCP servers, LLM agents' },
];
