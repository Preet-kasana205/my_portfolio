import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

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

function leetcodeDevProxy(): Plugin {
  return {
    name: 'leetcode-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/leetcode', async (req, res) => {
        const method = (req as { method?: string }).method;
        if (method !== 'GET') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }
        try {
          const gFetch = (
            globalThis as unknown as {
              fetch: (
                url: string,
                init: { method: string; headers: Record<string, string>; body: string }
              ) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>;
            }
          ).fetch;

          const upstream = await gFetch('https://leetcode.com/graphql', {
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
            throw new Error(`Upstream HTTP ${upstream.status}`);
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
          const nums = user?.submitStats?.acSubmissionNum || [];
          const pick = (diff: string) => nums.find((n) => n.difficulty === diff);
          const all = pick('All');
          const easy = pick('Easy');
          const medium = pick('Medium');
          const hard = pick('Hard');

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(
            JSON.stringify({
              username: user?.username || 'Preet_kasana1',
              rank: user?.profile?.ranking ?? null,
              totalSolved: all?.count ?? null,
              easy: easy?.count ?? null,
              medium: medium?.count ?? null,
              hard: hard?.count ?? null,
              acceptedSubmissions: all?.submissions ?? null,
              syncedAt: new Date().toISOString(),
            })
          );
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'LeetCode upstream error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), leetcodeDevProxy()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
