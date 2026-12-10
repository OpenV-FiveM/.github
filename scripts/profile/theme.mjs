// Shared look for the profile graphics: monochrome, matching the OpenV banner. Each graphic is drawn twice, for
// GitHub's dark and light themes.

export const THEMES = {
  dark: {
    bgTop: '#17181a',
    bgBottom: '#0b0c0d',
    border: '#2b2e33',
    title: '#f5f6f7',
    text: '#9aa1a9',
    muted: '#5c636b',
    accent: '#ffffff',
    line: '#2b2e33',
    heat: ['#24272c', '#3b3f45', '#6e757d', '#b4bac1', '#f5f6f7'],
  },
  light: {
    bgTop: '#ffffff',
    bgBottom: '#f3f4f6',
    border: '#d5d9de',
    title: '#16181b',
    text: '#5a6270',
    muted: '#9aa1a9',
    accent: '#16181b',
    line: '#d5d9de',
    heat: ['#e3e6ea', '#c7ccd2', '#8f969e', '#4f565e', '#16181b'],
  },
};

export const FONT = "font-family:Inter,'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif";

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** A gradient definition with a theme-unique id, for card backgrounds. */
export const cardGradient = (t, id) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.bgTop}"/><stop offset="1" stop-color="${t.bgBottom}"/></linearGradient>`;

export const svg = (width, height, label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(label)}">
<style>text{${FONT}}</style>
${body}
</svg>
`;
