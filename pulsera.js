// Dibuja una pulsera tejida en SVG con 1 o 2 colores.
window.pulseraSVG = function (c1, c2, opts) {
  opts = opts || {};
  c2 = c2 || c1;
  const fina = opts.fina; // 1 mm
  const N = fina ? 56 : 42;
  const cx = 100, cy = 64, rx = 76, ry = 32;
  const bw = fina ? 4.2 : 6.2, bh = fina ? 2.6 : 4;
  const back = [], front = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    for (let row = 0; row < 2; row++) {
      const off = row === 0 ? -bh * 0.85 : bh * 0.85;
      const x = cx + rx * Math.cos(t);
      const y = cy + ry * Math.sin(t) + off;
      const ang = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
      const color = Math.floor((i + row) / 2) % 2 === 0 ? c1 : c2;
      const el = `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${bw}" ry="${bh}" transform="rotate(${(ang + (row ? 40 : -40)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${color}" stroke="rgba(0,0,0,.35)" stroke-width=".7"/>`;
      (Math.sin(t) < 0 ? back : front).push(el);
    }
  }
  return `<svg viewBox="0 0 200 124" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="100" cy="112" rx="70" ry="6" fill="rgba(0,0,0,.08)"/>
    <g style="filter:brightness(.78)">${back.join("")}</g>
    <path d="M100 32 q-6 -16 -2 -26 M100 32 q6 -14 10 -24" stroke="${c1}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="31" r="3.6" fill="${c2}" stroke="rgba(0,0,0,.35)" stroke-width=".7"/>
    <g>${front.join("")}</g>
  </svg>`;
};
