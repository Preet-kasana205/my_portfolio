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
  dateLabel: string;
  organization: string;
  roleOrTitle: string;
  summary: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
  honestNote?: string;
  accentColor: string;
  accentRgb: string;
}

export interface LearningTrackItem {
  id: string;
  provider: string;
  title: string;
  kind: 'Certificate of Completion' | 'Participation Certificate' | 'Course Completion' | 'Active Learning Track';
  dateLabel: string;
  detail: string;
  credentialId?: string;
  evidenceUrl?: string;
  evidenceLabel?: string;
  accentColor: string;
  accentRgb: string;
}

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'gemini-4-sprints',
    category: 'event',
    status: 'Attended',
    dateLabel: '18 Dec 2026',
    organization: 'Google Gurugram Office · Gemini 4 Sprints',
    roleOrTitle: 'Idea Shortlisted & Sprint Build Day (KagazSetu)',
    summary:
      'Idea pitch shortlisted; built and deployed KagazSetu on-site at Google Gurugram office using FastAPI, Google ADK, Vertex AI, and Cloud Run.',
    evidenceUrl: 'https://github.com/Preet-kasana205/KagazSetu',
    evidenceLabel: 'KagazSetu Repo',
    honestNote: 'Hackathon/sprint attendance & build — not Google employment.',
    accentColor: '#FBBF24',
    accentRgb: '251, 191, 36',
  },
  {
    id: 'i4c-winter-2026',
    category: 'experience',
    status: 'Shortlisted',
    dateLabel: 'Dec 2026',
    organization: 'I4C (Indian Cyber Crime Coordination Centre)',
    roleOrTitle: 'Winter 2026 Internship Application',
    summary:
      'Application shortlisted following college verification in December 2026.',
    honestNote: 'Final selection outcome pending — listed strictly as Shortlisted, not Selected.',
    accentColor: '#FB7185',
    accentRgb: '251, 113, 133',
  },
  {
    id: 'code-relay-5',
    category: 'event',
    status: 'Finalist',
    dateLabel: 'Dec 2026 · Final Jan 15–17, 2027',
    organization: 'Code Relay 5.0 (AI for Bharat) · IIT Bhubaneswar',
    roleOrTitle: 'Team ByteCrew — Grievance Sahayak',
    summary:
      'Submitted Hindi/Hinglish governance grievance agent with human-approval gate on 9 Dec 2026; advancing to finals at IIT Bhubaneswar.',
    evidenceUrl: 'https://github.com/Preet-kasana205/grievance-sahayak',
    evidenceLabel: 'Grievance Sahayak Repo',
    accentColor: '#FB923C',
    accentRgb: '251, 146, 60',
  },
  {
    id: 'nasa-space-apps-2026',
    category: 'event',
    status: 'Participated',
    dateLabel: '14–15 Nov 2026',
    organization: 'NASA Space Apps Challenge 2026',
    roleOrTitle: 'Team Lead (THE DECIPHERS) — EarthTrend',
    summary:
      'Led team building a source-traceable climate trend detective over NASA GLDAS, MODIS Aqua, GPM IMERG, and ORAS5 observations. Earned "Galactic Problem Solver" participation certificate.',
    evidenceUrl: 'https://earthtrend-flax.vercel.app/',
    evidenceLabel: 'Live EarthTrend App',
    accentColor: '#2DD4BF',
    accentRgb: '45, 212, 191',
  },
  {
    id: 'build-arena-hackbriven',
    category: 'event',
    status: 'Attended',
    dateLabel: 'Oct 2026',
    organization: 'Microsoft Office · BuildArena Hackathon',
    roleOrTitle: 'BuildArena Hackathon — VoiceForge',
    summary:
      'Built VoiceForge, a voice-agent studio integrating Gemini API and ElevenLabs, during BuildArena Hackathon hosted at Microsoft office.',
    evidenceUrl: 'https://github.com/Preet-kasana205/voiceforge-ai',
    evidenceLabel: 'VoiceForge Repo',
    honestNote: 'Hackathon event attendance & build at Microsoft office.',
    accentColor: '#F472B6',
    accentRgb: '244, 114, 182',
  },
  {
    id: 'cryptonic-arena',
    category: 'experience',
    status: 'Completed',
    dateLabel: 'Jul – Aug 2026 (1 Month)',
    organization: 'Cryptonic Arena',
    roleOrTitle: 'Cybersecurity Intern',
    summary:
      'Built the WebRecon concurrent Python web reconnaissance tool and authored an incident-response report during a one-month internship.',
    evidenceUrl: 'https://github.com/Preet-kasana205/webrecon',
    evidenceLabel: 'WebRecon Repo',
    accentColor: '#A78BFA',
    accentRgb: '167, 139, 250',
  },
  {
    id: 'ibm-1m1b',
    category: 'experience',
    status: 'Completed',
    dateLabel: 'May – Jun 2026',
    organization: 'IBM SkillsBuild + 1M1B (AICTE)',
    roleOrTitle: 'Virtual Intern — AI for Sustainability',
    summary:
      'Built Delhi Air Guardian, an AI-powered Python/FastAPI AQI monitoring and health advisory backend generating threshold-based alerts for Delhi.',
    evidenceUrl: 'https://github.com/Preet-kasana205/delhi-air-guardian',
    evidenceLabel: 'Delhi Air Guardian Repo',
    accentColor: '#4ADE80',
    accentRgb: '74, 222, 128',
  },
  {
    id: 'bob-identity-trust',
    category: 'event',
    status: 'Participated',
    dateLabel: '2026',
    organization: 'Bank of Baroda Identity Trust Challenge 2026',
    roleOrTitle: 'UEBA Insider Threat Detection Platform',
    summary:
      'Submitted FastAPI + PostgreSQL behavioural baseline and 0–100 anomaly scoring platform with Streamlit triage dashboard.',
    evidenceUrl: 'https://youtu.be/6vDgRgMQG5o',
    evidenceLabel: 'YouTube Demo',
    accentColor: '#F59E0B',
    accentRgb: '245, 158, 11',
  },
  {
    id: 'akgec-cloud-cell',
    category: 'experience',
    status: 'Completed',
    dateLabel: 'Student Leadership · AKGEC',
    organization: 'Cloud Computing Cell, AKGEC',
    roleOrTitle: 'Backend Engineer & Team Lead',
    summary:
      'Led a five-person student engineering team, coordinated backend architecture decisions, enforced Git workflows, and conducted code reviews.',
    accentColor: '#34D399',
    accentRgb: '52, 211, 153',
  },
  {
    id: 'iiita-ctf',
    category: 'event',
    status: 'Participated',
    dateLabel: '2026',
    organization: 'IIIT Allahabad CTF',
    roleOrTitle: 'CTF Competitor',
    summary: 'Participated in security capture-the-flag challenges.',
    accentColor: '#C084FC',
    accentRgb: '192, 132, 252',
  },
  {
    id: 'cybergeek-ctf',
    category: 'event',
    status: 'Participated',
    dateLabel: '2026',
    organization: 'CyberGeek CTF 2026',
    roleOrTitle: 'Team ByteCrew',
    summary: 'Participated in CyberGeek CTF challenges with Team ByteCrew.',
    accentColor: '#5EEAD4',
    accentRgb: '94, 234, 212',
  },
];

export const LEARNING_TRACKS: LearningTrackItem[] = [
  {
    id: '1m1b-aicte-ibm',
    provider: '1M1B · AICTE · IBM SkillsBuild',
    title: 'AI for Sustainability Virtual Internship',
    kind: 'Certificate of Completion',
    dateLabel: 'May – Jun 2026 · Issued 01 Jul 2026',
    credentialId: 'INTERNSHIP_177676133869e739fae888f',
    detail: 'Completed virtual internship applying agentic AI, responsible AI, and sustainability concepts via Delhi Air Guardian.',
    evidenceUrl: 'https://github.com/Preet-kasana205/delhi-air-guardian',
    evidenceLabel: 'Delhi Air Guardian Repo',
    accentColor: '#4ADE80',
    accentRgb: '74, 222, 128',
  },
  {
    id: 'nasa-cert',
    provider: 'NASA Space Apps Challenge 2026',
    title: 'Galactic Problem Solver',
    kind: 'Participation Certificate',
    dateLabel: 'Nov 14–15, 2026',
    detail: 'Issued for EarthTrend team submission during NASA Space Apps Challenge 2026.',
    evidenceUrl: 'https://earthtrend-flax.vercel.app/',
    evidenceLabel: 'Live EarthTrend App',
    accentColor: '#2DD4BF',
    accentRgb: '45, 212, 191',
  },
  {
    id: 'cisco-intro-cyber',
    provider: 'Cisco Networking Academy',
    title: 'Introduction to Cybersecurity',
    kind: 'Course Completion',
    dateLabel: 'Mar 20, 2026',
    detail: 'Student-level credential covering online safety, threat vectors, vulnerabilities, and organizational defense basics.',
    accentColor: '#34D399',
    accentRgb: '52, 211, 153',
  },
  {
    id: 'cisco-networking-basics',
    provider: 'Cisco Networking Academy',
    title: 'Networking Basics',
    kind: 'Course Completion',
    dateLabel: 'Apr 11, 2026',
    detail: 'Student-level credential covering Ethernet, IPv4/IPv6 addressing, routing, protocols, and connectivity troubleshooting.',
    accentColor: '#5EEAD4',
    accentRgb: '94, 234, 212',
  },
  {
    id: 'iict-ai-readiness',
    provider: 'IICT & AI Skills House (with Google & YouTube)',
    title: 'Foundation Course on AI Readiness',
    kind: 'Course Completion',
    dateLabel: '01 Nov 2026',
    credentialId: 'IICT-22102675335',
    detail: 'Ministry of Information & Broadcasting certified foundational AI readiness program.',
    accentColor: '#FBBF24',
    accentRgb: '251, 191, 36',
  },
  {
    id: 'thm-holidays',
    provider: 'TryHackMe',
    title: 'Hacker Holidays (Summer 2026)',
    kind: 'Course Completion',
    dateLabel: '11 Aug 2026',
    credentialId: 'THM-DFZYILWEKQ',
    detail: 'Completed 14-day Byte Lotus seasonal security challenge rooms on TryHackMe.',
    evidenceUrl: 'https://tryhackme.com/p/Preet.kasana',
    evidenceLabel: 'TryHackMe Profile',
    accentColor: '#FB7185',
    accentRgb: '251, 113, 133',
  },
  {
    id: 'tryhackme-rooms',
    provider: 'TryHackMe',
    title: '45+ Hands-On Security Rooms (incl. AI/ML Security Path)',
    kind: 'Active Learning Track',
    dateLabel: '2026',
    detail: 'Practical Linux, network enumeration, web fundamentals, and defensive security labs.',
    evidenceUrl: 'https://tryhackme.com/p/Preet.kasana',
    evidenceLabel: 'View Profile',
    accentColor: '#F472B6',
    accentRgb: '244, 114, 182',
  },
  {
    id: 'aws-bootcamp',
    provider: 'AWS via Unstop',
    title: 'AWS Student AI Bootcamp',
    kind: 'Active Learning Track',
    dateLabel: 'Dec 2026',
    detail: 'Registered student participant attending December 2026 bootcamp sessions.',
    accentColor: '#FB923C',
    accentRgb: '251, 146, 60',
  },
];
