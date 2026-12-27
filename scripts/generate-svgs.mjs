import fs from 'node:fs';
import path from 'node:path';

const USERNAME = 'morevighnesh34';
const LC_USER = 'Vighnesh1234';
const CF_HANDLE = 'iLikeBiryani';
const OUT_DIR = path.resolve(process.cwd(), 'assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MONO = "ui-monospace, SFMono-Regular, 'Cascadia Code', 'JetBrains Mono', Consolas, Menlo, monospace";
const SANS = "'Space Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";

const THEMES = {
  dark: {
    bg: '#0c0c0b',
    elev: '#141412',
    panel: '#1a1a17',
    line: '#282823',
    lineStrong: '#44443b',
    dot: 'rgba(236,232,223,0.06)',
    ink: '#ece8df',
    secondary: '#d1ccc0',
    muted: '#b2aca0',
    faint: '#8f8a7e',
    accent: '#ff4f1f',
    accentSoft: 'rgba(255,79,31,0.14)',
    ok: '#38d975',
    okSoft: 'rgba(56,217,117,0.14)',
    warn: '#e5a93c',
    bad: '#f2546c',
    gridBg: '#1e1e1a',
  },
  light: {
    bg: '#f2eee5',
    elev: '#eae4d8',
    panel: '#e1dacb',
    line: '#ccc6b7',
    lineStrong: '#9b9484',
    dot: 'rgba(23,22,20,0.075)',
    ink: '#171614',
    secondary: '#2f2d28',
    muted: '#454239',
    faint: '#5e594f',
    accent: '#d4360f',
    accentSoft: 'rgba(212,54,15,0.12)',
    ok: '#0e7c3d',
    okSoft: 'rgba(14,124,61,0.12)',
    warn: '#9a6300',
    bad: '#b8213d',
    gridBg: '#dad3c4',
  },
};

const LANG_COLORS = {
  Python: '#3b82f6',
  TypeScript: '#06b6d4',
  JavaScript: '#eab308',
  Java: '#f97316',
  Kotlin: '#a855f7',
  CSS: '#ec4899',
  HTML: '#ff6b4a',
  Rust: '#ff4f1f',
  PowerShell: '#64748b',
};

const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const crosshairs = (w, h, color) => `
  <g stroke="${color}" stroke-width="1" opacity="0.85">
    <line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/>
    <line x1="${w - 6}" y1="1" x2="${w - 6}" y2="11"/><line x1="${w - 11}" y1="6" x2="${w - 1}" y2="6"/>
    <line x1="6" y1="${h - 11}" x2="6" y2="${h - 1}"/><line x1="1" y1="${h - 6}" x2="11" y2="${h - 6}"/>
    <line x1="${w - 6}" y1="${h - 11}" x2="${w - 6}" y2="${h - 1}"/><line x1="${w - 11}" y1="${h - 6}" x2="${w - 1}" y2="${h - 6}"/>
  </g>`;

const dotPattern = (id, color) => `
  <pattern id="${id}" width="20" height="20" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r="1" fill="${color}"/>
  </pattern>`;

async function fetchJson(url, opts = {}) {
  const res = await fetch(url, { signal: AbortSignal.timeout(12000), ...opts });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

async function gatherData() {
  const ghHeaders = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'vmore-profile-readme',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };

  const data = {
    updated: new Date().toISOString().slice(0, 10),
    publicRepos: 5,
    totalStars: 6,
    commits: 128,
    contributions: 138,
    repoStars: {
      HandSign: 2,
      ReelPilot: 1,
      'API-Rate-Limiter-Monitor': 1,
      QueryBee: 1,
      Portfolio: 1,
    },
    languages: [
      { name: 'Python', bytes: 1781108, color: '#3b82f6' },
      { name: 'TypeScript', bytes: 950000, color: '#06b6d4' },
      { name: 'JavaScript', bytes: 233209, color: '#eab308' },
      { name: 'Java', bytes: 160270, color: '#f97316' },
      { name: 'Kotlin', bytes: 159859, color: '#a855f7' },
      { name: 'CSS', bytes: 78000, color: '#ec4899' },
      { name: 'HTML', bytes: 57000, color: '#ff6b4a' },
      { name: 'Rust', bytes: 30208, color: '#ff4f1f' },
    ],
    lc: { all: 116, easy: 70, medium: 39, hard: 7, streak: 51, activeDays: 58, heat: [] },
    cf: { ok: 16, total: 17 },
  };

  try {
    const rawRepos = await fetchJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, {
      headers: ghHeaders,
    });
    const repos = rawRepos.filter(
      (r) => !r.fork && r.name.toLowerCase() !== USERNAME.toLowerCase()
    );
    data.publicRepos = repos.length;
    data.totalStars = repos.reduce((s, r) => s + (r.stargazers_count ?? 0), 0);
    const langTotals = new Map();
    for (const r of repos) {
      data.repoStars[r.name] = r.stargazers_count ?? 0;
      try {
        const lmap = await fetchJson(
          `https://api.github.com/repos/${USERNAME}/${encodeURIComponent(r.name)}/languages`,
          { headers: ghHeaders }
        );
        for (const [k, v] of Object.entries(lmap)) {
          if (v > 0) langTotals.set(k, (langTotals.get(k) ?? 0) + v);
        }
      } catch {
        // skip
      }
    }
    if (langTotals.size > 0) {
      data.languages = [...langTotals.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, bytes]) => ({
          name,
          bytes,
          color: LANG_COLORS[name] ?? '#8b877e',
        }));
    }
  } catch (e) {
    console.warn('GitHub REST fallback:', e.message);
  }

  if (process.env.GITHUB_TOKEN) {
    try {
      const gql = await fetchJson('https://api.github.com/graphql', {
        method: 'POST',
        headers: { ...ghHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `query($l:String!){user(login:$l){contributionsCollection{totalCommitContributions contributionCalendar{totalContributions}}}}`,
          variables: { l: USERNAME },
        }),
      });
      const cc = gql?.data?.user?.contributionsCollection;
      if (cc) {
        data.commits = cc.totalCommitContributions;
        data.contributions = cc.contributionCalendar.totalContributions;
      }
    } catch (e) {
      console.warn('GitHub GraphQL fallback:', e.message);
    }
  }

  try {
    const cf = await fetchJson(
      `https://codeforces.com/api/user.status?handle=${CF_HANDLE}&from=1&count=200`
    );
    if (cf.status === 'OK') {
      const okSet = new Set();
      for (const s of cf.result) {
        if (s.verdict === 'OK') okSet.add(`${s.problem.contestId}${s.problem.index}`);
      }
      data.cf = { ok: okSet.size, total: cf.result.length };
    }
  } catch (e) {
    console.warn('CF fallback:', e.message);
  }

  try {
    const lc = await fetchJson('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
      body: JSON.stringify({
        query: `query($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}} userCalendar{streak totalActiveDays submissionCalendar}}}`,
        variables: { u: LC_USER },
      }),
    });
    const m = lc?.data?.matchedUser;
    if (m) {
      const byDiff = Object.fromEntries(
        m.submitStatsGlobal.acSubmissionNum.map((x) => [x.difficulty, x.count])
      );
      const cal = JSON.parse(m.userCalendar.submissionCalendar || '{}');
      const heat = Object.entries(cal)
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .slice(-30)
        .map(([, v]) => Number(v));
      data.lc = {
        all: byDiff.All ?? data.lc.all,
        easy: byDiff.Easy ?? data.lc.easy,
        medium: byDiff.Medium ?? data.lc.medium,
        hard: byDiff.Hard ?? data.lc.hard,
        streak: m.userCalendar.streak ?? data.lc.streak,
        activeDays: m.userCalendar.totalActiveDays ?? data.lc.activeDays,
        heat,
      };
    }
  } catch (e) {
    console.warn('LC fallback:', e.message);
  }

  return data;
}

// ---------- 1. HERO HEADER (960x296) ----------
function makeHero(t, mode, data) {
  const w = 960;
  const h = 296;
  // Accurate MediaPipe 21-point open-palm skeleton mapped inside reticle box (718, 62, 198x198)
  const pts = [
    [817, 232],
    [792, 219], [774, 201], [760, 182], [750, 162],
    [798, 179], [792, 146], [788, 118], [786, 94],
    [815, 174], [815, 138], [815, 108], [815, 82],
    [832, 179], [836, 145], [840, 116], [844, 92],
    [848, 187], [858, 159], [866, 135], [874, 114],
  ];
  const bones = [
    [0,1],[1,2],[2,3],[3,4],
    [0,5],[5,6],[6,7],[7,8],
    [0,9],[9,10],[10,11],[11,12],
    [0,13],[13,14],[14,15],[15,16],
    [0,17],[17,18],[18,19],[19,20],
    [5,9],[9,13],[13,17],
  ];
  const tips = new Set([4, 8, 12, 16, 20]);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Vighnesh More — Console Engineering Dossier">
  <defs>
    ${dotPattern(`hd-${mode}`, t.dot)}
    <linearGradient id="scan-${mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${t.accent}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="reticle-${mode}"><rect x="720" y="64" width="194" height="194"/></clipPath>
  </defs>
  <style>
    .mono { font-family: ${MONO}; }
    .sans { font-family: ${SANS}; }
    @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
    @keyframes pulse { 0%,100%{opacity:.5} 50%{opacity:1} }
    @keyframes reveal { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:translateX(0)} }
    @keyframes tipGlow { 0%,100%{r:3.4;opacity:.9} 50%{r:4.4;opacity:1} }
    .blink { animation: blink 1.05s steps(1,end) infinite; }
    .pulse { animation: pulse 2.2s ease-in-out infinite; }
    .l1 { animation: reveal .45s ease .1s both; }
    .l2 { animation: reveal .45s ease .35s both; }
    .l3 { animation: reveal .45s ease .6s both; }
    .l4 { animation: reveal .45s ease .85s both; }
    .l5 { animation: reveal .45s ease 1.1s both; }
    .tip { animation: tipGlow 2.4s ease-in-out infinite; }
  </style>

  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="${t.bg}" stroke="${t.lineStrong}" stroke-width="1"/>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="url(#hd-${mode})"/>
  ${crosshairs(w, h, t.lineStrong)}

  <!-- Top Telemetry Bar -->
  <line x1="6" y1="38" x2="${w - 6}" y2="38" stroke="${t.line}" stroke-width="1"/>
  <rect x="24" y="18" width="8" height="8" fill="${t.accent}"/>
  <text x="40" y="26" class="mono" font-size="10.5" letter-spacing="1.6" fill="${t.muted}">ENG_DOSSIER // ${USERNAME}</text>
  <circle cx="678" cy="22" r="3.2" fill="${t.ok}" class="pulse"/>
  <text x="688" y="26" class="mono" font-size="10" letter-spacing="1.2" fill="${t.ok}">ONLINE</text>
  <text x="934" y="26" text-anchor="end" class="mono" font-size="10" letter-spacing="1.1" fill="${t.faint}">BOM · 19.07° N · ${data.updated}</text>

  <!-- Left Title + Boot Terminal -->
  <text x="32" y="70" class="mono" font-size="10.5" letter-spacing="1.8" fill="${t.accent}">MCA (2026–28) · NMITD  /  BSc IT 8.8 CGPA  /  CET 96 %TILE</text>
  <text x="30" y="122" class="sans" font-size="52" font-weight="700" letter-spacing="-2" fill="${t.ink}">VIGHNESH MORE<tspan fill="${t.accent}">.</tspan></text>

  <!-- Console Well -->
  <rect x="30" y="140" width="654" height="126" fill="${t.elev}" stroke="${t.line}" stroke-width="1"/>
  <line x1="30" y1="162" x2="684" y2="162" stroke="${t.line}" stroke-width="1"/>
  <text x="42" y="155" class="mono" font-size="9.5" letter-spacing="1.2" fill="${t.faint}">TTY0 // neofetch --profile</text>
  <text x="670" y="155" text-anchor="end" class="mono" font-size="9.5" fill="${t.accent}">80×24</text>

  <g class="mono" font-size="11.5">
    <text x="44" y="182" class="l1" fill="${t.accent}">$ whoami</text>
    <text x="114" y="182" class="l1" fill="${t.ink}">Vighnesh More — Mumbai, India</text>

    <text x="44" y="201" class="l2" fill="${t.faint}">BUILD</text>
    <text x="114" y="201" class="l2" fill="${t.secondary}">Vision AI · Android A11y · Spring Boot AOP · Web Tooling</text>

    <text x="44" y="220" class="l3" fill="${t.faint}">STATS</text>
    <text x="114" y="220" class="l3" fill="${t.secondary}">${data.publicRepos} repos · ${data.totalStars} ★ · ${data.contributions} contribs · LC ${data.lc.all} (${data.lc.streak}d) · CF ${data.cf.ok}/${data.cf.total}</text>

    <text x="44" y="239" class="l4" fill="${t.faint}">PORT</text>
    <text x="114" y="239" class="l4" fill="${t.ok}">https://morevighnesh34.github.io/Portfolio/</text>

    <text x="44" y="257" class="l5" fill="${t.accent}">vighnesh@mumbai:~$</text>
    <rect x="180" y="246" width="7.5" height="12" fill="${t.accent}" class="blink"/>
  </g>

  <!-- Right Reticle: Animated 21-pt MediaPipe Hand Skeleton -->
  <rect x="720" y="64" width="194" height="194" fill="${t.elev}" stroke="${t.lineStrong}" stroke-width="1"/>
  <g clip-path="url(#reticle-${mode})">
    <line x1="720" y1="161" x2="914" y2="161" stroke="${t.line}" stroke-dasharray="3 4"/>
    <line x1="817" y1="64" x2="817" y2="258" stroke="${t.line}" stroke-dasharray="3 4"/>
    <!-- Animated laser scan bar -->
    <rect x="720" y="64" width="194" height="22" fill="url(#scan-${mode})">
      <animate attributeName="y" values="48;248;48" dur="4.2s" repeatCount="indefinite"/>
    </rect>
    <!-- Hand Bones -->
    <g stroke="${t.secondary}" stroke-width="1.8" stroke-linecap="round">
      ${bones.map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}"/>`).join('')}
    </g>
    <!-- Hand Landmarks -->
    ${pts
      .map(([x, y], i) => {
        if (tips.has(i)) {
          return `<circle cx="${x}" cy="${y}" r="3.4" fill="${t.accent}" stroke="${t.bg}" stroke-width="1" class="tip"/>`;
        }
        if (i === 0) {
          return `<circle cx="${x}" cy="${y}" r="4.2" fill="${t.ok}" stroke="${t.bg}" stroke-width="1"/>`;
        }
        return `<circle cx="${x}" cy="${y}" r="2.2" fill="${t.ink}" stroke="${t.bg}" stroke-width="0.8"/>`;
      })
      .join('')}
  </g>
  <rect x="720" y="258" width="194" height="18" fill="${t.panel}" stroke="${t.line}" stroke-width="1"/>
  <text x="728" y="270" class="mono" font-size="8.5" letter-spacing="0.8" fill="${t.faint}">HANDSIGN · 21-PT</text>
  <text x="880" y="270" class="mono" font-size="8.5" fill="${t.ok}">96%</text>
</svg>`;
}

// ---------- 2. SYSTEMS TOPOLOGY DIAGRAM (960x246) ----------
function makeTopology(t, mode, data) {
  const w = 960;
  const h = 246;
  const nodes = [
    { y: 54, code: '01', name: 'HandSign', stack: 'PY · MP · TS · TAURI', star: data.repoStars.HandSign ?? 2, col: t.ok },
    { y: 90, code: '02', name: 'ReelPilot', stack: 'KT · COMPOSE · A11Y', star: data.repoStars.ReelPilot ?? 1, col: t.ok },
    { y: 126, code: '03', name: 'API-Rate-Limiter', stack: 'JAVA 23 · AOP · MYSQL', star: data.repoStars['API-Rate-Limiter-Monitor'] ?? 1, col: t.warn },
    { y: 162, code: '04', name: 'QueryBee', stack: 'REACT · EXPRESS · DFLOW', star: data.repoStars.QueryBee ?? 1, col: t.ok },
    { y: 198, code: '05', name: 'Portfolio', stack: 'LIVE · GH PAGES', star: data.repoStars.Portfolio ?? 1, col: t.accent },
  ];

  const paths = nodes.map(
    (n, i) => `M 250 126 L 315 126 L 315 ${n.y + 13} L 382 ${n.y + 13}`
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Systems Topology Diagram">
  <defs>
    ${dotPattern(`td-${mode}`, t.dot)}
  </defs>
  <style>
    .mono { font-family: ${MONO}; }
    .sans { font-family: ${SANS}; }
    @keyframes dash { to { stroke-dashoffset: -16; } }
    .flow { stroke-dasharray: 4 4; animation: dash 1.2s linear infinite; }
  </style>

  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="${t.bg}" stroke="${t.lineStrong}" stroke-width="1"/>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="url(#td-${mode})"/>
  ${crosshairs(w, h, t.lineStrong)}

  <!-- Header -->
  <line x1="6" y1="36" x2="${w - 6}" y2="36" stroke="${t.line}" stroke-width="1"/>
  <rect x="24" y="17" width="7" height="7" fill="${t.accent}"/>
  <text x="38" y="24.5" class="mono" font-size="10" letter-spacing="1.4" fill="${t.muted}">01 // SYSTEMS_TOPOLOGY.MAP</text>
  <text x="805" y="24.5" class="mono" font-size="10" letter-spacing="1.1" fill="${t.ok}">● ${nodes.length}/${nodes.length} ONLINE</text>

  <!-- Core Hub Node -->
  <rect x="34" y="88" width="216" height="76" fill="${t.elev}" stroke="${t.accent}" stroke-width="1.4"/>
  <text x="48" y="109" class="mono" font-size="9.5" letter-spacing="1.4" fill="${t.accent}">ROOT NODE</text>
  <text x="48" y="131" class="sans" font-size="17" font-weight="700" fill="${t.ink}">@${USERNAME}</text>
  <text x="48" y="150" class="mono" font-size="9.5" fill="${t.muted}">${data.publicRepos} public · ${data.totalStars} ★ · ${data.contributions} contribs</text>

  <!-- Orthogonal Animated Traces + Moving Packets -->
  ${paths
    .map(
      (d, i) => `
    <path d="${d}" fill="none" stroke="${t.lineStrong}" stroke-width="1.1" class="flow"/>
    <circle r="3" fill="${i === 4 ? t.accent : t.ok}">
      <animateMotion dur="${2.1 + i * 0.35}s" repeatCount="indefinite" path="${d}"/>
    </circle>`
    )
    .join('')}

  <!-- Project Nodes -->
  ${nodes
    .map(
      (n) => `
  <g>
    <rect x="384" y="${n.y}" width="542" height="27" fill="${t.elev}" stroke="${t.line}" stroke-width="1"/>
    <rect x="384" y="${n.y}" width="3" height="27" fill="${n.col}"/>
    <text x="398" y="${n.y + 17.5}" class="mono" font-size="10" fill="${t.accent}">[${n.code}]</text>
    <text x="434" y="${n.y + 17.5}" class="sans" font-size="13" font-weight="600" fill="${t.ink}">${esc(n.name)}</text>
    <text x="615" y="${n.y + 17.5}" class="mono" font-size="10" letter-spacing="0.8" fill="${t.muted}">${esc(n.stack)}</text>
    <text x="868" y="${n.y + 17.5}" class="mono" font-size="10" fill="${t.warn}">★ ${n.star}</text>
    <circle cx="910" cy="${n.y + 13.5}" r="3" fill="${n.col}"/>
  </g>`
    )
    .join('')}
</svg>`;
}

// ---------- 3. PROJECT CARDS (470x148 each) ----------
function makeProjectCard(t, mode, cfg) {
  const w = 470;
  const h = 148;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(cfg.title)}">
  <style>
    .mono { font-family: ${MONO}; }
    .sans { font-family: ${SANS}; }
    @keyframes pulse { 0%,100%{opacity:.45} 50%{opacity:1} }
    @keyframes updown { 0%,100%{transform:translateY(3px)} 50%{transform:translateY(-3px)} }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    .bob { animation: updown 1.8s ease-in-out infinite; }
  </style>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="${t.bg}" stroke="${t.lineStrong}" stroke-width="1"/>
  <rect x="1" y="1" width="3" height="${h - 2}" fill="${cfg.accentColor}"/>
  <line x1="1" y1="30" x2="${w - 1}" y2="30" stroke="${t.line}" stroke-width="1"/>

  <text x="16" y="20" class="mono" font-size="9.5" letter-spacing="1.2" fill="${t.accent}">${cfg.code} // ${cfg.category}</text>
  <text x="${w - 14}" y="20" text-anchor="end" class="mono" font-size="9.5" fill="${t.warn}">★ ${cfg.stars}</text>

  <text x="16" y="57" class="sans" font-size="20" font-weight="700" fill="${t.ink}">${esc(cfg.title)}</text>
  <text x="16" y="76" class="mono" font-size="10.2" fill="${t.muted}">${esc(cfg.line1)}</text>
  <text x="16" y="92" class="mono" font-size="10.2" fill="${t.faint}">${esc(cfg.line2)}</text>

  <!-- Mini bespoke live schematic strip -->
  <rect x="16" y="106" width="${w - 32}" height="28" fill="${t.elev}" stroke="${t.line}" stroke-width="1"/>
  ${cfg.widget}
</svg>`;
}

// ---------- 4. TELEMETRY & EDUCATION PATH (960x264) ----------
function makeTelemetry(t, mode, data) {
  const w = 960;
  const h = 264;
  const easyW = Math.round((data.lc.easy / Math.max(1, data.lc.all)) * 210);
  const medW = Math.round((data.lc.medium / Math.max(1, data.lc.all)) * 210);
  const hardW = Math.max(8, Math.round((data.lc.hard / Math.max(1, data.lc.all)) * 210));

  const stops = [
    { x: 510, yr: '2021', title: '10th SSC', place: 'Borivali', col: t.ok },
    { x: 608, yr: '21–23', title: '12th Sci', place: 'Bhayandar', col: t.ok },
    { x: 706, yr: '23–26', title: 'BSc IT · 8.8', place: 'Dahanukar', col: t.ok },
    { x: 804, yr: '2026', title: 'CET 96%', place: 'MCA CET', col: t.warn },
    { x: 902, yr: '26–28', title: 'MCA Y1', place: 'NMITD', col: t.accent },
  ];

  // Real heatmap strip (24 cells)
  const heat = data.lc.heat.length
    ? data.lc.heat.slice(-24)
    : [3, 6, 1, 5, 7, 9, 4, 16, 5, 11, 12, 6, 11, 6, 1, 6, 1, 7, 2, 6, 2, 1, 3, 1];
  const cellFill = (c) => {
    if (c === 0) return t.gridBg;
    if (c <= 2) return mode === 'dark' ? '#1e4a2f' : '#b7e4c7';
    if (c <= 5) return mode === 'dark' ? '#247a46' : '#52b788';
    return t.ok;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="DSA Telemetry and Education Path">
  <defs>${dotPattern(`tel-${mode}`, t.dot)}</defs>
  <style>
    .mono { font-family: ${MONO}; }
    .sans { font-family: ${SANS}; }
    @keyframes pulse { 0%,100%{opacity:.5} 50%{opacity:1} }
    .pulse { animation: pulse 2s ease-in-out infinite; }
  </style>

  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="${t.bg}" stroke="${t.lineStrong}" stroke-width="1"/>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="url(#tel-${mode})"/>
  ${crosshairs(w, h, t.lineStrong)}

  <!-- Header -->
  <line x1="6" y1="36" x2="${w - 6}" y2="36" stroke="${t.line}" stroke-width="1"/>
  <rect x="24" y="17" width="7" height="7" fill="${t.accent}"/>
  <text x="38" y="24.5" class="mono" font-size="10" letter-spacing="1.4" fill="${t.muted}">02 // DSA_TELEMETRY</text>
  <line x1="468" y1="6" x2="468" y2="${h - 6}" stroke="${t.line}" stroke-width="1"/>
  <rect x="488" y="17" width="7" height="7" fill="${t.accent}"/>
  <text x="502" y="24.5" class="mono" font-size="10" letter-spacing="1.4" fill="${t.muted}">03 // EDUCATION_PATH (2021 ──► 2028)</text>

  <!-- LEFT: DSA Stats -->
  <text x="28" y="64" class="sans" font-size="28" font-weight="700" fill="${t.ink}">${data.lc.all}</text>
  <text x="86" y="64" class="mono" font-size="10.5" fill="${t.muted}">LEETCODE SOLVED</text>
  <text x="28" y="81" class="mono" font-size="9.5" fill="${t.faint}">@${LC_USER} · ${data.lc.streak}d streak · ${data.lc.activeDays} active days</text>

  <rect x="318" y="48" width="128" height="38" fill="${t.elev}" stroke="${t.line}" stroke-width="1"/>
  <text x="330" y="63" class="mono" font-size="8.5" fill="${t.faint}">CODEFORCES</text>
  <text x="330" y="79" class="mono" font-size="12.5" font-weight="700" fill="${t.ok}">${data.cf.ok}/${data.cf.total} AC</text>

  <!-- Easy / Med / Hard Animated Bars -->
  <g class="mono" font-size="10">
    <text x="28" y="112" fill="${t.ok}">EASY</text>
    <rect x="86" y="102" width="210" height="10" fill="${t.gridBg}" stroke="${t.line}"/>
    <rect x="86" y="102" width="${easyW}" height="10" fill="${t.ok}">
      <animate attributeName="width" from="0" to="${easyW}" dur="0.9s" fill="freeze"/>
    </rect>
    <text x="308" y="112" fill="${t.ink}">${data.lc.easy}</text>

    <text x="28" y="135" fill="${t.warn}">MEDIUM</text>
    <rect x="86" y="125" width="210" height="10" fill="${t.gridBg}" stroke="${t.line}"/>
    <rect x="86" y="125" width="${medW}" height="10" fill="${t.warn}">
      <animate attributeName="width" from="0" to="${medW}" dur="1.1s" fill="freeze"/>
    </rect>
    <text x="308" y="135" fill="${t.ink}">${data.lc.medium}</text>

    <text x="28" y="158" fill="${t.bad}">HARD</text>
    <rect x="86" y="148" width="210" height="10" fill="${t.gridBg}" stroke="${t.line}"/>
    <rect x="86" y="148" width="${hardW}" height="10" fill="${t.bad}">
      <animate attributeName="width" from="0" to="${hardW}" dur="1.3s" fill="freeze"/>
    </rect>
    <text x="308" y="158" fill="${t.ink}">${data.lc.hard}</text>
  </g>

  <!-- Mini Activity Heatmap Strip -->
  <text x="28" y="191" class="mono" font-size="9" letter-spacing="1.2" fill="${t.faint}">RECENT ACTIVITY RUN (${heat.length} ACTIVE DAYS)</text>
  ${heat
    .map(
      (c, i) =>
        `<rect x="${28 + i * 17.5}" y="201" width="13.5" height="13.5" fill="${cellFill(c)}" stroke="${t.line}" stroke-width="0.6"/>`
    )
    .join('')}
  <text x="28" y="236" class="mono" font-size="9.5" fill="${t.muted}">GITHUB: ${data.commits} commits · ${data.contributions} contribs · 50 Days Badge 2026</text>

  <!-- RIGHT: Animated Education Route -->
  <line x1="510" y1="126" x2="902" y2="126" stroke="${t.lineStrong}" stroke-width="2"/>
  <circle r="4.5" fill="${t.accent}">
    <animateMotion dur="5.5s" repeatCount="indefinite" path="M 510 126 L 902 126"/>
  </circle>

  ${stops
    .map((s, i) => {
      const isDiamond = i === 3;
      const isActive = i === 4;
      const node = isDiamond
        ? `<rect x="${s.x - 10}" y="116" width="20" height="20" transform="rotate(45 ${s.x} 126)" fill="${t.bg}" stroke="${s.col}" stroke-width="2"/>`
        : `<circle cx="${s.x}" cy="126" r="11" fill="${t.bg}" stroke="${s.col}" stroke-width="2"/>`;
      return `
    ${node}
    ${isActive ? `<circle cx="${s.x}" cy="126" r="4" fill="${t.accent}" class="pulse"/>` : `<text x="${s.x}" y="130" text-anchor="middle" class="mono" font-size="9" font-weight="700" fill="${s.col}">${isDiamond ? '★' : i + 1}</text>`}
    <text x="${s.x}" y="98" text-anchor="middle" class="mono" font-size="9.5" fill="${isActive ? t.accent : t.faint}">${s.yr}</text>
    <text x="${s.x}" y="156" text-anchor="middle" class="sans" font-size="11.5" font-weight="700" fill="${t.ink}">${s.title}</text>
    <text x="${s.x}" y="172" text-anchor="middle" class="mono" font-size="9.5" fill="${t.muted}">${s.place}</text>`;
    })
    .join('')}

  <!-- Current Status Summary Box -->
  <rect x="490" y="196" width="440" height="44" fill="${t.elev}" stroke="${t.line}" stroke-width="1"/>
  <rect x="490" y="196" width="3" height="44" fill="${t.accent}"/>
  <text x="506" y="214" class="mono" font-size="9.5" letter-spacing="1" fill="${t.accent}">CURRENT STATUS // PURSUING</text>
  <text x="506" y="231" class="mono" font-size="10.5" fill="${t.ink}">MCA 1st Year (Sem 1) · NMITD Dadar · BSc IT 8.8 CGPA · CET 96 %tile</text>
</svg>`;
}

// ---------- 5. LANGUAGE BAR + CLI FOOTER (960x124) ----------
function makeFooter(t, mode, data) {
  const w = 960;
  const h = 124;
  const barW = 900;
  const totalBytes = Math.max(1, data.languages.reduce((s, l) => s + l.bytes, 0));
  const totalMb = (totalBytes / 1_000_000).toFixed(2);
  let curX = 30;

  const segments = data.languages.map((l) => {
    const segW = Math.max(4, (l.bytes / totalBytes) * barW);
    const x = curX;
    curX += segW;
    return { ...l, x, w: Math.min(segW, 30 + barW - x) };
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Language Breakdown and Console Footer">
  <style>
    .mono { font-family: ${MONO}; }
    @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
    .blink { animation: blink 1.05s steps(1,end) infinite; }
  </style>
  <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="${t.bg}" stroke="${t.lineStrong}" stroke-width="1"/>
  ${crosshairs(w, h, t.lineStrong)}

  <text x="30" y="29" class="mono" font-size="9.5" letter-spacing="1.4" fill="${t.muted}">04 // SOURCE_FOOTPRINT (${data.publicRepos} PUBLIC REPOS)</text>
  <text x="930" y="29" text-anchor="end" class="mono" font-size="9.5" fill="${t.ink}">TOTAL ${totalMb} MB</text>

  <!-- Language stacked bar -->
  <rect x="30" y="38" width="${barW}" height="14" fill="${t.gridBg}" stroke="${t.lineStrong}" stroke-width="1"/>
  ${segments.map((s) => `<rect x="${s.x.toFixed(1)}" y="39" width="${Math.max(0, s.w).toFixed(1)}" height="12" fill="${s.color}"/>`).join('')}

  <!-- Legend -->
  <g class="mono" font-size="9.5">
    ${data.languages
      .slice(0, 7)
      .map((l, i) => {
        const lx = 30 + i * 129;
        const pct = ((l.bytes / totalBytes) * 100).toFixed(1);
        return `<rect x="${lx}" y="64" width="7" height="7" fill="${l.color}"/><text x="${lx + 11}" y="71" fill="${t.secondary}">${l.name} <tspan fill="${t.faint}">${pct}%</tspan></text>`;
      })
      .join('')}
  </g>

  <line x1="6" y1="84" x2="${w - 6}" y2="84" stroke="${t.line}" stroke-width="1"/>
  <text x="30" y="104" class="mono" font-size="10.5" fill="${t.accent}">$ open</text>
  <text x="76" y="104" class="mono" font-size="10.5" fill="${t.ok}">https://morevighnesh34.github.io/Portfolio/</text>
  <rect x="372" y="94" width="7" height="12" fill="${t.accent}" class="blink"/>
  <text x="930" y="104" text-anchor="end" class="mono" font-size="9" letter-spacing="1" fill="${t.faint}">AUTO-SYNCED ${data.updated}</text>
</svg>`;
}

async function main() {
  const data = await gatherData();

  for (const [mode, t] of Object.entries(THEMES)) {
    fs.writeFileSync(path.join(OUT_DIR, `hero-${mode}.svg`), makeHero(t, mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `topology-${mode}.svg`), makeTopology(t, mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `telemetry-${mode}.svg`), makeTelemetry(t, mode, data));
    fs.writeFileSync(path.join(OUT_DIR, `footer-${mode}.svg`), makeFooter(t, mode, data));

    // 4 bespoke clickable project cards with unique animated micro-widgets
    const cards = [
      {
        file: `card-handsign-${mode}.svg`,
        code: '01',
        category: 'VISION / CROSS-PLAT',
        title: 'HandSign',
        stars: data.repoStars.HandSign ?? 2,
        line1: 'Real-time Indian Sign Language translator',
        line2: 'Python 3.12 · MediaPipe · React 19 · Tauri 2',
        accentColor: t.ok,
        widget: `
          <text x="26" y="124" class="mono" font-size="9" fill="${t.faint}">CONF GATE</text>
          <rect x="86" y="116" width="160" height="8" fill="${t.gridBg}" stroke="${t.line}"/>
          <rect x="86" y="116" width="146" height="8" fill="${t.ok}">
            <animate attributeName="width" values="108;150;126;148;108" dur="3.6s" repeatCount="indefinite"/>
          </rect>
          <text x="444" y="124" text-anchor="end" class="mono" font-size="9" fill="${t.ok}">CONFIRMED</text>`,
      },
      {
        file: `card-reelpilot-${mode}.svg`,
        code: '02',
        category: 'ANDROID / A11Y',
        title: 'ReelPilot',
        stars: data.repoStars.ReelPilot ?? 1,
        line1: 'Voice & gesture feed-scrolling overlay',
        line2: 'Kotlin 2.2 · Compose · AccessibilityService',
        accentColor: '#a855f7',
        widget: `
          <circle cx="29" cy="120" r="3" fill="${t.ok}" class="pulse"/>
          <text x="38" y="124" class="mono" font-size="9" fill="${t.ok}">BINDING: CONNECTED</text>
          <g class="bob" fill="${t.accent}">
            <text x="330" y="124" class="mono" font-size="11">▲ SWIPE</text>
          </g>
          <text x="444" y="124" text-anchor="end" class="mono" font-size="9" fill="${t.faint}">API 26→36</text>`,
      },
      {
        file: `card-ratelimiter-${mode}.svg`,
        code: '03',
        category: 'BACKEND / SPRING AOP',
        title: 'API Rate-Limiter',
        stars: data.repoStars['API-Rate-Limiter-Monitor'] ?? 1,
        line1: 'Sliding-window limiter & traffic console',
        line2: 'Java 23 · Spring Boot 3.5 · MySQL 8 · JSP',
        accentColor: t.warn,
        widget: `
          <text x="26" y="124" class="mono" font-size="9" fill="${t.faint}">WINDOW</text>
          ${[0,1,2,3,4,5,6,7].map((i) => `
            <rect x="${76 + i * 16}" y="114" width="11" height="12" fill="${i >= 6 ? t.bad : t.ok}" opacity="0.85">
              <animate attributeName="opacity" values="${i >= 6 ? '0.25;1;0.25' : '0.6;1;0.6'}" dur="${1.4 + i * 0.15}s" repeatCount="indefinite"/>
            </rect>`).join('')}
          <text x="444" y="124" text-anchor="end" class="mono" font-size="9" fill="${t.bad}">HTTP 429 GUARD</text>`,
      },
      {
        file: `card-querybee-${mode}.svg`,
        code: '04',
        category: 'FULL-STACK / BOT',
        title: 'QueryBee',
        stars: data.repoStars.QueryBee ?? 1,
        line1: 'Embeddable Dialogflow college chatbot',
        line2: 'React 18 · Express 4 · Vercel (LIVE)',
        accentColor: t.accent,
        widget: `
          <text x="26" y="124" class="mono" font-size="9" fill="${t.secondary}">EMBED</text>
          <line x1="68" y1="120" x2="210" y2="120" stroke="${t.lineStrong}" stroke-dasharray="3 3"/>
          <circle cx="68" cy="120" r="3" fill="${t.accent}">
            <animate attributeName="cx" values="68;210;68" dur="2.6s" repeatCount="indefinite"/>
          </circle>
          <text x="220" y="124" class="mono" font-size="9" fill="${t.secondary}">DIALOGFLOW</text>
          <text x="444" y="124" text-anchor="end" class="mono" font-size="9" fill="${t.ok}">● LIVE DEMO</text>`,
      },
    ];

    for (const c of cards) {
      fs.writeFileSync(path.join(OUT_DIR, c.file), makeProjectCard(t, mode, c));
    }
  }

  console.log(
    `Generated 16 animated SVGs in ${OUT_DIR} (${data.publicRepos} repos, ${data.totalStars} stars, LC ${data.lc.all}, CF ${data.cf.ok}/${data.cf.total})`
  );
}

main();
