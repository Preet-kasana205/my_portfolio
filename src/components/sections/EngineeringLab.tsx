import { useMemo, useState } from 'react';
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  Search,
  Award,
  Code2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { useGitHubRepos } from '../../hooks/useGitHubRepos';
import { useLeetCodeStats } from '../../hooks/useLeetCodeStats';
import { GITHUB_USERNAME, TRYHACKME_PROFILE } from '../../data/engineeringLab';
import { accentStyle, getLanguageAccent } from '../../utils/accentStyle';

export function EngineeringLab() {
  const { repos, loading, source, snapshotDate } = useGitHubRepos();
  const { stats: leetcode, source: leetcodeSource, loading: leetcodeLoading } = useLeetCodeStats();
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const r of repos) {
      if (r.language) set.add(r.language);
    }
    return ['All', ...Array.from(set)];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos.filter((repo) => {
      const langMatch = selectedLang === 'All' || repo.language === selectedLang;
      const queryMatch =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        (repo.description || '').toLowerCase().includes(q);
      return langMatch && queryMatch;
    });
  }, [repos, selectedLang, searchQuery]);

  const maxTopicCount = Math.max(...leetcode.topics.map((t) => t.count));

  return (
    <section
      aria-labelledby="engineering-lab-heading"
      style={accentStyle('#C084FC', '192, 132, 252')}
      className="accent-section relative z-10 py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-300">
            Bathypelagic Telemetry · 1450m
          </div>
          <h2
            id="engineering-lab-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Engineering Lab
          </h2>
          <div className="accent-section-line mt-3 h-px w-48" />
          <p className="mt-3 text-stone-200/90 leading-relaxed">
            Real repository metadata fetched from GitHub (with a verified dated fallback) alongside a verified LeetCode problem-solving snapshot. Zero fabricated contribution charts.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* GitHub Explorer */}
          <div className="lg:col-span-7 sub-panel-solid rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-800">
              <div className="flex items-center gap-2.5">
                <Github className="w-5 h-5 text-amber-300" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-white">GitHub Explorer</h3>
                  <div className="text-[11px] font-mono text-stone-400">
                    @{GITHUB_USERNAME} + SentinelPy collab
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border ${
                    source === 'live'
                      ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200'
                      : 'border-amber-400/35 bg-amber-500/12 text-amber-200'
                  }`}
                >
                  {loading && <RefreshCw className="w-3 h-3 animate-spin" aria-hidden="true" />}
                  <span>
                    {source === 'live'
                      ? 'Live GitHub API'
                      : `Verified Snapshot (${snapshotDate})`}
                  </span>
                </span>
                <a
                  href={`https://github.com/${GITHUB_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-amber-300 hover:text-amber-200 inline-flex items-center gap-1"
                >
                  <span>Profile</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Search & Language Filter */}
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter repositories..."
                  aria-label="Filter GitHub repositories"
                  className="w-full rounded-xl border border-stone-700/80 bg-stone-950/90 pl-9 pr-3 py-2 text-xs text-stone-100 placeholder:text-stone-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLang(lang)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-mono border transition-colors ${
                      selectedLang === lang
                        ? 'bg-amber-400/20 text-amber-200 border-amber-300/45'
                        : 'bg-stone-950/75 text-stone-400 border-stone-800 hover:text-stone-200'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {/* Repo List */}
            <div className="mt-4 max-h-[430px] overflow-y-auto pr-1 space-y-2.5">
              {filteredRepos.map((repo) => {
                const langAccent = getLanguageAccent(repo.language);
                return (
                <a
                  key={repo.fullName}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={accentStyle(langAccent.color, langAccent.rgb)}
                  data-accent={langAccent.color}
                  className="accent-card block rounded-xl border border-stone-800 bg-stone-950/80 p-3.5 group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="accent-title text-sm font-semibold text-stone-100">
                          {repo.name}
                        </span>
                        {repo.isCollab && (
                          <span className="accent-badge rounded px-1.5 py-0.5 text-[10px] font-mono bg-emerald-500/15 text-emerald-200 border border-emerald-400/30">
                            Collab · 94 commits
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-stone-400 line-clamp-2">
                        {repo.description || 'Repository source on GitHub.'}
                      </p>
                    </div>

                    <ExternalLink
                      className="accent-icon w-3.5 h-3.5 text-stone-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] font-mono text-stone-400">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 text-emerald-300">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: langAccent.color }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Star className="w-3 h-3 text-amber-300" aria-hidden="true" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <GitFork className="w-3 h-3 text-stone-400" aria-hidden="true" />
                      {repo.forks}
                    </span>
                    <span className="ml-auto text-stone-500 tabular-nums">
                      Updated {repo.updatedAt.slice(0, 10)}
                    </span>
                  </div>
                </a>
                );
              })}

              {filteredRepos.length === 0 && (
                <div className="rounded-xl border border-stone-800 p-6 text-center text-xs font-mono text-stone-400">
                  No repositories match "{searchQuery}" in {selectedLang}.
                </div>
              )}
            </div>
          </div>

          {/* LeetCode Explorer + TryHackMe Profile */}
          <div className="lg:col-span-5 space-y-5">
            <div
              style={accentStyle('#FBBF24', '251, 191, 36')}
              data-accent="#FBBF24"
              className="sub-panel-solid accent-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-amber-300" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-bold text-white">LeetCode Explorer</h3>
                    <div className="text-[11px] font-mono text-stone-400">
                      @{leetcode.username}
                    </div>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-mono ${
                    leetcodeSource === 'live'
                      ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200'
                      : 'border-amber-400/35 bg-amber-500/12 text-amber-200'
                  }`}
                >
                  {leetcodeLoading && <RefreshCw className="w-3 h-3 animate-spin" aria-hidden="true" />}
                  <span>
                    {leetcodeSource === 'live'
                      ? 'Live LeetCode Sync'
                      : `Verified Snapshot · ${leetcode.snapshotDate}`}
                  </span>
                </span>
              </div>

              {/* Solved & Rank Stats */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-stone-800 bg-stone-950/85 p-3.5">
                  <div className="text-[11px] font-mono text-stone-400">Total Solved</div>
                  <div className="mt-1 text-2xl font-mono font-bold text-white tabular-nums">
                    {leetcode.totalSolved}
                  </div>
                  <div className="text-[11px] font-mono text-stone-400 tabular-nums">
                    {leetcode.acceptedSubmissions} accepted subs
                  </div>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950/85 p-3.5">
                  <div className="text-[11px] font-mono text-stone-400">Global Rank</div>
                  <div className="mt-1 text-2xl font-mono font-bold text-amber-200 tabular-nums">
                    {leetcode.rank.toLocaleString('en-US')}
                  </div>
                  <div className="text-[11px] font-mono text-stone-400">Public profile</div>
                </div>
              </div>

              {/* Difficulty Split */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/20 p-3 text-center">
                  <div className="text-[10px] font-mono uppercase text-emerald-300">Easy</div>
                  <div className="mt-1 text-lg font-mono font-bold text-white tabular-nums">
                    {leetcode.easy}
                  </div>
                </div>
                <div className="rounded-xl border border-amber-400/25 bg-amber-950/20 p-3 text-center">
                  <div className="text-[10px] font-mono uppercase text-amber-300">Medium</div>
                  <div className="mt-1 text-lg font-mono font-bold text-white tabular-nums">
                    {leetcode.medium}
                  </div>
                </div>
                <div className="rounded-xl border border-rose-400/25 bg-rose-950/20 p-3 text-center">
                  <div className="text-[10px] font-mono uppercase text-rose-300">Hard</div>
                  <div className="mt-1 text-lg font-mono font-bold text-white tabular-nums">
                    {leetcode.hard}
                  </div>
                </div>
              </div>

              {/* Badges & Languages */}
              <div className="mt-4 flex flex-wrap gap-2">
                {leetcode.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-mono text-amber-200"
                  >
                    <Award className="w-3 h-3" aria-hidden="true" />
                    {badge}
                  </span>
                ))}
                {leetcode.languages.map((l) => (
                  <span
                    key={l.name}
                    className="rounded-full border border-stone-700 bg-stone-900/75 px-2.5 py-1 text-[11px] font-mono text-stone-300 tabular-nums"
                  >
                    {l.name}: {l.solved}
                  </span>
                ))}
              </div>

              {/* Topic counts */}
              <div className="mt-5 pt-4 border-t border-stone-800">
                <div className="text-[11px] font-mono uppercase tracking-wider text-stone-400 mb-3">
                  Verified Topic Counts
                </div>
                <div className="space-y-2">
                  {leetcode.topics.slice(0, 6).map((topic) => (
                    <div key={topic.name} className="flex items-center gap-3 text-xs">
                      <span className="w-28 text-stone-300 truncate">{topic.name}</span>
                      <div className="flex-1 h-1.5 rounded-full bg-stone-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-amber-400/85"
                          style={{ width: `${(topic.count / maxTopicCount) * 100}%` }}
                        />
                      </div>
                      <span className="w-8 text-right font-mono text-stone-400 tabular-nums">
                        {topic.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs text-stone-400 leading-relaxed">
                {leetcode.focusNote}
              </p>

              <a
                href={leetcode.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-amber-300/40 bg-amber-500/12 px-4 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-400 hover:text-stone-950 transition-colors"
              >
                <span>Verify Live Profile on LeetCode</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* TryHackMe Verified Card */}
            <a
              href={TRYHACKME_PROFILE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={accentStyle('#FB7185', '251, 113, 133')}
              data-accent="#FB7185"
              className="sub-panel-solid accent-card rounded-2xl p-5 flex items-start justify-between gap-4 group block"
            >
              <div>
                <div className="accent-icon flex items-center gap-2 text-xs font-mono text-teal-300">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>TRYHACKME · @{TRYHACKME_PROFILE.username}</span>
                </div>
                <div className="accent-title mt-1.5 text-lg font-bold text-white">
                  {TRYHACKME_PROFILE.roomsCompleted} Hands-On Rooms Completed
                </div>
                <p className="mt-1 text-xs text-stone-400 leading-relaxed">
                  {TRYHACKME_PROFILE.highlightTrack} · Cert ID: {TRYHACKME_PROFILE.certificateId}
                </p>
              </div>
              <ExternalLink
                className="accent-icon w-4 h-4 text-stone-400 shrink-0 mt-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
