// Draws the hand-written profile graphics: the feature cards and the roadmap timeline (dark and light).
// Edit FEATURES / STAGES below as OpenV progresses, then run:  node scripts/profile/design.mjs

import { writeFile } from 'node:fs/promises';
import { cardGradient, esc, svg, THEMES } from './theme.mjs';

const ASSETS = new URL('../../profile/assets/', import.meta.url);

// ---------------------------------------------------------------- content

/** Icons are 32x32 line drawings, stroke only. */
const ICONS = {
  ledger: `<rect x="5" y="7" width="22" height="18" rx="3"/><path d="M5 13h22M11 19h4M19 19h2"/>`,
  shield: `<path d="M16 4l10 4v7c0 7-4.5 11-10 13C10.5 26 6 22 6 15V8z"/><path d="M11.5 16l3 3 6-6"/>`,
  key: `<circle cx="11" cy="16" r="5"/><path d="M16 16h11M23 16v4M27 16v3"/>`,
  sliders: `<path d="M6 9h20M6 16h20M6 23h20"/><circle cx="12" cy="9" r="2.5"/><circle cx="21" cy="16" r="2.5"/><circle cx="14" cy="23" r="2.5"/>`,
  trail: `<circle cx="8" cy="23" r="2.5"/><circle cx="16" cy="9" r="2.5"/><circle cx="24" cy="20" r="2.5"/><path d="M9.5 21l5-9.5M18 10.5l4.5 7.5"/>`,
  pulse: `<path d="M4 17h6l3-7 5 14 3-7h7"/>`,
};

const FEATURES = [
  { icon: 'ledger', title: 'Money that adds up', lines: ['Every payment is booked from one', "account to another, so money can't", 'be duplicated or disappear.'] },
  { icon: 'shield', title: 'The server decides', lines: ['Players ask, the server checks.', 'Prices, amounts and positions', 'are never taken on trust.'] },
  { icon: 'key', title: 'Permissions per person', lines: ['Roles, plus one-off grants or', 'blocks for a single staff member,', 'with optional expiry dates.'] },
  { icon: 'sliders', title: 'Live settings', lines: ['Change prices, places and toggles', 'in game. Every version is kept,', 'so any change can be undone.'] },
  { icon: 'trail', title: 'A trail for everything', lines: ['Every change is linked to what', 'caused it, so reports are settled', 'with facts, not guesswork.'] },
  { icon: 'pulse', title: 'Setup that explains itself', lines: ['A built-in health check finds', 'problems and tells you exactly', 'how to fix them.'] },
];

/** status: done | now | planned. Exactly one stage should be `now`. */
const STAGES = [
  { name: 'Planning', detail: ['The full design,', 'in public'], status: 'done' },
  { name: 'Core', detail: ['Money, logs,', 'permissions, zones'], status: 'now' },
  { name: 'Foundations', detail: ['SDKs, characters,', 'government'], status: 'planned' },
  { name: 'Screens', detail: ['In-game UI and', 'live settings'], status: 'planned' },
  { name: 'Playable', detail: ['Inventory, cars,', 'banking, medical'], status: 'planned' },
  { name: 'Jobs', detail: ['Police, EMS,', 'mechanics, shops'], status: 'planned' },
  { name: 'City', detail: ['Phone, housing,', 'crime, heists'], status: 'planned' },
];

// ---------------------------------------------------------------- feature cards

function features(t, theme) {
  const W = 880;
  const cols = 3;
  const gap = 16;
  const cardW = (W - gap * (cols - 1)) / cols;
  const cardH = 184;
  const rows = Math.ceil(FEATURES.length / cols);
  const H = rows * cardH + (rows - 1) * gap;
  const grad = `card-${theme}`;

  const cards = FEATURES.map((f, i) => {
    const x = (i % cols) * (cardW + gap);
    const y = Math.floor(i / cols) * (cardH + gap);
    return `<g transform="translate(${x.toFixed(1)} ${y})">
  <rect x="0.5" y="0.5" width="${(cardW - 1).toFixed(1)}" height="${cardH - 1}" rx="14" fill="url(#${grad})" stroke="${t.border}"/>
  <rect x="22" y="22" width="44" height="44" rx="11" fill="none" stroke="${t.border}"/>
  <g transform="translate(28 28)" fill="none" stroke="${t.accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[f.icon]}</g>
  <text x="22" y="100" font-size="16" font-weight="700" fill="${t.title}">${esc(f.title)}</text>
  ${f.lines.map((l, j) => `<text x="22" y="${128 + j * 19}" font-size="13" fill="${t.text}">${esc(l)}</text>`).join('\n  ')}
</g>`;
  });

  return svg(W, H, FEATURES.map((f) => `${f.title}: ${f.lines.join(' ')}`).join(' '), `<defs>${cardGradient(t, grad)}</defs>\n${cards.join('\n')}`);
}

// ---------------------------------------------------------------- roadmap

function roadmap(t, theme) {
  const W = 880;
  const H = 190;
  const pad = 80;
  const lineY = 62;
  const step = (W - pad * 2) / (STAGES.length - 1);
  const nowIndex = Math.max(0, STAGES.findIndex((s) => s.status === 'now'));
  const grad = `road-${theme}`;
  const parts = [
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="url(#${grad})" stroke="${t.border}"/>`,
    `<line x1="${pad}" x2="${W - pad}" y1="${lineY}" y2="${lineY}" stroke="${t.line}" stroke-width="2"/>`,
    `<line x1="${pad}" x2="${pad + step * nowIndex}" y1="${lineY}" y2="${lineY}" stroke="${t.accent}" stroke-width="2"/>`,
  ];

  STAGES.forEach((s, i) => {
    const x = pad + step * i;
    if (s.status === 'done') {
      parts.push(`<circle cx="${x}" cy="${lineY}" r="11" fill="${t.accent}"/>`);
      parts.push(`<path d="M${x - 4.5} ${lineY}l3 3 6-6" fill="none" stroke="${t.bgBottom}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
    } else if (s.status === 'now') {
      parts.push(`<circle cx="${x}" cy="${lineY}" r="17" fill="none" stroke="${t.accent}" stroke-opacity="0.25" stroke-width="6"/>`);
      parts.push(`<circle cx="${x}" cy="${lineY}" r="11" fill="${t.bgBottom}" stroke="${t.accent}" stroke-width="2"/>`);
      parts.push(`<circle cx="${x}" cy="${lineY}" r="4.5" fill="${t.accent}"/>`);
      parts.push(`<rect x="${x - 22}" y="${lineY - 46}" width="44" height="20" rx="10" fill="${t.accent}"/>`);
      parts.push(`<text x="${x}" y="${lineY - 32}" text-anchor="middle" font-size="11" font-weight="700" fill="${t.bgBottom}">NOW</text>`);
    } else {
      parts.push(`<circle cx="${x}" cy="${lineY}" r="10" fill="${t.bgBottom}" stroke="${t.muted}" stroke-width="2"/>`);
    }
    const strong = s.status === 'planned' ? t.text : t.title;
    parts.push(`<text x="${x}" y="${lineY + 42}" text-anchor="middle" font-size="15" font-weight="700" fill="${strong}">${esc(s.name)}</text>`);
    s.detail.forEach((d, j) =>
      parts.push(`<text x="${x}" y="${lineY + 64 + j * 18}" text-anchor="middle" font-size="12.5" fill="${s.status === 'planned' ? t.muted : t.text}">${esc(d)}</text>`),
    );
  });

  const label = `Roadmap: ${STAGES.map((s) => `${s.name} (${s.status === 'now' ? 'in progress' : s.status})`).join(', ')}`;
  return svg(W, H, label, `<defs>${cardGradient(t, grad)}</defs>\n${parts.join('\n')}`);
}

for (const [theme, t] of Object.entries(THEMES)) {
  await writeFile(new URL(`features-${theme}.svg`, ASSETS), features(t, theme));
  await writeFile(new URL(`roadmap-${theme}.svg`, ASSETS), roadmap(t, theme));
}
console.log('features and roadmap drawn');
