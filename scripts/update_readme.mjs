import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const README_PATH = path.resolve(__dirname, '../README.md');

const USERNAME = 'KevenGustavo';
const START_MARKER = '<!-- GITHUB-METRICS:START -->';
const END_MARKER = '<!-- GITHUB-METRICS:END -->';

// Strictly public allowlisted repositories only
const FLAGSHIP_REPOS = [
  { name: 'mds-mongodb-dbt-project', linkLabel: 'Architecture Case', linkUrl: 'https://kevengustavo.github.io/#cases' },
  { name: 'postgres-ha-auto-failover-lab', linkLabel: 'Architecture Case', linkUrl: 'https://kevengustavo.github.io/#cases' },
  { name: 'data-warehouse-project', linkLabel: 'Architecture Case', linkUrl: 'https://kevengustavo.github.io/#cases' },
  { name: 'vigitel-dashboard', linkLabel: 'Live Demo', linkUrl: 'https://vigitel-dashboard.vercel.app' },
  { name: 'movie-analytics-pipeline', linkLabel: 'Architecture Case', linkUrl: 'https://kevengustavo.github.io/#cases' },
  { name: 'oceanix-data-plataform', linkLabel: 'Architecture Case', linkUrl: 'https://kevengustavo.github.io/#cases' },
];

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'kevengustavo-profile-updater',
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status}: ${url}`);
  return res.json();
}

async function main() {
  const [user, repos] = await Promise.all([
    fetchJson(`https://api.github.com/users/${USERNAME}`),
    fetchJson(`https://api.github.com/users/${USERNAME}/repos?type=owner&per_page=100`),
  ]);

  const byName = new Map(repos.filter((r) => !r.private).map((r) => [r.name, r]));
  const rows = FLAGSHIP_REPOS.map((item) => {
    const r = byName.get(item.name);
    const lang = r?.language || '—';
    const pushed = r?.pushed_at ? r.pushed_at.slice(0, 10) : '—';
    const liveUrl = r?.homepage || item.linkUrl;
    const liveLabel = r?.homepage ? 'Live Demo' : item.linkLabel;
    return `| [\`${item.name}\`](https://github.com/${USERNAME}/${item.name}) | ${lang} | ${pushed} | [${liveLabel}](${liveUrl}) |`;
  });

  const today = new Date().toISOString().slice(0, 10);
  const block = [
    START_MARKER,
    '| Repository | Primary Language | Last Push | Live / Docs |',
    '| :--- | :--- | :---: | :--- |',
    ...rows,
    '',
    `<sub>Automatically refreshed via GitHub Actions from public repositories only · ${user.public_repos} public repositories · Last sync: ${today}</sub>`,
    END_MARKER,
  ].join('\n');

  const current = await fs.readFile(README_PATH, 'utf-8');
  const startIdx = current.indexOf(START_MARKER);
  const endIdx = current.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error('Markers not found in README.md');
  }

  const updated = current.slice(0, startIdx) + block + current.slice(endIdx + END_MARKER.length);
  if (updated !== current) {
    await fs.writeFile(README_PATH, updated, 'utf-8');
    console.log('[update-profile] README.md refreshed.');
  } else {
    console.log('[update-profile] README.md already up to date.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
