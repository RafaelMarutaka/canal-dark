// Why a giant container ship is only as big as its port — silent preview, isometric infographic.
import { Iso, PAL, tri, hex, mix, clamp, lerp, seg, ss, eo, eio, back, TAU, C30, S30, pin, ring, cutLine, ICON, iconGrid, haloText, FONT } from './engine.js';
import { LINES, SUBS, DUR as DUR0 } from './schedule.js';
export const DUR = DUR0;
const S = .5;                                   // vertical units per metre (not to scale, and the film says so)
const LN = Object.fromEntries(LINES.map(l => [l.id, l]));
const at = (id, f = 0) => LN[id].t0 + f * (LN[id].t1 - LN[id].t0);
const ORANGE = tri('#D9733E'), DEEP = tri('#B4552B'), TEAL = tri('#2FA39A'), STEEL = tri('#7C8B99'), WHITE = tri('#F4EEE2', .05, .14);
const CARGO = [PAL.red, PAL.mustard, tri('#4E7FA6'), PAL.green, tri('#B5532E')];
const INK = PAL.ink;
let TXT = [];
const reg = (id, text, x0, y0, x1, y1) => TXT.push({ id, text, x0, y0, x1, y1 });
export function texts() { return TXT; }
const mixK = (a, b, f) => Math.exp(lerp(Math.log(a), Math.log(b), f));

// ---------------- 2D furniture ----------------
function ground(g) {
  g.fillStyle = PAL.bg; g.fillRect(0, 0, 1920, 1080);
  g.fillStyle = 'rgba(46,37,34,.10)';
  for (let y = 0; y < 1080; y += 48) for (let x = (y / 48 % 2) * 40; x < 1920; x += 80) { g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill(); }
}
function wrap(g, text, maxW) {
  const words = text.split(' '), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur); return lines;
}
function subtitle(g, s, t) {
  const a = eo(seg(t, s.t0, s.t0 + .25)) * (1 - ss(seg(t, s.end - .2, s.end)));
  if (a <= 0) return;
  g.save(); g.font = `500 40px ${FONT}`;
  const lines = wrap(g, s.text, 1420), lh = 52, w = Math.max(...lines.map(l => g.measureText(l).width)) + 110, h = lines.length * lh + 36;
  const x = 960 - w / 2, y = 1040 - h - 20 + (1 - a) * 18;
  g.globalAlpha = a; g.beginPath(); g.roundRect(x, y, w, h, 16); g.fillStyle = 'rgba(251,244,230,.97)'; g.fill();
  g.strokeStyle = INK; g.lineWidth = 3; g.setLineDash([w * 2]); g.lineDashOffset = -w * 2 * (1 - eo(seg(t, s.t0, s.t0 + .35))); g.stroke(); g.setLineDash([]);
  // iso cube chip
  const cx = x + 40, cy = y + h / 2; g.beginPath(); g.moveTo(cx, cy - 15); g.lineTo(cx + 13, cy - 8); g.lineTo(cx, cy - 1); g.lineTo(cx - 13, cy - 8); g.closePath(); g.fillStyle = ORANGE[0]; g.fill();
  g.beginPath(); g.moveTo(cx - 13, cy - 8); g.lineTo(cx, cy - 1); g.lineTo(cx, cy + 15); g.lineTo(cx - 13, cy + 8); g.closePath(); g.fillStyle = ORANGE[1]; g.fill();
  g.beginPath(); g.moveTo(cx + 13, cy - 8); g.lineTo(cx, cy - 1); g.lineTo(cx, cy + 15); g.lineTo(cx + 13, cy + 8); g.closePath(); g.fillStyle = ORANGE[2]; g.fill();
  g.fillStyle = INK; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, x + 76, y + 18 + lh / 2 + i * lh));
  g.restore();
}
function bigText(g, id, s, x, y, o = {}) {   // left-aligned statement that wipes on, left to right
  const a = o.a ?? 1; if (a <= 0) return;
  g.save(); g.font = o.font || `600 ${o.size || 62}px ${FONT}`; g.letterSpacing = (o.track ?? 4) + 'px';
  const w = g.measureText(s).width; g.beginPath(); g.rect(x - 10, y - (o.size || 62), (w + 20) * ss(a), (o.size || 62) * 1.5); g.clip();
  haloText(g, s, x, y, { font: g.font, track: o.track ?? 4, color: o.color || INK, hw: 10 }); g.restore();
  reg(id, s, x, y - (o.size || 62), x + w, y + 20);
}
function coin(g, x, y, s, lit = 1) { g.save(); g.translate(x, y); g.beginPath(); g.arc(0, 0, s * .4, 0, TAU); g.fillStyle = lit ? '#E9BE5C' : '#DCD0BA'; g.fill(); g.beginPath(); g.arc(s * .05, s * .06, s * .4, -.3, 2.6); g.strokeStyle = lit ? '#B0832A' : '#C9BCA2'; g.lineWidth = s * .12; g.stroke(); g.beginPath(); g.arc(0, 0, s * .22, 0, TAU); g.strokeStyle = lit ? '#B0832A' : '#C9BCA2'; g.lineWidth = s * .06; g.stroke(); g.restore(); }
function week(g, x, y, s, lit = 1) { g.save(); g.translate(x, y); const w = s * .6; g.fillStyle = lit ? '#FBF4E6' : '#EDE3CF'; g.strokeStyle = lit ? INK : '#C9BCA2'; g.lineWidth = 2; g.beginPath(); g.roundRect(-w / 2, -w / 2, w, w, 5); g.fill(); g.stroke(); g.fillStyle = lit ? '#CF5140' : '#D8CCB6'; g.fillRect(-w / 2, -w / 2, w, w * .26); g.fillStyle = lit ? INK : '#C9BCA2'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { g.beginPath(); g.arc(-w * .24 + i * w * .24, w * .06 + j * w * .22, 2.4, 0, TAU); g.fill(); } g.restore(); }
function boxIcon(g, x, y, s, lit = 1) { ICON.box(g, x, y, s, PAL.red, lit); }

// ---------------- 3D pieces ----------------
const ZB = 12;                                  // bottom of the board (units below the water line)
function waterBoard(iso, o) {                   // seabed + water columns; face at y1 is the cut plane
  const { x0, x1, y0, y1, depth, tide = 0, step = 2, dug = () => 0, layer = 1 } = o;
  for (let x = x0; x < x1 - 1e-6; x += step) {
    const m = depth(x + step / 2), dz = m * S, d = dug(x + step / 2);
    const soilTop = -dz - (d > 0 ? .3 : 0);
    iso.box(x, y0, -ZB, step, y1 - y0, soilTop + ZB, PAL.soil, { layer, cull: false });
    if (d > 0) { const k0 = iso.keep; iso.keep = true; iso.box(x, y0, -dz - .3, step, y1 - y0, .3, TEAL, { layer, cull: false }); iso.keep = k0; }
    iso.box(x, y0, -dz, step, y1 - y0, dz + tide, PAL.blue, { layer, cull: false });
  }
}
function quay(iso, x0, x1, y0, y1, keep = false) {
  const k0 = iso.keep; iso.keep = keep;
  iso.box(x0, y0, -ZB, x1 - x0, y1 - y0, ZB + 1.2, PAL.stone, { layer: 1, cull: false });
  for (let x = x0 + 3; x < x1 - 1; x += 7) iso.cyl(x, y1 - .8, 1.2, .35, .7, STEEL, { layer: 2 });   // bollards
  iso.keep = k0;
}
function shipHalf(iso, o) {                     // half a container ship, cut along its centre line (face at y0)
  const { x, len, half = 5, y0 = 12, draft, free = 4.2, tide = 0, cols = 11, tiers = [4, 5, 3, 5, 4, 5, 5, 3, 4, 5, 4], load = 1, keep = true } = o;
  const k0 = iso.keep; iso.keep = keep;
  const bot = tide - draft * S, H = draft * S + free, bow = Math.min(9, len * .2);
  const foot = [[x, y0 - half], [x + len - bow, y0 - half], [x + len, y0], [x, y0]];
  iso.prism(foot, bot, draft * S, DEEP, { layer: 2, cull: false });
  iso.prism(foot, tide, free, ORANGE, { layer: 2, cull: false });
  const cw = len * .56 / cols;
  for (let i = 0; i < cols; i++) {
    const nT = Math.floor(tiers[i % tiers.length] * load + (load > 0 ? .0001 : 0));
    for (let k = 0; k < nT; k++) iso.box(x + len * .27 + i * cw + .06, y0 - half + .25, tide + free + k * 1.05, cw - .12, half - .25, 1.0, CARGO[(i * 2 + k) % CARGO.length], { layer: 2, cull: false });
  }
  iso.box(x + len * .04, y0 - half + .3, tide + free, len * .14, half - .3, 7.5, WHITE, { layer: 2, cull: false });
  iso.box(x + len * .06, y0 - half + .3, tide + free + 7.5, len * .1, half - .3, 1.4, WHITE, { layer: 2, cull: false });
  iso.cyl(x + len * .12, y0 - half * .55, tide + free + 8.9, .9, 1.7, ORANGE, { layer: 2 });
  iso.keep = k0;
}
function craneSide(iso, o) {                    // a quay crane that reaches over the water (+y)
  const { x, reach = 10, keep = false, h = 11, zq = 1.2 } = o;
  const k0 = iso.keep; iso.keep = keep;
  iso.box(x, .8, zq, .9, .9, h, STEEL, { layer: 3, cull: false }); iso.box(x, 4.4, zq, .9, .9, h, STEEL, { layer: 3, cull: false });
  iso.box(x - .1, .7, zq + h, 1.1, reach, .8, tri('#9AA6B2'), { layer: 3, cull: false });
  iso.box(x + .15, 1.8 + reach * .6, zq + h - 1.6, .5, .5, 1.6, STEEL, { layer: 3, cull: false });
  iso.keep = k0;
}
function ruler(iso, x, y, tide, maxM, a = 1, marks = []) {   // depth ruler on the cut plane, drawn in screen space
  if (a <= 0) return; const g = iso.g; g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 2;
  const p0 = iso.P(x, y, tide), p1 = iso.P(x, y, tide - maxM * S);
  g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke();
  for (let m = 0; m <= maxM; m += 2) { const p = iso.P(x, y, tide - m * S); g.beginPath(); g.moveTo(p[0] - 9, p[1]); g.lineTo(p[0] + 9, p[1]); g.stroke(); if (m % 4 === 0) haloText(g, String(m), p[0] - 18, p[1] + 8, { font: `500 22px ${FONT}`, align: 'right', hw: 6 }); }
  haloText(g, 'm', p0[0] - 18, p0[1] - 14, { font: `500 20px ${FONT}`, align: 'right', hw: 6 });
  g.restore();
}
function marker(iso, x, y, tide, m, label, color, a = 1, side = 1) {   // arrow on the ruler at depth m
  if (a <= 0) return; const g = iso.g, p = iso.P(x, y, tide - m * S); g.save(); g.globalAlpha = a;
  g.beginPath(); g.moveTo(p[0] + 4 * side, p[1]); g.lineTo(p[0] + 26 * side, p[1] - 11); g.lineTo(p[0] + 26 * side, p[1] + 11); g.closePath(); g.fillStyle = color; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
  if (label) haloText(g, label, p[0] + 34 * side, p[1] + 9, { font: `600 26px ${FONT}`, align: side > 0 ? 'left' : 'right', track: 1 });
  g.restore();
}

// ---------------- camera ----------------
function cam(iso, a, b, f) { iso.cam = { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f), k: mixK(a.k, b.k, f) }; }
const WIDE = { x: 27, y: 9, z: -3, k: 15.5 };

// ---------------- scenes ----------------
const PORT = { x0: 0, x1: 54, qy: 6, y1: 12 };
function portScene(g, t, o) {
  const iso = new Iso(g, 1920, 1080); iso.cam = o.cam; iso.desat = o.desat || 0;
  const depth = o.depth || (() => 18);
  iso.keep = !!o.keepPort;
  waterBoard(iso, { x0: PORT.x0, x1: PORT.x1, y0: PORT.qy, y1: PORT.y1, depth, tide: o.tide || 0, dug: o.dug });
  quay(iso, PORT.x0, PORT.x1, 0, PORT.qy, !!o.keepPort);
  if (o.cranes) for (const c of o.cranes) craneSide(iso, { ...c, keep: !!o.keepPort });
  iso.keep = true;
  for (const s of o.ships || []) shipHalf(iso, { y0: PORT.y1, tide: o.tide || 0, ...s, keep: o.keepShip ?? true });
  iso.flush();
  return iso;
}
const berth18 = () => 18;

function sceneHook(g, t) {
  const A1 = at('L01'), A2 = at('L02'), A3 = at('L03'), A4 = at('L04'), B0 = at('L05');
  const f = eio(seg(t, 0, A2 + 1)), pull = eio(seg(t, A4 + 5, B0 - 1));
  const camA = cam0(WIDE, { x: 30, y: 12, z: -4.2, k: 20 }, f), c = cam0(camA, WIDE, pull);
  const phase = t < at('L04', .28) ? 0 : t < at('L04', .55) ? 1 : 2;
  const desat = t < at('L04') ? 0 : ss(seg(t, at('L04', .08), at('L04', .24))) * (phase === 2 ? 1 : .88);
  const arrive = eo(seg(t, 2.2, A1 + 5));
  if (t < 2.2) { bigText(g, 'title', 'WHY A GIANT SHIP IS ONLY', 90, 480, { a: eo(seg(t, .2, 1.3)), size: 70 }); bigText(g, 'title2', 'AS BIG AS ITS PORT', 90, 570, { a: eo(seg(t, .6, 1.7)), size: 70, color: '#D9733E' }); return; }
  g.globalAlpha = eo(seg(t, 2.2, 3.2));
  const iso = portScene(g, t, { cam: c, depth: berth18, desat, keepPort: phase === 2, keepShip: phase < 2, cranes: [{ x: 21, reach: 11 }, { x: 33, reach: 11 }],
    ships: [{ x: lerp(-36, 11, arrive), len: 34, draft: t < A2 ? 16.8 : lerp(16.8, 17.0, eo(seg(t, A2 + .8, A2 + 4.5))) }] });
  // ruler + markers
  const ra = eo(seg(t, A1 + 2.5, A1 + 5));
  ruler(iso, 49, PORT.y1, 0, 18, ra);
  const dr = t < A2 ? 16.8 : lerp(16.8, 17.0, eo(seg(t, A2 + .8, A2 + 4.5)));
  marker(iso, 49, PORT.y1, 0, dr, `${dr.toFixed(1)} m`, '#D9733E', eo(seg(t, A1 + 3.5, A1 + 5.5)));
  marker(iso, 49, PORT.y1, 0, 18.9, 'BERTH 18 m', '#2FA39A', eo(seg(t, A3 - 1, A3 + 1)) * (1 - ss(seg(t, A4 - .3, A4 + .3))));
  // pins
  const pa = (a, b) => eo(seg(t, a, b));
  const sP = iso.P(30, 12, 6);
  pin(iso, 28, PORT.y1, 6.2, { title: 'MUMBAI MAERSK · 20,568 TEU', num: 'FELIXSTOWE, UK', ns: 34, dir: 1, up: 150, len: 70, a: pa(A1 + 2, A1 + 5) * (1 - ss(seg(t, A2 - 1, A2))) });
  reg('pin1', 'MUMBAI MAERSK · 20,568 TEU', 0, 0, 0, 0);
  pin(iso, 44, PORT.y1, 3.0, { title: 'DEEPEST EVER IN THIS PORT', num: 'NOV 2023', ns: 34, dir: 1, up: 170, len: 60, a: pa(A3 + .6, A3 + 3) * (1 - ss(seg(t, A4 - .2, A4 + .4))) });
  g.globalAlpha = 1;
  // title card
  if (false) { const a = 1 - ss(seg(t, A1 - .4, A1 + 1.2)); g.save(); g.globalAlpha = a; bigText(g, 'title', 'WHY A GIANT SHIP IS ONLY', 90, 330, { a: eo(seg(t, .2, 1.6)), size: 66 }); bigText(g, 'title2', 'AS BIG AS ITS PORT', 90, 410, { a: eo(seg(t, .7, 2.0)), size: 66, color: '#D9733E' }); g.restore(); }
  // the question
  if (t >= A4 - .2) {
    const a = eo(seg(t, A4 + 3.2, A4 + 4.6)) * (1 - ss(seg(t, B0 - 1.6, B0 - .8)));
    bigText(g, 'q', 'WHO DECIDES HOW BIG IS TOO BIG?', 90, 150, { a: eo(seg(t, A4 + 3.2, A4 + 5.2)) * (t < B0 - 1.2 ? 1 : 1 - ss(seg(t, B0 - 1.2, B0 - .6))), size: 54 });
  }
}
function cam0(a, b, f) { return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), z: lerp(a.z, b.z, f), k: mixK(a.k, b.k, f) }; }


function dim(iso, x, y, z0, z1, label, a = 1, o = {}) {   // vertical dimension line on the cut plane
  if (a <= 0) return; const g = iso.g, p0 = iso.P(x, y, z0), p1 = iso.P(x, y, lerp(z0, z1, eo(a)));
  g.save(); g.strokeStyle = o.color || INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke();
  for (const p of [p0, p1]) { g.beginPath(); g.moveTo(p[0] - 11, p[1]); g.lineTo(p[0] + 11, p[1]); g.stroke(); }
  if (label && a > .5) haloText(g, label, p1[0] + (o.dx ?? 20), (p0[1] + p1[1]) / 2 + 8, { font: `600 ${o.size || 28}px ${FONT}`, track: 1, align: o.align || 'left', color: o.color || INK });
  g.restore();
}
const pa = (t, a, b) => eo(seg(t, a, b));
function waterline(iso, x0, x1, y, z) { const g = iso.g, p = iso.P(x0, y, z), q = iso.P(x1, y, z); g.save(); g.setLineDash([12, 8]); g.strokeStyle = 'rgba(46,37,34,.55)'; g.lineWidth = 2; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); g.restore(); }

function sceneDepth(g, t) {
  const B0 = at('L05'), B1 = at('L06'), B2 = at('L07'), B3 = at('L08'), B4 = at('L09'), E = at('L10');
  const Y1 = PORT.y1, c = cam0(WIDE, { x: 27, y: 10, z: -3.5, k: 17 }, ss(seg(t, B0 - 1, B0 + 2)));
  let o = { cam: c, depth: berth18, ships: [], tide: 0 };
  let ov = () => { };
  if (t < B1) {                                                           // L05: more cargo, deeper draft
    const f = eio(seg(t, B0 + 1.5, B1 - 2.5)), draft = lerp(6.5, 13, f);
    o.ships = [{ x: 11, len: 34, draft, load: lerp(.2, 1, f) }];
    ov = iso => { ruler(iso, 49, Y1, 0, 18, pa(t, B0 + .5, B0 + 2)); dim(iso, 9, Y1, 0, -draft * S, `DRAFT ${draft.toFixed(1)} m`, pa(t, B0 + 1.2, B0 + 3), { dx: -250, align: 'left', size: 30 }); waterline(iso, 3, 51, Y1, 0); pin(iso, 40, Y1, 4.8, { title: 'MORE CARGO, DEEPER HULL', dir: 1, up: 150, len: 60, a: pa(t, B0 + 4, B0 + 6.5) }); };
  } else if (t < B2) {                                                    // L06: small ship vs big ship
    const a = pa(t, B1, B1 + 1.2);
    o.ships = [{ x: 3, len: 14, draft: 8.3, cols: 5, tiers: [3, 4, 4, 3, 4] }, { x: 21, len: 32, draft: 16, load: 1 }];
    ov = iso => { ruler(iso, 53, Y1, 0, 18, 1); waterline(iso, 1, 52, Y1, 0);
      dim(iso, 18, Y1, 0, -8.3 * S, '≈ 8 m', pa(t, B1 + 1.5, B1 + 3), { dx: -150, align: 'left' });
      dim(iso, 18.5, Y1, 0, -16 * S, 'UP TO 16 m', pa(t, B1 + 4.5, B1 + 6.5), { dx: -300, align: 'left' });
      pin(iso, 10, Y1, 3, { title: '1,000 CONTAINERS', dir: -1, up: 190, len: 40, a: pa(t, B1 + 1, B1 + 3) });
      pin(iso, 36, Y1, 6.5, { title: 'ABOVE 14,000 CONTAINERS', dir: 1, up: 150, len: 50, a: pa(t, B1 + 4.2, B1 + 6.5) }); };
  } else if (t < B3) {                                                    // L07: the channel must be deeper
    const mv = eio(seg(t, B2 + 3.5, B2 + 8)), sq = .6 * eo(seg(t, B2 + 4.5, B2 + 7));
    o.depth = () => 17;
    o.ships = [{ x: lerp(11, 15, mv), len: 34, draft: 16 + sq }];
    ov = iso => { ruler(iso, 49, Y1, 0, 18, 1); waterline(iso, 3, 51, Y1, 0);
      marker(iso, 49, Y1, 0, 16 + sq, `${(16 + sq).toFixed(1)} m`, '#D9733E', pa(t, B2 + .5, B2 + 2));
      marker(iso, 49, Y1, 0, 17, 'CHANNEL FLOOR', '#8A5B3A', pa(t, B2 + 1.2, B2 + 3), 1);
      pin(iso, 40, Y1, 4.8, { title: 'A MOVING SHIP SINKS ABOUT 2 FT', num: '+ 0.6 m', ns: 40, dir: 1, up: 170, len: 60, a: pa(t, B2 + 6, B2 + 9) }); };
  } else if (t < B4) {                                                    // L08: Hamburg, tide
    const tide = 1.15 * eio(seg(t, B3 + 5.5, B3 + 9)), draft = 13.8 + 2.3 * eio(seg(t, B3 + 5.5, B3 + 9));
    o.tide = tide; o.depth = () => 18;
    o.ships = [{ x: 11, len: 34, draft, tide }];
    ov = iso => { ruler(iso, 49, Y1, 0, 18, 1); waterline(iso, 3, 51, Y1, tide);
      dim(iso, 9, Y1, tide, tide - draft * S, `${draft.toFixed(1)} m`, pa(t, B3 + 1.5, B3 + 3), { dx: -150, align: 'left', size: 34 });
      pin(iso, 40, Y1, 5.6 + tide, { title: 'HAMBURG · 350 m SHIP', num: t < B3 + 5.5 ? 'ANY HOUR' : 'INCOMING TIDE', ns: 40, dir: 1, up: 170, len: 60, a: pa(t, B3 + .5, B3 + 3) }); };
  } else {                                                                // L09: Felixstowe digs
    const p = eio(seg(t, B4 + 1, B4 + 7)), oldD = x => x < 22 ? 14.5 : 16, newD = x => x < 22 ? 16 : 18;
    o.depth = x => lerp(oldD(x), newD(x), p); o.dug = x => p > .02 ? p : 0;
    o.ships = [{ x: 23, len: 28, draft: 15, load: 1, cols: 9 }];
    ov = iso => { waterline(iso, 1, 52, Y1, 0);
      pin(iso, 8, Y1, -5, { title: 'APPROACH CHANNEL', num: '14.5 → 16', unit: 'm', ns: 38, dir: -1, up: 70, len: 40, a: pa(t, B4 + 2, B4 + 4.5) });
      pin(iso, 44, Y1, -8.2, { title: 'DEEPEST BERTHS', num: '16 → 18', unit: 'm', ns: 38, dir: 1, up: 150, len: 40, a: pa(t, B4 + 4, B4 + 6.5) });
      pin(iso, 36, Y1, 4.5, { title: 'COST, PER THE HARBOR AUTHORITY', num: '£130 M', ns: 44, dir: 1, up: 190, len: 40, a: pa(t, B4 + 8, B4 + 11), icons: (g, x, y) => iconGrid(g, x, y, 13, 13 * pa(t, B4 + 10, B4 + 12), 13, 34, coin) }); };
  }
  const iso = portScene(g, t, o); ov(iso);
  const fade = ss(seg(t, B0, B0 + 1)); if (fade < 1) { g.save(); g.globalAlpha = 1 - fade; g.restore(); }
}

// ---- scene C: cranes across the beam ----
const CR = { qx: 8, x1: 52, y0: 6, y1: 12, beamX0: 10.5, rows: 23, rw: 1.06 };
const rowX = i => CR.beamX0 + .6 + i * CR.rw;
function craneBeam(iso, reachX, h, keep, ghost) {
  const k0 = iso.keep; iso.keep = keep; const zq = 1.2, top = zq + h;
  iso.box(.8, 7.2, zq, .9, .9, h, STEEL, { layer: 3, cull: false }); iso.box(.8, 10.4, zq, .9, .9, h, STEEL, { layer: 3, cull: false });
  iso.box(.5, 7, top, Math.max(2, reachX - .5), 4.4, .8, tri('#9AA6B2'), { layer: 3, cull: false });
  iso.box(reachX - 1, 8.6, top - 1.4, .7, .7, 1.4, STEEL, { layer: 3, cull: false });
  iso.keep = k0;
}
function sceneCranes(g, t) {
  const C0 = at('L10'), C1 = at('L11'), C2 = at('L12'), C3 = at('L13'), C4 = at('L14'), END = at('L15');
  const c = cam0({ x: 27, y: 10, z: -3.5, k: 17 }, { x: 26, y: 10, z: 2.5, k: 18.5 }, ss(seg(t, C0, C0 + 3)));
  const iso = new Iso(g, 1920, 1080); iso.cam = c;
  const old = t >= C4, desat = old ? ss(seg(t, C4 + .3, C4 + 1.5)) * (1 - ss(seg(t, C4 + 6.4, C4 + 7.4))) * .92 : 0; iso.desat = desat;
  iso.keep = false; waterBoard(iso, { x0: CR.qx, x1: CR.x1, y0: CR.y0, y1: CR.y1, depth: berth18 });
  iso.keep = false; iso.box(0, CR.y0, -ZB, CR.qx, CR.y1 - CR.y0, ZB + 1.2, PAL.stone, { layer: 1, cull: false });
  // ship across the beam: hull section + rows
  const grow = t < C1 ? 0 : seg(t, C1 + .5, C1 + 5);   // rows pop in left to right
  const reachRowsOld = 16;
  let reachX = 5;
  if (t >= C2) reachX = lerp(5, rowX(22) + .6, eio(seg(t, C2 + 1, C2 + 6.5)));
  if (t >= C3) reachX = lerp(rowX(22) + .6, rowX(25) + .6, eio(seg(t, C3 + .4, C3 + 3.2)));
  let hCrane = 11;
  if (t >= C4) { const r1 = eio(seg(t, C4 + .5, C4 + 1.5)); const back0 = rowX(22) + .6; reachX = lerp(back0 + 3, rowX(reachRowsOld - 1) + .6, r1); reachX = t < C4 + .5 ? lerp(rowX(25) + .6, rowX(25) + .6, 1) : reachX; const up = eio(seg(t, C4 + 5.2, C4 + 8.5)); reachX = lerp(reachX, rowX(22) + .6, up); hCrane = lerp(11, 13.5, up); }
  iso.keep = !old || true;
  const k1 = iso.keep;
  iso.keep = !old;                                   // hull and water grey out with the old crane; reached rows keep colour
  const x0 = CR.beamX0, bw = CR.rows * CR.rw + 1.2;
  iso.prism([[x0, CR.y0], [x0 + bw, CR.y0], [x0 + bw, CR.y1], [x0, CR.y1]], -15 * S, 15 * S, DEEP, { layer: 2, cull: false });
  iso.prism([[x0, CR.y0], [x0 + bw, CR.y0], [x0 + bw, CR.y1], [x0, CR.y1]], 0, 4.2, ORANGE, { layer: 2, cull: false });
  for (let i = 0; i < CR.rows; i++) {
    const ap = seg(grow * CR.rows * 1.15 - i, 0, 1); if (grow < 1 && ap <= 0 && t < C1 + 5) continue; if (t < C1) continue;
    const reached = rowX(i) + .5 <= reachX + .2;
    iso.keep = old ? reached : true;
    const nT = 5 - (i % 3 === 0 ? 1 : 0);
    for (let k = 0; k < nT; k++) iso.box(rowX(i) - .46 + (1 - (grow >= 1 ? 1 : eo(ap))) * 0, CR.y0 + .35, 4.2 + k * 1.05 + (grow >= 1 ? 0 : (1 - eo(ap)) * 6), .96, CR.y1 - CR.y0 - .7, 1.0, CARGO[(i + k * 2) % CARGO.length], { layer: 2, cull: false });
  }
  iso.keep = !old;
  craneBeam(iso, reachX, hCrane, !old || true, false);
  iso.keep = false; iso.flush();
  const Y = CR.y1;
  // overlays
  if (t < C2) pin(iso, 3, 9.6, 1.2 + 11, { title: 'QUAY CRANE', dir: 1, up: 60, len: 70, a: pa(t, C0 + 1, C0 + 3) * (1 - ss(seg(t, C2 - .6, C2))) });
  { const a = pa(t, C1 + .3, C1 + 2.2) * (t < C3 ? 1 : 0); if (a > 0) { dim(iso, 0, 0, 0, 0, '', 0); const g2 = iso.g, p = iso.P(x0, Y, 17), q = iso.P(x0 + bw, Y, 17); g2.save(); g2.globalAlpha = a; g2.strokeStyle = INK; g2.lineWidth = 2.5; g2.beginPath(); g2.moveTo(p[0], p[1]); g2.lineTo(q[0], q[1]); g2.stroke(); for (const z of [p, q]) { g2.beginPath(); g2.moveTo(z[0], z[1] - 11); g2.lineTo(z[0], z[1] + 11); g2.stroke(); } haloText(g2, 'BEAM CLOSE TO 60 m', (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 22, { font: `600 28px ${FONT}`, align: 'center', track: 1.5 }); g2.restore(); reg('beam', 'BEAM CLOSE TO 60 m', 0, 0, 0, 0); } }
  const rowsShown = Math.min(CR.rows, Math.floor(clamp((reachX - CR.beamX0) / CR.rw, 0, 23) + .01));
  if (t >= C1 + 2 && t < C3) pin(iso, rowX(11), Y - .2, 4.2 + 5.5, { title: 'ROWS ACROSS THE DECK', num: t < C2 ? `${Math.min(23, Math.floor(23 * grow))}` : `${rowsShown}`, ns: 50, dir: 1, up: 330, len: 40, a: pa(t, C1 + 2, C1 + 4.5) * (1 - ss(seg(t, C3 - .6, C3))) });
  if (t >= C2 + 3 && t < C3) { pin(iso, 3, 7.6, 1.2 + 11.6, { title: 'BOOM · MORE THAN', num: '223 ft', ns: 46, dir: 1, up: 200, len: 60, a: pa(t, C2 + 3, C2 + 6) }); dim(iso, 0.4, 8.5, 1.2, 12.2 + 0, '294 ft TALL', pa(t, C2 + 6.5, C2 + 9), { dx: -300, align: 'left', size: 30 }); }
  if (t >= C3 && t < C4) pin(iso, rowX(25), 9, 14.0 + 1.2 - 1.3, { title: 'HAMBURG · CRANE REACH', num: '26 rows', ns: 48, dir: 1, up: 130, len: 40, a: pa(t, C3 + .5, C3 + 2.5) * (1 - ss(seg(t, C4 - .4, C4))) });
  if (t >= C4) {
    pin(iso, rowX(18), 9, 4.2 + 6, { title: 'OLDER CRANE: NOT ENOUGH REACH', dir: 1, up: 260, len: 60, a: pa(t, C4 + 1, C4 + 3) * (1 - ss(seg(t, C4 + 5, C4 + 6))) });
    pin(iso, 3, 7.6, 1.2 + 12, { title: 'RAISED & REINFORCED · OUT OF SERVICE', num: '4–7 weeks', ns: 46, dir: 1, up: 200, len: 60, a: pa(t, C4 + 5.2, C4 + 8), icons: (g2, x, y) => iconGrid(g2, x, y, 7, 4 + 3 * 0, 7, 44, week) });
  }
}

// ---- scene D: the whole port ----
function sceneSystem(g, t) {
  const D0 = at('L15'), D1 = at('L16'), E0 = at('L17');
  const iso = new Iso(g, 1920, 1080), z = 1.2;
  const pull = eio(seg(t, D0, D0 + 4)), c = cam0({ x: 26, y: 18, z: 0, k: 19 }, { x: 26, y: 18, z: 0, k: 13.5 }, pull);
  iso.cam = c;
  iso.box(0, 0, -2, 62, 40, 2 + z, PAL.cream, { layer: 0, cull: false });
  // water: channel + basin + berth bay (flat blue on the land, sunk look)
  iso.box(14, 18, z - .6, 42, 12, .6, PAL.blue, { layer: 1, cull: false });          // approach channel
  iso.box(14, 6, z - .6, 20, 24, .6, PAL.blue, { layer: 1, cull: false });           // berth bay
  const ringPts = []; for (let i = 0; i < 40; i++) ringPts.push([40 + Math.cos(i / 40 * TAU) * 11, 24 + Math.sin(i / 40 * TAU) * 11, z + .02]);
  iso.line3(ringPts.concat([ringPts[0]]), '#2E2522', 2.2, { dash: [10, 8], layer: 2 });
  // ship at the berth
  iso.prism([[17, 8], [17, 24], [20, 28], [24, 28], [28, 24], [28, 8]].map(p => [p[0] + 1.5, p[1]]), z - .3, 2.2, ORANGE, { layer: 2, cull: false });
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) iso.box(19 + j * 3.6 + .3, 9 + i * 2.2, z + 1.9, 3.1, 1.9, 1.0, CARGO[(i + j * 2) % CARGO.length], { layer: 2, cull: false });
  // cranes (gantry frames over the quay edge)
  for (const y of [9, 15, 21]) { iso.box(10, y, z, .8, .8, 6, STEEL, { layer: 3, cull: false }); iso.box(10, y + 2, z, .8, .8, 6, STEEL, { layer: 3, cull: false }); iso.box(9.8, y, z + 6, 8, 2.8, .8, tri('#9AA6B2'), { layer: 3, cull: false }); }
  // yard
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) iso.box(1.5 + j * 1.7, 4 + i * 4.8, z, 1.5, 4.3, 1.1 + ((i + j) % 3) * 1.05, CARGO[(i * 3 + j) % CARGO.length], { layer: 2, cull: false });
  iso.flush();
  const P = (a, b) => pa(t, a, b);
  pin(iso, 56, 24, z, { title: 'DEEP CHANNEL', dir: -1, up: 90, len: 60, a: P(D0 + 1.5, D0 + 3) });
  pin(iso, 24, 7, z + .2, { title: 'BERTHS', dir: 1, up: 110, len: 60, a: P(D0 + 3.5, D0 + 5) });
  pin(iso, 13.5, 16, z + 6.8, { title: 'CRANES', dir: -1, up: 90, len: 60, a: P(D0 + 5.5, D0 + 7) });
  pin(iso, 40, 24, z, { title: 'ROOM TO TURN THE SHIP', dir: 1, up: 120, len: 60, a: P(D0 + 7.5, D0 + 9) });
  pin(iso, 6, 28, z + 2, { title: 'YARD FOR 20,000 BOXES', dir: -1, up: 120, len: 60, a: P(D0 + 9.5, D0 + 11) });
  { const ca = P(D1 + .2, D1 + 1.2); if (ca > 0) { g.save(); g.globalAlpha = ca * .96; g.beginPath(); g.roundRect(60, 70, 1020, 190, 22); g.fillStyle = '#F6EBD6'; g.fill(); g.restore(); } }
  bigText(g, 'cap', 'DEPTH IS NOT CAPACITY', 100, 150, { a: P(D1 + .3, D1 + 2.8), size: 58 });
  bigText(g, 'cap2', 'IT DECIDES WHO GETS TO TRY', 100, 225, { a: P(D1 + 1.7, D1 + 4.5), size: 48, color: '#2FA39A' });
}

// ---- scene E: the bill, port by port (flat bars, same palette) ----
const WATER = '#4E8FC4', WDARK = '#2F6A9A', TEALH = '#2FA39A', ORH = '#D9733E', SAND = '#E6D9BF';
const T = (g, s, x, y, o = {}) => o.plain ? (g.save(), g.font = `${o.w || 600} ${o.size || 30}px ${FONT}`, g.letterSpacing = (o.track ?? 1) + 'px', g.textAlign = o.align || 'center', g.fillStyle = o.color || INK, g.fillText(s, x, y), g.restore()) : haloText(g, s, x, y, { font: `${o.w || 600} ${o.size || 30}px ${FONT}`, track: o.track ?? 1, align: o.align || 'center', color: o.color || INK });
function bar(g, x, w, base, ftTop, ft0, a, o = {}) {   // water column: from seabed up to the surface; depth is the height
  const K = 46;                                          // px per foot
  const h = (ft0 + (ftTop - ft0) * eo(a)) * K - 40 * K; // heights drawn from a 40 ft floor so differences read
  const hh = Math.max(h, 6);
  g.fillStyle = WATER; g.fillRect(x, base - hh, w, hh);
  if (ftTop > ft0) { g.fillStyle = TEALH; g.fillRect(x, base - hh, w, Math.min(hh, (ftTop - ft0) * K * eo(a))); }
  g.fillStyle = WDARK; g.fillRect(x + w - 14, base - hh, 14, hh);
  g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, base - hh, w, hh);
  return base - hh;
}
function sceneBill(g, t) {
  const L17 = at('L17'), L18 = at('L18'), L19 = at('L19'), L20 = at('L20'), L21 = at('L21');
  const base = 800, K = 46, ft = f => base - (f - 40) * K;
  const out = ss(seg(t, L20 - .5, L20 + .3));          // bars leave when the West Coast starts
  g.save(); g.globalAlpha = 1 - out;
  if (out < 1) {
    const aIn = eo(seg(t, L17 - .2, L17 + .8));
    g.globalAlpha = (1 - out) * aIn;
    // sea level + seabed
    g.fillStyle = SAND; g.fillRect(140, base, 1640, 40); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(140, base, 1640, 40);
    T(g, 'CHANNEL DEPTH AT LOW WATER, FEET (FLOOR OF DRAWING = 40 ft)', 960, 150, { size: 26, track: 3 });
    // 50 ft line
    const y50 = ft(50);
    g.save(); g.setLineDash([16, 12]); g.strokeStyle = '#B4552B'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(140, y50); g.lineTo(1780, y50); g.stroke(); g.restore();
    T(g, 'ABOUT 50 ft: WHAT SHIPS ABOVE 10,000 BOXES WANT', 1780, y50 - 14, { align: 'right', size: 24, track: 2, color: '#B4552B' });
    const W = 190;
    // Savannah
    const sa = seg(t, L17 + 6.2, L17 + 9.4);
    let top = bar(g, 200, W, base, 47, 42, sa);
    T(g, 'SAVANNAH', 200 + W / 2, base + 80, { size: 28, track: 2 });
    T(g, sa > .6 ? '47' : '42', 200 + W / 2, top - 18, { size: 44, w: 700 });
    if (t > L17 + 11) { for (let i = 0; i < 3; i++) coin(g, 1010 + i * 56, 196, 70, 1); T(g, '$703 M', 1215, 212, { size: 46, w: 700, align: 'left' }); T(g, 'Savannah deepening, cost in a 2017 report to Congress', 1000, 262, { size: 26, w: 500, align: 'left' }); }
    // New York, Charleston
    const ny = eo(seg(t, L18, L18 + .8)), ch = eo(seg(t, L18 + 2.8, L18 + 3.6));
    if (ny > 0) { g.save(); g.globalAlpha *= ny; top = bar(g, 480, W, base, 50, 50, 1); T(g, 'NEW YORK', 480 + W / 2, base + 80, { size: 28, track: 2 }); T(g, '50', 480 + W / 2, top - 18, { size: 44, w: 700 }); T(g, '2016', 480 + W / 2, top + 44, { size: 26, color: '#FBF4E6', plain: true }); g.restore(); }
    if (ch > 0) { g.save(); g.globalAlpha *= ch; top = bar(g, 760, W, base, 52, 52, 1); T(g, 'CHARLESTON', 760 + W / 2, base + 80, { size: 28, track: 2 }); T(g, '52', 760 + W / 2, top - 18, { size: 44, w: 700 }); T(g, '2022', 760 + W / 2, top + 44, { size: 26, color: '#FBF4E6', plain: true }); g.restore(); }
    // Gulf, Houston
    const gu = eo(seg(t, L19, L19 + .9)), ho = eo(seg(t, L19 + 6.5, L19 + 7.3));
    if (gu > 0) { g.save(); g.globalAlpha *= gu; top = bar(g, 1100, W, base, 44.5, 44.5, 1); T(g, 'GULF COAST', 1100 + W / 2, base + 80, { size: 28, track: 2 }); T(g, 'under 45', 1100 + W / 2, top - 18, { size: 40, w: 700 }); T(g, 'under 8,000 boxes', 1100 + W / 2, top + 48, { size: 20, w: 500, color: '#FBF4E6', plain: true }); g.restore(); }
    if (ho > 0) { g.save(); g.globalAlpha *= ho; top = bar(g, 1380, W, base, 46.5, 46.5, 1); T(g, 'HOUSTON', 1380 + W / 2, base + 80, { size: 28, track: 2 }); T(g, '46.5', 1380 + W / 2, top - 18, { size: 44, w: 700 }); T(g, 'as of 2025', 1380 + W / 2, top + 44, { size: 24, color: '#FBF4E6', plain: true }); g.restore(); }
    reg('bill-title', 'CHANNEL DEPTH AT LOW WATER, FEET', 140, 120, 1780, 160);
  }
  g.restore();
  // L20: west coast + Prince Rupert cards
  const wc = eo(seg(t, L20 + .2, L20 + 1.2)), pr = eo(seg(t, L20 + 7.2, L20 + 8.2));
  const card = (x, y, w, h, a, title, big, small, col) => {
    g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30);
    g.beginPath(); g.roundRect(x, y, w, h, 22); g.fillStyle = '#FBF4E6'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.fillStyle = col; g.fillRect(x + 30, y + 30, 14, h - 60);
    T(g, title, x + 70, y + 74, { align: 'left', size: 30, track: 3 }); T(g, big, x + 70, y + 170, { align: 'left', size: 76, w: 700 }); T(g, small, x + 70, y + 230, { align: 'left', size: 32, w: 500 });
    g.restore(); reg('c-' + title, title + ' ' + big + ' ' + small, x, y, x + w, y + h);
  };
  if (wc > 0) card(150, 280, 760, 290, wc, 'WEST COAST PORTS', '12,000+ boxes', 'most can take ships this size or bigger', TEALH);
  if (pr > 0) card(1010, 280, 760, 290, pr, 'PRINCE RUPERT, CANADA', 'the biggest ships', 'berth fits the biggest designs', ORH);
}

// ---- scene F: the map is drawn by ports ----
function sceneEnd(g, t) {
  const L21 = at('L21'), L22 = at('L22'), L23 = at('L23');
  const base = 760;
  // L21: five symbolic ports, three dig (teal grows) and two don't (stay shallow)
  const e1 = 1 - ss(seg(t, L22 - .6, L22));
  if (e1 > 0) {
    g.save(); g.globalAlpha = e1 * eo(seg(t, L21 - .2, L21 + .8));
    T(g, 'EACH COLUMN IS ONE PORT (ILLUSTRATION, NO REAL NUMBERS)', 960, 150, { size: 26, track: 3 });
    g.fillStyle = SAND; g.fillRect(200, base, 1520, 36); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(200, base, 1520, 36);
    const dig = [true, false, true, false, true];
    for (let i = 0; i < 5; i++) {
      const x = 260 + i * 290, w = 200, h0 = 230, k = dig[i] ? eo(seg(t, L21 + 6 + i * .5, L21 + 9 + i * .5)) : 0, h = h0 + 150 * k;
      g.fillStyle = WATER; g.fillRect(x, base - h, w, h);
      if (k > 0) { g.fillStyle = TEALH; g.fillRect(x, base - h, w, 150 * k); }
      g.fillStyle = WDARK; g.fillRect(x + w - 14, base - h, 14, h); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, base - h, w, h);
      if (dig[i]) { if (k > .9) coin(g, x + w / 2, base - h - 48, 80, 1); }
      else { const fa = eo(seg(t, L21 + 10.2, L21 + 11.4)); g.save(); g.globalAlpha = fa; T(g, 'COULDN’T', x + w / 2, base - h - 28, { size: 28, track: 2, color: '#7C8B99' }); g.restore(); }
    }
    g.restore();
    bigText(g, 'yes', 'WHICH PORTS SAID YES TO THE DIGGING', 150, 250, { a: eo(seg(t, L21 + 3.5, L21 + 7)) * e1, size: 54 });
  }
  // L22: Hamburg timeline
  const e2 = eo(seg(t, L22 - .2, L22 + .8)) * (1 - ss(seg(t, L23 - .6, L23)));
  if (e2 > 0) {
    g.save(); g.globalAlpha = e2;
    const x0 = 300, x1 = 1620, y = 520, f = eo(seg(t, L22 + 3.2, L22 + 6.4));
    g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
    g.strokeStyle = TEALH; g.lineWidth = 16; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (x1 - x0) * f, y); g.stroke();
    const node = (x, lab, sub, a) => { g.save(); g.globalAlpha *= a; g.beginPath(); g.arc(x, y, 26, 0, TAU); g.fillStyle = '#FBF4E6'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); T(g, lab, x, y - 70, { size: 54, w: 700 }); T(g, sub, x, y + 90, { size: 28, track: 2 }); g.restore(); };
    node(x0, 'JULY 2019', 'FAIRWAY WORK STARTS', eo(seg(t, L22 + .6, L22 + 1.6)));
    node(x1, 'JANUARY 2022', 'LAST STAGE CLEARED', eo(seg(t, L22 + 6, L22 + 7)));
    T(g, 'HAMBURG', 960, 300, { size: 40, track: 6 });
    bigText(g, 'years', 'A DECISION MADE YEARS BEFORE THE SHIP SHOWS UP', 220, 800, { a: eo(seg(t, L22 + 8.2, L22 + 11)), size: 46 });
    g.restore();
  }
  // L23: ship vs port, closing lockup
  const e3 = eo(seg(t, L23 - .2, L23 + .9));
  if (e3 > 0) {
    g.save(); g.globalAlpha = e3;
    const y = 640; // simple ship above, port below
    g.fillStyle = WATER; g.fillRect(260, y, 1400, 120); g.fillStyle = WDARK; g.fillRect(260, y + 120, 1400, 30);
    g.beginPath(); g.moveTo(520, y - 80); g.lineTo(1400, y - 80); g.lineTo(1330, y + 60); g.lineTo(590, y + 60); g.closePath(); g.fillStyle = ORH; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.fillStyle = 'rgba(78,143,196,.62)'; g.fillRect(262, y + 2, 1396, 118); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(260, y, 1400, 150);
    for (let i = 0; i < 9; i++) { g.fillStyle = CARGO[i % CARGO.length][0]; g.fillRect(620 + i * 70, y - 130, 62, 50); g.strokeRect(620 + i * 70, y - 130, 62, 50); }
    T(g, 'THE SHIP: WHAT EVERYONE PHOTOGRAPHS', 960, 250, { size: 40, track: 3 });
    g.restore();
    const pa2 = eo(seg(t, L23 + 3.1, L23 + 4.4));
    if (pa2 > 0) { g.save(); g.globalAlpha = pa2; T(g, 'THE PORT: WHAT DECIDES', 960, 345, { size: 56, w: 700, track: 4, color: '#1F7F78' }); g.restore(); }
    const sa = eo(seg(t, L23 + 4.6, L23 + 5.8));
    if (sa > 0) { g.save(); g.globalAlpha = sa * .9; T(g, 'STEEL ARTERIES', 960, 940, { size: 30, track: 12, w: 600 }); g.restore(); }
  }
}


// ---------------- real footage cutaways (Mixkit free license; see fontes.md) ----------------
// Cada janela cobre a tela cheia com trechos curtos de imagem real; os gráficos continuam rodando por baixo.
const FPS_M = 24;
const CUT = [
  { a: 0, b: 12.0, segs: [['35866', 2], ['35347', 8], ['35869', 10]], title: true },
  { a: 19.6, b: 29.8, segs: [['4012', 4], ['4011', 6]] },
  { a: 43.1, b: 53.6, segs: [['27950', 1], ['35347', 20], ['36309', 0]] },
  { a: 78.4, b: 88.8, segs: [['30117', 0], ['31027', 0]] },
  { a: 104.8, b: 113.6, segs: [['4450', 3], ['31094', 0]] },
  { a: 131.0, b: 139.4, segs: [['30467', 2], ['11431', 0]] },
  { a: 142.3, b: 146.2, segs: [['36309', 3]] },
  { a: 159.3, b: 166.0, segs: [['20179', 0], ['31024', 0]] },
  { a: 207.7, b: 214.8, segs: [['46500', 0]] },
  { a: 220.6, b: 227.2, segs: [['30125', 0], ['31011', 0]] },
  { a: 234.3, b: 246.0, segs: [['30955', 0], ['36341', 0]] },
  { a: 261.9, b: 266.0, segs: [['35866', 22]] },
];
function cutAt(t) { return CUT.find(c => t >= c.a - .01 && t < c.b + .01); }
function cutFrame(c, t) {
  const n = c.segs.length, L = (c.b - c.a) / n, i = Math.max(0, Math.min(n - 1, Math.floor((t - c.a) / L)));
  const [id, ss] = c.segs[i], local = Math.max(0, t - c.a - i * L);
  return { id, i, local, L, url: `.cache/${id}_${String(Math.max(1, Math.round((ss + local) * FPS_M) + 1)).padStart(4, '0')}.jpg` };
}
export function needed(t) { const c = cutAt(t); return c ? [cutFrame(c, t).url] : []; }
function footage(g, t) {
  const c = cutAt(t); if (!c) return false;
  const fr = cutFrame(c, t), img = window.IMG?.(fr.url); if (!img) return false;
  const edge = Math.min(seg(t, c.a, c.a + .35), 1 - seg(t, c.b - .35, c.b));   // fade at window edges
  const k = 1 + .06 * (fr.local / fr.L);                                          // slow push-in
  g.save(); g.globalAlpha = clamp(edge, 0, 1);
  g.filter = 'saturate(.88) contrast(1.04)';
  g.translate(960, 540); g.scale(k, k); g.drawImage(img, -960, -540, 1920, 1080); g.filter = 'none';
  g.setTransform(2 / 3, 0, 0, 2 / 3, 0, 0);
  const vg = g.createLinearGradient(0, 700, 0, 1080); vg.addColorStop(0, 'rgba(20,16,14,0)'); vg.addColorStop(1, 'rgba(20,16,14,.55)');
  g.fillStyle = vg; g.fillRect(0, 700, 1920, 380);
  // map-label chip, same family as the subtitle card
  g.font = `600 22px ${FONT}`; g.letterSpacing = '3px'; const w = g.measureText('ILLUSTRATIVE FOOTAGE').width + 44;
  g.beginPath(); g.roundRect(48, 44, w, 46, 10); g.fillStyle = 'rgba(251,244,230,.95)'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke();
  g.fillStyle = INK; g.textBaseline = 'middle'; g.fillText('ILLUSTRATIVE FOOTAGE', 70, 68);
  if (c.title) {
    const a = eo(seg(t, .3, 1.2)) * (1 - ss(seg(t, 2.0, 2.6)));
    if (a > 0) {
      g.globalAlpha = a * clamp(edge, 0, 1); g.fillStyle = 'rgba(20,16,14,.35)'; g.fillRect(0, 0, 1920, 1080);
      g.font = `600 78px ${FONT}`; g.letterSpacing = '5px'; g.fillStyle = '#FBF4E6'; g.textBaseline = 'alphabetic';
      g.fillText('WHY A GIANT SHIP IS ONLY', 90, 480); g.fillStyle = '#F2A06B'; g.fillText('AS BIG AS ITS PORT', 90, 575);
    }
  }
  g.restore(); return true;
}

export function render(g, t, Q) {
  TXT = []; ground(g);
  const sc = LN;
  if (t < at('L05')) sceneHook(g, t);
  else if (t < at('L10')) sceneDepth(g, t);
  else if (t < at('L15')) sceneCranes(g, t);
  else if (t < at('L17')) sceneSystem(g, t);
  else if (t < at('L21')) sceneBill(g, t);
  else sceneEnd(g, t);
  if (!Q.has('nofoot')) footage(g, t);
  if (!Q.has('nosub')) { const s = SUBS.find(s => t >= s.t0 && t < s.end); if (s) subtitle(g, s, t); }
}
