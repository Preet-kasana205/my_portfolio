import { DEPTH_ZONES, ZoneId } from '../../data/depthZones';
import { LEETCODE_SNAPSHOT, TRYHACKME_PROFILE, VERIFIED_GITHUB_FALLBACK } from '../../data/engineeringLab';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { calculateUebaRisk, UEBA_SCENARIO_SIGNALS } from '../../data/securityLab';
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills';

export interface TerminalLine {
  kind: 'input' | 'info' | 'accent' | 'success' | 'warn' | 'error';
  text: string;
}

export interface CommandContext {
  depthMeters: number;
  activeZoneId: ZoneId;
  onNavigateZone?: (zoneId: ZoneId) => void;
  onOpenProjectSlug?: (slug: string) => void;
}

export interface CommandResult {
  clear?: boolean;
  lines: TerminalLine[];
}

export const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'project',
  'security',
  'github',
  'leetcode',
  'contact',
  'depth',
  'clear',
] as const;

export function executeCommand(rawInput: string, context: CommandContext): CommandResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { lines: [] };
  }

  const [cmdRaw, ...args] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const argStr = args.join(' ').toLowerCase();

  switch (cmd) {
    case 'clear':
      return { clear: true, lines: [] };

    case 'help':
      return {
        lines: [
          { kind: 'accent', text: 'SUBMERSIBLE COMMAND INTERFACE — AVAILABLE COMMANDS' },
          { kind: 'info', text: '  help                 Show available commands' },
          { kind: 'info', text: '  about                Identity, education & current engineering focus' },
          { kind: 'info', text: '  skills               Verified technical capabilities by category' },
          { kind: 'info', text: '  projects             List all featured stations & secondary expeditions' },
          { kind: 'info', text: '  project <slug>       Inspect project summary (e.g. project kagazsetu)' },
          { kind: 'info', text: '  security             Security engineering tooling & UEBA demo formula' },
          { kind: 'info', text: '  github               Public repositories & verified snapshot summary' },
          { kind: 'info', text: '  leetcode             Verified LeetCode stats (snapshot 2026-12-18)' },
          { kind: 'info', text: '  contact              Email, location, GitHub, LinkedIn, Resume path' },
          { kind: 'info', text: '  depth [zone]         Current depth or dive to surface|shallow|mid|deep|floor' },
          { kind: 'info', text: '  clear                Clear terminal output' },
        ],
      };

    case 'about':
      return {
        lines: [
          { kind: 'accent', text: `${PROFILE.fullName} — ${PROFILE.headline}` },
          { kind: 'info', text: `Education : ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.timeline})` },
          { kind: 'info', text: `Status    : ${PROFILE.education.currentStatus}` },
          { kind: 'info', text: `Location  : ${PROFILE.location}` },
          { kind: 'success', text: PROFILE.aboutParagraphs[1] },
        ],
      };

    case 'skills':
      return {
        lines: [
          { kind: 'accent', text: 'VERIFIED SKILL ECOSYSTEM (NO SELF-ASSIGNED PERCENTAGES)' },
          ...SKILL_CATEGORIES.map((cat) => {
            const names = SKILLS.filter((s) => s.category === cat.id)
              .map((s) => s.name)
              .join(', ');
            return {
              kind: 'info' as const,
              text: `  [${cat.shortLabel.padEnd(14, ' ')}] ${names}`,
            };
          }),
        ],
      };

    case 'projects':
      return {
        lines: [
          { kind: 'accent', text: 'RESEARCH STATIONS & FIELD EXPEDITIONS' },
          ...PROJECTS.map((p) => ({
            kind: (p.featured ? 'success' : 'info') as 'success' | 'info',
            text: `  ${p.stationCode} (${p.slug.padEnd(18, ' ')}) :: ${p.title} [${p.statusBadge}]`,
          })),
          { kind: 'warn', text: 'Tip: run "project kagazsetu" or "project ueba" to inspect details.' },
        ],
      };

    case 'project': {
      if (!argStr) {
        return {
          lines: [
            {
              kind: 'warn',
              text: `Usage: project <slug>. Available: ${PROJECTS.map((p) => p.slug).join(', ')}`,
            },
          ],
        };
      }
      const match = PROJECTS.find(
        (p) => p.slug.toLowerCase() === argStr || p.id.toLowerCase() === argStr
      );
      if (!match) {
        return {
          lines: [
            {
              kind: 'error',
              text: `Project "${argStr}" not found. Try: ${PROJECTS.map((p) => p.slug).join(', ')}`,
            },
          ],
        };
      }
      context.onOpenProjectSlug?.(match.slug);
      return {
        lines: [
          { kind: 'accent', text: `${match.stationCode} :: ${match.title} (${match.statusBadge})` },
          { kind: 'info', text: `Context : ${match.contextBadge}` },
          { kind: 'info', text: `Summary : ${match.tagline}` },
          { kind: 'info', text: `Stack   : ${match.stack.join(', ')}` },
          ...(match.repoUrl ? [{ kind: 'success' as const, text: `Repo    : ${match.repoUrl}` }] : []),
          ...(match.liveUrl ? [{ kind: 'success' as const, text: `Live    : ${match.liveUrl}` }] : []),
          ...(match.demoVideoUrl ? [{ kind: 'success' as const, text: `Demo    : ${match.demoVideoUrl}` }] : []),
          { kind: 'warn', text: `Limit   : ${match.limitations[0]}` },
        ],
      };
    }

    case 'security': {
      const defaults = UEBA_SCENARIO_SIGNALS.filter((s) => s.defaultActive);
      const result = calculateUebaRisk(defaults);
      return {
        lines: [
          { kind: 'accent', text: 'SECURITY PROJECT ENGINEERING (ACTIVE LEARNING — NOT SOC EMPLOYMENT)' },
          { kind: 'info', text: '  1. UEBA Platform (ueba-project): SHA-256 ingestion, 30d baselines, 0-100 scorer' },
          {
            kind: 'success',
            text: `     Default john.smith scenario score = ${result.score}/100 (Step-Up Required: ${result.stepUpRequired})`,
          },
          { kind: 'info', text: '  2. SentinelPy (priyansh019/network-scanner): FastAPI + JWT + slowapi (5/min) + poller.py' },
          { kind: 'info', text: '  3. WebRecon (webrecon): ThreadPoolExecutor WHOIS, DNS, SSL/TLS, HTTP header risk analyzer' },
          {
            kind: 'success',
            text: `  TryHackMe: ${TRYHACKME_PROFILE.roomsCompleted} rooms · ${TRYHACKME_PROFILE.profileUrl}`,
          },
        ],
      };
    }

    case 'github':
      return {
        lines: [
          { kind: 'accent', text: `GITHUB PROFILE :: https://github.com/Preet-kasana205` },
          { kind: 'info', text: 'Key verified repositories (incl. collaborative SentinelPy):' },
          ...VERIFIED_GITHUB_FALLBACK.slice(0, 6).map((r) => ({
            kind: 'info' as const,
            text: `  - ${r.fullName} [${r.language || 'Mixed'}] ★${r.stars} :: ${r.htmlUrl}`,
          })),
        ],
      };

    case 'leetcode':
      return {
        lines: [
          {
            kind: 'accent',
            text: `LEETCODE PROFILE :: @${LEETCODE_SNAPSHOT.username} (Verified Snapshot ${LEETCODE_SNAPSHOT.snapshotDate})`,
          },
          {
            kind: 'success',
            text: `  Solved: ${LEETCODE_SNAPSHOT.totalSolved} (${LEETCODE_SNAPSHOT.easy} Easy / ${LEETCODE_SNAPSHOT.medium} Medium / ${LEETCODE_SNAPSHOT.hard} Hard) · Rank: ${LEETCODE_SNAPSHOT.rank.toLocaleString('en-US')}`,
          },
          {
            kind: 'info',
            text: `  Languages: ${LEETCODE_SNAPSHOT.languages.map((l) => `${l.name} (${l.solved})`).join(', ')}`,
          },
          { kind: 'info', text: `  Badges: ${LEETCODE_SNAPSHOT.badges.join(' · ')}` },
          { kind: 'info', text: `  URL: ${LEETCODE_SNAPSHOT.profileUrl}` },
        ],
      };

    case 'contact':
      return {
        lines: [
          { kind: 'accent', text: 'CONTACT & VERIFIED PROFILES' },
          { kind: 'success', text: `  Email    : ${PROFILE.email}` },
          { kind: 'info', text: `  Location : ${PROFILE.location}` },
          { kind: 'info', text: `  GitHub   : ${PROFILE.links.github}` },
          { kind: 'info', text: `  LinkedIn  : ${PROFILE.links.linkedin}` },
          { kind: 'info', text: `  LeetCode  : ${PROFILE.links.leetcode}` },
          { kind: 'info', text: `  TryHackMe : ${PROFILE.links.tryhackme}` },
          { kind: 'warn', text: `  Resume    : ${PROFILE.resumePath} (or request via ${PROFILE.email})` },
        ],
      };

    case 'depth': {
      if (!argStr) {
        const current = DEPTH_ZONES.find((z) => z.id === context.activeZoneId) || DEPTH_ZONES[0];
        return {
          lines: [
            {
              kind: 'accent',
              text: `CURRENT DEPTH: ${context.depthMeters}m (${current.zoneName} · ${current.pressureAtm.toFixed(1)} atm)`,
            },
            {
              kind: 'info',
              text: 'Pass a zone name to dive: depth surface | shallow | mid | deep | floor',
            },
          ],
        };
      }
      const target = DEPTH_ZONES.find(
        (z) => z.id === argStr || z.navLabel.toLowerCase() === argStr
      );
      if (!target) {
        return {
          lines: [
            {
              kind: 'error',
              text: 'Unknown zone. Valid targets: surface, shallow, mid, deep, floor',
            },
          ],
        };
      }
      context.onNavigateZone?.(target.id);
      return {
        lines: [
          {
            kind: 'success',
            text: `Navigating submersible to ${target.zoneName} (${target.depthMeters}m)...`,
          },
        ],
      };
    }

    default:
      return {
        lines: [
          {
            kind: 'error',
            text: `Command not recognized: "${cmd}". Type "help" to list valid commands.`,
          },
        ],
      };
  }
}
