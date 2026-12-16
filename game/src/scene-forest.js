// Level 2 — Forest Cabin. renderForestScene(variant) draws the left picture
// for variant 0 and the altered twin for variant 1; FOREST_DIFFERENCES lists
// the seven spots that change between them (panel coordinates, 600x450).
export const FOREST_DIFFERENCES = [
  { x: 300, y: 182, label: 'The roof turned violet' },
  { x: 262, y: 268, label: 'The window light went out' },
  { x: 368, y: 104, label: 'The chimney smoke stopped' },
  { x: 118, y: 382, label: 'The mushrooms changed colour' },
  { x: 472, y: 364, label: 'The fox slipped away' },
  { x: 104, y: 206, label: 'The apples ripened orange' },
  { x: 508, y: 148, label: 'An owl moved in' },
];

const pine = (x, y, s, tone) => `
  <g>
    <rect x="${x - 5 * s}" y="${y}" width="${10 * s}" height="${34 * s}" rx="3" fill="#6b4429"/>
    <path d="M${x} ${y - 118 * s} L${x + 38 * s} ${y - 30 * s} H${x - 38 * s} Z" fill="${tone}"/>
    <path d="M${x} ${y - 92 * s} L${x + 46 * s} ${y + 4 * s} H${x - 46 * s} Z" fill="${tone}" opacity="0.88"/>
  </g>`;

export function renderForestScene(variant, p) {
  const alt = variant === 1;
  const apples = alt ? '#fb8500' : '#e63946';
  return `
  <defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8ecae6"/><stop offset="0.6" stop-color="#cdeac0"/><stop offset="1" stop-color="#fef9c3"/>
    </linearGradient>
    <linearGradient id="${p}-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c69d"/><stop offset="1" stop-color="#2d6a4f"/></linearGradient>
    <linearGradient id="${p}-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07d4f"/><stop offset="1" stop-color="#8a5a33"/></linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#${p}-sky)"/>
  <circle cx="84" cy="66" r="30" fill="#ffd60a"/><circle cx="84" cy="66" r="44" fill="#ffd60a" opacity="0.25"/>
  <g fill="#ffffff" opacity="0.92"><ellipse cx="452" cy="58" rx="52" ry="17"/><ellipse cx="486" cy="68" rx="38" ry="14"/><ellipse cx="238" cy="42" rx="40" ry="13"/></g>
  <path d="M0 238 Q150 196 320 228 T600 214 V450 H0 Z" fill="#95d5b2"/>
  ${pine(52, 262, 1.05, '#1b4332')}${pine(552, 256, 1.15, '#1b4332')}${pine(468, 238, 0.8, '#2d6a4f')}
  <path d="M0 318 Q200 288 420 312 T600 306 V450 H0 Z" fill="url(#${p}-grass)"/>
  <g>
    <rect x="96" y="238" width="14" height="86" rx="5" fill="#6b4429"/>
    <circle cx="104" cy="206" r="56" fill="#40916c"/><circle cx="66" cy="232" r="38" fill="#52b788"/><circle cx="142" cy="230" r="40" fill="#2d6a4f"/>
    ${[[84, 186], [118, 172], [104, 216], [70, 222], [138, 208], [122, 240]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${apples}"/><path d="M${x} ${y - 8} q4 -7 10 -7" stroke="#2d6a4f" stroke-width="3" fill="none"/>`).join('')}
  </g>
  <g>
    <rect x="352" y="118" width="30" height="62" rx="4" fill="#9d6b53"/>
    <rect x="346" y="108" width="42" height="14" rx="4" fill="#7c4a2d"/>
    ${alt ? '' : `<g fill="#ffffff" opacity="0.85"><circle cx="368" cy="92" r="11"/><circle cx="382" cy="72" r="15"/><circle cx="402" cy="50" r="19"/></g>`}
    <rect x="212" y="222" width="176" height="118" rx="8" fill="url(#${p}-wood)"/>
    ${[246, 272, 298, 324].map((y) => `<rect x="212" y="${y}" width="176" height="5" fill="#7c4a2d" opacity="0.55"/>`).join('')}
    <path d="M188 230 L300 148 L412 230 L388 230 L300 168 L212 230 Z" fill="${alt ? '#7b2cbf' : '#c1121f'}"/>
    <path d="M188 230 L300 148 L412 230 L398 230 L300 160 L202 230 Z" fill="#ffffff" opacity="0.16"/>
    <rect x="322" y="262" width="44" height="78" rx="20" fill="#5b3a29"/>
    <circle cx="356" cy="304" r="4.5" fill="#ffd60a"/>
    <rect x="238" y="246" width="48" height="44" rx="7" fill="${alt ? '#33526b' : '#ffe66d'}" stroke="#5b3a29" stroke-width="6"/>
    <path d="M262 246 v44 M238 268 h48" stroke="#5b3a29" stroke-width="5"/>
    ${alt ? '' : '<circle cx="262" cy="268" r="34" fill="#ffe66d" opacity="0.28"/>'}
    <circle cx="300" cy="206" r="17" fill="#fefae0" stroke="#5b3a29" stroke-width="5"/>
    <path d="M300 206 v-10 M300 206 l8 5" stroke="#5b3a29" stroke-width="3.5" stroke-linecap="round"/>
    <g><rect x="214" y="330" width="172" height="10" rx="5" fill="#7c4a2d"/>${[228, 258, 288, 318, 348].map((x) => `<rect x="${x}" y="330" width="8" height="26" rx="3" fill="#96613a"/>`).join('')}</g>
  </g>
  <path d="M322 356 Q300 396 262 450 H356 Q344 398 352 356 Z" fill="#e9d8a6"/>
  ${[286, 310, 292, 326].map((x, i) => `<ellipse cx="${x}" cy="${382 + i * 18}" rx="13" ry="6" fill="#d9c08a"/>`).join('')}
  <g>
    ${[[96, 382, 1], [128, 392, 0.75], [70, 396, 0.6]].map(([x, y, s]) => `
      <rect x="${x - 6 * s}" y="${y}" width="${12 * s}" height="${22 * s}" rx="5" fill="#fefae0"/>
      <path d="M${x - 26 * s} ${y + 4} A${27 * s} ${27 * s} 0 0 1 ${x + 26 * s} ${y + 4} Z" fill="${alt ? '#4361ee' : '#e63946'}"/>
      <circle cx="${x - 10 * s}" cy="${y - 12 * s}" r="${4 * s}" fill="#fff"/><circle cx="${x + 9 * s}" cy="${y - 18 * s}" r="${3.4 * s}" fill="#fff"/>`).join('')}
  </g>
  ${alt ? '' : `<g>
    <ellipse cx="472" cy="368" rx="38" ry="22" fill="#f4842c"/>
    <circle cx="506" cy="348" r="19" fill="#f4842c"/>
    <path d="M492 334 l-4 -20 16 12 Z M514 332 l6 -19 10 16 Z" fill="#f4842c"/>
    <path d="M492 334 l-2 -12 9 7 Z M515 332 l4 -11 6 9 Z" fill="#7c2d12"/>
    <ellipse cx="518" cy="358" rx="12" ry="9" fill="#fff1d6"/><circle cx="528" cy="354" r="3.6" fill="#333"/>
    <circle cx="502" cy="344" r="3.4" fill="#333"/>
    <path d="M438 360 Q402 344 398 372 Q420 396 446 384 Z" fill="#f4842c"/>
    <path d="M398 372 Q410 390 428 388 Q412 376 398 372Z" fill="#fff1d6"/>
    <rect x="452" y="384" width="9" height="26" rx="4" fill="#d96c1e"/><rect x="488" y="384" width="9" height="26" rx="4" fill="#d96c1e"/>
  </g>`}
  ${alt ? `<g>
    <ellipse cx="508" cy="152" rx="20" ry="26" fill="#8a5a33"/>
    <circle cx="500" cy="142" r="9" fill="#fefae0"/><circle cx="516" cy="142" r="9" fill="#fefae0"/>
    <circle cx="500" cy="142" r="4" fill="#222"/><circle cx="516" cy="142" r="4" fill="#222"/>
    <path d="M503 154 h10 l-5 7 Z" fill="#fb8500"/>
    <path d="M490 130 l-6 -12 M526 130 l6 -12" stroke="#8a5a33" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="508" cy="166" rx="11" ry="13" fill="#e9d8a6"/>
  </g>` : ''}
  <path d="M492 182 q30 8 48 -2" stroke="#6b4429" stroke-width="9" fill="none" stroke-linecap="round"/>
  ${[[180, 392, '#ffafcc'], [204, 408, '#ffd60a'], [420, 420, '#ffafcc'], [160, 424, '#cdb4db'], [540, 404, '#ffd60a']].map(([x, y, c]) => `
    <g><path d="M${x} ${y + 16} v-14" stroke="#2d6a4f" stroke-width="3.5"/><circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.8" fill="#fff"/></g>`).join('')}
  <g fill="#40916c">${[36, 150, 240, 400, 560].map((x) => `<path d="M${x} 440 q4 -18 10 -22 q2 12 8 22 Z"/>`).join('')}</g>`;
}
