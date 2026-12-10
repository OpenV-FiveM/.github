// Redraws the Activity panel of profile/README.md (profile/assets/activity-{dark,light}.svg): three number tiles
// above a contribution grid of the last year.
// Runs daily in .github/workflows/profile.yml; no dependencies.
//
//   GITHUB_TOKEN=... node scripts/profile/build.mjs
//
// Counts commits on each public repo's default branch. This repo (.github) and bot commits are left out, so the
// daily redraw never counts itself.

import { writeFile } from 'node:fs/promises';
import { cardGradient, esc, svg, THEMES } from './theme.mjs';

const ORG = 'OpenV-FiveM';
const SKIP_REPOS = new Set(['.github']);
const WEEKS = 53;
const DAY = 86_400_000;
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
// Columns are weeks starting on Monday; the last column is the current week.
const thisMonday = today - ((new Date(today).getUTCDay() + 6) % 7) * DAY;
const firstDay = thisMonday - (WEEKS - 1) * 7 * DAY;
const days = (today - firstDay) / DAY + 1;

const repos = (await all(`/orgs/${ORG}/repos?type=public&per_page=100`)).filter(
  (r) => !SKIP_REPOS.has(r.name) && !r.archived && !r.fork,
);

const daily = new Array(WEEKS * 7).fill(0);
let commits = 0;
let stars = 0;
for (const repo of repos) {
  stars += repo.stargazers_count;
  const list = await all(`/repos/${ORG}/${repo.name}/commits?since=${new Date(firstDay).toISOString()}&per_page=100`);
  for (const c of list) {
    if (c.author?.type === 'Bot' || /\[bot\]/.test(c.commit?.author?.name ?? '')) continue;
    const day = Math.floor((Date.parse(c.commit.author.date) - firstDay) / DAY);
    if (day < 0 || day >= days) continue;
    daily[day] += 1;
    commits += 1;
  }
}
const activeDays = daily.filter((c) => c > 0).length;

// ---------------------------------------------------------------- activity panel

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const n = (value) => value.toLocaleString('en-US');

function level(count, max) {
  if (count === 0) return 0;
  return Math.min(4, Math.max(1, Math.ceil((count / max) * 4)));
}

function activity(t, theme) {
  const W = 880;
  const gap = 16;
  const tileH = 104;
  const tiles = [
    { value: n(commits), label: 'commits in the last year' },
    { value: n(activeDays), label: activeDays === 1 ? 'day with commits' : 'days with commits' },
    { value: n(repos.length), label: repos.length === 1 ? 'public repository' : 'public repositories' },
  ];
  const tileW = (W - gap * (tiles.length - 1)) / tiles.length;
  const grad = `act-${theme}`;
  const parts = [];

  tiles.forEach((tile, i) => {
    const x = i * (tileW + gap);
    parts.push(`<rect x="${(x + 0.5).toFixed(1)}" y="0.5" width="${(tileW - 1).toFixed(1)}" height="${tileH - 1}" rx="14" fill="url(#${grad})" stroke="${t.border}"/>`);
    parts.push(`<text x="${(x + 24).toFixed(1)}" y="58" font-size="38" font-weight="800" fill="${t.title}">${esc(tile.value)}</text>`);
    parts.push(`<text x="${(x + 24).toFixed(1)}" y="84" font-size="13" fill="${t.text}">${esc(tile.label)}</text>`);
  });

  // Contribution grid inside its own card.
  const gridTop = tileH + gap;
  const cell = 11;
  const pitch = 14;
  const gridW = WEEKS * pitch - (pitch - cell);
  const left = (W - gridW) / 2;
  const top = gridTop + 40;
  const cardH = 40 + 7 * pitch + 44;
  parts.push(`<rect x="0.5" y="${gridTop + 0.5}" width="${W - 1}" height="${cardH - 1}" rx="14" fill="url(#${grad})" stroke="${t.border}"/>`);

  const max = Math.max(1, ...daily);
  let lastMonth = -1;
  for (let w = 0; w < WEEKS; w++) {
    const monday = new Date(firstDay + w * 7 * DAY);
    if (monday.getUTCMonth() !== lastMonth && monday.getUTCDate() <= 7) {
      lastMonth = monday.getUTCMonth();
      parts.push(`<text x="${(left + w * pitch).toFixed(1)}" y="${top - 12}" font-size="11" fill="${t.text}">${MONTHS[lastMonth]}</text>`);
    }
    for (let d = 0; d < 7; d++) {
      const index = w * 7 + d;
      if (index >= days) continue;
      const count = daily[index];
      const date = new Date(firstDay + index * DAY).toISOString().slice(0, 10);
      parts.push(
        `<rect x="${(left + w * pitch).toFixed(1)}" y="${top + d * pitch}" width="${cell}" height="${cell}" rx="2.5" fill="${t.heat[level(count, max)]}"><title>${date}: ${count} commit${count === 1 ? '' : 's'}</title></rect>`,
      );
    }
  }

  // Legend.
  const legendY = top + 7 * pitch + 14;
  const legendX = W - left - 5 * pitch - 34;
  parts.push(`<text x="${legendX - 8}" y="${legendY + 9}" text-anchor="end" font-size="11" fill="${t.text}">Less</text>`);
  t.heat.forEach((color, i) => parts.push(`<rect x="${legendX + i * pitch}" y="${legendY}" width="${cell}" height="${cell}" rx="2.5" fill="${color}"/>`));
  parts.push(`<text x="${legendX + 5 * pitch + 4}" y="${legendY + 9}" font-size="11" fill="${t.text}">More</text>`);

  const H = gridTop + cardH;
  return svg(W, H, `${commits} commits on ${activeDays} days across ${repos.length} public repositories in the last year`, `<defs>${cardGradient(t, grad)}</defs>\n${parts.join('\n')}`);
}

for (const [theme, t] of Object.entries(THEMES)) {
  await writeFile(new URL(`activity-${theme}.svg`, ASSETS), activity(t, theme));
}

console.log(`${commits} commits on ${activeDays} days across ${repos.length} repositories`);
