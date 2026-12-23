import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';
import {C, F, at} from '../theme.js';
import {Pop, Icon} from './common.jsx';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

// Chat bubble typing a question, plus an optional tag.
// With props.amount the tag badge counts up to that number (prefix default "$", none when there is a suffix such as " km") and props.tag is the caption;
// without props.amount the badge just shows props.tag (no number is ever invented).
const Chat = ({sc, p}) => {
  const f = useCurrentFrame();
  const q = p.question || '';
  const typed = q.slice(0, Math.floor(interpolate(f, [8, 45], [0, q.length], clamp)));
  const tagAt = at(sc, p.tagAt, 40);
  const hasAmount = typeof p.amount === 'number' && isFinite(p.amount);
  const shown = hasAmount ? interpolate(f, [tagAt, tagAt + 40], [0, p.amount], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const amountText = `${p.prefix ?? (p.suffix ? '' : '$')}${shown.toLocaleString('en-US', {minimumFractionDigits: p.decimals || 0, maximumFractionDigits: p.decimals || 0})}${p.suffix || ''}`;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: F}}>
      <Pop style={{background: C.panel, border: `2px solid ${C.line}`, borderRadius: 28, padding: '34px 44px', width: 1000, boxShadow: '0 30px 80px #0008'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22}}>
          <div style={{width: 44, height: 44, borderRadius: 12, background: C.green}}/>
          <div style={{color: C.dim, fontSize: 30, fontWeight: 600}}>{p.app}</div>
        </div>
        <div style={{background: '#1C2742', borderRadius: 20, padding: '22px 28px', color: C.text, fontSize: 44, minHeight: 60}}>
          {typed}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: C.acc}}>|</span>
        </div>
      </Pop>
      {(p.tag || hasAmount) && <Pop at={tagAt} style={{position: 'absolute', right: 230, top: 640}}>
        <div style={{background: C.acc, color: '#1A0E05', fontWeight: 900, fontSize: 64, padding: '18px 38px', borderRadius: 18, boxShadow: `0 0 60px ${C.acc}88`, transform: `rotate(${Math.sin(f / 6) * 3 - 6}deg)`}}>
          {hasAmount ? amountText : p.tag}
        </div>
        {hasAmount && <div style={{color: C.dim, fontSize: 26, textAlign: 'center', marginTop: 12}}>{p.tag}</div>}
      </Pop>}
    </AbsoluteFill>
  );
};

// Big stamped statement
const Stamp = ({sc, p}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 9, stiffness: 220}});
  const sub = at(sc, p.subAt, 20);
  // long statements shrink so they stay within two lines and leave room for the sub line
  const n = `${p.big || ''} ${p.accent || ''}`.trim().length;
  const size = p.size || Math.max(110, Math.min(240, Math.round(240 * 22 / Math.max(n, 1))));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: F}}>
      <div style={{fontSize: size, ...(n > 22 ? {lineHeight: 1.05, maxWidth: 1720} : {}), fontWeight: 900, color: C.text, letterSpacing: -6, textAlign: 'center', transform: `scale(${interpolate(s, [0, 1], [2.2, 1])}) rotate(-3deg)`, opacity: s}}>
        {p.big} <span style={{color: C.acc}}>{p.accent}</span>
      </div>
      {p.sub && <div style={{fontSize: 56, color: C.dim, marginTop: 10, opacity: interpolate(f, [sub, sub + 10], [0, 1], clamp)}}>{p.sub}</div>}
    </AbsoluteFill>
  );
};

// Nodes appearing on cue, connected by moving dots
const Flow = ({sc, p}) => {
  const f = useCurrentFrame();
  const cols = [C.blue, C.green, C.acc, C.yellow, C.red];
  const n = p.nodes.length, gap = 1600 / n, xs = p.nodes.map((_, i) => 160 + gap * (i + 0.5));
  const ats = p.nodes.map((nd, i) => at(sc, nd.at, i * 20));
  return (
    <AbsoluteFill style={{fontFamily: F}}>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', color: C.dim, fontSize: 38, letterSpacing: 6, fontWeight: 700, textTransform: 'uppercase'}}>{p.heading}</div>
      <svg style={{position: 'absolute', left: 0, top: 0}} width="1920" height="1080">
        {xs.slice(1).map((x, i) => {
          const pr = interpolate(f, [ats[i + 1] - 6, ats[i + 1] + 10], [0, 1], clamp);
          const x1 = xs[i] + 110, len = x - xs[i] - 220;
          return <g key={i}>
            <line x1={x1} y1={500} x2={x1 + len * pr} y2={500} stroke={C.line} strokeWidth="10" strokeLinecap="round"/>
            {pr >= 1 && [0, 1, 2].map(d => { const t = ((f / 40) + d / 3) % 1; return <circle key={d} cx={x1 + len * t} cy={500} r="10" fill={cols[(i + 1) % 5]}/>; })}
          </g>;
        })}
      </svg>
      {p.nodes.map((nd, i) => (
        <Pop key={i} at={ats[i]} style={{position: 'absolute', left: xs[i] - 110, top: 390, width: 220, textAlign: 'center'}}>
          <div style={{width: 220, height: 220, borderRadius: 40, background: C.panel, border: `3px solid ${cols[i % 5]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 50px ${cols[i % 5]}44`}}><Icon kind={nd.icon} color={cols[i % 5]}/></div>
          <div style={{color: C.text, fontSize: 36, fontWeight: 700, marginTop: 22}}>{nd.label}</div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

// Growing bar chart with count-up labels
const Bars = ({sc, p}) => {
  const f = useCurrentFrame();
  const max = Math.max(...p.values);
  const sh = at(sc, p.shakeAt, -100);
  const shake = f > sh && f < sh + 14 ? Math.sin(f * 3) * 10 : 0;
  const pre = p.unit && p.unit.startsWith('$') ? '$' : '', suf = p.unit ? p.unit.replace('$', '') : '';
  return (
    <AbsoluteFill style={{fontFamily: F, transform: `translateX(${shake}px)`}}>
      <div style={{position: 'absolute', left: 200, top: 110, color: C.text, fontSize: 64, fontWeight: 900}}>{p.heading}</div>
      {p.note && <div style={{position: 'absolute', left: 200, top: 190, color: C.dim, fontSize: 28}}>{p.note}</div>}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 200, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 60}}>
        {p.values.map((v, i) => {
          const pr = interpolate(f, [i * 4, i * 4 + 22], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
          const last = i === p.values.length - 1;
          return <div key={i} style={{textAlign: 'center'}}>
            <div style={{color: last ? C.red : C.text, fontSize: 40, fontWeight: 800, marginBottom: 10, opacity: pr}}>{pre}{(v * pr).toFixed(v < 10 ? 1 : 0)}{suf}</div>
            <div style={{width: Math.min(200, 1200 / p.values.length), height: v / max * 560 * pr, borderRadius: '16px 16px 0 0', background: last ? `linear-gradient(${C.red}, ${C.acc})` : `linear-gradient(${C.acc}, ${C.acc}66)`, boxShadow: last ? `0 0 60px ${C.red}88` : 'none'}}/>
            <div style={{color: C.dim, fontSize: 32, marginTop: 16}}>{p.labels[i]}</div>
          </div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// Big counting number with label
const Stat = ({sc, p}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [5, 45], [0, p.value], {...clamp, easing: Easing.out(Easing.cubic)});
  const txt = (p.prefix || '') + v.toLocaleString('en-US', {maximumFractionDigits: p.decimals || 0}) + (p.suffix || '');
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: F}}>
      <Pop><div style={{fontSize: 220, fontWeight: 900, color: C.acc, letterSpacing: -4}}>{txt}</div></Pop>
      <Pop at={15}><div style={{fontSize: 56, color: C.text, fontWeight: 700, marginTop: 10, textAlign: 'center', maxWidth: 1400}}>{p.label}</div></Pop>
      {p.source && <div style={{position: 'absolute', bottom: 190, color: C.dim, fontSize: 26}}>Source: {p.source}</div>}
    </AbsoluteFill>
  );
};

// Bullet list revealed on cue
const List = ({sc, p}) => (
  <AbsoluteFill style={{fontFamily: F, padding: '140px 220px'}}>
    <div style={{color: C.text, fontSize: 64, fontWeight: 900, marginBottom: 50}}>{p.heading}</div>
    {p.items.map((it, i) => (
      <Pop key={i} at={at(sc, it.at, 10 + i * 25)} style={{display: 'flex', alignItems: 'center', gap: 28, marginBottom: 34}}>
        <div style={{width: 64, height: 64, borderRadius: 16, background: C.acc, color: '#1A0E05', fontSize: 36, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        <div style={{color: C.text, fontSize: 52, fontWeight: 700}}>{it.text}</div>
      </Pop>
    ))}
  </AbsoluteFill>
);

// Title / chapter card with optional call-to-action button
const Title = ({sc, p}) => {
  const f = useCurrentFrame();
  const b = at(sc, p.buttonAt, 30);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: F}}>
      {Array.from({length: 18}).map((_, i) => {
        const t = f - b - i * 2; if (t < 0 || !p.button) return null;
        const x = interpolate(t, [0, 40], [-200, 2100]); const y = 540 + Math.sin((t + i * 7) / 9) * 260 * ((i % 3) - 1);
        return <div key={i} style={{position: 'absolute', left: x, top: y, fontSize: 70, color: C.green, fontWeight: 900, opacity: 0.7}}>$</div>;
      })}
      <Pop><div style={{fontSize: 120, fontWeight: 900, color: C.text, textAlign: 'center', lineHeight: 1.05}}>{p.line1} <span style={{color: C.acc}}>{p.accent}</span><br/>{p.line2}</div></Pop>
      {p.button && <Pop at={b} style={{marginTop: 40}}><div style={{background: C.green, color: '#04120C', fontSize: 54, fontWeight: 900, padding: '16px 40px', borderRadius: 16}}>{p.button}</div></Pop>}
    </AbsoluteFill>
  );
};

// Full-screen photo with slow Ken Burns move. Credit line is required (e.g. "NASA/JPL-Caltech").
// props: src (https URL of a public-domain / licensed image), credit, caption?, captionAt?, move: in|out|left|right|up|down
const Photo = ({sc, p}) => {
  const f = useCurrentFrame();
  const dur = Math.max(60, Math.round(((sc.end ?? sc.start + 6) - sc.start + 0.5) * 30));
  const t = interpolate(f, [0, dur], [0, 1], clamp);
  const m = p.move || 'in';
  const scale = m === 'out' ? 1.18 - 0.14 * t : 1.04 + 0.14 * t;
  const dx = m === 'left' ? 60 - 120 * t : m === 'right' ? -60 + 120 * t : 0;
  const dy = m === 'up' ? 40 - 80 * t : m === 'down' ? -40 + 80 * t : 0;
  const cap = at(sc, p.captionAt, 20);
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: F}}>
      {p.src && <Img src={/^https?:/.test(p.src) ? p.src : staticFile(p.src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale}) translate(${dx}px, ${dy}px)`}}/>}
      <AbsoluteFill style={{background: 'linear-gradient(transparent 55%, #000c)'}}/>
      {p.caption && <Pop at={cap} style={{position: 'absolute', left: 120, bottom: 230, maxWidth: 1300}}>
        <div style={{color: C.text, fontSize: 64, fontWeight: 900, lineHeight: 1.1, textShadow: '0 4px 30px #000'}}>{p.caption}</div>
      </Pop>}
      <div style={{position: 'absolute', right: 40, bottom: 28, color: '#ffffffb0', fontSize: 22}}>{p.credit ? `Image: ${p.credit}` : ''}</div>
    </AbsoluteFill>
  );
};

// Pull quote with attribution, words light up as they are spoken
const Quote = ({sc, p}) => {
  const f = useCurrentFrame();
  const words = (p.text || '').split(' ');
  const per = Math.max(2, Math.floor(60 / Math.max(1, words.length)));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: F, padding: '0 220px'}}>
      <div style={{color: C.acc, fontSize: 220, fontWeight: 900, lineHeight: 0.6, alignSelf: 'flex-start'}}>“</div>
      <div style={{fontSize: 68, fontWeight: 800, lineHeight: 1.25, textAlign: 'center'}}>
        {words.map((w, i) => <span key={i} style={{color: f > 8 + i * per ? C.text : C.line}}>{w} </span>)}
      </div>
      {p.by && <Pop at={10 + words.length * per} style={{marginTop: 40}}><div style={{color: C.dim, fontSize: 34}}>— {p.by}</div></Pop>}
    </AbsoluteFill>
  );
};

// Two columns side by side (then vs now, US vs UK, myth vs math). props: heading?, left {title, items[]}, right {title, items[]}, rightAt?
const Compare = ({sc, p}) => {
  const r = at(sc, p.rightAt, 30);
  const col = (c, delay, color) => (
    <Pop at={delay} style={{flex: 1, background: C.panel, border: `2px solid ${color}`, borderRadius: 28, padding: '40px 48px'}}>
      <div style={{color, fontSize: 52, fontWeight: 900, marginBottom: 26}}>{c?.title}</div>
      {(c?.items || []).map((it, i) => <div key={i} style={{color: C.text, fontSize: 44, fontWeight: 600, marginBottom: 22}}>• {it}</div>)}
    </Pop>
  );
  return (
    <AbsoluteFill style={{fontFamily: F, padding: '150px 140px', justifyContent: 'flex-start'}}>
      {p.heading && <div style={{color: C.text, fontSize: 60, fontWeight: 900, textAlign: 'center', marginBottom: 50}}>{p.heading}</div>}
      <div style={{display: 'flex', gap: 60, alignItems: 'flex-start', marginTop: 40}}>{col(p.left, 5, C.blue)}{col(p.right, r, C.acc)}</div>
    </AbsoluteFill>
  );
};

// Horizontal timeline; each point appears on its cue word. props: heading?, points [{label, sub?, at?}]
const Timeline = ({sc, p}) => {
  const f = useCurrentFrame();
  const pts = p.points || []; const n = Math.max(1, pts.length);
  const cues = pts.map((q, i) => at(sc, q.at, 10 + i * 30));
  const last = Math.max(...cues, 1);
  const prog = interpolate(f, [0, last + 15], [0, 1], clamp);
  return (
    <AbsoluteFill style={{fontFamily: F}}>
      {p.heading && <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', color: C.text, fontSize: 62, fontWeight: 900}}>{p.heading}</div>}
      <div style={{position: 'absolute', left: 160, top: 560, width: 1600, height: 8, background: C.line, borderRadius: 4}}/>
      <div style={{position: 'absolute', left: 160, top: 560, width: 1600 * prog, height: 8, background: C.acc, borderRadius: 4}}/>
      {pts.map((q, i) => {
        const x = 160 + (1600 / (n - 1 || 1)) * (n === 1 ? 0.5 : i);
        return (
          <Pop key={i} at={cues[i]} style={{position: 'absolute', left: x - 150, top: 470, width: 300, textAlign: 'center'}}>
            <div style={{width: 40, height: 40, borderRadius: 20, background: C.acc, margin: '0 auto 0', boxShadow: `0 0 30px ${C.acc}`, transform: 'translateY(52px)'}}/>
            <div style={{color: C.text, fontSize: 44, fontWeight: 900, marginTop: i % 2 ? 140 : -150}}>{q.label}</div>
            {q.sub && <div style={{color: C.dim, fontSize: 28, marginTop: 8}}>{q.sub}</div>}
          </Pop>
        );
      })}
    </AbsoluteFill>
  );
};

export const SCENES = {chat: Chat, stamp: Stamp, flow: Flow, bars: Bars, stat: Stat, list: List, title: Title,
  photo: Photo, quote: Quote, compare: Compare, timeline: Timeline};
