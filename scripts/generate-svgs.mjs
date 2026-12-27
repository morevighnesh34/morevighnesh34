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

const LANG_COLORS = {
  Python: '#3572a5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  Kotlin: '#a97bff',
  CSS: '#ec4899',
  HTML: '#e34c26',
  Rust: '#dea584',
  PowerShell: '#64748b',
};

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

// Blocky Minecraft-style pixel planet sphere centered at (cx, cy)
function pixelPlanet(cx, cy, r, color, { ring = false, t } = {}) {
  const shade = PLANET_DARK_SHADE[color] ?? '#27272a';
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
    publicRepos: 6,
    totalStars: 6,
    contributions: 144,
    activeRepo: 'Portfolio',
    repoStars: {
      HandSign: 2,
      ReelPilot: 1,
      'API-Rate-Limiter-Monitor': 1,
      QueryBee: 1,
      Portfolio: 1,
    },
    repoForks: {
      HandSign: 0,
      ReelPilot: 0,
      'API-Rate-Limiter-Monitor': 0,
      QueryBee: 0,
    },
    languages: [
      { name: 'Python', bytes: 1781108, color: '#3572a5' },
      { name: 'TypeScript', bytes: 950000, color: '#3178c6' },
      { name: 'JavaScript', bytes: 233209, color: '#f1e05a' },
      { name: 'Java', bytes: 160270, color: '#b07219' },
      { name: 'Kotlin', bytes: 159859, color: '#a97bff' },
    ],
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

    const rawRepos = await fetchJson(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`,
      { headers: ghHeaders }
    );
    const repos = rawRepos.filter((r) => !r.fork);
    if (repos.length > 0) {
      data.totalStars = repos.reduce((s, r) => s + (r.stargazers_count ?? 0), 0);
      const nonProfile = repos.filter((r) => r.name.toLowerCase() !== USERNAME.toLowerCase());
      if (nonProfile[0]) data.activeRepo = nonProfile[0].name;
      const langTotals = new Map();
      for (const r of nonProfile) {
        data.repoStars[r.name] = r.stargazers_count ?? 0;
        data.repoForks[r.name] = r.forks_count ?? 0;
        try {
          const lm = await fetchJson(
            `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(r.name)}/languages`,
            { headers: ghHeaders }
          );
          for (const [k, v] of Object.entries(lm)) {
            if (v > 0 && k !== 'PowerShell') {
              langTotals.set(k, (langTotals.get(k) ?? 0) + v);
            }
          }
        } catch {
          // ignore
        }
      }
      if (langTotals.size > 0) {
        data.languages = [...langTotals.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, bytes]) => ({
            name,
            bytes,
            color: LANG_COLORS[name] ?? '#a1a1aa',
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

// ---------- 1. SOLAR SYSTEM HERO ORRERY (880x430) ----------
function makeHero(t, mode, data) {
  const w = 880;
  const h = 430;
  const cx = 440;
  const cy = 240;
  const totalBytes = Math.max(1, data.languages.reduce((s, l) => s + l.bytes, 0));

  const orbits = [
    { rx: 112, ry: 34, dur: 11, begin: -2, planetR: 12, ring: true },
    { rx: 168, ry: 52, dur: 17, begin: -9, planetR: 10, ring: false },
    { rx: 226, ry: 72, dur: 24, begin: -5, planetR: 9, ring: false },
    { rx: 282, ry: 90, dur: 32, begin: -18, planetR: 8, ring: false },
    { rx: 336, ry: 108, dur: 41, begin: -12, planetR: 8, ring: false },
  ];

  const stars = seededStars(48, w, h, { x1: 250, x2: 630, y1: 14, y2: 96 });
  const legendItems = data.languages.slice(0, 5).map((l) => ({
    label: `${l.name.toUpperCase()} ${Math.round((l.bytes / totalBytes) * 100)}%`,
    color: l.color,
  }));

  // Small asteroid belt pixels between orbit 2 and 3
  const asteroids = [];
  for (let i = 0; i < 20; i++) {
    const ang = (i / 20) * Math.PI * 2 + 0.15;
    const ax = +(cx + Math.cos(ang) * 197).toFixed(1);
    const ay = +(cy + Math.sin(ang) * 62).toFixed(1);
    asteroids.push(
      `<rect x="${ax}" y="${ay}" width="2" height="2" fill="${t.faint}" opacity="0.55" shape-rendering="crispEdges"/>`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Vighnesh More Solar System">
  <defs>
    <radialGradient id="sunGlow-${mode}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.sun}" stop-opacity="${mode === 'dark' ? '0.28' : '0.18'}"/>
      <stop offset="55%" stop-color="${t.sunMid}" stop-opacity="${mode === 'dark' ? '0.09' : '0.06'}"/>
      <stop offset="100%" stop-color="${t.bg}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <style>
    @keyframes tw { 0%,100%{opacity:0.25} 50%{opacity:0.95} }
    @keyframes pulse { 0%,100%{opacity:0.8} 50%{opacity:1} }
    .sun-p { animation: pulse 3.2s ease-in-out infinite; }
  </style>

  ${frameBorder(w, h, t)}

  <!-- Pixel Starfield (pure monochrome, zero blue) -->
  ${stars
    .map(
      (s) =>
        `<rect x="${s.x}" y="${s.y}" width="${s.sz}" height="${s.sz}" fill="${s.bright ? t.star : t.starDim}" shape-rendering="crispEdges"><animate attributeName="opacity" values="0.2;0.95;0.2" dur="${s.dur}s" begin="${s.delay}s" repeatCount="indefinite"/></rect>`
    )
    .join('')}

  <!-- Title Header (Minecraft pixel font) -->
  ${pixelText('SOLAR SYSTEM // @' + USERNAME.toUpperCase(), 26, 20, { px: 1.5, fill: t.faint })}
  ${pixelText('VIGHNESH MORE', cx, 36, { px: 4, gap: 1, fill: t.ink, shadow: t.shadow, align: 'center' })}
  ${pixelText('YOU ARE THE SUN · LANGUAGES ORBIT AS PLANETS', cx, 72, { px: 1.5, fill: t.muted, align: 'center' })}
  ${pixelText('LIVE', w - 26, 20, { px: 1.5, fill: t.ok, align: 'right' })}
  <rect x="${w - 66}" y="22" width="5" height="5" fill="${t.ok}" shape-rendering="crispEdges">
    <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
  </rect>

  <!-- Soft golden aura behind pixel Sun -->
  <circle cx="${cx}" cy="${cy}" r="118" fill="url(#sunGlow-${mode})"/>

  <!-- Orbit Rings (pure dark zinc, zero blue) -->
  ${orbits
    .map(
      (o, i) =>
        `<ellipse cx="${cx}" cy="${cy}" rx="${o.rx}" ry="${o.ry}" fill="none" stroke="${i === 0 ? t.orbitStrong : t.orbit}" stroke-width="${i === 0 ? 1.5 : 1.2}" stroke-dasharray="${i % 2 === 0 ? '4 4' : '2 5'}"/>`
    )
    .join('')}

  <!-- Blocky Asteroid Belt -->
  ${asteroids.join('')}

  <!-- Central Blocky Pixel Sun -->
  <g class="sun-p">
    ${pixelSun(cx, cy, 5.5, t)}
  </g>
  ${pixelText('SUN', cx, cy + 31, { px: 1.5, fill: t.sun, align: 'center' })}

  <!-- Orbiting Language Planets -->
  ${data.languages
    .slice(0, 5)
    .map((l, i) => {
      const o = orbits[i];
      const p = ellipsePath(cx, cy, o.rx, o.ry, i % 2 === 1);
      const pct = Math.round((l.bytes / totalBytes) * 100);
      const tag = `${l.name.toUpperCase()} ${pct}%`;
      return `
  <g>
    <animateMotion dur="${o.dur}s" begin="${o.begin}s" repeatCount="indefinite" path="${p}"/>
    ${pixelPlanet(0, 0, o.planetR, l.color, { ring: o.ring, t })}
    <rect x="${-measurePixelText(tag, 1.25) / 2 - 4}" y="${-o.planetR - 18}" width="${measurePixelText(tag, 1.25) + 8}" height="12" fill="${t.bg}" stroke="${t.border}" stroke-width="1" opacity="0.92" shape-rendering="crispEdges"/>
    ${pixelText(tag, 0, -o.planetR - 15, { px: 1.25, fill: t.ink, align: 'center' })}
  </g>`;
    })
    .join('')}

  <!-- Bottom Legend Strip -->
  <line x1="16" y1="382" x2="${w - 16}" y2="382" stroke="${t.border}" stroke-width="1"/>
  ${legendItems
    .map((it, i) => {
      const lx = 34 + i * 168;
      return `<rect x="${lx}" y="395" width="9" height="9" fill="${it.color}" shape-rendering="crispEdges"/>${pixelText(it.label, lx + 15, 396, { px: 1.35, fill: t.inkSoft })}`;
    })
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
  const totalBytes = Math.max(1, data.languages.reduce((s, l) => s + l.bytes, 0));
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
      return `
  ${pixelPlanet(40, y + 10, 8, l.color)}
  ${pixelText(l.name.toUpperCase(), 62, y + 4, { px: 1.75, fill: t.inkSoft })}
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
