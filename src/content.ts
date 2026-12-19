export interface Role {
  company: string;
  logo: string;
  logoAlt: string;
  logoShape?: 'square' | 'wide';
  title: string;
  org: string;
  where: string;
  range: string;
  summary: string;
  /** **double asterisks** emphasize key impact and terms */
  highlights: string[];
}

export interface Project {
  title: string;
  summary: string;
  stack: string;
  isLive?: boolean;
  links: {label: string; href: string}[];
}

export const NAME = 'Mohammad Waliduddin';
export const BIO =
  'Software Engineering student at York University in Toronto. Previously interned at Deloitte, the Ontario Government, and CIBC.';

export const EMAIL = 'walid40@my.yorku.ca';
export const RESUME = 'Mohammad_Waliduddin_Resume.pdf';

export const LINKS = [
  {label: 'GitHub', href: 'https://github.com/Waleeeeed88'},
  {label: 'LinkedIn', href: 'https://ca.linkedin.com/in/mohammad-waliduddin-918aa1244'},
];

export const EXPERIENCE: Role[] = [
  {
    company: 'Deloitte',
    logo: 'deloitte.svg',
    logoAlt: 'Deloitte logo',
    logoShape: 'wide',
    title: 'AI Platform Engineer Intern',
    org: 'Deloitte Canada, Innovation CoE',
    where: 'Toronto, ON',
    range: 'Sep 2026 – Dec 2026',
    summary:
      'Built file parsing and XML-native document workflows so agents could reliably read, verify, and edit M&A deal files.',
    highlights: [
      'Combined **open-source libraries with custom parsers** to give agents **XML-native interactions** across Word documents, **Excel formulas**, and **PowerPoint decks** used in M&A workflows.',
      'Built an **Excel–PDF cross-reference pipeline** that extracts figures from source PDFs, checks them against Excel valuation models, and flags mismatches for analysts.',
      'Supported multi-page document ingestion, OCR, and in-place file edits while preserving structure, formulas, and formatting.',
      'Deployed agent services on Google ADK and Kubernetes (Azure), cutting model latency by **30%** with end-to-end LLM and tool call tracing.',
      'Migrated risk-model agents from GPT-5.6 Terra to GPT-6.1 Sol on Microsoft Foundry (Responses API), with Azure Monitor Workbooks, token cost attribution, and prompt-injection tests.',
    ],
  },
  {
    company: 'Ontario Government',
    logo: 'ongov.png',
    logoAlt: 'Government of Ontario logo',
    logoShape: 'wide',
    title: 'Software Developer Intern',
    org: 'Ontario Government, CDIS Application',
    where: 'Toronto, ON',
    range: 'Sep 2025 – Aug 2026',
    summary: 'Developer tooling and production backend work across ministry programs.',
    highlights: [
      'Led a GitHub Copilot agents pilot with Microsoft on a **700K+ line codebase**.',
      'Cut latency by **30% across 3 ministry programs** by routing tasks to the smallest capable model.',
      'Built multi-agent workflows (LangGraph, AutoGen) for triage, code generation, and review used daily by **15–20 developers**.',
      'Owned a production migration to **Azure SQL** end to end, catching data integrity issues before release.',
      'Built **40+ Angular and Spring Boot components** adopted by **4 teams**.',
    ],
  },
  {
    company: 'CIBC',
    logo: 'cibc.png',
    logoAlt: 'CIBC logo',
    logoShape: 'square',
    title: 'Application Engineer Intern',
    org: 'CIBC, Enterprise Customer Information File (ECIF)',
    where: 'Toronto, ON',
    range: 'Sep 2024 – Dec 2024',
    summary: "Backend engineering on the bank's customer system of record.",
    highlights: [
      'Automated **8 weekly finance reports** in Java and SQL, saving **20+ analysts over 15 hours per week**.',
      'Shipped consent and access-control changes for **4,000+ users**, tested across **3 legacy systems**.',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Instacart for Agents',
    summary: 'Open-source npm package that keeps shopping agents inside a safe checkout flow.',
    stack: 'TypeScript, npm',
    links: [
      {label: 'npm', href: 'https://www.npmjs.com/package/instacart-for-agents'},
      {label: 'GitHub', href: 'https://github.com/Waleeeeed88/instacart-for-agents'},
    ],
  },
  {
    title: 'TechYork',
    summary: 'Full-stack platform with **100+ users** where York University students share projects, chat, and find jobs.',
    stack: 'Next.js, TypeScript, C#, ASP.NET Core, PostgreSQL',
    isLive: true,
    links: [{label: 'techyork.ca', href: 'https://techyork.ca'}],
  },
  {
    title: 'REAI Real Estate Predictor',
    summary: 'Price prediction model trained on **50K+ Canadian listings (R² 0.91)**, served behind a rate-limited Flask API.',
    stack: 'Python, XGBoost, Flask, Docker',
    isLive: true,
    links: [{label: 'aires.up.railway.app', href: 'https://aires.up.railway.app/'}],
  },
  {
    title: 'CLAI',
    summary: 'Multi-agent coding setup where agents split tasks, write code, and review each other over MCP.',
    stack: 'Python, MCP, OpenRouter',
    links: [{label: 'GitHub', href: 'https://github.com/Waleeeeed88/CLAI'}],
  },
];

export const SKILLS: {category: string; items: string}[] = [
  {category: 'Languages', items: 'Python, Java, TypeScript, SQL, C#, Bash'},
  {category: 'AI & Agents', items: 'Microsoft Foundry, Google ADK, LangGraph, AutoGen, MCP, Azure AI Search'},
  {category: 'Document Parsing', items: 'XML / OpenXML, Excel formulas, PowerPoint, PDF parsing, OCR'},
  {category: 'Backend & Web', items: 'Spring Boot, Flask, ASP.NET Core, Node.js, React, Next.js, Angular'},
  {category: 'Cloud & Data', items: 'Azure, AWS, Kubernetes, Docker, PostgreSQL, Azure SQL, Redis, CI/CD'},
];

export const EDUCATION = {
  logo: 'lassonde.png',
  logoAlt: 'Lassonde School of Engineering logo',
  degree: 'B.Eng. Software Engineering, Specialized Honours',
  school: 'York University, Lassonde School of Engineering',
  range: 'Expected 2028',
  coursework: 'Data Structures & Algorithms, Databases, Software Design, Computer Security',
};

export const INTERESTS = [
  'Politics',
  'Ancient & Medieval history',
  'Age of Exploration & colonial history',
  'Uncontacted communities',
  'Soccer',
  'Video games',
];
