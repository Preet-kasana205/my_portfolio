export interface GitHubRepoItem {
  name: string;
  fullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  isFork: boolean;
  isCollab?: boolean;
  homepage: string | null;
  htmlUrl: string;
  updatedAt: string;
}

export const GITHUB_USERNAME = 'Preet-kasana205';
export const COLLAB_REPO = 'priyansh019/network-scanner';
export const SNAPSHOT_DATE = '2026-12-18';

export const VERIFIED_GITHUB_FALLBACK: GitHubRepoItem[] = [
  {
    name: 'KagazSetu',
    fullName: 'Preet-kasana205/KagazSetu',
    description:
      'Voice-first pre-submission reconciliation for rural welfare & DBT (Python, FastAPI, Google ADK, Vertex AI, Cloud Run).',
    language: 'Python',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: 'https://kagazsetu-api-drdvkk7wba-el.a.run.app/',
    htmlUrl: 'https://github.com/Preet-kasana205/KagazSetu',
    updatedAt: '2026-12-18T08:04:00Z',
  },
  {
    name: 'ueba-project',
    fullName: 'Preet-kasana205/ueba-project',
    description: 'User & Entity behaviour analytics (UEBA) platform for insider threat detection.',
    language: 'Python',
    stars: 3,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/ueba-project',
    updatedAt: '2026-07-09T05:20:36Z',
  },
  {
    name: 'network-scanner (SentinelPy)',
    fullName: 'priyansh019/network-scanner',
    description: 'Collaborative network security scanner — FastAPI/JWT/SQLAlchemy backend + concurrent Python scanner.',
    language: 'Python',
    stars: 0,
    forks: 1,
    isFork: false,
    isCollab: true,
    homepage: 'https://network-scanner-2-umx2.onrender.com',
    htmlUrl: 'https://github.com/priyansh019/network-scanner',
    updatedAt: '2026-07-08T17:31:22Z',
  },
  {
    name: 'grievance-sahayak',
    fullName: 'Preet-kasana205/grievance-sahayak',
    description:
      'Grievance Sahayak — voice-first Hindi/Hinglish governance grievance agent (Code Relay 5.0, AI for Bharat). FastAPI prototype: classify, duplicate check, Hindi draft, human approval gate, tracking ID.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/grievance-sahayak',
    updatedAt: '2026-12-09T06:44:15Z',
  },
  {
    name: 'earthtrend',
    fullName: 'Preet-kasana205/earthtrend',
    description:
      'Earth System Trend Detective (NASA Space Apps Challenge Nov 2026) — source-traceable Pacific & Indian Monsoon explorer.',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: 'https://earthtrend-flax.vercel.app',
    htmlUrl: 'https://github.com/Preet-kasana205/earthtrend',
    updatedAt: '2026-11-14T15:34:14Z',
  },
  {
    name: 'webrecon',
    fullName: 'Preet-kasana205/webrecon',
    description:
      'Modular concurrent Python web reconnaissance framework with risk-ranked Jinja2 HTML security reports.',
    language: 'Python',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/webrecon',
    updatedAt: '2026-07-26T16:00:01Z',
  },
  {
    name: 'delhi-air-guardian',
    fullName: 'Preet-kasana205/delhi-air-guardian',
    description:
      'AI-Powered Air Quality Monitoring & Health Advisory Assistant (Delhi) — Python, FastAPI, SQLAlchemy, Alembic, APScheduler.',
    language: 'Python',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/delhi-air-guardian',
    updatedAt: '2026-12-18T16:50:50Z',
  },
  {
    name: 'voiceforge-ai',
    fullName: 'Preet-kasana205/voiceforge-ai',
    description: 'Built for BuildArena Hackathon — voice-agent studio using TypeScript, Express, React 19, Gemini API, and ElevenLabs.',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/voiceforge-ai',
    updatedAt: '2026-10-29T14:40:48Z',
  },
  {
    name: 'hospital-backend',
    fullName: 'Preet-kasana205/hospital-backend',
    description: 'College backend project built with Node.js, Express 5, MongoDB/Mongoose, and JWT.',
    language: 'JavaScript',
    stars: 1,
    forks: 1,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/hospital-backend',
    updatedAt: '2026-06-29T04:53:58Z',
  },
  {
    name: 'port_scanner',
    fullName: 'Preet-kasana205/port_scanner',
    description: 'Foundational Python TCP port scanning script.',
    language: 'Python',
    stars: 1,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/port_scanner',
    updatedAt: '2026-06-29T04:53:55Z',
  },
  {
    name: 'business-insights-dashboard',
    fullName: 'Preet-kasana205/business-insights-dashboard',
    description: 'Python analytics dashboard exploration.',
    language: 'Python',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/business-insights-dashboard',
    updatedAt: '2026-08-02T10:30:48Z',
  },
  {
    name: 'placement-data-analyzer',
    fullName: 'Preet-kasana205/placement-data-analyzer',
    description: 'Exploratory Jupyter Notebook analyzing placement datasets.',
    language: 'Jupyter Notebook',
    stars: 0,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/placement-data-analyzer',
    updatedAt: '2026-07-16T07:59:13Z',
  },
  {
    name: 'weather-app',
    fullName: 'Preet-kasana205/weather-app',
    description: 'Early Python API integration exercise.',
    language: 'Python',
    stars: 1,
    forks: 0,
    isFork: false,
    homepage: null,
    htmlUrl: 'https://github.com/Preet-kasana205/weather-app',
    updatedAt: '2026-06-29T04:53:56Z',
  },
];

export interface LeetCodeSnapshot {
  username: string;
  profileUrl: string;
  snapshotDate: string;
  rank: number;
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  acceptedSubmissions: number;
  badges: string[];
  languages: { name: string; solved: number }[];
  topics: { name: string; count: number }[];
  focusNote: string;
}

export const LEETCODE_SNAPSHOT: LeetCodeSnapshot = {
  username: 'Preet_kasana1',
  profileUrl: 'https://leetcode.com/u/Preet_kasana1/',
  snapshotDate: '2026-12-18',
  rank: 886371,
  totalSolved: 202,
  easy: 134,
  medium: 65,
  hard: 3,
  acceptedSubmissions: 279,
  badges: ['50 Days 2026', '100 Days 2026'],
  languages: [
    { name: 'C++', solved: 176 },
    { name: 'Python3', solved: 41 },
    { name: 'Python', solved: 1 },
  ],
  topics: [
    { name: 'Array', count: 152 },
    { name: 'Hash Table', count: 58 },
    { name: 'Two Pointers', count: 41 },
    { name: 'Sorting', count: 39 },
    { name: 'Math', count: 33 },
    { name: 'Binary Search', count: 18 },
    { name: 'Dynamic Programming', count: 11 },
    { name: 'Monotonic Stack', count: 5 },
    { name: 'Backtracking', count: 4 },
  ],
  focusNote:
    'Current DSA focus (Jan–Feb 2027 plan): strengthening Linked Lists, Trees, Heaps, Graphs (DFS/BFS), and timed Medium problem solving in C++.',
};

export const TRYHACKME_PROFILE = {
  username: 'Preet.kasana',
  profileUrl: 'https://tryhackme.com/p/Preet.kasana',
  roomsCompleted: '45+',
  highlightTrack: 'AI/ML Security Path & Hacker Holidays 2026',
  certificateId: 'THM-DFZYILWEKQ',
};
