import { useEffect, useState } from 'react';
import { LEETCODE_SNAPSHOT, LeetCodeSnapshot } from '../data/engineeringLab';

interface LeetCodeApiResponse {
  username?: string;
  rank?: number | null;
  totalSolved?: number | null;
  easy?: number | null;
  medium?: number | null;
  hard?: number | null;
  acceptedSubmissions?: number | null;
  syncedAt?: string;
}

export interface LeetCodeStatsState {
  stats: LeetCodeSnapshot;
  source: 'live' | 'snapshot';
  loading: boolean;
}

const CACHE_KEY = 'preet_lc_stats_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function mergeLiveStats(payload: LeetCodeApiResponse): LeetCodeSnapshot | null {
  if (
    typeof payload.totalSolved !== 'number' ||
    typeof payload.rank !== 'number' ||
    typeof payload.easy !== 'number' ||
    typeof payload.medium !== 'number' ||
    typeof payload.hard !== 'number'
  ) {
    return null;
  }
  return {
    ...LEETCODE_SNAPSHOT,
    rank: payload.rank,
    totalSolved: payload.totalSolved,
    easy: payload.easy,
    medium: payload.medium,
    hard: payload.hard,
    acceptedSubmissions:
      typeof payload.acceptedSubmissions === 'number'
        ? payload.acceptedSubmissions
        : LEETCODE_SNAPSHOT.acceptedSubmissions,
    snapshotDate: payload.syncedAt
      ? payload.syncedAt.slice(0, 10)
      : LEETCODE_SNAPSHOT.snapshotDate,
  };
}

export function useLeetCodeStats(): LeetCodeStatsState {
  const [state, setState] = useState<LeetCodeStatsState>({
    stats: LEETCODE_SNAPSHOT,
    source: 'snapshot',
    loading: true,
  });

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const cachedRaw = window.sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { ts: number; stats: LeetCodeSnapshot };
          if (Date.now() - cached.ts < CACHE_TTL_MS && cached.stats?.totalSolved) {
            setState({ stats: cached.stats, source: 'live', loading: false });
            return;
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      try {
        const res = await fetch('/api/leetcode', { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as LeetCodeApiResponse;
        const merged = mergeLiveStats(data);
        if (!merged) throw new Error('Incomplete LeetCode payload');

        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), stats: merged }));
        } catch {
          // Ignore storage quota errors
        }

        setState({ stats: merged, source: 'live', loading: false });
      } catch {
        if (!controller.signal.aborted) {
          setState({ stats: LEETCODE_SNAPSHOT, source: 'snapshot', loading: false });
        }
      }
    };

    load();
    return () => controller.abort();
  }, []);

  return state;
}
