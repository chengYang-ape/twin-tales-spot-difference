// SVG overlays drawn above each picture: found rings, hint pulses,
// wrong-click crosses and the keyboard cursor.
function svgEl(overlay, tag, attrs) {
  const el = document.createElementNS(overlay.namespaceURI, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}

export function drawFoundMarker(overlay, diff) {
  const group = svgEl(overlay, 'g', { class: 'found-marker' });
  group.append(
    svgEl(overlay, 'circle', { cx: diff.x, cy: diff.y, r: 30, class: 'found-ring' }),
    svgEl(overlay, 'circle', { cx: diff.x + 21, cy: diff.y - 21, r: 11, class: 'found-badge' }),
  );
  const tick = svgEl(overlay, 'path', {
    d: `M ${diff.x + 15.5} ${diff.y - 21} l 4 4 l 7 -8`,
    class: 'found-tick',
  });
  group.append(tick);
  overlay.append(group);
}

export function drawHintPulse(overlay, diff) {
  const ring = svgEl(overlay, 'circle', { cx: diff.x, cy: diff.y, r: 26, class: 'hint-pulse' });
  overlay.append(ring);
  setTimeout(() => ring.remove(), 2400);
}

export function drawWrongMark(overlay, x, y) {
  const group = svgEl(overlay, 'g', { class: 'wrong-mark' });
  group.append(
    svgEl(overlay, 'path', { d: `M ${x - 11} ${y - 11} L ${x + 11} ${y + 11}` }),
    svgEl(overlay, 'path', { d: `M ${x + 11} ${y - 11} L ${x - 11} ${y + 11}` }),
  );
  overlay.append(group);
  setTimeout(() => group.remove(), 650);
}

export function drawKeyboardCursor(overlay, x, y) {
  overlay.querySelector('.kb-cursor')?.remove();
  const group = svgEl(overlay, 'g', { class: 'kb-cursor' });
  group.append(
    svgEl(overlay, 'circle', { cx: x, cy: y, r: 20 }),
    svgEl(overlay, 'path', { d: `M ${x - 28} ${y} h 14 M ${x + 14} ${y} h 14 M ${x} ${y - 28} v 14 M ${x} ${y + 14} v 14` }),
  );
  overlay.append(group);
}

export function clearKeyboardCursor(overlay) {
  overlay.querySelector('.kb-cursor')?.remove();
}
