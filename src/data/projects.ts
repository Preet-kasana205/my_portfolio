export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  layer: 'intake' | 'processing' | 'deterministic' | 'storage' | 'output';
}

export interface ProjectItem {
  id: string;
  slug: string;
  featured: boolean;
  stationCode: string;
  depthLabel: string;
  title: string;
  tagline: string;
  contextBadge: string;
  statusBadge: string;
  statusTone: 'live' | 'video' | 'prototype' | 'private';
  accentColor: string;
  accentRgb: string;
  repoUrl?: string;
  liveUrl?: string;
  demoVideoUrl?: string;
  problem: string;
  solution: string;
  stack: string[];
  architectureNodes: ArchitectureNode[];
  engineeringDecisions: string[];
  limitations: string[];
  skillIds: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kagazsetu',
    slug: 'kagazsetu',
    featured: true,
    stationCode: 'STN-01',
    depthLabel: '210m · Upper Mesopelagic',
    title: 'KagazSetu',
    tagline:
      'Voice-first pre-submission reconciliation catching document drift, regional land-unit math errors, and DBT/NPCI risks before welfare filing.',
    contextBadge: 'Gemini 4 Sprints · Google Gurugram (18 Dec 2026)',
    statusBadge: 'LIVE CLOUD RUN API',
    statusTone: 'live',
    accentColor: '#FBBF24',
    accentRgb: '251, 191, 36',
    repoUrl: 'https://github.com/Preet-kasana205/KagazSetu',
    liveUrl: 'https://kagazsetu-api-drdvkk7wba-el.a.run.app/',
    problem:
      'Rural citizens and Common Service Center (CSC) operators routinely lose welfare payouts across PM-KISAN, PM-AWAS Gramin, PMFBY, and PM Surya Ghar due to Latin/Devanagari name spelling drift, state-specific land-unit conversion mistakes, legacy merged-bank IFSC codes, and unseeded DBT bank accounts.',
    solution:
      'Built a Python + FastAPI + Google ADK service that transcribes regional voice input, extracts fields from uploaded documents via Vertex AI, runs deterministic Python verification tools, streams an explainable SSE reasoning trace, and masks sensitive IDs before persistence.',
    stack: [
      'Python',
      'FastAPI',
      'Google ADK',
      'Vertex AI (google-genai)',
      'Speech-to-Text v2',
      'Firestore Native',
      'Cloud Storage',
      'Cloud Run (asia-south1)',
      'Pytest',
      'Terraform Alerts',
    ],
    architectureNodes: [
      {
        id: 'intake',
        label: 'Voice & Document Intake',
        sublabel: 'FastAPI Multipart + Audio',
        detail:
          'Accepts citizen voice notes and document images (`demo_aadhaar`, `demo_khatauni`, `demo_bank_passbook`, `demo_ration_card`) into temporary session staging.',
        layer: 'intake',
      },
      {
        id: 'transcribe-extract',
        label: 'Speech & Multimodal AI',
        sublabel: 'STT v2 chirp_3 / Gemini',
        detail:
          'Primary Speech-to-Text v2 regional transcription with automatic fallback to Gemini native audio in `asia-south1`, paired with multimodal field extraction.',
        layer: 'processing',
      },
      {
        id: 'deterministic-tools',
        label: 'Deterministic ADK Tools',
        sublabel: 'phonetic · land_units · rules',
        detail:
          'ADR-006 moves Devanagari/Latin phonetic drift (`app/tools/phonetic.py`), state land-unit conversions like UP Pucca Bigha vs Bihar Katha (`land_units.py`), and IFSC rules out of LLM math into pure Python functions.',
        layer: 'deterministic',
      },
      {
        id: 'privacy-storage',
        label: 'Privacy & Ephemeral Storage',
        sublabel: 'PII Mask + 24h GCS Purge',
        detail:
          'Masks Aadhaar (`XXXX-XXXX-1234`) and bank numbers before Firestore/logging (`app/security.py`). GCS staging uses 24-hour auto-delete with soft-delete disabled and an explicit `DELETE` media endpoint (ADR-003).',
        layer: 'storage',
      },
      {
        id: 'sse-output',
        label: 'Reconciliation & Trace',
        sublabel: 'Live SSE + Checklist',
        detail:
          'Streams agent reasoning steps over SSE and returns scheme discrepancy flags plus an actionable NPCI/DBT manual verification checklist.',
        layer: 'output',
      },
    ],
    engineeringDecisions: [
      'ADR-006: Isolated phonetic comparison, regional land-unit math, legacy IFSC checks, and PII redaction as deterministic Python ADK tools so calculations are reproducible and auditable.',
      'ADR-003: Enforced immediate Aadhaar/bank masking in extraction plus 24-hour GCS lifecycle expiry with soft-delete disabled (`--soft-delete-duration=0`).',
      'ADR-001 / ADR-007: Hosted ADK inside a scale-to-zero Cloud Run container (`min-instances=0`, `max-instances=3`, least-privilege service accounts) gated by `pytest` and `evals/run_evals.py` in `cloudbuild.yaml`.',
    ],
    limitations: [
      'Active sprint build (18 Dec 2026) with synthetic demo documents — no production citizen adoption is claimed.',
      'ADR-005: Does NOT claim live NPCI Aadhaar-bank seeding status (no public unauthenticated NPCI mapper API exists); outputs risk indicators and manual `*99*99#` / bank mandate steps instead.',
      'Scale-to-zero (`min-instances=0`) incurs a ~2–3 second cold start on the first API request after idle.',
    ],
    skillIds: ['python', 'fastapi', 'google-adk', 'gemini-vertex', 'stt-voice', 'gcp-cloud-run', 'docker-vercel', 'pytest', 'bash', 'git-postman'],
  },
  {
    id: 'ueba',
    slug: 'ueba',
    featured: true,
    stationCode: 'STN-02',
    depthLabel: '380m · Mid-Mesopelagic',
    title: 'UEBA: Insider Threat Detection Platform',
    tagline:
      'Behavioural baseline engine and explainable 0–100 risk scorer detecting anomalous logins, unknown devices, and data-volume spikes.',
    contextBadge: 'Bank of Baroda Identity Trust Challenge 2026',
    statusBadge: 'DEMO VIDEO · LOCAL ONLY',
    statusTone: 'video',
    accentColor: '#FB7185',
    accentRgb: '251, 113, 133',
    repoUrl: 'https://github.com/Preet-kasana205/ueba-project',
    demoVideoUrl: 'https://youtu.be/6vDgRgMQG5o',
    problem:
      'Perimeter security blocks external intruders, but insider threats and compromised accounts already hold valid credentials. Identifying them requires modelling what normal behaviour looks like per individual user and surfacing explainable deviations.',
    solution:
      'Engineered an end-to-end FastAPI + PostgreSQL behavioural analytics pipeline: immutable SHA-256 deduplicated log ingestion, 60-second scheduled normalization, 30-day rolling per-user baselines, multi-detector anomaly scoring (0–100), automatic step-up verification triggers above 70, and a Streamlit analyst dashboard.',
    stack: [
      'Python 3.11+',
      'FastAPI',
      'PostgreSQL (JSONB)',
      'SQLAlchemy',
      'Alembic',
      'APScheduler',
      'Streamlit',
      'Plotly',
      'Pytest',
    ],
    architectureNodes: [
      {
        id: 'ingest',
        label: 'Immutable Log Ingestion',
        sublabel: 'SHA-256 + Indexed Idempotency',
        detail:
          'Computes SHA-256 payload checksums (`app/services/ingestion.py`) with indexed checksum lookup (`ix_raw_events_checksum`) and DB-level safeguards tested across 10,000+ synthetic/local events with zero duplicates under concurrent writes.',
        layer: 'intake',
      },
      {
        id: 'normalize',
        label: 'Dispatch Normalization',
        sublabel: 'APScheduler (60s loop)',
        detail:
          'Source-specific parsers registered via a dispatch table resolve raw logs to canonical user, IP, device, and timestamp records while rejecting corrupted timestamps.',
        layer: 'processing',
      },
      {
        id: 'baseline',
        label: '30-Day Rolling Baselines',
        sublabel: 'JSONB + is_current History',
        detail:
          'Tracks per-user login hour distributions, known device registries, and daily transfer volumes while preserving historical baseline snapshots via `is_current=False`.',
        layer: 'storage',
      },
      {
        id: 'detect-score',
        label: 'Detectors & Risk Scorer',
        sublabel: 'Z-Score + 0-100 Weights',
        detail:
          'Evaluates unusual login time, new device, data volume spike, impossible travel, and privilege escalation; `app/scoring/risk_scorer.py` aggregates worst-per-type `severity * type_weight * confidence` capped at 100.',
        layer: 'deterministic',
      },
      {
        id: 'alert-ui',
        label: 'Step-Up & Analyst UI',
        sublabel: 'Trigger > 70 · Streamlit',
        detail:
          'Scores exceeding 70/100 trigger automatic step-up verification alerts with component-level explanations in the Streamlit + Plotly console.',
        layer: 'output',
      },
    ],
    engineeringDecisions: [
      'SHA-256 checksum deduplication paired with indexed idempotency and database uniqueness safeguards prevented duplicate rows during concurrent-write tests across 10,000+ synthetic/local behavioural log events.',
      'Stored raw logs as immutable JSONB records separate from normalized events to preserve forensic auditability and allow parser reprocessing.',
      'Chose an explainable weighted worst-per-type formula (`0–100`) instead of an opaque black-box score so analysts can inspect why step-up verification fired.',
    ],
    limitations: [
      'Not deployed to public cloud infrastructure — run and verified locally with PostgreSQL, Streamlit, and synthetic 30-day log datasets (`john.smith` scenario).',
      'Requires real enterprise log connectors (SIEM/IAM webhooks) for production deployment.',
    ],
    skillIds: ['python', 'fastapi', 'postgresql', 'sqlalchemy', 'apscheduler', 'ueba-detection', 'streamlit', 'sql', 'pytest', 'git-postman'],
  },
  {
    id: 'sentinelpy',
    slug: 'sentinelpy',
    featured: true,
    stationCode: 'STN-03',
    depthLabel: '540m · Deep Mesopelagic',
    title: 'SentinelPy — Network Security Scanner',
    tagline:
      'Authenticated FastAPI scan-orchestration backend, RBAC, and worker-poller pipeline for TCP port discovery and CVE risk classification.',
    contextBadge: 'Team Project · Sole Backend Engineer (94 commits)',
    statusBadge: 'LIVE RENDER DEMO',
    statusTone: 'live',
    accentColor: '#34D399',
    accentRgb: '52, 211, 153',
    repoUrl: 'https://github.com/priyansh019/network-scanner',
    liveUrl: 'https://network-scanner-2-umx2.onrender.com',
    problem:
      'Command-line port scanners lack multi-user authentication, rate controls, persistent scan history, and an accessible interface for tracking authorized host checks.',
    solution:
      'Owned the FastAPI backend architecture in a two-engineer collaboration: JWT authentication, role-based access, slowapi rate limiting (`5/min` on scan initiation), SQLAlchemy/Alembic persistence, and a poller-based integration contract feeding a React + Vite dashboard.',
    stack: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Alembic',
      'JWT (python-jose)',
      'slowapi',
      'PostgreSQL / SQLite',
      'Pytest',
      'React & Vite',
    ],
    architectureNodes: [
      {
        id: 'client',
        label: 'React Scan Console',
        sublabel: 'Auth · Start Scan · History',
        detail:
          'Frontend dashboard allowing authenticated users to register/login, submit target hosts/port ranges, and inspect categorized risk badges.',
        layer: 'intake',
      },
      {
        id: 'api-guard',
        label: 'FastAPI Auth & Rate Guard',
        sublabel: 'JWT + slowapi (5/min)',
        detail:
          'Validates JWT bearer tokens (`app/core/dependencies.py`), enforces user/role checks, and throttles `/api/v1/scan/start` via `slowapi` per client IP.',
        layer: 'processing',
      },
      {
        id: 'queue-db',
        label: 'Scan State & History DB',
        sublabel: 'SQLAlchemy + Alembic',
        detail:
          'Persists queued, running, and completed scans across SQLite (local) or PostgreSQL (deployed) with paginated history filters.',
        layer: 'storage',
      },
      {
        id: 'poller-scan',
        label: 'Concurrent Scanner Poller',
        sublabel: 'TCP · Banners · CVE JSON',
        detail:
          'Teammate-built scanner engine + `poller.py` polls queued jobs, probes TCP ports concurrently, captures service banners, and maps matches against local `vulnerabilities.json`.',
        layer: 'deterministic',
      },
      {
        id: 'risk-report',
        label: 'Risk Classification Output',
        sublabel: 'Critical / High / Med / Low',
        detail:
          'Flags exposed sensitive services (e.g., FTP/21, Telnet/23, MySQL/3306, PostgreSQL/5432) and stores structured scan results for review.',
        layer: 'output',
      },
    ],
    engineeringDecisions: [
      'Decoupled HTTP API ingestion from active TCP scanning via a queued database status (`initiated`) and `poller.py` worker so web requests never block on socket timeouts.',
      'Applied `@limiter.limit("5/minute")` on `/api/v1/scan/start` alongside JWT dependencies to guard against unauthenticated or abusive scan triggers.',
      'Added Pytest coverage (`backend/tests/test_scan.py`) covering authentication and scan CRUD workflows.',
    ],
    limitations: [
      'Uses a static local `databases/vulnerabilities.json` file for CVE matching rather than live NVD feed synchronization.',
      'Deployed Render environment exposes the demo/mock pipeline; active host scanning requires running `scanner/poller.py` on an authorized network.',
    ],
    skillIds: ['python', 'fastapi', 'sqlalchemy', 'jwt-rbac', 'postgresql', 'port-scanning', 'nmap-wireshark', 'pytest', 'react-vite-tailwind', 'sql', 'javascript', 'git-postman'],
  },

  // Secondary Projects (strongest first)
  {
    id: 'earthtrend',
    slug: 'earthtrend',
    featured: false,
    stationCode: 'EXP-01',
    depthLabel: '180m · Shelf Observatory',
    title: 'EarthTrend — Earth System Trend Detective',
    tagline:
      'Source-traceable climate trend explorer running runtime Theil–Sen & Mann–Kendall statistics over NASA GLDAS, MODIS Aqua SST, GPM IMERG, and ORAS5 datasets.',
    contextBadge: 'NASA Space Apps 2026 · Team Lead (THE DECIPHERS)',
    statusBadge: 'LIVE ON VERCEL',
    statusTone: 'live',
    accentColor: '#2DD4BF',
    accentRgb: '45, 212, 191',
    repoUrl: 'https://github.com/Preet-kasana205/earthtrend',
    liveUrl: 'https://earthtrend-flax.vercel.app/',
    problem:
      'Climate dashboards often present smoothed averages without source traceability, statistical significance checks, or honest caveats.',
    solution:
      'Led team THE DECIPHERS to build a static, source-traceable React + TypeScript dashboard verifying 2026 Pacific and Indian Monsoon anomalies against historical baselines with plain-language caveats.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS v4', 'Recharts', 'Python (data extraction)'],
    architectureNodes: [],
    engineeringDecisions: [
      'Implemented runtime Theil–Sen slope and Mann–Kendall trend calculations directly in TypeScript over extracted NASA/ORAS5 data.',
      'Included a Datasets traceability matrix and Methodology caveats page explicitly marking non-significant trends.',
    ],
    limitations: ['Educational Earth-observation explorer — explicitly not a predictive hazard forecasting model.'],
    skillIds: ['typescript', 'react-vite-tailwind', 'docker-vercel', 'git-postman'],
  },
  {
    id: 'grievance-sahayak',
    slug: 'grievance-sahayak',
    featured: false,
    stationCode: 'EXP-02',
    depthLabel: '240m · Civic Channel',
    title: 'Grievance Sahayak',
    tagline:
      'Hindi/Hinglish governance grievance prototype classifying department/urgency, checking duplicates, drafting in plain Hindi, and enforcing a human approval gate.',
    contextBadge: 'Code Relay 5.0 (AI for Bharat) · Team ByteCrew · Finalist',
    statusBadge: 'FINALIST · IIT BBSR JAN 2027',
    statusTone: 'prototype',
    accentColor: '#FB923C',
    accentRgb: '251, 146, 60',
    repoUrl: 'https://github.com/Preet-kasana205/grievance-sahayak',
    problem:
      'Citizens filing civic grievances face language barriers, unclear department routing, and automated forms that submit unverified drafts.',
    solution:
      'Built a React + Tailwind citizen/officer flow connected to a FastAPI backend (`Describe -> Review -> Approve -> Track`) with bilingual Hindi/English toggle, duplicate check, and mandatory human sign-off before issuing a tracking ID.',
    stack: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'Vite'],
    architectureNodes: [],
    engineeringDecisions: [
      'Enforced an explicit human-approval gate prior to filing so citizens inspect the generated Hindi draft before submission.',
    ],
    limitations: ['Hackathon prototype using an in-memory store rather than live municipal database integration.'],
    skillIds: ['python', 'fastapi', 'react-vite-tailwind', 'stt-voice', 'javascript', 'git-postman'],
  },
  {
    id: 'webrecon',
    slug: 'webrecon',
    featured: false,
    stationCode: 'EXP-03',
    depthLabel: '420m · Recon Trench',
    title: 'WebRecon Automation Framework',
    tagline:
      'Modular concurrent Python web reconnaissance framework analyzing WHOIS, DNS, SSL/TLS, 6 HTTP security headers, and generating Jinja2 risk reports.',
    contextBadge: 'Cryptonic Arena Cybersecurity Internship (Jul–Aug 2026)',
    statusBadge: 'OPEN SOURCE TOOL',
    statusTone: 'prototype',
    accentColor: '#A78BFA',
    accentRgb: '167, 139, 250',
    repoUrl: 'https://github.com/Preet-kasana205/webrecon',
    problem:
      'Ad-hoc CLI recon chains scatter output across tools without structured risk reasoning or failure isolation.',
    solution:
      'Designed an independent single-responsibility scanner architecture running WHOIS, DNS, HTTP header, SSL/TLS, policy file, and IP geo modules concurrently via `ThreadPoolExecutor` into `Observation -> Risk -> Recommendation` HTML reports.',
    stack: ['Python', 'ThreadPoolExecutor', 'Jinja2', 'Pytest', 'SSL/DNS/HTTP'],
    architectureNodes: [],
    engineeringDecisions: [
      'Isolated each scanner behind a custom exception hierarchy so one timed-out check (e.g., WHOIS) never aborts the rest of the recon pass.',
      'Included unit tests (`tests/test_risk_analyzer.py`, `tests/test_validators.py`) for deterministic validation and severity sorting.',
    ],
    limitations: ['Intended strictly for passive/authorized domain hygiene inspection, not active exploitation.'],
    skillIds: ['python', 'web-recon', 'nmap-wireshark', 'pytest'],
  },
  {
    id: 'delhi-air-guardian',
    slug: 'delhi-air-guardian',
    featured: false,
    stationCode: 'EXP-04',
    depthLabel: '490m · Environmental Node',
    title: 'Delhi Air Guardian',
    tagline:
      'AI-powered Python/FastAPI air quality monitoring & health advisory assistant generating AQI-threshold alerts and forecasts for Delhi.',
    contextBadge: 'IBM SkillsBuild + 1M1B Virtual Internship (May–Jun 2026)',
    statusBadge: 'PUBLIC REPO',
    statusTone: 'prototype',
    accentColor: '#4ADE80',
    accentRgb: '74, 222, 128',
    repoUrl: 'https://github.com/Preet-kasana205/delhi-air-guardian',
    problem:
      'Raw AQI numbers rarely translate into clear, threshold-driven health advisories for vulnerable groups during Delhi pollution spikes.',
    solution:
      'Implemented a FastAPI backend with SQLAlchemy, Alembic migrations, APScheduler jobs, and ML prediction endpoints emitting actionable AQI-band health guidance.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'APScheduler', 'ML AQI Predictions'],
    architectureNodes: [],
    engineeringDecisions: [
      'Built modular analytics, prediction, chat, and scheduled AQI fetching services over clean FastAPI routes.',
    ],
    limitations: [
      'Backend analytics & prediction prototype built during the May–Jun 2026 1M1B + IBM SkillsBuild virtual internship; requires live station API credentials for deployment.',
    ],
    skillIds: ['python', 'fastapi', 'sqlalchemy', 'apscheduler'],
  },
  {
    id: 'voiceforge',
    slug: 'voiceforge',
    featured: false,
    stationCode: 'EXP-05',
    depthLabel: '610m · Voice Sandbox',
    title: 'VoiceForge',
    tagline:
      'Built for BuildArena Hackathon — voice-agent studio pairing Gemini structured prompt generation with ElevenLabs conversational voices and session history.',
    contextBadge: 'BuildArena Hackathon Prototype',
    statusBadge: 'BUILDARENA HACKATHON',
    statusTone: 'prototype',
    accentColor: '#F472B6',
    accentRgb: '244, 114, 182',
    repoUrl: 'https://github.com/Preet-kasana205/voiceforge-ai',
    problem:
      'Prototyping conversational voice agents requires rapid iteration across system prompts, voice personas, and session transcripts.',
    solution:
      'Built an Express + TypeScript backend and React 19 + Vite UI integrating `@google/genai` and `@elevenlabs/client` with local JSON persistence.',
    stack: ['TypeScript', 'Express', 'React 19', 'Vite', '@google/genai', '@elevenlabs/client', 'JSON Storage'],
    architectureNodes: [],
    engineeringDecisions: ['Kept persistence lightweight via `data/agents.json` and `data/sessions.json` for rapid hackathon demo iteration.'],
    limitations: ['Prototype using local JSON files rather than a production database.'],
    skillIds: ['typescript', 'nodejs-express', 'react-vite-tailwind', 'gemini-vertex', 'stt-voice'],
  },
  {
    id: 'hospital-backend',
    slug: 'hospital-backend',
    featured: false,
    stationCode: 'EXP-06',
    depthLabel: '680m · Schema Annex',
    title: 'Hospital Management System API',
    tagline:
      'College REST backend structuring patient, doctor, appointment, billing, prescription, and admin workflows with JWT authentication.',
    contextBadge: 'College Backend Project',
    statusBadge: 'COLLEGE PROJECT',
    statusTone: 'prototype',
    accentColor: '#5EEAD4',
    accentRgb: '94, 234, 212',
    repoUrl: 'https://github.com/Preet-kasana205/hospital-backend',
    problem:
      'Modeling multi-role healthcare entities (patients, doctors, billing, prescriptions) cleanly in a modular REST API.',
    solution:
      'Implemented MVC-style Express 5 routes, Mongoose schemas, bcryptjs password hashing, and JWT middleware.',
    stack: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs'],
    architectureNodes: [],
    engineeringDecisions: ['Separated routes, controllers, Mongoose models, and auth middleware into dedicated modules.'],
    limitations: ['Academic backend exercise — explicitly not production or HIPAA-compliant healthcare software.'],
    skillIds: ['javascript', 'nodejs-express', 'mongodb', 'jwt-rbac'],
  },
];
