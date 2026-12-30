import fs from 'node:fs';
import path from 'node:path';
import { pixelText, measurePixelText } from './pixel-font.mjs';

const USERNAME = 'morevighnesh34';
const LC_USER = 'Vighnesh1234';
const CF_HANDLE = 'iLikeBiryani';
const OUT_DIR = path.resolve(process.cwd(), 'assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Pure black / dark obsidian palette (zero blue backgrounds, borders, or heatmap!)
// Light mode uses neutral warm stone + deep charcoal (also zero blue).
const THEMES = {
  dark: {
    bg: '#000000',
    surface: '#080808',
    elev: '#111111',
    border: '#262626',
    borderStrong: '#3f3f46',
    orbit: '#27272a',
    orbitStrong: '#3a3a3f',
    ink: '#f5f5f4',
    inkSoft: '#d4d4d8',
    muted: '#a1a1aa',
    faint: '#71717a',
    shadow: '#27272a',
    sun: '#ffd36b',
    sunCore: '#fff3b0',
    sunMid: '#f59e0b',
    sunEdge: '#b45309',
    sunShadow: '#451a03',
    star: '#e4e4e7',
    starDim: '#52525b',
    ok: '#4ade80',
    okBg: '#0a1f12',
    okBorder: '#166534',
    heat: ['#141414', '#4a350a', '#8f620c', '#c99214', '#ffd36b'],
  },
  light: {
    bg: '#f4f4f1',
    surface: '#eaeae6',
    elev: '#e0e0db',
    border: '#c4c4bc',
    borderStrong: '#71716a',
    orbit: '#c9c9c2',
    orbitStrong: '#9a9a92',
    ink: '#09090b',
    inkSoft: '#27272a',
    muted: '#52525b',
    faint: '#71717a',
    shadow: '#d4d4ce',
    sun: '#d97706',
    sunCore: '#fde68a',
    sunMid: '#b45309',
    sunEdge: '#78350f',
    sunShadow: '#e5e5df',
    star: '#3f3f46',
    starDim: '#a1a1aa',
    ok: '#15803d',
    okBg: '#dcfce7',
    okBorder: '#15803d',
    heat: ['#e4e4df', '#fde68a', '#f59e0b', '#b45309', '#451a03'],
  },
};

const IGNORED_LANGS = new Set(['PowerShell', 'NSIS']);

const LANG_SHORT = {
  Python: 'PY',
  TypeScript: 'TS',
  JavaScript: 'JS',
  Java: 'JAVA',
  Kotlin: 'KT',
  CSS: 'CSS',
  HTML: 'HTML',
  Rust: 'RUST',
  'C++': 'C++',
  C: 'C',
  'C#': 'C#',
  Go: 'GO',
  Dart: 'DART',
  Swift: 'SWFT',
  PHP: 'PHP',
  Ruby: 'RB',
  SQL: 'SQL',
  Shell: 'SH',
  Scala: 'SCLA',
  Vue: 'VUE',
  Svelte: 'SVLT',
  'Jupyter Notebook': 'IPYNB',
  R: 'R',
  Lua: 'LUA',
  Zig: 'ZIG',
  Elixir: 'EX',
  Haskell: 'HS',
  Solidity: 'SOL',
  Dockerfile: 'DOCK',
  PowerShell: 'PS',
};

const LANG_COLORS = {
  Python: '#3572a5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  Kotlin: '#a97bff',
  CSS: '#ec4899',
  HTML: '#e34c26',
  Rust: '#dea584',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Go: '#00add8',
  Dart: '#00b4ab',
  Swift: '#f05138',
  PHP: '#4f5d95',
  Ruby: '#701516',
  SQL: '#e38c00',
  Shell: '#89e051',
  Scala: '#c22d40',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  'Jupyter Notebook': '#da5b0b',
  R: '#198ce7',
  Lua: '#000080',
  Zig: '#ec915c',
  Elixir: '#6e4a7e',
  Haskell: '#5e5086',
  Solidity: '#aa6746',
  Dockerfile: '#384d54',
  PowerShell: '#64748b',
};

const FALLBACK_LANG_PALETTE = ['#38bdf8', '#fb923c', '#a3e635', '#f472b6', '#c084fc', '#2dd4bf'];

function getLangColor(name) {
  if (LANG_COLORS[name]) return LANG_COLORS[name];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return FALLBACK_LANG_PALETTE[h % FALLBACK_LANG_PALETTE.length];
}

function getLangShort(name) {
  if (LANG_SHORT[name]) return LANG_SHORT[name];
  return name.toUpperCase().replace(/[^A-Z0-9+#]/g, '').slice(0, 4) || 'CODE';
}

const PLANET_DARK_SHADE = {
  '#3572a5': '#1e4261',
  '#3178c6': '#1c4678',
  '#f1e05a': '#998b1e',
  '#b07219': '#633f0d',
  '#a97bff': '#5f3ea3',
  '#ec4899': '#912259',
  '#e34c26': '#8a2c14',
  '#dea584': '#8c6148',
};

function getDarkShade(hex) {
  if (PLANET_DARK_SHADE[hex]) return PLANET_DARK_SHADE[hex];
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return '#27272a';
  const n = parseInt(m[1], 16);
  const r = Math.round(((n >> 16) & 255) * 0.56);
  const g = Math.round(((n >> 8) & 255) * 0.56);
  const b = Math.round((n & 255) * 0.56);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const REPO_LABEL_ALIASES = {
  'API-Rate-Limiter-Monitor': 'Rate-Limiter',
  'CPU-Process-Scheduler-CLI': 'CPU-Scheduler',
  'CPU-Process-Scheduler-CLI-': 'CPU-Scheduler',
};

function formatRepoStarLabel(name) {
  if (REPO_LABEL_ALIASES[name]) return REPO_LABEL_ALIASES[name];
  const cleaned = name.replace(/[-_]+$/g, '');
  return cleaned.length > 16 ? cleaned.slice(0, 15) + '..' : cleaned;
}

// Custom Minecraft-style pixel sprites for all 8 real-life planets + generic language sphere
function pixelSprite(cx, cy, map, palette, unit) {
  const h = map.length;
  const w = map[0].length;
  const ox = (w * unit) / 2;
  const oy = (h * unit) / 2;
  const out = [];
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      const ch = map[r][c];
      if (ch === '0' || !palette[ch]) continue;
      out.push(
        `<rect x="${+(cx - ox + c * unit).toFixed(1)}" y="${+(cy - oy + r * unit).toFixed(1)}" width="${unit}" height="${unit}" fill="${palette[ch]}" shape-rendering="crispEdges"/>`
      );
    }
  }
  return out.join('');
}

const SOLAR_PLANETS = [
  {
    name: 'MERCURY',
    short: 'MER',
    sizeRank: 7, // 2,440 km radius (8th / smallest planet -> lowest language %)
    color: '#a1a1aa',
    rx: 68, ry: 22, dur: 8, begin: -4.8, unit: 1.8,
    map: ['0110','1121','1213','0330'],
    pal: { '1': '#a1a1aa', '2': '#d4d4d8', '3': '#52525b' },
  },
  {
    name: 'VENUS',
    short: 'VEN',
    sizeRank: 5, // 6,052 km radius (6th largest)
    color: '#e7c88a',
    rx: 100, ry: 32, dur: 11.5, begin: -0.9, unit: 2.0,
    map: ['01110','12211','11131','11331','03330'],
    pal: { '1': '#e7c88a', '2': '#fef0c7', '3': '#b88b4a' },
  },
  {
    name: 'EARTH',
    short: 'EAR',
    sizeRank: 4, // 6,371 km radius (5th largest)
    color: '#3b82f6',
    rx: 134, ry: 43, dur: 15.5, begin: -11.4, unit: 2.1,
    map: ['012210','112211','122113','111213','113123','033330'],
    pal: { '1': '#3b82f6', '2': '#4ade80', '3': '#1d4ed8' },
  },
  {
    name: 'MARS',
    short: 'MAR',
    sizeRank: 6, // 3,390 km radius (7th largest)
    color: '#d9534f',
    rx: 168, ry: 54, dur: 20, begin: -7.0, unit: 1.9,
    map: ['01110','12111','11311','11131','03330'],
    pal: { '1': '#d9534f', '2': '#f08a6c', '3': '#8f2d27' },
  },
  {
    name: 'JUPITER',
    short: 'JUP',
    sizeRank: 0, // 69,911 km radius (1st / largest planet -> highest language %)
    color: '#d4a373',
    rx: 222, ry: 73, dur: 27, begin: -15.6, unit: 2.5,
    map: ['00111100','01222210','11111113','12422233','11111133','12222333','03333330','00333300'],
    pal: { '1': '#d4a373', '2': '#f3e5cc', '3': '#8c5d37', '4': '#c2410c' },
  },
  {
    name: 'SATURN',
    short: 'SAT',
    sizeRank: 1, // 58,232 km radius (2nd largest)
    color: '#e5c983',
    rx: 274, ry: 91, dur: 34, begin: -9.5, unit: 2.4,
    ring: true,
    map: ['0011100','0122110','1111131','1222331','0113330','0033300'],
    pal: { '1': '#e5c983', '2': '#fef3c7', '3': '#a17c3a' },
  },
  {
    name: 'URANUS',
    short: 'URA',
    sizeRank: 2, // 25,362 km radius (3rd largest)
    color: '#7dd3c8',
    rx: 322, ry: 108, dur: 41, begin: -27.5, unit: 2.1,
    thinRing: true,
    map: ['011110','122111','111131','111331','133331','033330'],
    pal: { '1': '#7dd3c8', '2': '#ccfbf1', '3': '#2f8f83' },
  },
  {
    name: 'NEPTUNE',
    short: 'NEP',
    sizeRank: 3, // 24,622 km radius (4th largest)
    color: '#4f6fd6',
    rx: 366, ry: 124, dur: 49, begin: -2.0, unit: 2.1,
    map: ['011110','122111','111213','111133','133333','033330'],
    pal: { '1': '#4f6fd6', '2': '#93c5fd', '3': '#263a82' },
  },
];

// Blocky Minecraft-style pixel planet sphere centered at (cx, cy) — used in stack & cards
function pixelPlanet(cx, cy, r, color, { ring = false, t } = {}) {
  const shade = getDarkShade(color);
  const unit = Math.max(2, Math.round((r * 2) / 7));
  const map = [
    '0011100',
    '0111110',
    '1121111',
    '1111131',
    '1111331',
    '0113310',
    '0033300',
  ];
  const off = (map.length * unit) / 2;
  const rects = [];
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      const ch = map[row][col];
      if (ch === '0') continue;
      const fill = ch === '2' ? '#ffffff' : ch === '3' ? shade : color;
      const op = ch === '2' ? ' opacity="0.55"' : '';
      rects.push(
        `<rect x="${+(cx - off + col * unit).toFixed(1)}" y="${+(cy - off + row * unit).toFixed(1)}" width="${unit}" height="${unit}" fill="${fill}"${op} shape-rendering="crispEdges"/>`
      );
    }
  }
  const ringEl = ring
    ? `<ellipse cx="${cx}" cy="${cy}" rx="${+(r * 1.65).toFixed(1)}" ry="${+(r * 0.45).toFixed(1)}" fill="none" stroke="${t?.inkSoft ?? '#d4d4d8'}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.65" transform="rotate(-18 ${cx} ${cy})"/>`
    : '';
  return `${ringEl}<g>${rects.join('')}</g>`;
}

// Blocky Minecraft-style pixel Sun centered at (cx, cy)
function pixelSun(cx, cy, unit, t) {
  const map = [
    '000111000',
    '011222110',
    '012232210',
    '122333221',
    '123333321',
    '122333221',
    '012232210',
    '011222110',
    '000111000',
  ];
  const off = (map.length * unit) / 2;
  const out = [];
  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      const ch = map[row][col];
      if (ch === '0') continue;
      const fill = ch === '3' ? t.sunCore : ch === '2' ? t.sun : t.sunMid;
      out.push(
        `<rect x="${+(cx - off + col * unit).toFixed(1)}" y="${+(cy - off + row * unit).toFixed(1)}" width="${unit}" height="${unit}" fill="${fill}" shape-rendering="crispEdges"/>`
      );
    }
  }
  return out.join('');
}

// Deterministic pseudo-random helper for twinkling square pixel stars
function seededStars(count, w, h, avoidBox) {
  let s = 20261227;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const stars = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(rand() * (w - 24)) + 12;
    const y = Math.floor(rand() * (h - 24)) + 12;
    if (
      avoidBox &&
      x > avoidBox.x1 &&
      x < avoidBox.x2 &&
      y > avoidBox.y1 &&
      y < avoidBox.y2
    ) {
      continue;
    }
    const sz = rand() > 0.8 ? 3 : 2;
    const delay = +(rand() * 4).toFixed(2);
    const dur = +(2 + rand() * 3).toFixed(2);
    const bright = rand() > 0.55;
    stars.push({ x, y, sz, delay, dur, bright });
  }
  return stars;
}

// Compute pixel frame corners (subtle stepped Minecraft notch border)
function frameBorder(w, h, t) {
  return `
  <rect x="0" y="0" width="${w}" height="${h}" fill="${t.bg}"/>
  <rect x="4" y="4" width="${w - 8}" height="${h - 8}" fill="${t.surface}" stroke="${t.border}" stroke-width="2" shape-rendering="crispEdges"/>
  <rect x="4" y="4" width="6" height="6" fill="${t.borderStrong}" shape-rendering="crispEdges"/>
  <rect x="${w - 10}" y="4" width="6" height="6" fill="${t.borderStrong}" shape-rendering="crispEdges"/>
  <rect x="4" y="${h - 10}" width="6" height="6" fill="${t.borderStrong}" shape-rendering="crispEdges"/>
  <rect x="${w - 10}" y="${h - 10}" width="6" height="6" fill="${t.borderStrong}" shape-rendering="crispEdges"/>`;
}

// Elliptical orbit SVG path centered at (cx, cy)
function ellipsePath(cx, cy, rx, ry, startRight = false) {
  if (startRight) {
    return `M ${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx - rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx} ${cy}`;
  }
  return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx - rx} ${cy}`;
}

async function fetchJson(url, opts = {}) {
  const res = await fetch(url, { signal: AbortSignal.timeout(12000), ...opts });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

function computeStreaks(days) {
  let best = 0;
  let cur = 0;
  for (const d of days) {
    if (d.count > 0) {
      cur++;
      if (cur > best) best = cur;
    } else {
      cur = 0;
    }
  }
  // Trailing current streak (allow today = 0 if yesterday > 0)
  let streak = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  while (i >= 0 && days[i].count > 0) {
    streak++;
    i--;
  }
  return { streak, best };
}

async function gatherData() {
  const ghHeaders = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'vmore-solar-profile',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };

  // Verified live defaults from 2026-12-27 session
  const data = {
    updated: new Date().toISOString().slice(0, 10),
    name: 'Vighnesh More',
    bioLine1: 'IT grad building real software in Python, Java,',
    bioLine2: 'React & Android. MCA Y1 NMITD · Mumbai, India.',
    followers: 0,
    publicRepos: 7,
    totalStars: 6,
    contributions: 144,
    activeRepo: 'CPU-Process-Scheduler-CLI',
    repoNames: ['CPU-Scheduler', 'Portfolio', 'HandSign', 'ReelPilot', 'Rate-Limiter', 'QueryBee'],
    repoStars: {
      'CPU-Process-Scheduler-CLI': 0,
      HandSign: 2,
      ReelPilot: 1,
      'API-Rate-Limiter-Monitor': 1,
      QueryBee: 1,
      Portfolio: 1,
    },
    repoForks: {
      'CPU-Process-Scheduler-CLI': 0,
      HandSign: 0,
      ReelPilot: 0,
      'API-Rate-Limiter-Monitor': 0,
      QueryBee: 0,
    },
    languages: [
      { name: 'Python', bytes: 1837156, color: '#3572a5' },
      { name: 'TypeScript', bytes: 970947, color: '#3178c6' },
      { name: 'JavaScript', bytes: 242232, color: '#f1e05a' },
      { name: 'Java', bytes: 175575, color: '#b07219' },
      { name: 'Kotlin', bytes: 159859, color: '#a97bff' },
      { name: 'CSS', bytes: 82226, color: '#ec4899' },
      { name: 'HTML', bytes: 57385, color: '#e34c26' },
      { name: 'Rust', bytes: 30237, color: '#dea584' },
    ],
    totalLangBytes: 3555617,
    lc: { all: 116, easy: 70, medium: 39, hard: 7, streak: 51 },
    cf: { ok: 16, total: 17 },
    streak: 1,
    bestStreak: 3,
    weeks26: [],
  };

  // Build default 26-week calendar using verified active days from session
  const knownActive = new Map([
    ['2026-12-10', 13], ['2026-12-11', 5], ['2026-12-14', 2], ['2026-12-15', 5],
    ['2026-12-16', 7], ['2026-12-18', 2], ['2026-12-19', 1], ['2026-12-23', 5],
    ['2026-12-25', 3], ['2026-12-27', 22],
  ]);
  const end = new Date(`${data.updated}T00:00:00Z`);
  // Align end to Saturday so we have crisp 26 complete-ish columns
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 26 * 7 + 1);
  const allDays = [];
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const iso = d.toISOString().slice(0, 10);
    allDays.push({ date: iso, count: knownActive.get(iso) ?? 0 });
  }
  const wk = [];
  for (let i = 0; i < allDays.length; i += 7) {
    wk.push(allDays.slice(i, i + 7));
  }
  data.weeks26 = wk.slice(-26);
  const st = computeStreaks(allDays);
  data.streak = st.streak;
  data.bestStreak = st.best;

  // Live GitHub REST refresh
  try {
    const user = await fetchJson(`https://api.github.com/users/${USERNAME}`, {
      headers: ghHeaders,
    });
    data.followers = user.followers ?? data.followers;
    data.publicRepos = user.public_repos ?? data.publicRepos;

    const rawRepos = [];
    for (let page = 1; page <= 10; page++) {
      const batch = await fetchJson(
        `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100&page=${page}`,
        { headers: ghHeaders }
      );
      rawRepos.push(...batch);
      if (batch.length < 100) break;
    }
    const repos = rawRepos.filter((r) => !r.fork);
    if (repos.length > 0) {
      data.totalStars = repos.reduce((s, r) => s + (r.stargazers_count ?? 0), 0);
      const nonProfile = repos.filter((r) => r.name.toLowerCase() !== USERNAME.toLowerCase());
      if (nonProfile[0]) data.activeRepo = nonProfile[0].name;
      if (nonProfile.length > 0) {
        data.repoNames = nonProfile.map((r) => formatRepoStarLabel(r.name));
      }
      const langTotals = new Map();
      let respondedRepos = 0;
      for (const r of nonProfile) {
        data.repoStars[r.name] = r.stargazers_count ?? 0;
        data.repoForks[r.name] = r.forks_count ?? 0;
        try {
          const lm = await fetchJson(
            `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(r.name)}/languages`,
            { headers: ghHeaders }
          );
          respondedRepos++;
          for (const [k, v] of Object.entries(lm)) {
            if (v > 0 && !IGNORED_LANGS.has(k)) {
              langTotals.set(k, (langTotals.get(k) ?? 0) + v);
            }
          }
        } catch {
          // ignore rate-limit error for individual repo
        }
      }
      // Overwrite language totals whenever API responded for at least 75% of repos (empty repos still count!)
      if (respondedRepos >= Math.ceil(nonProfile.length * 0.75) && langTotals.size > 0) {
        const sortedLangs = [...langTotals.entries()].sort((a, b) => b[1] - a[1]);
        data.totalLangBytes = sortedLangs.reduce((sum, [, bytes]) => sum + bytes, 0);
        data.languages = sortedLangs.slice(0, 8).map(([name, bytes]) => ({
          name,
          bytes,
          color: getLangColor(name),
        }));
      }
    }
  } catch (e) {
    console.warn('GH REST fallback:', e.message);
  }

  // Live GitHub GraphQL (when GITHUB_TOKEN is provided in Actions)
  if (process.env.GITHUB_TOKEN) {
    try {
      const gql = await fetchJson('https://api.github.com/graphql', {
        method: 'POST',
        headers: { ...ghHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `query($l:String!){user(login:$l){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`,
          variables: { l: USERNAME },
        }),
      });
      const cal = gql?.data?.user?.contributionsCollection?.contributionCalendar;
      if (cal) {
        data.contributions = cal.totalContributions;
        const weeks = cal.weeks.slice(-26).map((w) =>
          w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
        );
        data.weeks26 = weeks;
        const flat = cal.weeks.flatMap((w) =>
          w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
        );
        const s = computeStreaks(flat);
        data.streak = s.streak;
        data.bestStreak = s.best;
      }
    } catch (e) {
      console.warn('GH GQL fallback:', e.message);
    }
  }

  // Live Codeforces refresh
  try {
    const cf = await fetchJson(
      `https://codeforces.com/api/user.status?handle=${CF_HANDLE}&from=1&count=200`
    );
    if (cf.status === 'OK') {
      const ok = new Set();
      for (const s of cf.result) {
        if (s.verdict === 'OK') ok.add(`${s.problem.contestId}${s.problem.index}`);
      }
      data.cf = { ok: ok.size, total: cf.result.length };
    }
  } catch (e) {
    console.warn('CF fallback:', e.message);
  }

  // Live LeetCode refresh
  try {
    const lc = await fetchJson('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
      body: JSON.stringify({
        query: `query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}} userCalendar{streak}}}`,
        variables: { u: LC_USER },
      }),
    });
    const m = lc?.data?.matchedUser;
    if (m) {
      const map = Object.fromEntries(
        m.submitStatsGlobal.acSubmissionNum.map((x) => [x.difficulty, x.count])
      );
      data.lc = {
        all: map.All ?? data.lc.all,
        easy: map.Easy ?? data.lc.easy,
        medium: map.Medium ?? data.lc.medium,
        hard: map.Hard ?? data.lc.hard,
        streak: m.userCalendar.streak ?? data.lc.streak,
      };
    }
  } catch (e) {
    console.warn('LC fallback:', e.message);
  }

  return data;
}

// ---------- 1. REAL-LIFE SOLAR SYSTEM + MILKY WAY REPO SHOOTING STARS (880px wide) ----------
function makeHero(t, mode, data) {
  const w = 880;
  const cx = 440;
  const cy = 248;

  // Shooting stars = ALL non-fork GitHub Repositories with randomized directions, guaranteed to AVOID the Sun!
  const repoLabels = (
    data.repoNames ?? ['CPU-Scheduler', 'Portfolio', 'HandSign', 'ReelPilot', 'Rate-Limiter', 'QueryBee']
  ).map((n) => n.toUpperCase());

  // Wrap bottom repo footer neatly across lines so adding more repos never overflows horizontally
  const starFooterLines = [];
  let curLine = '★ SHOOTING STARS (REPOS): ';
  for (let i = 0; i < repoLabels.length; i++) {
    const token = (i === 0 || curLine === '' ? '' : ' · ') + repoLabels[i];
    if (curLine !== '' && measurePixelText(curLine + token, 1.25) > w - 52) {
      starFooterLines.push(curLine);
      curLine = repoLabels[i];
    } else {
      curLine += token;
    }
  }
  if (curLine) starFooterLines.push(curLine);
  const h = 442 + Math.max(1, starFooterLines.length) * 14 + 12;

  const stars = seededStars(54, w, h, { x1: 230, x2: 650, y1: 12, y2: 96 });

  // Deterministic Milky Way stardust ribbon sweeping diagonally bottom-left -> top-right
  let ms = 987654321;
  const mRand = () => {
    ms = (ms * 1664525 + 1013904223) >>> 0;
    return ms / 4294967296;
  };
  const milkyDots = [];
  for (let i = 0; i < 88; i++) {
    const u = mRand();
    const spread = (mRand() - 0.5) * 2 * (mRand() * 68);
    const x = +(20 + u * 840).toFixed(1);
    const y = +(388 - u * 316 + spread).toFixed(1);
    if (y < 92 || y > 394 || x < 16 || x > w - 16) continue;
    const sz = mRand() > 0.85 ? 2 : 1.5;
    const op = +(0.12 + mRand() * 0.42).toFixed(2);
    milkyDots.push(
      `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="${t.star}" opacity="${op}" shape-rendering="crispEdges"/>`
    );
  }

  // Rocky asteroid belt pixels between Mars (rx=168,ry=54) and Jupiter (rx=222,ry=73)
  const asteroids = [];
  for (let i = 0; i < 36; i++) {
    const ang = (i / 36) * Math.PI * 2 + (mRand() - 0.5) * 0.14;
    const jitter = (mRand() - 0.5) * 10;
    const ax = +(cx + Math.cos(ang) * (194 + jitter)).toFixed(1);
    const ay = +(cy + Math.sin(ang) * (63 + jitter * 0.35)).toFixed(1);
    const sz = i % 3 === 0 ? 2.5 : 1.8;
    asteroids.push(
      `<rect x="${ax}" y="${ay}" width="${sz}" height="${sz}" fill="${t.faint}" opacity="${i % 2 === 0 ? 0.7 : 0.4}" shape-rendering="crispEdges"/>`
    );
  }

  // Seed varies daily on every auto-sync so directions feel fresh while remaining deterministic per build
  const seedStr = `${data.updated}-${repoLabels.join('')}`;
  let rs = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    rs ^= seedStr.charCodeAt(i);
    rs = Math.imul(rs, 16777619) >>> 0;
  }
  const rRand = () => {
    rs = (rs * 1664525 + 1013904223) >>> 0;
    return rs / 4294967296;
  };

  // Strict Sun exclusion ellipse centered at (cx=440, cy=248)
  const avoidSun = (x1, y1, x2, y2) => {
    const samples = 24;
    for (let s = 0; s <= samples; s++) {
      const f = s / samples;
      const px = x1 + (x2 - x1) * f;
      const py = y1 + (y2 - y1) * f;
      const nx = (px - cx) / 165;
      const ny = (py - cy) / 86;
      if (nx * nx + ny * ny < 1.0) return false;
    }
    return true;
  };

  // 6 distinct outer sky corridors (all directions: TL->BR, TR->BL, BL->TR, BR->TL, L->R/R->L)
  // Guaranteed clear of the central Sun + inner planet cluster
  const fallbackTracks = [
    { x1: 36, y1: 112, x2: 330, y2: 186, dur: 7.4, begin: -2.0 },  // Top-left -> down-right
    { x1: 842, y1: 116, x2: 515, y2: 158, dur: 8.2, begin: -3.5 }, // Top-right -> left
    { x1: 52, y1: 362, x2: 268, y2: 238, dur: 8.8, begin: -4.8 },  // Bottom-left -> up-right
    { x1: 836, y1: 364, x2: 560, y2: 338, dur: 7.9, begin: -1.4 }, // Bottom-right -> left
    { x1: 245, y1: 110, x2: 650, y2: 122, dur: 9.1, begin: -5.6 }, // High sweep left -> right
    { x1: 610, y1: 356, x2: 240, y2: 368, dur: 8.5, begin: -6.2 }, // Low sweep right -> left
  ];

  // Attempt randomized multi-direction tracks for each repo while respecting Sun clearance
  const pickMeteorTrack = (idx) => {
    for (let attempt = 0; attempt < 40; attempt++) {
      const zone = (idx + attempt) % 4; // 0=top band, 1=bottom band, 2=left flank, 3=right flank
      let x1, y1, x2, y2;
      if (zone === 0) {
        // High sky: either L->R or R->L at slight random slope
        const dir = rRand() > 0.5 ? 1 : -1;
        x1 = dir === 1 ? 30 + rRand() * 210 : 620 + rRand() * 230;
        x2 = x1 + dir * (230 + rRand() * 200);
        y1 = 104 + rRand() * 52;
        y2 = 104 + rRand() * 56;
      } else if (zone === 1) {
        // Low sky: either L->R or R->L below Sun
        const dir = rRand() > 0.5 ? 1 : -1;
        x1 = dir === 1 ? 40 + rRand() * 220 : 610 + rRand() * 230;
        x2 = x1 + dir * (220 + rRand() * 200);
        y1 = 336 + rRand() * 48;
        y2 = 336 + rRand() * 48;
      } else if (zone === 2) {
        // Left flank diagonal (up or down)
        const up = rRand() > 0.5;
        x1 = 26 + rRand() * 80;
        x2 = 200 + rRand() * 90;
        y1 = up ? 290 + rRand() * 88 : 112 + rRand() * 75;
        y2 = up ? 120 + rRand() * 75 : 295 + rRand() * 82;
      } else {
        // Right flank diagonal (up or down)
        const up = rRand() > 0.5;
        x1 = 760 + rRand() * 90;
        x2 = 590 + rRand() * 90;
        y1 = up ? 295 + rRand() * 84 : 112 + rRand() * 75;
        y2 = up ? 120 + rRand() * 72 : 295 + rRand() * 82;
      }

      // Clamp cleanly inside sky box
      x1 = Math.max(28, Math.min(w - 28, x1));
      x2 = Math.max(28, Math.min(w - 28, x2));
      y1 = Math.max(106, Math.min(384, y1));
      y2 = Math.max(106, Math.min(384, y2));

      const dist = Math.hypot(x2 - x1, y2 - y1);
      if (dist >= 170 && avoidSun(x1, y1, x2, y2)) {
        // Also flip randomly between forward/reverse direction and stagger evenly across repo count!
        const flip = rRand() > 0.5;
        const dur = +((repoLabels.length > 8 ? 9.2 : 7.0) + rRand() * 2.8).toFixed(1);
        const begin = +(-((idx / Math.max(1, repoLabels.length)) * dur + (idx % 3) * 0.35)).toFixed(1);
        return {
          x1: Math.round(flip ? x2 : x1),
          y1: Math.round(flip ? y2 : y1),
          x2: Math.round(flip ? x1 : x2),
          y2: Math.round(flip ? y1 : y2),
          dur,
          begin,
        };
      }
    }
    const fb = fallbackTracks[idx % fallbackTracks.length];
    return {
      ...fb,
      begin: +(-((idx / Math.max(1, repoLabels.length)) * fb.dur)).toFixed(1),
    };
  };

  const meteorTracks = repoLabels.map((_, idx) => pickMeteorTrack(idx));

  const shootingStars = repoLabels.map((name, i) => {
    const tr = meteorTracks[i];
    const angle = (Math.atan2(tr.y2 - tr.y1, tr.x2 - tr.x1) * 180) / Math.PI;
    const tagText = `★ ${name}`;
    const tagW = measurePixelText(tagText, 1.15) + 8;
    const pathD = `M ${tr.x1} ${tr.y1} L ${tr.x2} ${tr.y2}`;
    return `
  <g>
    <animateMotion dur="${tr.dur}s" begin="${tr.begin}s" repeatCount="indefinite" path="${pathD}"/>
    <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.06;0.14;0.78;0.9;1" dur="${tr.dur}s" begin="${tr.begin}s" repeatCount="indefinite"/>
    <!-- Blazing fading comet tail oriented strictly along velocity -->
    <g transform="rotate(${angle.toFixed(1)})">
      <line x1="-68" y1="0" x2="0" y2="0" stroke="url(#tail-${mode})" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="-38" y1="0" x2="0" y2="0" stroke="#ffffff" stroke-width="1.2" opacity="0.85"/>
    </g>
    <!-- Bright blocky pixel star head -->
    <rect x="-3" y="-3" width="6" height="6" fill="${t.sun}" opacity="0.65" shape-rendering="crispEdges"/>
    <rect x="-2" y="-2" width="4" height="4" fill="#ffffff" shape-rendering="crispEdges"/>
    <!-- Upright repo label gliding cleanly above shooting star -->
    <rect x="${(-tagW / 2).toFixed(1)}" y="-19" width="${tagW.toFixed(1)}" height="12" fill="${t.bg}" stroke="${t.sun}" stroke-width="0.9" opacity="0.92" shape-rendering="crispEdges"/>
    ${pixelText(tagText, 0, -16, { px: 1.15, fill: t.sun, align: 'center' })}
  </g>`;
  });

  // Map real GitHub languages to the 8 real-life planets by planet size (Jupiter = #1 largest %, Mercury = #8 smallest %)
  const allLangBytes = Math.max(
    1,
    data.totalLangBytes ?? data.languages.reduce((s, l) => s + l.bytes, 0)
  );
  const planetLangLabels = SOLAR_PLANETS.map((planet) => {
    const lang = data.languages[planet.sizeRank];
    if (!lang) return null;
    const rawPct = (lang.bytes / allLangBytes) * 100;
    const pctStr = rawPct >= 1 ? `${Math.round(rawPct)}%` : '<1%';
    const shortName = getLangShort(lang.name);
    const fullUpper = lang.name.toUpperCase();
    const displayName = fullUpper.length > 13 ? `${fullUpper.slice(0, 11)}..` : fullUpper;
    return {
      planetName: planet.name,
      planetColor: planet.color,
      sizeRank: planet.sizeRank,
      text: `${displayName} ${pctStr}`,
      chip: `${shortName} ${pctStr}`,
      color: lang.color,
    };
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Vighnesh More Real-Life Solar System with Repository Shooting Stars">
  <defs>
    <radialGradient id="sunGlow-${mode}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.sun}" stop-opacity="${mode === 'dark' ? '0.32' : '0.2'}"/>
      <stop offset="55%" stop-color="${t.sunMid}" stop-opacity="${mode === 'dark' ? '0.09' : '0.06'}"/>
      <stop offset="100%" stop-color="${t.bg}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tail-${mode}" gradientUnits="userSpaceOnUse" x1="-68" y1="0" x2="0" y2="0">
      <stop offset="0%" stop-color="${t.sun}" stop-opacity="0"/>
      <stop offset="55%" stop-color="${t.sun}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="1"/>
    </linearGradient>
    <filter id="mwBlur-${mode}" x="-20%" y="-40%" width="140%" height="180%">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
    <clipPath id="skyClip-${mode}"><rect x="10" y="92" width="${w - 20}" height="304"/></clipPath>
  </defs>
  <style>
    @keyframes pulse { 0%,100%{opacity:0.84} 50%{opacity:1} }
    .sun-p { animation: pulse 3s ease-in-out infinite; }
  </style>

  ${frameBorder(w, h, t)}

  <!-- Soft blurred Milky Way stardust band (no hard polygon edge) -->
  <g clip-path="url(#skyClip-${mode})">
    <ellipse cx="440" cy="248" rx="490" ry="44" transform="rotate(-20 440 248)" fill="${mode === 'dark' ? '#e4e4e7' : '#52525b'}" opacity="${mode === 'dark' ? '0.075' : '0.055'}" filter="url(#mwBlur-${mode})"/>
    <ellipse cx="440" cy="248" rx="440" ry="18" transform="rotate(-20 440 248)" fill="${t.sunCore}" opacity="${mode === 'dark' ? '0.05' : '0.03'}" filter="url(#mwBlur-${mode})"/>
    ${milkyDots.join('')}
  </g>

  <!-- Monochrome pixel starfield -->
  ${stars
    .map(
      (s) =>
        `<rect x="${s.x}" y="${s.y}" width="${s.sz}" height="${s.sz}" fill="${s.bright ? t.star : t.starDim}" shape-rendering="crispEdges"><animate attributeName="opacity" values="0.2;0.95;0.2" dur="${s.dur}s" begin="${s.delay}s" repeatCount="indefinite"/></rect>`
    )
    .join('')}

  <!-- Title Header (Minecraft pixel font) -->
  ${pixelText('MILKY WAY // @' + USERNAME.toUpperCase(), 26, 20, { px: 1.45, fill: t.faint })}
  ${pixelText('VIGHNESH MORE', cx, 35, { px: 4, gap: 1, fill: t.ink, shadow: t.shadow, align: 'center' })}
  ${pixelText('REAL-LIFE ORBITS · REPOS AS SHOOTING STARS', cx, 71, { px: 1.45, fill: t.muted, align: 'center' })}
  ${pixelText('LIVE', w - 26, 20, { px: 1.45, fill: t.ok, align: 'right' })}
  <rect x="${w - 64}" y="22" width="5" height="5" fill="${t.ok}" shape-rendering="crispEdges">
    <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
  </rect>

  <!-- Warm Sun Aura -->
  <circle cx="${cx}" cy="${cy}" r="108" fill="url(#sunGlow-${mode})"/>

  <!-- 8 Real-Life Planetary Orbit Rings (Mercury -> Neptune) -->
  ${SOLAR_PLANETS.map(
    (p, i) =>
      `<ellipse cx="${cx}" cy="${cy}" rx="${p.rx}" ry="${p.ry}" fill="none" stroke="${i % 2 === 0 ? t.orbitStrong : t.orbit}" stroke-width="${i >= 4 ? 1.15 : 1}" stroke-dasharray="${i >= 4 ? '4 4' : '2 4'}"/>`
  ).join('')}

  <!-- Asteroid Belt (between Mars & Jupiter) -->
  ${asteroids.join('')}

  <!-- Central Blocky Pixel Sun -->
  <g class="sun-p">
    ${pixelSun(cx, cy, 4.6, t)}
  </g>
  ${pixelText('SUN', cx, cy + 25, { px: 1.25, fill: t.sun, align: 'center' })}

  <!-- All 8 Real-Life Planets Orbiting — Labeled with Language & % ONLY -->
  ${SOLAR_PLANETS.map((p, i) => {
    const orbitPath = ellipsePath(cx, cy, p.rx, p.ry, i % 2 === 1);
    const sprite = pixelSprite(0, 0, p.map, p.pal, p.unit);
    const saturnRing = p.ring
      ? `<ellipse cx="0" cy="0" rx="15" ry="4.2" fill="none" stroke="${t.inkSoft}" stroke-width="1.8" opacity="0.85" transform="rotate(-18)"/>`
      : '';
    const uranusRing = p.thinRing
      ? `<ellipse cx="0" cy="0" rx="11" ry="2.8" fill="none" stroke="#99f6e4" stroke-width="1.1" opacity="0.55" transform="rotate(72)"/>`
      : '';
    const langInfo = planetLangLabels[i];
    const above = i === 0;
    const labelY = above
      ? -(p.map.length * p.unit * 0.5 + 12)
      : p.map.length * p.unit * 0.5 + 4;
    const tagW = langInfo ? measurePixelText(langInfo.chip, 1.05) + 6 : 0;
    const labelEl = langInfo
      ? `<rect x="${(-tagW / 2).toFixed(1)}" y="${(labelY - 1.5).toFixed(1)}" width="${tagW.toFixed(1)}" height="10" fill="${t.bg}" stroke="${t.border}" stroke-width="0.8" opacity="0.9" shape-rendering="crispEdges"/>${pixelText(langInfo.chip, 0, labelY + 0.3, { px: 1.05, fill: t.inkSoft, align: 'center' })}`
      : '';
    return `
  <g>
    <animateMotion dur="${p.dur}s" begin="${p.begin}s" repeatCount="indefinite" path="${orbitPath}"/>
    ${saturnRing}${uranusRing}
    ${sprite}
    ${labelEl}
  </g>`;
  }).join('')}

  <!-- Repository Shooting Stars streaking across outer sky (avoiding Sun!) -->
  <g clip-path="url(#skyClip-${mode})">
    ${shootingStars.join('')}
  </g>

  <!-- Bottom Dual Legend: Ranked by Planet Size (Jupiter #1 -> Mercury #8) + Auto-wrapped Shooting-Star Repos -->
  <line x1="16" y1="398" x2="${w - 16}" y2="398" stroke="${t.border}" stroke-width="1"/>
  ${planetLangLabels
    .filter(Boolean)
    .sort((a, b) => a.sizeRank - b.sizeRank)
    .map((info, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const lx = 48 + col * 206;
      const ly = 407 + row * 14;
      return `<rect x="${lx}" y="${ly}" width="8" height="8" fill="${info.planetColor}" shape-rendering="crispEdges"/>${pixelText(info.text, lx + 13, ly + 0.5, { px: 1.2, fill: t.inkSoft })}`;
    })
    .join('')}

  <line x1="16" y1="436" x2="${w - 16}" y2="436" stroke="${t.border}" stroke-width="1"/>
  ${starFooterLines
    .map((line, i) =>
      pixelText(line, cx, 445 + i * 14, { px: 1.25, fill: t.sun, align: 'center' })
    )
    .join('')}
</svg>`;
}

// ---------- 2. THE SUN — ABOUT SECTION (880x218) ----------
function makeAbout(t, mode, data) {
  const w = 880;
  const h = 218;
  const stats = `MUMBAI · ${data.followers} FOLLOWERS · ${data.publicRepos} REPOS · ★ ${data.totalStars} STARS`;

  const activeLabel = `ACTIVE: ${data.activeRepo.length > 18 ? data.activeRepo.slice(0, 16) + '..' : data.activeRepo}`.toUpperCase();
  const pillW = Math.max(150, Math.round(measurePixelText(activeLabel, 1.35) + 34));
  const pillX = w - 26 - pillW;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="The Sun — About Vighnesh More">
  ${frameBorder(w, h, t)}

  <!-- Left Sun Badge Well -->
  <rect x="26" y="28" width="158" height="162" fill="${t.elev}" stroke="${t.border}" stroke-width="2" shape-rendering="crispEdges"/>
  ${pixelSun(105, 96, 8, t)}
  ${pixelText('THE SUN', 105, 152, { px: 1.75, fill: t.sun, align: 'center' })}
  ${pixelText('@' + USERNAME.toUpperCase(), 105, 171, { px: 1.15, fill: t.faint, align: 'center' })}

  <!-- Right Bio Column -->
  ${pixelText('THE SUN · SYSTEM PROFILE', 214, 30, { px: 1.5, fill: t.sun })}
  ${pixelText('Vighnesh More', 212, 54, { px: 4, fill: t.ink, shadow: t.shadow })}

  ${pixelText(data.bioLine1, 214, 98, { px: 1.75, fill: t.inkSoft })}
  ${pixelText(data.bioLine2, 214, 118, { px: 1.75, fill: t.muted })}

  <!-- Bottom Metrics Line -->
  <line x1="214" y1="146" x2="${w - 28}" y2="146" stroke="${t.border}" stroke-width="1"/>
  ${pixelText(stats, 214, 162, { px: 1.5, fill: t.inkSoft })}

  <!-- Dynamic Active Repo Pill -->
  <rect x="${pillX}" y="26" width="${pillW}" height="24" fill="${t.okBg}" stroke="${t.okBorder}" stroke-width="1.5" shape-rendering="crispEdges"/>
  <rect x="${pillX + 10}" y="34" width="6" height="6" fill="${t.ok}" shape-rendering="crispEdges">
    <animate attributeName="opacity" values="0.35;1;0.35" dur="2s" repeatCount="indefinite"/>
  </rect>
  ${pixelText(activeLabel, pillX + 24, 33, { px: 1.35, fill: t.ok })}
</svg>`;
}

// ---------- 3. MOON CARDS (430x186 each, 2x2 Grid) ----------
function makeMoonCard(t, mode, cfg) {
  const w = 430;
  const h = 186;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${cfg.moon} ${cfg.title}">
  ${frameBorder(w, h, t)}
  <rect x="4" y="4" width="${w - 8}" height="5" fill="${cfg.color}" shape-rendering="crispEdges"/>

  <!-- Mini Corner Pixel Orbit -->
  <circle cx="380" cy="48" r="18" fill="none" stroke="${t.orbitStrong}" stroke-dasharray="2 3"/>
  ${pixelPlanet(380, 48, 8, cfg.color)}
  <rect width="5" height="5" fill="${t.sun}" shape-rendering="crispEdges">
    <animateMotion dur="${cfg.dur}s" repeatCount="indefinite" path="${ellipsePath(377.5, 45.5, 18, 18)}"/>
  </rect>

  ${pixelText(cfg.moon, 22, 24, { px: 1.5, fill: t.faint })}
  ${pixelText(cfg.title, 22, 48, { px: 3, fill: t.ink, shadow: t.shadow })}

  ${pixelText(cfg.line1, 22, 88, { px: 1.5, fill: t.inkSoft })}
  ${pixelText(cfg.line2, 22, 106, { px: 1.5, fill: t.muted })}

  <line x1="22" y1="134" x2="${w - 22}" y2="134" stroke="${t.border}" stroke-width="1"/>
  <rect x="22" y="150" width="9" height="9" fill="${cfg.color}" shape-rendering="crispEdges"/>
  ${pixelText(cfg.lang.toUpperCase(), 38, 150, { px: 1.5, fill: t.inkSoft })}
  ${pixelText(`★ ${cfg.stars}  ⑂ ${cfg.forks}`, w - 22, 150, { px: 1.5, fill: t.sun, align: 'right' })}
  ${cfg.badge ? `<rect x="190" y="146" width="90" height="19" fill="${t.okBg}" stroke="${t.okBorder}" stroke-width="1" shape-rendering="crispEdges"/>${pixelText(cfg.badge, 235, 151, { px: 1.25, fill: t.ok, align: 'center' })}` : ''}
</svg>`;
}

// ---------- 4. PLANETS — LANGUAGES & STACK (880x274) ----------
function makeStack(t, mode, data) {
  const w = 880;
  const h = 274;
  const totalBytes = Math.max(
    1,
    data.totalLangBytes ?? data.languages.reduce((s, l) => s + l.bytes, 0)
  );
  const barX = 228;
  const barW = 540;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Planets — Language Distribution">
  ${frameBorder(w, h, t)}

  ${pixelText('PLANETS', 26, 22, { px: 2.5, fill: t.ink, shadow: t.shadow })}
  ${pixelText('LANGUAGES ORBITING THE SUN', 152, 27, { px: 1.4, fill: t.faint })}
  ${pixelText(`TOTAL ${(totalBytes / 1_000_000).toFixed(2)} MB`, w - 26, 27, { px: 1.5, fill: t.sun, align: 'right' })}
  <line x1="22" y1="50" x2="${w - 22}" y2="50" stroke="${t.border}" stroke-width="1"/>

  ${data.languages
    .slice(0, 5)
    .map((l, i) => {
      const y = 66 + i * 32;
      const pct = Math.round((l.bytes / totalBytes) * 100);
      const fillW = Math.max(12, Math.round((l.bytes / totalBytes) * barW));
      const label = l.name.toUpperCase();
      const shortLabel = label.length > 13 ? `${label.slice(0, 11)}..` : label;
      return `
  ${pixelPlanet(40, y + 10, 8, l.color)}
  ${pixelText(shortLabel, 62, y + 4, { px: 1.75, fill: t.inkSoft })}
  <rect x="${barX}" y="${y + 2}" width="${barW}" height="16" fill="${t.elev}" stroke="${t.border}" stroke-width="1.5" shape-rendering="crispEdges"/>
  <rect x="${barX + 2}" y="${y + 4}" width="${Math.max(4, fillW - 4)}" height="12" fill="${l.color}" shape-rendering="crispEdges">
    <animate attributeName="width" values="0;${Math.max(4, fillW - 4)}" dur="${0.6 + i * 0.1}s" fill="freeze"/>
  </rect>
  ${pixelText(`${pct}%`, w - 28, y + 4, { px: 1.75, fill: t.ink, align: 'right' })}`;
    })
    .join('')}

  <!-- Bottom DSA Strip -->
  <line x1="22" y1="230" x2="${w - 22}" y2="230" stroke="${t.border}" stroke-width="1"/>
  ${pixelText(`LC ${data.lc.all} SOLVED (${data.lc.easy}E / ${data.lc.medium}M / ${data.lc.hard}H) · ${data.lc.streak}D STREAK`, 26, 244, { px: 1.4, fill: t.inkSoft })}
  ${pixelText(`CF ${data.cf.ok}/${data.cf.total} AC`, w - 26, 244, { px: 1.4, fill: t.ok, align: 'right' })}
</svg>`;
}

// ---------- 5. ORBIT LOG · 26 WEEKS (880x274) ----------
function makeLog(t, mode, data) {
  const w = 880;
  const h = 274;

  const kpis = [
    { label: 'DAYS IN ORBIT', val: `${data.streak} ${data.streak === 1 ? 'DAY' : 'DAYS'}`, col: t.sun },
    { label: 'LONGEST ORBIT', val: `${data.bestStreak} ${data.bestStreak === 1 ? 'DAY' : 'DAYS'}`, col: t.ink },
    { label: 'REVOLUTIONS THIS YEAR', val: `${data.contributions}`, col: t.ok },
  ];

  const heatColor = (c) => {
    if (c <= 0) return t.heat[0];
    if (c <= 2) return t.heat[1];
    if (c <= 6) return t.heat[2];
    if (c <= 12) return t.heat[3];
    return t.heat[4];
  };

  const gridStartX = 28;
  const gridStartY = 112;
  const cell = 13;
  const step = 16; // 26 * 16 = 416... let's fill nicely across 824px width!
  const wideCell = 26;
  const wideStep = 31.8;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Orbit Log — 26 Weeks of Contributions">
  ${frameBorder(w, h, t)}

  ${pixelText('ORBIT LOG · 26 WEEKS', 26, 22, { px: 2, fill: t.sun })}
  ${pixelText(`UPDATED ${data.updated}`, w - 26, 24, { px: 1.4, fill: t.faint, align: 'right' })}

  <!-- 3 KPI Boxes -->
  ${kpis
    .map((k, i) => {
      const x = 26 + i * 282;
      return `
  <rect x="${x}" y="46" width="264" height="52" fill="${t.elev}" stroke="${t.border}" stroke-width="1.5" shape-rendering="crispEdges"/>
  ${pixelText(k.label, x + 14, 57, { px: 1.25, fill: t.faint })}
  ${pixelText(k.val, x + 14, 73, { px: 2.3, fill: k.col })}`;
    })
    .join('')}

  <!-- 26-Week Pixel Heatmap Grid (Pure Obsidian -> Gold Sun!) -->
  <rect x="26" y="108" width="${w - 52}" height="122" fill="${t.elev}" stroke="${t.border}" stroke-width="1.5" shape-rendering="crispEdges"/>
  ${data.weeks26
    .slice(0, 26)
    .map((week, wi) =>
      week
        .slice(0, 7)
        .map((day, di) => {
          const x = +(gridStartX + 4 + wi * wideStep).toFixed(1);
          const y = gridStartY + 4 + di * 16;
          return `<rect x="${x}" y="${y}" width="${wideCell}" height="${cell}" fill="${heatColor(day.count)}" shape-rendering="crispEdges"><title>${day.date}: ${day.count}</title></rect>`;
        })
        .join('')
    )
    .join('')}

  <!-- Education Orbit Footer -->
  ${pixelText('2021 BORIVALI → 2023 BHAYANDAR → 2026 DAHANUKAR 8.8 → CET 96% → 2028 NMITD', 26, 244, { px: 1.35, fill: t.muted })}
  ${pixelText('LESS', w - 186, 245, { px: 1.15, fill: t.faint })}
  ${t.heat.map((c, i) => `<rect x="${w - 144 + i * 16}" y="243" width="11" height="11" fill="${c}" stroke="${t.border}" shape-rendering="crispEdges"/>`).join('')}
  ${pixelText('MORE', w - 26, 245, { px: 1.15, fill: t.faint, align: 'right' })}
</svg>`;
}

async function main() {
  const data = await gatherData();

  for (const [mode, t] of Object.entries(THEMES)) {
    fs.writeFileSync(path.join(OUT_DIR, `hero-${mode}.svg`), makeHero(t, mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `about-${mode}.svg`), makeAbout(t, mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `stack-${mode}.svg`), makeStack(t, mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `log-${mode}.svg`), makeLog(t, mode, data));

    const cards = [
      {
        file: `card-handsign-${mode}.svg`,
        moon: 'MOON 01',
        title: 'HandSign',
        line1: 'Real-time Indian Sign Language translator',
        line2: 'Python · MediaPipe · React · Tauri · Android',
        lang: 'Python',
        color: '#3572a5',
        stars: data.repoStars.HandSign ?? 2,
        forks: data.repoForks.HandSign ?? 0,
        dur: 3.4,
      },
      {
        file: `card-reelpilot-${mode}.svg`,
        moon: 'MOON 02',
        title: 'ReelPilot',
        line1: 'Voice & gesture Android overlay app',
        line2: 'Kotlin · Jetpack Compose · Accessibility',
        lang: 'Kotlin',
        color: '#a97bff',
        stars: data.repoStars.ReelPilot ?? 1,
        forks: data.repoForks.ReelPilot ?? 0,
        dur: 4.1,
      },
      {
        file: `card-ratelimiter-${mode}.svg`,
        moon: 'MOON 03',
        title: 'API Rate-Limiter',
        line1: 'Sliding-window limiter & traffic monitor',
        line2: 'Java 23 · Spring Boot 3.5 · AOP · MySQL',
        lang: 'Java',
        color: '#b07219',
        stars: data.repoStars['API-Rate-Limiter-Monitor'] ?? 1,
        forks: data.repoForks['API-Rate-Limiter-Monitor'] ?? 0,
        dur: 4.8,
      },
      {
        file: `card-querybee-${mode}.svg`,
        moon: 'MOON 04',
        title: 'QueryBee',
        line1: 'Embeddable Dialogflow college chatbot',
        line2: 'React 18 · Express 4 · Deployed Vercel',
        lang: 'JavaScript',
        color: '#f1e05a',
        stars: data.repoStars.QueryBee ?? 1,
        forks: data.repoForks.QueryBee ?? 0,
        dur: 3.8,
        badge: 'LIVE DEMO',
      },
      {
        file: `card-cpuscheduler-${mode}.svg`,
        moon: 'MOON 05',
        title: 'CPU Scheduler',
        line1: 'FCFS, Priority & Round Robin Java CLI',
        line2: 'Java 21 · CircularQueue · PriorityQueue',
        lang: 'Java',
        color: '#b07219',
        stars: data.repoStars['CPU-Process-Scheduler-CLI'] ?? 0,
        forks: data.repoForks['CPU-Process-Scheduler-CLI'] ?? 0,
        dur: 4.5,
      },
    ];

    for (const c of cards) {
      fs.writeFileSync(path.join(OUT_DIR, c.file), makeMoonCard(t, mode, c));
    }
  }

  // Remove obsolete files from previous console theme
  for (const old of ['topology-dark.svg', 'topology-light.svg', 'telemetry-dark.svg', 'telemetry-light.svg', 'footer-dark.svg', 'footer-light.svg']) {
    const p = path.join(OUT_DIR, old);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }

  console.log(
    `Generated 16 Minecraft-pixel Solar System SVGs (dark black + neutral light) | ${data.publicRepos} repos, ${data.totalStars} ★, ${data.contributions} contribs, LC ${data.lc.all}, CF ${data.cf.ok}/${data.cf.total}`
  );
}

main();
