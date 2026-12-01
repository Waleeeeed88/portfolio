export interface Role {
  company: string;
  where: string;
  start: string;
  range: string;
  logo: string;
  logoAlt: string;
  title: string;
  org: string;
  summary: string;
  /** **double asterisks** mark the numbers to emphasise */
  highlights: string[];
  impact: {value: string; label: string}[];
  /** handwritten margin note */
  note: string;
  tags: string[];
}

export interface Project {
  title: string;
  image: string;
  imageAlt: string;
  isLive?: boolean;
  note?: string;
  summary: string;
  tags: string[];
  links: {label: string; href: string}[];
}

export const EMAIL = 'walid40@my.yorku.ca';
export const RESUME = 'Mohammad_Waliduddin_Resume.pdf';

export const EXPERIENCE: Role[] = [
  {
    company: 'Deloitte',
    where: 'Toronto, ON',
    start: '2026',
    range: 'Sep 2026 to now',
    logo: 'deloitte.svg',
    logoAlt: 'Deloitte logo',
    title: 'AI Infrastructure Engineer Intern',
    org: 'Deloitte Canada, Innovation CoE',
    note: '← right now',
    summary: 'Infrastructure for an agentic platform that Strategy and Risk practitioners use on M&A deals.',
    highlights: [
      'Migrated the risk-model agents from **GPT-5.6 Terra** to **GPT-6.1 Sol** on Microsoft Foundry: tool calling moved to the Responses API, evals re-run before cutover.',
      'Excel–PDF cross-reference engine for M&A: agents pull figures from source PDFs and check them against Excel valuation models, flagging mismatches for analysts.',
      'Agents as backend services on Google ADK + Kubernetes (Azure), cutting model latency **30%**, with tracing on every LLM and tool call.',
      'Gave the agents Excel editing, plus file processing and in-place edits for Excel and Word documents.',
      'OCR and image-recognition pipeline, tuned for latency and cost.',
      'Data pipelines that build knowledge bases on Azure AI Search for M&A finance and strategy tools.',
      'Observability in Azure Monitor Workbooks: TPM, latency and errors per agent, keeping Sol inside Foundry capacity.',
      'Cost backend that attributes token spend to each agent, feeding cost controls and pricing dashboards.',
      'Guardrails and test suites covering prompt injection and data leakage.',
    ],
    impact: [
      {value: '30%', label: 'lower model latency'},
      {value: '100%', label: 'of LLM + tool calls traced'},
    ],
    tags: ['Microsoft Foundry', 'Responses API', 'Google ADK', 'Kubernetes', 'Azure AI Search', 'Azure Monitor', 'Python'],
  },
  {
    company: 'Ontario Government',
    where: 'Toronto, ON',
    start: '2025',
    range: 'Sep 2025 to Aug 2026',
    logo: 'ongov.png',
    logoAlt: 'Government of Ontario logo',
    title: 'Software Developer Intern (Co-op)',
    org: 'Ontario Government, CDIS Application',
    note: 'a full year here',
    summary: 'AI tooling for ministry developers, and the production systems underneath.',
    highlights: [
      'Led a GitHub Copilot agents pilot with Microsoft on a **700K+ line** codebase.',
      'Cut latency **30%** across **3 ministry programs** by routing each task to the smallest model that could handle it.',
      'Multi-agent workflows (LangGraph, AutoGen) for triage, code generation and code review, used daily by **15–20 developers**.',
      'Owned a production migration to Azure SQL end to end, catching data integrity issues before release.',
      'Built **40+** Angular and Spring Boot components adopted by **4 teams**.',
    ],
    impact: [
      {value: '700K+', label: 'lines in the pilot codebase'},
      {value: '30%', label: 'lower latency, 3 programs'},
      {value: '15–20', label: 'developers using it daily'},
    ],
    tags: ['GitHub Copilot', 'LangGraph', 'AutoGen', 'Azure SQL', 'Angular', 'Spring Boot'],
  },
  {
    company: 'CIBC',
    where: 'Toronto, ON',
    start: '2024',
    range: 'Sep to Dec 2024',
    logo: 'cibc.png',
    logoAlt: 'CIBC logo',
    title: 'Application Engineer Intern',
    note: 'first co-op!',
    org: 'CIBC, Enterprise Customer Information File (ECIF)',
    summary: "Work on the bank's customer system of record.",
    highlights: [
      'Saved **20+ analysts 15+ hours a week** by automating **8 weekly finance reports** (Java, SQL).',
      "Shipped consent and access-control changes to the customer system of record for **4,000+ users**, tested at every integration point across **3 legacy systems**.",
    ],
    impact: [
      {value: '15+ h', label: 'saved per week'},
      {value: '4,000+', label: 'users on the change'},
    ],
    tags: ['Java', 'SQL', 'Jenkins'],
  },
];

export const EDUCATION = {
  range: '2022 to 2028',
  logo: 'lassonde.png',
  logoAlt: 'Lassonde School of Engineering logo',
  title: 'B.Eng. Software Engineering, Specialized Honours',
  org: 'York University, Lassonde School of Engineering',
  tags: ['Data Structures & Algorithms', 'Databases', 'Software Design', 'Computer Security'],
};

export const PROJECTS: Project[] = [
  {
    title: 'Instacart for Agents',
    image: 'project-instacart.png',
    imageAlt: 'Instacart for Agents package screenshot',
    note: 'yes, it’s on npm',
    summary: 'Open-source npm package that keeps AI shopping agents inside a safe checkout flow.',
    tags: ['TypeScript', 'npm', 'Codex plugin'],
    links: [
      {label: 'npm', href: 'https://www.npmjs.com/package/instacart-for-agents'},
      {label: 'GitHub', href: 'https://github.com/Waleeeeed88/instacart-for-agents'},
    ],
  },
  {
    title: 'TechYork',
    image: 'project-techyork.png',
    imageAlt: 'TechYork platform screenshot',
    isLive: true,
    note: '100+ students use this',
    summary: 'Full-stack platform with 100+ users where York students share projects, chat, and find jobs.',
    tags: ['Next.js', 'TypeScript', 'C#', 'ASP.NET Core', 'PostgreSQL'],
    links: [{label: 'techyork.ca', href: 'https://techyork.ca'}],
  },
  {
    title: 'REAI real estate predictor',
    image: 'project-reai.png',
    imageAlt: 'REAI real estate price predictor screenshot',
    isLive: true,
    note: 'R² 0.91, not bad',
    summary: 'Price model trained on 50K+ Canadian listings (R² 0.91), live behind a rate-limited Flask API.',
    tags: ['Python', 'XGBoost', 'Flask', 'Docker'],
    links: [{label: 'aires.up.railway.app', href: 'https://aires.up.railway.app/'}],
  },
  {
    title: 'CLAI multi-agent coding',
    image: 'project-clai.png',
    imageAlt: 'CLAI multi-agent workflow screenshot',
    summary:
      'A multi-agent coding setup I built before multi-agent coding became a trend, and before I knew you could combine AI subscriptions for it. Agents split up a task, wrote the code and reviewed each other over MCP. Keeping it going ran into compliance and cost problems, so it stayed a passion project, but it taught me a lot about multi-agent systems in general.',
    tags: ['Python', 'MCP', 'OpenRouter'],
    links: [{label: 'GitHub', href: 'https://github.com/Waleeeeed88/CLAI'}],
  },
];

// Skills, one line per job they do. Items with RECEIPTS are clickable.
export const SKILLS: {lead: string; items: string[]}[] = [
  {lead: 'I write', items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'C#', 'Bash']},
  {lead: 'I build agents with', items: ['OpenAI Responses API', 'Google ADK', 'LangGraph', 'AutoGen', 'MCP']},
  {lead: 'I ground them in documents with', items: ['RAG', 'Azure AI Search', 'OCR']},
  {lead: 'I keep them honest with', items: ['LLM evals', 'Tracing', 'Guardrails', 'Azure Monitor']},
  {lead: 'I deploy them on', items: ['Microsoft Foundry', 'Kubernetes', 'Docker', 'Azure', 'AWS', 'Linux']},
  {lead: 'Their data lives in', items: ['PostgreSQL', 'Azure SQL', 'Redis']},
  {lead: 'Backends in', items: ['Spring Boot', 'Flask', 'ASP.NET Core', 'Node.js']},
  {lead: 'Front ends in', items: ['React', 'Next.js', 'Angular']},
  {lead: 'Shipped through', items: ['CI/CD', 'Jenkins', 'GitHub Actions']},
];

export const RECEIPTS: Record<string, [where: string, what: string][]> = {
  Python: [
    ['Deloitte', 'agent services on Google ADK'],
    ['REAI', 'XGBoost price model + Flask API'],
    ['CLAI', 'multi-agent coding over MCP'],
  ],
  Java: [
    ['CIBC', '8 weekly finance reports, automated'],
    ['Ontario', 'Spring Boot components for 4 teams'],
  ],
  TypeScript: [
    ['Instacart for Agents', 'published npm package'],
    ['TechYork', 'Next.js front end, 100+ users'],
  ],
  SQL: [
    ['Ontario', 'production migration to Azure SQL'],
    ['CIBC', 'report queries for 20+ analysts'],
  ],
  'C#': [['TechYork', 'ASP.NET Core backend']],
  'OpenAI Responses API': [['Deloitte', 'moved agent tool calling off Chat Completions']],
  'Google ADK': [['Deloitte', 'agents as backend services, 30% lower latency']],
  LangGraph: [['Ontario', 'triage / codegen / review workflows']],
  AutoGen: [['Ontario', 'multi-agent workflows, 15–20 devs daily']],
  'Microsoft Foundry': [['Deloitte', 'Terra → Sol migration, capacity tracking']],
  MCP: [['CLAI', 'agents reviewing each other']],
  RAG: [['Deloitte', 'knowledge bases built from deal material']],
  'Azure AI Search': [['Deloitte', 'retrieval behind the M&A finance and strategy tools']],
  OCR: [['Deloitte', 'image recognition tuned for latency and cost']],
  Tracing: [['Deloitte', 'every LLM and tool call traced']],
  Guardrails: [['Deloitte', 'test suites for prompt injection and data leakage']],
  'Azure Monitor': [['Deloitte', 'TPM, latency and errors per agent']],
  'Azure SQL': [['Ontario', 'production migration, end to end']],
  Jenkins: [['CIBC', 'scheduled report automation']],
  'LLM evals': [['Deloitte', 're-ran agent evals before model cutover']],
  Kubernetes: [['Deloitte', 'agent services on AKS']],
  Docker: [['REAI', 'containerised Flask API']],
  Azure: [
    ['Deloitte', 'AKS, AI Search, Monitor Workbooks'],
    ['Ontario', 'Azure SQL migration'],
  ],
  PostgreSQL: [['TechYork', 'app database']],
  'Spring Boot': [['Ontario', '40+ components']],
  Angular: [['Ontario', '40+ components']],
  Flask: [['REAI', 'rate-limited prediction API']],
  'ASP.NET Core': [['TechYork', 'backend API']],
  'Next.js': [['TechYork', 'front end']],
};

// Where the business need met the build.
export const BRIDGE: {who: string; need: string; built: string; where: string}[] = [
  {
    who: 'M&A analysts',
    need: 'had to trust that the numbers in a valuation model matched the source documents',
    built: 'Excel–PDF cross-reference engine that flags every mismatch',
    where: 'Deloitte',
  },
  {
    who: 'Practice leads',
    need: 'needed AI spend they could explain and price',
    built: 'per-agent token cost attribution feeding pricing dashboards',
    where: 'Deloitte',
  },
  {
    who: 'PMs and BAs',
    need: 'waited on developers just to see a prototype',
    built: 'Copilot workflow that turns design specs into working code',
    where: 'Ontario',
  },
  {
    who: 'Finance analysts',
    need: 'lost 15+ hours a week assembling reports by hand',
    built: '8 weekly reports, automated end to end',
    where: 'CIBC',
  },
  {
    who: 'Compliance',
    need: 'needed new consent and access rules on the customer system of record',
    built: 'changes for 4,000+ users, tested across 3 legacy systems',
    where: 'CIBC',
  },
];

export const DATA_WORK = [
  'ETL jobs',
  'Data quality checks',
  'Azure SQL migration',
  'Knowledge-base pipelines',
  'Token + latency telemetry',
  'SQL reporting',
];

export const LINKS = [
  {label: 'LinkedIn', href: 'https://ca.linkedin.com/in/mohammad-waliduddin-918aa1244'},
  {label: 'GitHub', href: 'https://github.com/Waleeeeed88'},
];
