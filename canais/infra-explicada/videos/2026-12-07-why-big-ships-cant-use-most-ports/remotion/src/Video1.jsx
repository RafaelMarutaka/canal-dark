import React from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, spring, Easing } from 'remotion';
import { WINDOWS, CHAPTERS, CALLOUTS, INK, CREAM, ORANGE, TEAL } from './data.js';
import { SUBS } from './schedule.js';

const FPS = 24, W = 1280, H = 720;
const F = (s) => Math.round(s * FPS);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const font = { fontFamily: 'Jost, sans-serif' };

// ---------- janelas de imagem real ----------
const inWindow = (t) => WINDOWS.some((w) => t >= w.a - 0.05 && t < w.b + 0.05);

function Shot({ clip, ss, dur, idx }) {
  const f = useCurrentFrame();
  const p = clamp(f / F(dur));
  const punch = idx > 0 ? interpolate(f, [0, 7], [1.12, 1], { extrapolateRight: 'clamp', easing: ease }) : 1;
  const slide = idx > 0 ? interpolate(f, [0, 7], [idx % 2 ? 60 : -60, 0], { extrapolateRight: 'clamp', easing: ease }) : 0;
  const zoom = 1 + 0.07 * p;
  const flash = idx > 0 ? interpolate(f, [0, 4], [0.55, 0], { extrapolateRight: 'clamp' }) : 0;
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <AbsoluteFill style={{ transform: `translateX(${slide}px) scale(${zoom * punch})`, filter: 'saturate(.9) contrast(1.05)' }}>
        <OffthreadVideo src={staticFile(`media/${clip}.mp4`)} startFrom={F(ss)} muted style={{ width: W, height: H, objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: '#fff', opacity: flash }} />
    </AbsoluteFill>
  );
}

function TitleCard() {
  const f = useCurrentFrame();
  const words1 = 'WHY A GIANT SHIP IS ONLY'.split(' '), words2 = 'AS BIG AS ITS PORT'.split(' ');
  const out = interpolate(f, [F(2.2), F(2.8)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const row = (ws, y, color, off) => (
    <div style={{ position: 'absolute', left: 60, top: y, display: 'flex', gap: 18, ...font, fontWeight: 700, fontSize: 64, letterSpacing: 4, color, textShadow: '0 4px 18px rgba(0,0,0,.55)' }}>
      {ws.map((w, i) => {
        const s = spring({ frame: f - F(0.25) - (off + i) * 3, fps: FPS, config: { damping: 14, mass: 0.6 } });
        return <span key={i} style={{ display: 'inline-block', opacity: clamp(s * 1.4), transform: `translateY(${(1 - s) * 40}px) scale(${0.9 + 0.1 * s})` }}>{w}</span>;
      })}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(20,16,14,.55), rgba(20,16,14,0) 75%)' }} />
      {row(words1, 290, CREAM, 0)}
      {row(words2, 372, '#F2A06B', 6)}
    </AbsoluteFill>
  );
}

function Callout({ big, small, len }) {
  const f = useCurrentFrame();
  const inn = ease(clamp(f / 10)), out = 1 - ease(clamp((f - (len - 8)) / 8));
  const a = Math.min(inn, out);
  return (
    <div style={{ position: 'absolute', left: 60, top: 250, opacity: a, transform: `translateY(${(1 - inn) * 26}px)` }}>
      <div style={{ ...font, fontWeight: 700, fontSize: 96, letterSpacing: 3, color: CREAM, textShadow: '0 6px 26px rgba(0,0,0,.6)', lineHeight: 1 }}>{big}</div>
      <div style={{ height: 6, width: 560 * inn, background: ORANGE, margin: '10px 0 12px', borderRadius: 3 }} />
      <div style={{ ...font, fontWeight: 500, fontSize: 28, letterSpacing: 1, color: CREAM, textShadow: '0 3px 12px rgba(0,0,0,.7)' }}>{small}</div>
    </div>
  );
}

function WindowLayer({ win }) {
  const f = useCurrentFrame();
  const len = F(win.b - win.a), WIPE = 12;
  const ep = ease(clamp(f / WIPE)), xp = ease(clamp((f - (len - WIPE)) / WIPE));
  const entering = f < len - WIPE;
  const x = entering ? -200 + ep * (W + 400) : -200 + xp * (W + 400);
  const clip = entering
    ? `polygon(0px 0px, ${x + 100}px 0px, ${x - 100}px ${H}px, 0px ${H}px)`
    : `polygon(${x + 100}px 0px, ${W + 300}px 0px, ${W + 300}px ${H}px, ${x - 100}px ${H}px)`;
  const band = entering
    ? `polygon(${x + 100}px 0px, ${x + 150}px 0px, ${x - 50}px ${H}px, ${x - 100}px ${H}px)`
    : `polygon(${x + 50}px 0px, ${x + 100}px 0px, ${x - 100}px ${H}px, ${x - 150}px ${H}px)`;
  const bandOn = entering ? ep < 1 : xp > 0 && xp < 1;
  // sequência dos cortes
  let acc = 0; const shots = win.shots.map(([clipId, ss, dur], i) => { const from = acc; acc += F(dur); return { clipId, ss, dur, i, from }; });
  const callouts = CALLOUTS.filter((c) => c.t0 >= win.a && c.t0 < win.b);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>
        {shots.map((s) => (
          <Sequence key={s.i} from={s.from} durationInFrames={s.i === shots.length - 1 ? Math.max(len - s.from, 1) : F(s.dur)}>
            <Shot clip={s.clipId} ss={s.ss} dur={s.dur} idx={s.i} />
          </Sequence>
        ))}
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(20,16,14,.25) 0%, rgba(20,16,14,0) 25%, rgba(20,16,14,0) 60%, rgba(20,16,14,.6) 100%)' }} />
        {win.title && <TitleCard />}
        {callouts.map((c, i) => (
          <Sequence key={i} from={F(c.t0 - win.a)} durationInFrames={F(c.t1 - c.t0)}>
            <Callout big={c.big} small={c.small} len={F(c.t1 - c.t0)} />
          </Sequence>
        ))}
        <div style={{ position: 'absolute', right: 36, top: 32, padding: '7px 16px', background: 'rgba(251,244,230,.92)', border: `2px solid ${INK}`, borderRadius: 8, ...font, fontWeight: 600, fontSize: 15, letterSpacing: 3, color: INK }}>ILLUSTRATIVE FOOTAGE</div>
      </AbsoluteFill>
      {bandOn && <AbsoluteFill style={{ clipPath: band, background: ORANGE }} />}
    </AbsoluteFill>
  );
}

// ---------- capítulos ----------
function Chapter({ n, label }) {
  const f = useCurrentFrame();
  const dur = F(3.4);
  const inn = ease(clamp(f / 9)), out = ease(clamp((f - (dur - 9)) / 9));
  const x = (1 - inn) * -360 - out * 360;
  return (
    <div style={{ position: 'absolute', left: 40 + x, top: 36, display: 'flex', alignItems: 'stretch', boxShadow: '0 6px 20px rgba(0,0,0,.25)' }}>
      <div style={{ background: ORANGE, color: CREAM, ...font, fontWeight: 700, fontSize: 30, padding: '10px 16px', letterSpacing: 2 }}>{n}</div>
      <div style={{ background: INK, color: CREAM, ...font, fontWeight: 600, fontSize: 30, padding: '10px 22px', letterSpacing: 6 }}>{label}</div>
    </div>
  );
}

// ---------- legenda palavra por palavra ----------
function buildChunks() {
  const chunks = [];
  for (const s of SUBS) {
    const words = s.text.split(' ');
    const wt = words.map((w) => w.length + (/[,.?!]$/.test(w) ? 4 : 0) + 1);
    const total = wt.reduce((a, b) => a + b, 0);
    let cum = 0; const timed = words.map((w, i) => { const t0 = s.t0 + (cum / total) * (s.t1 - s.t0); cum += wt[i]; return { w, t0, t1: s.t0 + (cum / total) * (s.t1 - s.t0) }; });
    let cur = [];
    timed.forEach((tw, i) => {
      cur.push(tw);
      const endP = /[.?!]$/.test(tw.w), comma = /,$/.test(tw.w);
      if (endP || cur.length >= 5 || (comma && cur.length >= 3) || i === timed.length - 1) { chunks.push(cur); cur = []; }
    });
  }
  return chunks.map((c, i) => ({ words: c, t0: c[0].t0, t1: Math.min(c[c.length - 1].t1 + 0.25, (chunks[i + 1]?.[0].t0 ?? 1e9) + 0.02) }));
}
const CHUNKS = buildChunks();

function Captions() {
  const f = useCurrentFrame(), t = f / FPS;
  const ch = CHUNKS.find((c) => t >= c.t0 && t < c.t1);
  if (!ch) return null;
  const onFoot = inWindow(t);
  const local = f - F(ch.t0);
  const pop = ease(clamp(local / 5));
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 62, display: 'flex', justifyContent: 'center', opacity: pop, transform: `translateY(${(1 - pop) * 14}px) scale(${0.94 + 0.06 * pop})` }}>
      <div style={{ maxWidth: 1040, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 18px', padding: onFoot ? '8px 22px' : '8px 22px', borderRadius: 14, background: onFoot ? 'rgba(20,16,14,.35)' : 'rgba(251,244,230,.82)' }}>
        {ch.words.map((w, i) => {
          const active = t >= w.t0 && t < w.t1;
          const sp = active ? spring({ frame: f - F(w.t0), fps: FPS, config: { damping: 10, mass: 0.4 } }) : 1;
          const base = onFoot ? '#FFFFFF' : INK;
          return (
            <span key={i} style={{ ...font, fontWeight: 700, fontSize: 50, lineHeight: 1.18, color: active ? (onFoot ? '#FFC27D' : ORANGE) : base, display: 'inline-block', transform: active ? `scale(${1 + 0.06 * sp})` : 'none', textShadow: onFoot ? '0 3px 12px rgba(0,0,0,.75)' : 'none' }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
}

export const Video1 = () => (
  <AbsoluteFill style={{ background: CREAM }}>
    <style>{`@font-face{font-family:'Jost';src:url('${staticFile('fonts/Jost.ttf')}') format('truetype');font-weight:100 900;}`}</style>
    <OffthreadVideo src={staticFile('iso.mp4')} muted style={{ width: W, height: H }} />
    {WINDOWS.map((w, i) => (
      <Sequence key={i} from={F(w.a)} durationInFrames={F(w.b - w.a)}>
        <WindowLayer win={w} />
      </Sequence>
    ))}
    {CHAPTERS.map((c, i) => (
      <Sequence key={i} from={F(c.t)} durationInFrames={F(3.4)}>
        <Chapter n={c.n} label={c.label} />
      </Sequence>
    ))}
    <Captions />
  </AbsoluteFill>
);
