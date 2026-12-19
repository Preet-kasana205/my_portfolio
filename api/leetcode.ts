const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStats: submitStatsGlobal {
        acSubmissionNum { difficulty count submissions }
      }
    }
  }
`;

interface MinimalReq {
  method?: string;
}

interface MinimalRes {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
}

export default async function handler(req: MinimalReq, res: MinimalRes) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Content-Type', 'application/json');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const upstream = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        Referer: 'https://leetcode.com/u/Preet_kasana1/',
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: 'Preet_kasana1' },
      }),
    });

    if (!upstream.ok) {
      res.status(502).json({ error: `Upstream HTTP ${upstream.status}` });
      return;
    }

    const json = (await upstream.json()) as {
      data?: {
        matchedUser?: {
          username: string;
          profile?: { ranking?: number };
          submitStats?: {
            acSubmissionNum?: { difficulty: string; count: number; submissions: number }[];
          };
        };
      };
    };

    const user = json.data?.matchedUser;
    if (!user) {
      res.status(502).json({ error: 'LeetCode user payload missing' });
      return;
    }

    const nums = user.submitStats?.acSubmissionNum || [];
    const pick = (diff: string) => nums.find((n) => n.difficulty === diff);
    const all = pick('All');

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json({
      username: user.username,
      rank: user.profile?.ranking ?? null,
      totalSolved: all?.count ?? null,
      easy: pick('Easy')?.count ?? null,
      medium: pick('Medium')?.count ?? null,
      hard: pick('Hard')?.count ?? null,
      acceptedSubmissions: all?.submissions ?? null,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    res.status(502).json({
      error: err instanceof Error ? err.message : 'Failed to reach LeetCode API',
    });
  }
}
