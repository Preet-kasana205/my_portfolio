export interface ProfileData {
  fullName: string;
  displayName: string;
  headline: string;
  subtitle: string;
  location: string;
  email: string;
  resumePath: string;
  education: {
    degree: string;
    institution: string;
    location: string;
    timeline: string;
    currentStatus: string;
  };
  links: {
    github: string;
    linkedin: string;
    leetcode: string;
    tryhackme: string;
  };
  aboutParagraphs: string[];
  focusPillars: {
    title: string;
    detail: string;
  }[];
  surfaceTelemetry: {
    label: string;
    value: string;
    href?: string;
  }[];
}

export const PROFILE: ProfileData = {
  fullName: 'Preet Kumar Kasana',
  displayName: 'Preet Kasana',
  headline: 'Backend Engineering · AI Systems · Cybersecurity',
  subtitle:
    'B.Tech ECE student building deterministic FastAPI backends, verifiable AI tool workflows, and defensive security instrumentation.',
  location: 'Ghaziabad, India (Delhi NCR)',
  email: 'kasanapreet123@gmail.com',
  resumePath: '/resume.pdf',
  education: {
    degree: 'B.Tech in Electronics & Communication Engineering',
    institution: 'Ajay Kumar Garg Engineering College (AKGEC), AKTU',
    location: 'Ghaziabad, India',
    timeline: '2024 – Expected 2028',
    currentStatus: '3rd Year · 5th Semester (Dec 2026)',
  },
  links: {
    github: 'https://github.com/Preet-kasana205',
    linkedin: 'https://www.linkedin.com/in/preet-kasana-3729a0223/',
    leetcode: 'https://leetcode.com/u/Preet_kasana1/',
    tryhackme: 'https://tryhackme.com/p/Preet.kasana',
  },
  aboutParagraphs: [
    'I am a 3rd-year Electronics & Communication Engineering undergraduate at AKGEC focused on building reliable backend services, structured APIs, and security-aware tooling.',
    'Rather than treating AI as magic or security as checklists, I focus on deterministic execution: moving phonetic matching, land-unit math, SHA-256 log deduplication, and Z-score risk scoring into testable Python modules behind clean FastAPI contracts.',
    'Currently sharpening C++ data structures and algorithms alongside Python/FastAPI backend architecture while integrating LLM APIs strictly as grounded tool layers.',
  ],
  focusPillars: [
    {
      title: 'Backend Engineering',
      detail:
        'FastAPI services, PostgreSQL & SQLAlchemy schemas, Alembic migrations, JWT/RBAC, background workers, and Pytest suites.',
    },
    {
      title: 'AI as a System Layer',
      detail:
        'Google ADK and Gemini APIs wired to deterministic tools, PII redaction pipelines, and explicit human-approval gates.',
    },
    {
      title: 'Defensive Security Tooling',
      detail:
        'Active student engineering in behavioural anomaly detection (UEBA), TCP/banner port scanning, and concurrent web reconnaissance.',
    },
  ],
  surfaceTelemetry: [
    {
      label: 'GitHub',
      value: '22+ public repos',
      href: 'https://github.com/Preet-kasana205',
    },
    {
      label: 'LeetCode',
      value: '202 solved · Rank 886,371',
      href: 'https://leetcode.com/u/Preet_kasana1/',
    },
    {
      label: 'Live API',
      value: 'KagazSetu · Cloud Run',
      href: 'https://kagazsetu-api-drdvkk7wba-el.a.run.app/health',
    },
  ],
};
