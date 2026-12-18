export type TimelineStatus =
  | 'Completed'
  | 'Finalist'
  | 'Shortlisted'
  | 'Participated'
  | 'Attended'
  | 'Winner';

export interface TimelineItem {
  id: string;
  category: 'experience' | 'event';
  status: TimelineStatus;
  verified: boolean;
  dateLabel: string;
  organization: string;
  roleOrTitle: string;
  summary: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
  honestNote?: string;
}

export interface LearningTrackItem {
  id: string;
  provider: string;
  title: string;
  kind: 'Participation Certificate' | 'Course Completion' | 'Active Learning Track';
  verified: boolean;
  dateLabel: string;
  detail: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'gemini-4-sprints',
    category: 'event',
    status: 'Attended',
    verified: true,
    dateLabel: '18 Dec 2026',
    organization: 'Google Gurugram Office · Gemini 4 Sprints',
    roleOrTitle: 'Idea Shortlisted & Sprint Build Day (KagazSetu)',
    summary:
      'Idea pitch shortlisted; built and deployed KagazSetu on-site at Google Gurugram office using FastAPI, Google ADK, Vertex AI, and Cloud Run.',
    evidenceUrl: 'https://github.com/Preet-kasana205/KagazSetu',
    evidenceLabel: 'KagazSetu Repo',
    honestNote: 'Hackathon/sprint attendance & build — not Google employment.',
  },
  {
    id: 'i4c-winter-2026',
    category: 'experience',
    status: 'Shortlisted',
    verified: true,
    dateLabel: 'Dec 2026',
    organization: 'I4C (Indian Cyber Crime Coordination Centre)',
    roleOrTitle: 'Winter 2026 Internship Application',
    summary:
      'Application shortlisted following college verification in December 2026.',
    honestNote: 'Final selection outcome pending — listed strictly as Shortlisted, not Selected.',
  },
  {
    id: 'code-relay-5',
    category: 'event',
    status: 'Finalist',
    verified: true,
    dateLabel: 'Dec 2026 · Final Jan 15–17, 2027',
    organization: 'Code Relay 5.0 (AI for Bharat) · IIT Bhubaneswar',
    roleOrTitle: 'Team ByteCrew — Grievance Sahayak',
    summary:
      'Submitted Hindi/Hinglish governance grievance agent with human-approval gate on 9 Dec 2026; advancing to finals at IIT Bhubaneswar.',
    evidenceUrl: 'https://github.com/Preet-kasana205/grievance-sahayak',
    evidenceLabel: 'Grievance Sahayak Repo',
  },
  {
    id: 'nasa-space-apps-2026',
    category: 'event',
    status: 'Participated',
    verified: true,
    dateLabel: '14–15 Nov 2026',
    organization: 'NASA Space Apps Challenge 2026',
    roleOrTitle: 'Team Lead (THE DECIPHERS) — EarthTrend',
    summary:
      'Led team building a source-traceable climate trend detective over NASA GLDAS, MODIS Aqua, GPM IMERG, and ORAS5 observations. Earned "Galactic Problem Solver" participation certificate.',
    evidenceUrl: 'https://earthtrend-flax.vercel.app/',
    evidenceLabel: 'Live EarthTrend App',
  },
  {
    id: 'cryptonic-arena',
    category: 'experience',
    status: 'Completed',
    verified: true,
    dateLabel: 'Jul – Aug 2026 (1 Month)',
    organization: 'Cryptonic Arena',
    roleOrTitle: 'Cybersecurity Intern',
    summary:
      'Built the WebRecon concurrent Python web reconnaissance tool and authored an incident-response report during a one-month internship.',
    evidenceUrl: 'https://github.com/Preet-kasana205/webrecon',
    evidenceLabel: 'WebRecon Repo',
  },
  {
    id: 'bob-identity-trust',
    category: 'event',
    status: 'Participated',
    verified: true,
    dateLabel: '2026',
    organization: 'Bank of Baroda Identity Trust Challenge 2026',
    roleOrTitle: 'UEBA Insider Threat Detection Platform',
    summary:
      'Submitted FastAPI + PostgreSQL behavioural baseline and 0–100 anomaly scoring platform with Streamlit triage dashboard.',
    evidenceUrl: 'https://youtu.be/6vDgRgMQG5o',
    evidenceLabel: 'YouTube Demo',
  },
  {
    id: 'akgec-cloud-cell',
    category: 'experience',
    status: 'Completed',
    verified: true,
    dateLabel: 'Needs Verification (Term Dates)',
    organization: 'Cloud Computing Cell, AKGEC',
    roleOrTitle: 'Backend Engineer & Team Lead',
    summary:
      'Led a five-person student engineering team, coordinated backend architecture decisions, enforced Git workflows, and conducted code reviews.',
    honestNote: 'Exact tenure start/end dates marked Needs Verification.',
  },
  {
    id: 'ibm-1m1b',
    category: 'experience',
    status: 'Completed',
    verified: true,
    dateLabel: 'Needs Verification (Exact Dates)',
    organization: 'IBM SkillsBuild + 1M1B',
    roleOrTitle: 'Virtual Intern — Sustainability & AI',
    summary:
      'Built Delhi Air Guardian, a Python/FastAPI AQI advisory backend generating threshold-based health alerts from environmental datasets (private repo).',
    honestNote: 'Exact dates/duration and Round 2 certificate link marked Needs Verification.',
  },
  {
    id: 'iiita-ctf',
    category: 'event',
    status: 'Participated',
    verified: true,
    dateLabel: 'Needs Verification',
    organization: 'IIIT Allahabad CTF',
    roleOrTitle: 'CTF Competitor',
    summary: 'Participated in security capture-the-flag challenges.',
    honestNote: 'Exact event date and team placement marked Needs Verification.',
  },
  {
    id: 'cybergeek-ctf',
    category: 'event',
    status: 'Participated',
    verified: false,
    dateLabel: 'Needs Verification',
    organization: 'CyberGeek CTF 2026',
    roleOrTitle: 'Team ByteCrew',
    summary: 'Participated in CyberGeek CTF challenges with Team ByteCrew.',
    honestNote: 'Date and official participation link marked Needs Verification.',
  },
  {
    id: 'build-arena-hackbriven',
    category: 'event',
    status: 'Attended',
    verified: false,
    dateLabel: 'Needs Verification',
    organization: 'Microsoft Office · Build Arena / HackBriven',
    roleOrTitle: 'Event Attendee / Builder',
    summary: 'Attended builder event hosted at Microsoft office.',
    honestNote: 'Event attendance only (not employment); exact date/proof marked Needs Verification.',
  },
];

export const LEARNING_TRACKS: LearningTrackItem[] = [
  {
    id: 'nasa-cert',
    provider: 'NASA Space Apps 2026',
    title: 'Galactic Problem Solver',
    kind: 'Participation Certificate',
    verified: true,
    dateLabel: '15 Nov 2026',
    detail: 'Issued for EarthTrend team submission during NASA Space Apps Challenge 2026.',
  },
  {
    id: 'cisco-cyber',
    provider: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity & Networking Basics / Essentials',
    kind: 'Course Completion',
    verified: true,
    dateLabel: 'Completed (Exact Date: Needs Verification)',
    detail: 'Foundational coursework in network protocols, IP addressing, and security fundamentals.',
  },
  {
    id: 'tryhackme-rooms',
    provider: 'TryHackMe',
    title: '45+ Hands-On Rooms (incl. AI/ML Security Path)',
    kind: 'Active Learning Track',
    verified: true,
    dateLabel: 'Ongoing · 2026',
    detail: 'Practical Linux, network enumeration, web fundamentals, and defensive security labs.',
  },
  {
    id: 'aws-bootcamp',
    provider: 'AWS via Unstop',
    title: 'AWS Student AI Bootcamp',
    kind: 'Active Learning Track',
    verified: true,
    dateLabel: 'Dec 2026 (Attending Webinars)',
    detail: 'Registered student participant attending December 2026 bootcamp sessions.',
  },
  {
    id: 'palo-alto',
    provider: 'Palo Alto Networks',
    title: 'Cybersecurity Fundamentals',
    kind: 'Course Completion',
    verified: false,
    dateLabel: 'Needs Verification',
    detail: 'Course completion awaiting date/credential link confirmation.',
  },
  {
    id: 'google-ai-essentials',
    provider: 'Google',
    title: 'Google AI Essentials & Prompting Essentials',
    kind: 'Course Completion',
    verified: false,
    dateLabel: 'Needs Verification',
    detail: 'Course completions awaiting credential link confirmation.',
  },
  {
    id: 'iict-ai',
    provider: 'IICT',
    title: 'AI Readiness Course',
    kind: 'Course Completion',
    verified: false,
    dateLabel: 'Needs Verification',
    detail: 'Course completion awaiting credential link confirmation.',
  },
  {
    id: 'thm-holidays',
    provider: 'TryHackMe',
    title: 'Hacker Holidays 2026',
    kind: 'Active Learning Track',
    verified: false,
    dateLabel: 'Needs Verification',
    detail: 'Seasonal CTF/event track awaiting completion link confirmation.',
  },
];
