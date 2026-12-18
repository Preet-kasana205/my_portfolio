import { useEffect, useState } from 'react';
import {
  COLLAB_REPO,
  GITHUB_USERNAME,
  GitHubRepoItem,
  SNAPSHOT_DATE,
  VERIFIED_GITHUB_FALLBACK,
} from '../data/engineeringLab';

interface GitHubApiRepo {
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  homepage: string | null;
  html_url: string;
  updated_at: string;
}

export interface GitHubReposState {
  repos: GitHubRepoItem[];
  loading: boolean;
  source: 'live' | 'fallback';
  snapshotDate: string;
}

const CACHE_KEY = 'preet_gh_repos_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function mapApiRepo(repo: GitHubApiRepo, isCollab = false): GitHubRepoItem {
  return {
    name: isCollab ? `${repo.name} (SentinelPy)` : repo.name,
    fullName: repo.full_name,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    isFork: repo.fork,
    isCollab,
    homepage: repo.homepage && repo.homepage.trim().length > 0 ? repo.homepage : null,
    htmlUrl: repo.html_url,
    updatedAt: repo.updated_at,
  };
}

export function useGitHubRepos(): GitHubReposState {
  const [state, setState] = useState<GitHubReposState>({
    repos: VERIFIED_GITHUB_FALLBACK,
    loading: true,
    source: 'fallback',
    snapshotDate: SNAPSHOT_DATE,
  });

  useEffect(() => {
    const controller = new AbortController();

    const loadRepos = async () => {
      try {
        const cachedRaw = window.sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { ts: number; repos: GitHubRepoItem[] };
          if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos) && cached.repos.length > 0) {
            setState({
              repos: cached.repos,
              loading: false,
              source: 'live',
              snapshotDate: SNAPSHOT_DATE,
            });
            return;
          }
        }
      } catch {
        // Ignore sessionStorage failures
      }

      try {
        const [userRes, collabRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(`https://api.github.com/repos/${COLLAB_REPO}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }).catch(() => null),
        ]);

        if (!userRes.ok) {
          throw new Error(`GitHub HTTP ${userRes.status}`);
        }

        const userReposRaw = (await userRes.json()) as GitHubApiRepo[];
        const ownRepos = userReposRaw
          .filter((r) => !r.fork)
          .map((r) => mapApiRepo(r, false));

        let collabItem = VERIFIED_GITHUB_FALLBACK.find((r) => r.fullName === COLLAB_REPO);
        if (collabRes && collabRes.ok) {
          const collabRaw = (await collabRes.json()) as GitHubApiRepo;
          collabItem = mapApiRepo(collabRaw, true);
        }

        const combined = collabItem ? [collabItem, ...ownRepos] : ownRepos;
        combined.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: combined }));
        } catch {
          // Ignore storage quota errors
        }

        setState({
          repos: combined,
          loading: false,
          source: 'live',
          snapshotDate: SNAPSHOT_DATE,
        });
      } catch {
        if (!controller.signal.aborted) {
          setState({
            repos: VERIFIED_GITHUB_FALLBACK,
            loading: false,
            source: 'fallback',
            snapshotDate: SNAPSHOT_DATE,
          });
        }
      }
    };

    loadRepos();
    return () => controller.abort();
  }, []);

  return state;
}
