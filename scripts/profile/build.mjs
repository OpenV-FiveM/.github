// Redraws the Activity section of profile/README.md: the numbers line between the markers and the commits chart
// (profile/assets/commits-{dark,light}.svg). Runs daily in .github/workflows/profile.yml; no dependencies.
//
//   GITHUB_TOKEN=... node scripts/profile/build.mjs
//
// Counts commits on each public repo's default branch over the last 52 weeks. This repo (.github) and bot
// commits are left out, so the daily redraw never counts itself.

import { readFile, writeFile } from 'node:fs/promises';

const ORG = 'OpenV-FiveM';
const SKIP_REPOS = new Set(['.github']);
const WEEKS = 52;
const DAY = 86_400_000;
const README = new URL('../../profile/README.md', import.meta.url);
const ASSETS = new URL('../../profile/assets/', import.meta.url);

const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('GITHUB_TOKEN is required');

async function github(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': `${ORG}-profile` },
  });
  if (res.status === 409) return { data: [], next: null }; // empty repository
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  const next = res.headers.get('link')?.match(/<https:\/\/api\.github\.com([^>]+)>;\s*rel="next"/)?.[1] ?? null;
  return { data: await res.json(), next };
}

async function all(path) {
  const items = [];
  for (let next = path; next; ) {
    const page = await github(next);
    items.push(...page.data);
    next = page.next;
  }
  return items;
}

// ---------------------------------------------------------------- data

const now = new Date();
const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
// Weeks start on Monday; the last column is the current week.
const thisMonday = today - ((new Date(today).getUTCDay() + 6) % 7) * DAY;
const firstMonday = thisMonday - (WEEKS - 1) * 7 * DAY;

const repos = (await all(`/orgs/${ORG}/repos?type=public&per_page=100`)).filter(
  (r) => !SKIP_REPOS.has(r.name) && !r.archived && !r.fork,
);

const weekly = new Array(WEEKS).fill(0);
let commits = 0;
let stars = 0;
for (const repo of repos) {
  stars += repo.stargazers_count;
  const since = new Date(firstMonday).toISOString();
  const list = await all(`/repos/${ORG}/${repo.name}/commits?since=${since}&per_page=100`);
  for (const c of list) {
    if (c.author?.type === 'Bot' || /\[bot\]/.test(c.commit?.author?.name ?? '')) continue;
    const at = Date.parse(c.commit.author.date);
    const week = Math.floor((at - firstMonday) / (7 * DAY));
    if (week < 0 || week >= WEEKS) continue;
    weekly[week] += 1;
    commits += 1;
  }
}

// ---------------------------------------------------------------- chart

const THEMES = {
  dark: { bar: '#f0f6fc', empty: '#21262d', text: '#8b949e', grid: '#30363d' },
  light: { bar: '#1f2328', empty: '#eaeef2', text: '#59636e', grid: '#d1d9e0' },
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function chart(theme) {
  const c = THEMES[theme];
  const width = 900;
  const height = 200;
  const left = 36;
  const right = 8;
  const top = 12;
  const bottom = 28;
  const plotH = height - top - bottom;
  const step = (width - left - right) / WEEKS;
  const barW = Math.max(2, step - 3);
  const max = Math.max(4, ...weekly);
  const niceMax = Math.ceil(max / 4) * 4;

  const parts = [];
  for (let i = 0; i <= 4; i++) {
    const value = (niceMax / 4) * i;
    const y = top + plotH - (value / niceMax) * plotH;
    parts.push(`<line x1="${left}" x2="${width - right}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${c.grid}" stroke-width="1" stroke-dasharray="${i === 0 ? '' : '2 4'}"/>`);
    parts.push(`<text x="${left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${value}</text>`);
  }
  weekly.forEach((count, i) => {
    const x = left + i * step + (step - barW) / 2;
    const h = count === 0 ? 2 : Math.max(3, (count / niceMax) * plotH);
    const fill = count === 0 ? c.empty : c.bar;
    const weekStart = new Date(firstMonday + i * 7 * DAY).toISOString().slice(0, 10);
    parts.push(
      `<rect x="${x.toFixed(1)}" y="${(top + plotH - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${fill}"><title>Week of ${weekStart}: ${count} commit${count === 1 ? '' : 's'}</title></rect>`,
    );
  });
  // A month label under the first week that starts in each month.
  let lastMonth = -1;
  weekly.forEach((_, i) => {
    const d = new Date(firstMonday + i * 7 * DAY);
    if (d.getUTCMonth() !== lastMonth && d.getUTCDate() <= 7) {
      lastMonth = d.getUTCMonth();
      parts.push(`<text x="${(left + i * step).toFixed(1)}" y="${height - 8}">${MONTHS[lastMonth]}</text>`);
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Commits per week over the last year">
<style>text{font:11px -apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;fill:${c.text}}</style>
${parts.join('\n')}
</svg>
`;
}

for (const theme of Object.keys(THEMES)) {
  await writeFile(new URL(`commits-${theme}.svg`, ASSETS), chart(theme));
}

// ---------------------------------------------------------------- numbers

const n = (value) => value.toLocaleString('en-US');
const plural = (value, word) => `${n(value)} ${word}${value === 1 ? '' : 's'}`;
const repoCount = `${n(repos.length)} ${repos.length === 1 ? 'repository' : 'repositories'}`;
const line =
  `${plural(commits, 'commit')} across ${repoCount} in the last year` + (stars > 0 ? `, and ${plural(stars, 'star')} so far.` : '.');

const readme = await readFile(README, 'utf8');
const updated = readme.replace(/(<!-- numbers:start -->\n)[\s\S]*?(\n<!-- numbers:end -->)/, `$1${line}$2`);
if (updated === readme && !readme.includes(line)) throw new Error('numbers markers not found in profile/README.md');
await writeFile(README, updated);
console.log(line);
