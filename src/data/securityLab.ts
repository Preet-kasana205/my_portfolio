export type AnomalySeverity = 'critical' | 'high' | 'medium' | 'low';

export type AnomalyType =
  | 'data_volume_spike'
  | 'unusual_login_time'
  | 'new_device'
  | 'impossible_travel'
  | 'privilege_escalation';

export interface UebaSignal {
  id: string;
  anomalyType: AnomalyType;
  label: string;
  severity: AnomalySeverity;
  confidence: number;
  observedDetail: string;
  baselineDetail: string;
  defaultActive: boolean;
}

export interface RiskBreakdownItem {
  id: string;
  label: string;
  anomalyType: AnomalyType;
  severity: AnomalySeverity;
  baseWeight: number;
  typeMultiplier: number;
  confidence: number;
  contribution: number;
}

export interface UebaRiskResult {
  score: number;
  stepUpRequired: boolean;
  riskTier: 'LOW' | 'ELEVATED' | 'HIGH' | 'CRITICAL';
  breakdown: RiskBreakdownItem[];
}

// Mirrors Preet-kasana205/ueba-project :: app/scoring/risk_scorer.py
export const SEVERITY_WEIGHTS: Record<AnomalySeverity, number> = {
  critical: 35,
  high: 20,
  medium: 10,
  low: 5,
};

export const ANOMALY_TYPE_WEIGHTS: Record<AnomalyType, number> = {
  data_volume_spike: 1.2,
  unusual_login_time: 0.8,
  new_device: 1.0,
  impossible_travel: 1.5,
  privilege_escalation: 1.4,
};

export const STEP_UP_THRESHOLD = 70;

export const UEBA_SCENARIO_SIGNALS: UebaSignal[] = [
  {
    id: 'sig-login-time',
    anomalyType: 'unusual_login_time',
    label: 'Unusual Login Hour (02:14 UTC)',
    severity: 'high',
    confidence: 0.9,
    observedDetail: 'Session opened at 02:14 UTC (+3.4 sigma from mean)',
    baselineDetail: '30-day rolling baseline: 08:00–17:00 window (Finance)',
    defaultActive: true,
  },
  {
    id: 'sig-new-device',
    anomalyType: 'new_device',
    label: 'Unrecognized Endpoint Device',
    severity: 'high',
    confidence: 1.0,
    observedDetail: 'Host fingerprint: WIN-TEMP-8841 (not in device registry)',
    baselineDetail: 'Registered device: LAPTOP-FIN-01',
    defaultActive: true,
  },
  {
    id: 'sig-data-volume',
    anomalyType: 'data_volume_spike',
    label: 'Data Volume Spike (50 MB Export)',
    severity: 'critical',
    confidence: 0.95,
    observedDetail: '50.4 MB archive download in single session (Z > 4.0)',
    baselineDetail: '30-day daily transfer mean: 1.8 MB',
    defaultActive: true,
  },
  {
    id: 'sig-impossible-travel',
    anomalyType: 'impossible_travel',
    label: 'Impossible Travel Velocity',
    severity: 'high',
    confidence: 0.92,
    observedDetail: 'Auth event 2,900 km away within 28 minutes of prior token',
    baselineDetail: 'Home geo baseline: Mumbai, IN',
    defaultActive: false,
  },
  {
    id: 'sig-priv-esc',
    anomalyType: 'privilege_escalation',
    label: 'Privilege Escalation Event',
    severity: 'critical',
    confidence: 0.88,
    observedDetail: 'IAM role elevation request on payroll export bucket',
    baselineDetail: 'Standard Finance read-only profile',
    defaultActive: false,
  },
];

export function calculateUebaRisk(activeSignals: UebaSignal[]): UebaRiskResult {
  if (activeSignals.length === 0) {
    return {
      score: 0,
      stepUpRequired: false,
      riskTier: 'LOW',
      breakdown: [],
    };
  }

  // Worst-per-type deduplication matching risk_scorer.py
  const worstPerType = new Map<AnomalyType, UebaSignal>();
  for (const sig of activeSignals) {
    const prev = worstPerType.get(sig.anomalyType);
    if (!prev || sig.confidence > prev.confidence) {
      worstPerType.set(sig.anomalyType, sig);
    }
  }

  const breakdown: RiskBreakdownItem[] = [];
  let rawScore = 0;

  for (const sig of worstPerType.values()) {
    const baseWeight = SEVERITY_WEIGHTS[sig.severity];
    const typeMultiplier = ANOMALY_TYPE_WEIGHTS[sig.anomalyType];
    const contribution = Number((baseWeight * typeMultiplier * sig.confidence).toFixed(2));
    rawScore += contribution;
    breakdown.push({
      id: sig.id,
      label: sig.label,
      anomalyType: sig.anomalyType,
      severity: sig.severity,
      baseWeight,
      typeMultiplier,
      confidence: sig.confidence,
      contribution,
    });
  }

  const score = Math.min(Number(rawScore.toFixed(2)), 100);
  const stepUpRequired = score > STEP_UP_THRESHOLD;
  const riskTier =
    score >= 80 ? 'CRITICAL' : score > STEP_UP_THRESHOLD ? 'HIGH' : score >= 35 ? 'ELEVATED' : 'LOW';

  return { score, stepUpRequired, riskTier, breakdown };
}

export interface SentinelPipelineStage {
  step: string;
  title: string;
  endpointOrFile: string;
  summary: string;
  sampleOutput: string;
}

export const SENTINELPY_PIPELINE: SentinelPipelineStage[] = [
  {
    step: '01',
    title: 'JWT Auth & Rate Guard',
    endpointOrFile: 'POST /api/v1/scan/start · slowapi (5/min)',
    summary:
      'Verifies bearer token identity (`get_current_user`) and enforces per-IP `5/minute` throttling before touching the scan queue.',
    sampleOutput: '202 Accepted -> { "scan_id": 42, "status": "initiated", "target": "127.0.0.1" }',
  },
  {
    step: '02',
    title: 'Queued Poller Execution',
    endpointOrFile: 'scanner/poller.py + advanced_scanner.py',
    summary:
      'Decoupled worker polls `initiated` jobs and runs concurrent TCP probes on authorized targets without blocking FastAPI workers.',
    sampleOutput: '[poller] Job #42 claimed -> probing ports [22, 80, 443, 5432] (timeout=1.2s)',
  },
  {
    step: '03',
    title: 'Banner & Local CVE Match',
    endpointOrFile: 'modules/version_detector.py + cve_matcher.py',
    summary:
      'Captures service banners and checks discovered services against the local static `vulnerabilities.json` table.',
    sampleOutput: '5432/tcp PostgreSQL -> matched local advisory pattern · Risk: CRITICAL (exposed DB port)',
  },
  {
    step: '04',
    title: 'Risk Classification & History',
    endpointOrFile: 'GET /api/v1/scan/42',
    summary:
      'Persists scan findings in SQLAlchemy/PostgreSQL so analysts can filter scan history by target or status.',
    sampleOutput: '{ "risk": "critical", "open_ports": [22, 80, 5432], "note": "Local static CVE DB" }',
  },
];

export interface WebReconModule {
  id: string;
  moduleName: string;
  file: string;
  checkScope: string;
  observation: string;
  risk: string;
  recommendation: string;
  severity: 'High' | 'Medium' | 'Low' | 'Info';
}

export const WEBRECON_MODULES: WebReconModule[] = [
  {
    id: 'http-headers',
    moduleName: 'HTTP Security Headers',
    file: 'scanners/http_scanner.py',
    checkScope: 'CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy',
    observation: 'Missing Content-Security-Policy and Strict-Transport-Security headers on response.',
    risk: 'Increases exposure to reflected XSS payloads and TLS downgrade on first-hop requests.',
    recommendation: 'Enforce HSTS (`max-age=31536000`) and a restrictive script-src CSP at the reverse proxy.',
    severity: 'High',
  },
  {
    id: 'ssl-tls',
    moduleName: 'SSL/TLS Certificate Inspector',
    file: 'scanners/ssl_scanner.py',
    checkScope: 'Issuer chain, validity window, negotiated TLS version, Subject Alternative Names',
    observation: 'TLS 1.3 handshake verified; certificate expires in 19 days.',
    risk: 'Short expiry runway risks unplanned outage or browser trust warnings if auto-renewal fails.',
    recommendation: 'Verify ACME/certbot renewal cron and alert at < 30 days remaining.',
    severity: 'Medium',
  },
  {
    id: 'dns-enum',
    moduleName: 'DNS Enumeration',
    file: 'scanners/dns_scanner.py',
    checkScope: 'A, AAAA, MX, NS, TXT, CNAME records',
    observation: 'TXT records expose SPF soft-fail (`~all`) without a strict DMARC `p=reject` policy.',
    risk: 'Weakens domain spoofing protections for outbound organizational email.',
    recommendation: 'Publish `_dmarc` TXT policy starting at `p=quarantine` after alignment audit.',
    severity: 'Medium',
  },
  {
    id: 'policy-paths',
    moduleName: 'Policy & Disclosed Paths',
    file: 'scanners/policy_scanner.py',
    checkScope: 'robots.txt and sitemap.xml path analysis',
    observation: '`robots.txt` explicitly disallows `/admin-staging/` and `/backup-logs/`.',
    risk: 'Disallowed entries publicly advertise sensitive internal route names to automated crawlers.',
    recommendation: 'Remove internal paths from `robots.txt` and enforce network/auth controls on staging endpoints.',
    severity: 'Low',
  },
  {
    id: 'whois-lookup',
    moduleName: 'WHOIS Metadata',
    file: 'scanners/whois_scanner.py',
    checkScope: 'Registrar, creation/expiry timestamps, authoritative nameservers',
    observation: 'Domain lock status and registrar transfer protection verified active.',
    risk: 'Isolated failures (e.g., WHOIS rate limit) are caught cleanly without crashing parallel threads.',
    recommendation: 'Keep registrar lock and DNSSEC enabled.',
    severity: 'Info',
  },
  {
    id: 'ip-geo',
    moduleName: 'IP Geolocation',
    file: 'scanners/geo_scanner.py',
    checkScope: 'Responding edge IP ASN and region lookup',
    observation: 'Origin resolves behind CDN edge node rather than direct host IP.',
    risk: 'Direct origin IP exposure would bypass WAF/rate limits if misconfigured.',
    recommendation: 'Restrict origin firewall ingress strictly to CDN edge IP ranges.',
    severity: 'Info',
  },
];
