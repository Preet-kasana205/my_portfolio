export type SkillCategoryId =
  | 'languages'
  | 'backend'
  | 'databases-cloud'
  | 'ai'
  | 'security'
  | 'frontend-tools';

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  accent: string;
  description: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategoryId;
  roleContext: string;
  projectIds: string[];
  honestNote?: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    shortLabel: 'Languages',
    accent: '#FBBF24',
    description: 'Primary implementation and DSA languages used across backends and scripts.',
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    shortLabel: 'Backend',
    accent: '#34D399',
    description: 'Service contracts, ORM data modeling, auth, scheduling, and automated tests.',
  },
  {
    id: 'databases-cloud',
    label: 'Databases & Cloud',
    shortLabel: 'Data & Cloud',
    accent: '#2DD4BF',
    description: 'Relational and document stores, ephemeral staging, and serverless deployment.',
  },
  {
    id: 'ai',
    label: 'AI Engineering',
    shortLabel: 'AI Layer',
    accent: '#FB923C',
    description: 'LLM APIs and agent tools wired as deterministic layers over backend logic.',
  },
  {
    id: 'security',
    label: 'Cybersecurity & Networking',
    shortLabel: 'Security',
    accent: '#10B981',
    description: 'Hands-on student engineering in UEBA, port scanning, recon, and network fundamentals.',
  },
  {
    id: 'frontend-tools',
    label: 'Frontend & Tools',
    shortLabel: 'Frontend & Ops',
    accent: '#A8A29E',
    description: 'Interfaces, interactive dashboards, version control, and Linux workflows.',
  },
];

export const SKILLS: SkillNode[] = [
  // Languages
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    roleContext: 'Primary backend language for FastAPI services, security scanners, and deterministic tools.',
    projectIds: ['kagazsetu', 'ueba', 'sentinelpy', 'webrecon', 'grievance-sahayak', 'delhi-air-guardian'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'languages',
    roleContext: 'Primary language for Data Structures & Algorithms practice (176 problems solved on LeetCode).',
    projectIds: [],
    honestNote: 'Active DSA focus track for 2027 engineering interviews.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    roleContext: 'Typed client architecture, runtime statistical trend engines, and Express prototype tooling.',
    projectIds: ['earthtrend', 'voiceforge'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    roleContext: 'REST APIs, React frontends, and Express server routes.',
    projectIds: ['hospital-backend', 'grievance-sahayak', 'sentinelpy'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    roleContext: 'Relational schema design, indexed deduplication queries, and time-window analytics.',
    projectIds: ['ueba', 'sentinelpy'],
  },
  {
    id: 'bash',
    name: 'Bash & CLI',
    category: 'languages',
    roleContext: 'GCP infra bootstrap scripts, Cloud Run deploys, and Ubuntu developer automation.',
    projectIds: ['kagazsetu'],
  },

  // Backend & APIs
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    roleContext: 'Core async/sync REST API framework with Pydantic validation and OpenAPI docs.',
    projectIds: ['kagazsetu', 'ueba', 'sentinelpy', 'grievance-sahayak', 'delhi-air-guardian'],
  },
  {
    id: 'sqlalchemy',
    name: 'SQLAlchemy & Alembic',
    category: 'backend',
    roleContext: 'ORM models, JSONB parameter versioning, and reproducible schema migrations.',
    projectIds: ['ueba', 'sentinelpy'],
  },
  {
    id: 'jwt-rbac',
    name: 'JWT Auth & RBAC',
    category: 'backend',
    roleContext: 'Token authentication, password hashing, and role-scoped endpoint access control.',
    projectIds: ['sentinelpy', 'hospital-backend'],
  },
  {
    id: 'apscheduler',
    name: 'APScheduler & Workers',
    category: 'backend',
    roleContext: '60s automated log normalization loops and background scan polling architecture.',
    projectIds: ['ueba', 'sentinelpy'],
  },
  {
    id: 'pytest',
    name: 'Pytest',
    category: 'backend',
    roleContext: 'Unit and API test suites gating CI/CD builds and verifying auth/CRUD & deterministic tools.',
    projectIds: ['kagazsetu', 'ueba', 'sentinelpy', 'webrecon'],
  },
  {
    id: 'nodejs-express',
    name: 'Node.js & Express',
    category: 'backend',
    roleContext: 'Backend APIs for college systems and hackathon voice agent orchestration.',
    projectIds: ['voiceforge', 'hospital-backend'],
  },

  // Databases & Cloud
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'databases-cloud',
    roleContext: 'Primary relational store with JSONB payloads and indexed checksum lookups.',
    projectIds: ['ueba', 'sentinelpy'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases-cloud',
    roleContext: 'Relational database querying and schema fundamentals.',
    projectIds: [],
    honestNote: 'Coursework & backend fundamentals.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB / Mongoose',
    category: 'databases-cloud',
    roleContext: 'Document schemas for patient, doctor, billing, and prescription APIs.',
    projectIds: ['hospital-backend'],
  },
  {
    id: 'gcp-cloud-run',
    name: 'Cloud Run, Firestore & GCS',
    category: 'databases-cloud',
    roleContext: 'Scale-to-zero containers, Firestore state/rules, and 24h ephemeral GCS lifecycle staging.',
    projectIds: ['kagazsetu'],
  },
  {
    id: 'docker-vercel',
    name: 'Docker (Basic) & Vercel',
    category: 'databases-cloud',
    roleContext: 'Containerizing FastAPI services for Cloud Run and deploying Vite SPAs to Vercel.',
    projectIds: ['kagazsetu', 'earthtrend'],
  },

  // AI Engineering
  {
    id: 'gemini-vertex',
    name: 'Gemini API / Vertex AI',
    category: 'ai',
    roleContext: 'Multimodal document extraction, structured prompting, and audio fallback via google-genai.',
    projectIds: ['kagazsetu', 'voiceforge'],
    honestNote: 'Applied as an application feature layer — not custom ML model training.',
  },
  {
    id: 'google-adk',
    name: 'Google ADK & Tool Calling',
    category: 'ai',
    roleContext: 'Multi-step agent orchestration backed by deterministic Python verification tools and SSE traces.',
    projectIds: ['kagazsetu'],
  },
  {
    id: 'stt-voice',
    name: 'Speech-to-Text v2 & Voice AI',
    category: 'ai',
    roleContext: 'Regional audio transcription fallback and voice-first citizen workflows.',
    projectIds: ['kagazsetu', 'grievance-sahayak', 'voiceforge'],
  },

  // Cybersecurity & Networking
  {
    id: 'ueba-detection',
    name: 'UEBA & Anomaly Scoring',
    category: 'security',
    roleContext: '30-day rolling baselines, Z-score deviation rules, impossible travel, and weighted 0-100 risk scores.',
    projectIds: ['ueba'],
  },
  {
    id: 'port-scanning',
    name: 'Network Scanning & CVE Matching',
    category: 'security',
    roleContext: 'Concurrent TCP port scans, banner grabbing, local CVE classification, and slowapi throttling.',
    projectIds: ['sentinelpy'],
  },
  {
    id: 'web-recon',
    name: 'Web Recon & HTTP Security',
    category: 'security',
    roleContext: 'WHOIS, DNS records, CSP/HSTS header checks, SSL/TLS inspection, and Jinja2 risk reports.',
    projectIds: ['webrecon'],
  },
  {
    id: 'nmap-wireshark',
    name: 'Nmap, Wireshark & Linux',
    category: 'security',
    roleContext: 'Packet inspection basics, network discovery fundamentals, Ubuntu CLI, and 45+ TryHackMe rooms.',
    projectIds: ['sentinelpy', 'webrecon'],
    honestNote: 'Hands-on student foundation — not professional SOC employment.',
  },

  // Frontend & Tools
  {
    id: 'react-vite-tailwind',
    name: 'React, Tailwind & Vite',
    category: 'frontend-tools',
    roleContext: 'Interactive dashboards, bilingual citizen interfaces, and scientific visualization UIs.',
    projectIds: ['earthtrend', 'grievance-sahayak', 'sentinelpy', 'voiceforge'],
  },
  {
    id: 'streamlit',
    name: 'Streamlit & Plotly',
    category: 'frontend-tools',
    roleContext: 'Rapid security analyst triage views for inspecting alerts and risk timelines.',
    projectIds: ['ueba'],
  },
  {
    id: 'git-postman',
    name: 'Git, GitHub & Postman',
    category: 'frontend-tools',
    roleContext: 'Team branching workflows, PR reviews (AKGEC Cloud Computing Cell), and API testing.',
    projectIds: ['kagazsetu', 'ueba', 'sentinelpy', 'earthtrend', 'grievance-sahayak'],
  },
];
