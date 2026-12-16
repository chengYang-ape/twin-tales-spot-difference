// Level 3 — City Night. renderCityScene(variant) draws the left picture for
// variant 0 and the altered twin for variant 1; CITY_DIFFERENCES lists the
// seven spots that change between them (panel coordinates, 600x450).
export const CITY_DIFFERENCES = [
  { x: 518, y: 72, label: 'The moon filled in' },
  { x: 298, y: 142, label: 'The billboard sign changed' },
  { x: 82, y: 296, label: 'The traffic light turned red' },
  { x: 216, y: 382, label: 'The taxi turned pink' },
  { x: 432, y: 202, label: 'The rooftop cat wandered off' },
  { x: 70, y: 194, label: 'One window went dark' },
  { x: 380, y: 286, label: 'The street lamp went out' },
];

const windows = (x, y, cols, rows, lit, darkAt = -1) => {
  let out = '';
  let n = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++, n++) {
    const on = n !== darkAt && (n * 7 + cols) % 3 !== 0;
    out += `<rect x="${x + c * 26}" y="${y + r * 34}" width="15" height="20" rx="2.5" fill="${on ? lit : '#2b3350'}"/>`;
  }
  return out;
};

export function renderCityScene(variant, p) {
  const alt = variant === 1;
  return `
  <defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b1026"/><stop offset="0.6" stop-color="#1d2a5e"/><stop offset="1" stop-color="#3a3f7a"/>
    </linearGradient>
    <linearGradient id="${p}-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e3350"/><stop offset="1" stop-color="#171b30"/></linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#${p}-sky)"/>
  ${[[36, 40], [110, 24], [196, 56], [262, 30], [352, 44], [428, 26], [566, 132], [60, 110], [392, 96]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 2 : 3}" fill="#fff" opacity="${0.55 + (i % 3) * 0.18}"/>`).join('')}
  ${alt
    ? '<circle cx="518" cy="72" r="30" fill="#fef9c3"/><circle cx="506" cy="62" r="6" fill="#e7dd9a"/><circle cx="530" cy="84" r="4.5" fill="#e7dd9a"/><circle cx="518" cy="72" r="46" fill="#fef9c3" opacity="0.16"/>'
    : '<path d="M542 44 A32 32 0 1 0 542 100 A25 25 0 1 1 542 44 Z" fill="#fef9c3"/><circle cx="518" cy="72" r="46" fill="#fef9c3" opacity="0.12"/>'}
  <g>
    <rect x="18" y="128" width="104" height="232" rx="6" fill="#232a4a"/>
    ${windows(36, 150, 3, 6, '#ffd166', alt ? 4 : -1)}
    <rect x="18" y="118" width="104" height="14" rx="5" fill="#39406b"/>
  </g>
  <g>
    <rect x="238" y="178" width="122" height="182" rx="6" fill="#2b3358"/>
    ${windows(258, 202, 4, 4, '#ffe8a3')}
    <rect x="238" y="168" width="122" height="14" rx="5" fill="#454e82"/>
  </g>
  <g>
    <rect x="386" y="222" width="96" height="138" rx="6" fill="#20264a"/>
    ${windows(402, 242, 3, 3, '#ffd166')}
    <rect x="386" y="212" width="96" height="13" rx="5" fill="#39406b"/>
  </g>
  <g>
    <rect x="500" y="160" width="84" height="200" rx="6" fill="#262e55"/>
    ${windows(514, 182, 2, 5, '#ffe8a3')}
  </g>
  <g>
    <rect x="142" y="104" width="156" height="76" rx="10" fill="#141a38" stroke="#ff5d8f" stroke-width="4"/>
    ${alt
      ? '<path d="M298 122 l7.5 15.5 17 2.4 -12.3 11.9 3 16.9 -15.2 -8.1 -15.2 8.1 3 -16.9 -12.3 -11.9 17 -2.4 Z" fill="#ffd60a"/>'
      : '<path d="M298 166 c-26 -18 -38 -30 -38 -44 a19 19 0 0 1 38 -6 a19 19 0 0 1 38 6 c0 14 -12 26 -38 44Z" fill="#ff5d8f"/>'}
    <circle cx="172" cy="128" r="5" fill="#4cc9f0"/><circle cx="172" cy="152" r="5" fill="#ffd60a"/>
    <rect x="214" y="180" width="10" height="60" fill="#39406b"/>
  </g>
  ${alt ? '' : `<g fill="#10142c">
    <ellipse cx="432" cy="204" rx="22" ry="11"/>
    <circle cx="452" cy="194" r="10"/>
    <path d="M444 188 l-2 -11 9 6 Z M456 187 l3 -11 7 8 Z"/>
    <path d="M412 202 q-20 -4 -22 -24" stroke="#10142c" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="455" cy="193" r="1.8" fill="#ffd60a"/>
  </g>`}
  <rect y="356" width="600" height="94" fill="url(#${p}-road)"/>
  <rect y="356" width="600" height="10" fill="#4a5178"/>
  ${[20, 130, 250, 370, 490].map((x) => `<rect x="${x}" y="404" width="58" height="7" rx="3.5" fill="#ffd60a" opacity="0.75"/>`).join('')}
  <g>
    <rect x="76" y="258" width="8" height="104" rx="3" fill="#39406b"/>
    <rect x="64" y="262" width="32" height="68" rx="9" fill="#141a38" stroke="#4a5178" stroke-width="3"/>
    <circle cx="80" cy="278" r="9" fill="${alt ? '#ef476f' : '#3a2b3d'}"/>
    <circle cx="80" cy="296" r="9" fill="#3a3520"/>
    <circle cx="80" cy="314" r="9" fill="${alt ? '#20382c' : '#06d6a0'}"/>
    ${alt ? '<circle cx="80" cy="278" r="17" fill="#ef476f" opacity="0.3"/>' : '<circle cx="80" cy="314" r="17" fill="#06d6a0" opacity="0.3"/>'}
  </g>
  <g>
    <path d="M128 388 q6 -26 40 -30 l18 -22 q6 -8 20 -8 h44 q14 0 22 10 l16 20 q34 4 40 30 Z" fill="${alt ? '#ff5d8f' : '#ffd60a'}"/>
    <path d="M196 356 l14 -18 h36 l16 18 Z" fill="#bfe9ff"/>
    <path d="M224 338 v18" stroke="${alt ? '#ff5d8f' : '#ffd60a'}" stroke-width="6"/>
    <rect x="122" y="384" width="212" height="26" rx="12" fill="${alt ? '#e84a7d' : '#f4b400'}"/>
    <circle cx="168" cy="412" r="17" fill="#141a38"/><circle cx="168" cy="412" r="8" fill="#aab3d6"/>
    <circle cx="288" cy="412" r="17" fill="#141a38"/><circle cx="288" cy="412" r="8" fill="#aab3d6"/>
    <rect x="206" y="318" width="44" height="15" rx="5" fill="#fff3d6"/>
    <circle cx="228" cy="325" r="4.5" fill="#e63946"/>
    <circle cx="330" cy="394" r="6" fill="#fff7ae"/><circle cx="126" cy="394" r="5" fill="#ef476f"/>
  </g>
  <g>
    <rect x="350" y="300" width="7" height="66" rx="3" fill="#39406b"/>
    <path d="M354 302 q0 -22 24 -22" stroke="#39406b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="380" cy="282" r="10" fill="${alt ? '#4a5178' : '#ffe66d'}"/>
    ${alt ? '' : '<circle cx="380" cy="282" r="30" fill="#ffe66d" opacity="0.28"/><path d="M356 292 L404 292 L426 366 H334 Z" fill="#ffe66d" opacity="0.13"/>'}
  </g>
  <g><rect x="392" y="322" width="52" height="38" rx="5" fill="#141a38" stroke="#4cc9f0" stroke-width="3"/><path d="M402 350 v-12 M418 350 v-20 M434 350 v-8" stroke="#4cc9f0" stroke-width="5" stroke-linecap="round"/></g>`;
}
