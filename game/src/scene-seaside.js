// Level 1 — Seaside Sunset. renderSeasideScene(variant) draws the left picture
// for variant 0 and the altered twin for variant 1; SEASIDE_DIFFERENCES lists
// the seven spots that change between them (panel coordinates, 600x450).
export const SEASIDE_DIFFERENCES = [
  { x: 300, y: 148, label: 'The sun shrank' },
  { x: 148, y: 278, label: 'The sail changed colour' },
  { x: 108, y: 72, label: 'A cloud vanished' },
  { x: 508, y: 205, label: 'The lighthouse stripes turned blue' },
  { x: 92, y: 352, label: 'The beach umbrella changed colour' },
  { x: 432, y: 398, label: 'The crab scuttled away' },
  { x: 428, y: 78, label: 'One bird flew off' },
];

const cloud = (x, y, s, fill) => `
  <g fill="${fill}" opacity="0.92">
    <ellipse cx="${x}" cy="${y}" rx="${46 * s}" ry="${17 * s}"/>
    <ellipse cx="${x - 30 * s}" cy="${y + 6 * s}" rx="${30 * s}" ry="${13 * s}"/>
    <ellipse cx="${x + 32 * s}" cy="${y + 6 * s}" rx="${32 * s}" ry="${14 * s}"/>
  </g>`;

const bird = (x, y, s) => `<path d="M ${x - 14 * s} ${y} Q ${x - 5 * s} ${y - 9 * s} ${x} ${y} Q ${x + 5 * s} ${y - 9 * s} ${x + 14 * s} ${y}" fill="none" stroke="#3b2b4f" stroke-width="${3 * s}" stroke-linecap="round"/>`;

export function renderSeasideScene(variant, p) {
  const alt = variant === 1;
  return `
  <defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2e1a5e"/><stop offset="0.45" stop-color="#8e3a7d"/>
      <stop offset="0.75" stop-color="#e86a5e"/><stop offset="1" stop-color="#ffb35c"/>
    </linearGradient>
    <linearGradient id="${p}-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f28c5a"/><stop offset="0.25" stop-color="#7a4a8c"/>
      <stop offset="1" stop-color="#23356e"/>
    </linearGradient>
    <radialGradient id="${p}-sun"><stop offset="0" stop-color="#fff3b0"/><stop offset="0.7" stop-color="#ffd166"/><stop offset="1" stop-color="#ff9e4f"/></radialGradient>
    <linearGradient id="${p}-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3ae"/><stop offset="1" stop-color="#f4b978"/></linearGradient>
  </defs>
  <rect width="600" height="300" fill="url(#${p}-sky)"/>
  ${[40, 90, 150, 470, 540, 565].map((x, i) => `<circle cx="${x}" cy="${26 + (i % 3) * 22}" r="${i % 2 ? 2 : 2.8}" fill="#fff" opacity="0.75"/>`).join('')}
  <circle cx="300" cy="148" r="${alt ? 34 : 47}" fill="url(#${p}-sun)"/>
  <circle cx="300" cy="148" r="${alt ? 48 : 64}" fill="#ffd166" opacity="0.22"/>
  ${alt ? '' : cloud(108, 72, 1, '#ffd9c9')}
  ${cloud(424, 92, 0.66, '#f7b8c4')}
  ${cloud(210, 44, 0.62, '#e8a2c0')}
  ${bird(392, 66, 1)}${alt ? '' : bird(428, 78, 0.85)}${bird(462, 60, 0.7)}
  <path d="M0 252 Q120 228 250 248 T600 240 V300 H0 Z" fill="#5b2a6e" opacity="0.55"/>
  <rect y="262" width="600" height="108" fill="url(#${p}-sea)"/>
  <path d="M272 268 h56 l-8 14 h-40 Z M282 292 h36 l-6 12 h-24 Z M290 316 h22 l-5 10 h-14 Z" fill="#ffd166" opacity="0.65"/>
  ${[30, 90, 190, 360, 470, 540].map((x, i) => `<path d="M${x} ${292 + i * 13} q14 -6 28 0" stroke="#ffd9a0" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>`).join('')}
  <g>
    <path d="M148 238 L148 308 L196 308 Z" fill="${alt ? '#2ec4b6' : '#ef476f'}"/>
    <path d="M140 252 L140 308 L104 308 Z" fill="#fff1d6"/>
    <rect x="145" y="232" width="5" height="84" rx="2" fill="#5b3a29"/>
    <path d="M92 312 h124 l-18 22 H112 Z" fill="#7c4a2d"/>
    <path d="M92 312 h124 l-5 7 H97 Z" fill="#a9713f"/>
    <circle cx="150" cy="228" r="6" fill="#ffd166"/>
  </g>
  <g>
    <path d="M486 318 L498 150 h20 L530 318 Z" fill="#fdf6ec"/>
    <path d="M492 238 L525 238 L522 205 L495 205 Z" fill="${alt ? '#4361ee' : '#e63946'}"/>
    <path d="M489 292 L528 292 L526 264 L491 264 Z" fill="${alt ? '#4361ee' : '#e63946'}"/>
    <rect x="494" y="128" width="28" height="24" rx="4" fill="#33304d"/>
    <circle cx="508" cy="140" r="8" fill="#ffe66d"/>
    <path d="M490 128 h36 l-6 -16 h-24 Z" fill="#33304d"/>
    <path d="M494 140 L400 112 L400 168 Z" fill="#ffe66d" opacity="0.28"/>
    <path d="M462 330 q46 -26 92 0 l6 22 h-104 Z" fill="#4a3a5e"/>
  </g>
  <path d="M0 356 Q180 332 360 354 T600 348 V450 H0 Z" fill="url(#${p}-sand)"/>
  <path d="M0 356 Q180 332 360 354 T600 348" fill="none" stroke="#fff3d6" stroke-width="5" opacity="0.8"/>
  <g>
    <rect x="90" y="348" width="5" height="58" rx="2" transform="rotate(9 92 377)" fill="#8a5a33"/>
    <path d="M28 356 A66 66 0 0 1 158 350 L126 356 A40 40 0 0 0 60 358 Z" fill="${alt ? '#06d6a0' : '#ef476f'}"/>
    <path d="M60 358 A40 40 0 0 1 92 322 L94 356 Z" fill="#fff1d6" opacity="0.85"/>
    <ellipse cx="96" cy="414" rx="52" ry="10" fill="#e89b5a" opacity="0.55"/>
    <rect x="58" y="402" width="76" height="16" rx="8" fill="#118ab2" transform="rotate(-4 96 410)"/>
  </g>
  <g stroke="#2d6a4f" stroke-width="7" fill="none" stroke-linecap="round">
    <path d="M566 420 Q556 356 574 306"/>
  </g>
  <g stroke="#40916c" stroke-width="8" fill="none" stroke-linecap="round">
    <path d="M574 306 Q536 282 506 296"/><path d="M574 306 Q566 268 538 258"/>
    <path d="M574 306 Q596 272 600 250"/><path d="M574 306 Q604 292 600 318"/>
  </g>
  <circle cx="566" cy="312" r="8" fill="#7c4a2d"/><circle cx="582" cy="314" r="7" fill="#96613a"/>
  ${alt ? '' : `<g>
    <ellipse cx="432" cy="400" rx="22" ry="14" fill="#e63946"/>
    <circle cx="424" cy="386" r="5" fill="#fff"/><circle cx="440" cy="386" r="5" fill="#fff"/>
    <circle cx="424" cy="386" r="2.4" fill="#222"/><circle cx="440" cy="386" r="2.4" fill="#222"/>
    <circle cx="406" cy="392" r="10" fill="#e63946"/><circle cx="458" cy="392" r="10" fill="#e63946"/>
    <path d="M414 410 l-14 10 M450 410 l14 10 M420 414 l-8 12 M444 414 l8 12" stroke="#c1121f" stroke-width="4" stroke-linecap="round"/>
  </g>`}
  <g fill="#fff" opacity="0.9"><circle cx="250" cy="420" r="4"/><circle cx="268" cy="428" r="3"/><path d="M330 424 l6 -12 6 12 -6 5 Z" fill="#ffafcc"/></g>`;
}
