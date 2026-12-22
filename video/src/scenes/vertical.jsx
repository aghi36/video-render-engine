import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, Easing} from 'remotion';
import {C, F, at} from '../theme.js';
import {Pop, Icon} from './common.jsx';

// Vertical (1080x1920) versions of every scene, same props as scenes/index.jsx.
// Content stays between y 470 and 1360: the hook banner sits above it, captions below it, and the
// lowest part and right edge of the frame are covered by the Shorts player's own buttons and title.
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const colors = () => [C.blue, C.green, C.acc, C.yellow, C.red]; // read at render time: the brand accent is set late
// Largest font size at which `text` fits `width` on `lines` lines, never wider than its longest word.
export const fit = (text, width, max, lines = 1) => {
  const t = String(text || ' '), longest = Math.max(...t.split(/\s+/).map(w => w.length));
  return Math.round(Math.min(max, width * lines / (t.length * 0.62), width / (longest * 0.66)));
};

const Area = ({children, style}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top: 470, height: 890, display: 'flex', flexDirection: 'column', justifyContent: 'center', fontFamily: F, ...style}}>{children}</div>
);
const Heading = ({children}) => children ? <div style={{color: C.text, fontSize: fit(children, 940, 60, 2), fontWeight: 900, lineHeight: 1.1, textWrap: 'balance', marginBottom: 40}}>{children}</div> : null;

// First seconds of a Short: the hook, large, words appear as they are spoken.
const Hook = ({sc, p}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: '0 80px 260px', fontFamily: F}}>
      <div style={{width: 160, height: 14, borderRadius: 7, background: C.acc, marginBottom: 44}}/>
      <div style={{fontSize: fit(p.text, 920, 116, 5), fontWeight: 900, lineHeight: 1.12, textWrap: 'balance', color: C.text}}>
        {String(p.text || '').split(' ').map((w, i, a) => {
          const word = sc.words[Math.min(sc.words.length - 1, Math.round(i * sc.words.length / a.length))];
          const on = i === 0 || f >= (word.s - sc.start) * 30 - 8;
          return <span key={i} style={{color: /\d/.test(w) ? C.acc : C.text, opacity: on ? 1 : 0.18}}>{w} </span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

const Chat = ({sc, p}) => {
  const f = useCurrentFrame(); const q = p.question || '';
  const typed = q.slice(0, Math.floor(interpolate(f, [8, 45], [0, q.length], clamp)));
  const tagAt = at(sc, p.tagAt, 40);
  const hasAmount = typeof p.amount === 'number' && isFinite(p.amount);
  const shown = hasAmount ? interpolate(f, [tagAt, tagAt + 40], [0, p.amount], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const amount = `${p.prefix ?? (p.suffix ? '' : '$')}${shown.toLocaleString('en-US', {minimumFractionDigits: p.decimals || 0, maximumFractionDigits: p.decimals || 0})}${p.suffix || ''}`;
  return (
    <Area>
      <Pop style={{background: C.panel, border: `2px solid ${C.line}`, borderRadius: 36, padding: '40px 44px', boxShadow: '0 30px 80px #0008'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 28}}>
          <div style={{width: 56, height: 56, borderRadius: 16, background: C.green}}/>
          <div style={{color: C.dim, fontSize: 40, fontWeight: 600}}>{p.app}</div>
        </div>
        <div style={{background: '#1C2742', borderRadius: 24, padding: '32px 34px', color: C.text, fontSize: 60, lineHeight: 1.2, minHeight: 72}}>
          {typed}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: C.acc}}>|</span>
        </div>
      </Pop>
      {(p.tag || hasAmount) && <Pop at={tagAt} style={{alignSelf: 'center', marginTop: 60, textAlign: 'center'}}>
        <div style={{background: C.acc, color: '#1A0E05', fontWeight: 900, fontSize: fit(hasAmount ? amount : p.tag, 760, hasAmount ? 130 : 88), padding: '20px 46px', borderRadius: 24, boxShadow: `0 0 60px ${C.acc}88`, transform: `rotate(${Math.sin(f / 6) * 2 - 3}deg)`}}>{hasAmount ? amount : p.tag}</div>
        {hasAmount && <div style={{color: C.dim, fontSize: 40, fontWeight: 700, marginTop: 24}}>{p.tag}</div>}
      </Pop>}
    </Area>
  );
};

const Stamp = ({sc, p}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 9, stiffness: 220}});
  const sub = at(sc, p.subAt, 20);
  const size = Math.min(fit(p.big, 860, 210), fit(p.accent, 860, 210));
  return (
    <Area style={{alignItems: 'center', textAlign: 'center'}}>
      <div style={{fontSize: size, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3, color: C.text, transform: `scale(${interpolate(s, [0, 1], [1.8, 1])}) rotate(-3deg)`, opacity: s}}>
        <div>{p.big}</div><div style={{color: C.acc}}>{p.accent}</div>
      </div>
      {p.sub && <div style={{fontSize: 52, fontWeight: 600, color: C.dim, marginTop: 44, opacity: interpolate(f, [sub, sub + 10], [0, 1], clamp)}}>{p.sub}</div>}
    </Area>
  );
};

const Flow = ({sc, p}) => {
  const f = useCurrentFrame(); const cs = colors(), n = p.nodes.length;
  const box = Math.min(160, Math.floor((p.heading ? 710 : 850) / n) - 36);
  const ats = p.nodes.map((nd, i) => at(sc, nd.at, i * 20));
  return (
    <Area>
      <Heading>{p.heading}</Heading>
      {p.nodes.map((nd, i) => {
        const c = cs[i % 5], pr = i ? interpolate(f, [ats[i] - 6, ats[i] + 8], [0, 1], clamp) : 1;
        return <div key={i}>
          {i > 0 && <div style={{height: 36, marginLeft: box / 2 - 5, position: 'relative'}}>
            <div style={{width: 10, height: 36 * pr, background: C.line}}/>
            {pr >= 1 && <div style={{position: 'absolute', left: -4, top: (f * 1.2) % 24, width: 18, height: 18, borderRadius: 9, background: c}}/>}
          </div>}
          <Pop at={ats[i]} style={{display: 'flex', alignItems: 'center', gap: 36}}>
            <div style={{width: box, height: box, flex: 'none', borderRadius: 32, background: C.panel, border: `4px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 40px ${c}44`}}><Icon kind={nd.icon} color={c} size={box * 0.6}/></div>
            <div style={{color: C.text, fontSize: 54, lineHeight: 1.12, fontWeight: 800}}>{nd.label}</div>
          </Pop>
        </div>;
      })}
    </Area>
  );
};

// Horizontal bars read better than columns on a phone. Negative values keep their sign and turn red.
const Bars = ({p}) => {
  const f = useCurrentFrame(); const n = p.values.length, max = Math.max(...p.values.map(Math.abs)) || 1;
  const u = p.unit || '', money = u.trim().match(/^\$\s*(\w*)$/);
  const pre = money ? '$' : '', suf = money ? money[1] : u;
  const h = Math.min(90, Math.floor(620 / n) - 74);
  return (
    <Area>
      <Heading>{p.heading}</Heading>
      {p.values.map((v, i) => {
        const pr = interpolate(f, [i * 6, i * 6 + 24], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        const hot = v < 0 || (i === n - 1 && !p.values.some(x => x < 0)), dec = Number.isInteger(v) ? 0 : (String(v).split('.')[1] || '').length;
        const txt = `${v < 0 ? '-' : ''}${pre}${(Math.abs(v) * pr).toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec})}${suf}`;
        return <div key={i} style={{marginBottom: 30}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 24, fontWeight: 800, marginBottom: 10}}>
            <span style={{color: C.dim, fontSize: 40}}>{p.labels[i]}</span>
            <span style={{color: hot ? C.red : C.text, fontSize: 50, whiteSpace: 'nowrap'}}>{txt}</span>
          </div>
          <div style={{height: Math.max(20, h), borderRadius: 16, background: `${C.line}66`}}>
            <div style={{height: '100%', width: `${Math.max(1.5, Math.abs(v) / max * 100) * pr}%`, borderRadius: 16, background: hot ? `linear-gradient(90deg, ${C.acc}, ${C.red})` : `linear-gradient(90deg, ${C.acc}66, ${C.acc})`}}/>
          </div>
        </div>;
      })}
      {p.note && <div style={{color: C.dim, fontSize: 32, marginTop: 8}}>{p.note}</div>}
    </Area>
  );
};

const Stat = ({p}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [5, 45], [0, p.value], {...clamp, easing: Easing.out(Easing.cubic)});
  const fmt = (x) => (p.prefix || '') + x.toLocaleString('en-US', {maximumFractionDigits: p.decimals || 0}) + (p.suffix || '');
  return (
    <Area style={{alignItems: 'center', textAlign: 'center'}}>
      <Pop><div style={{fontSize: Math.min(300, 900 / (fmt(p.value).length * 0.64)), fontWeight: 900, color: C.acc, letterSpacing: -4, whiteSpace: 'nowrap'}}>{fmt(v)}</div></Pop>
      <Pop at={15}><div style={{fontSize: 60, color: C.text, fontWeight: 700, lineHeight: 1.18, textWrap: 'balance', marginTop: 24}}>{p.label}</div></Pop>
      {p.source && <div style={{marginTop: 50, color: C.dim, fontSize: 32}}>Source: {p.source}</div>}
    </Area>
  );
};

const List = ({sc, p}) => (
  <Area>
    <Heading>{p.heading}</Heading>
    {p.items.map((it, i) => (
      <Pop key={i} at={at(sc, it.at, 10 + i * 25)} style={{display: 'flex', alignItems: 'center', gap: 32, marginBottom: 36}}>
        <div style={{width: 84, height: 84, flex: 'none', borderRadius: 22, background: C.acc, color: '#1A0E05', fontSize: 48, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        <div style={{color: C.text, fontSize: 56, lineHeight: 1.14, fontWeight: 700}}>{it.text}</div>
      </Pop>
    ))}
  </Area>
);

const Title = ({sc, p}) => (
  <Area style={{alignItems: 'center', textAlign: 'center'}}>
    <Pop><div style={{fontSize: fit([p.line1, p.accent, p.line2].filter(Boolean).join(' '), 920, 120, 4), fontWeight: 900, color: C.text, lineHeight: 1.08}}>{p.line1} <span style={{color: C.acc}}>{p.accent}</span> {p.line2}</div></Pop>
    {p.button && <Pop at={at(sc, p.buttonAt, 30)} style={{marginTop: 56}}><div style={{background: C.green, color: '#04120C', fontSize: 56, fontWeight: 900, padding: '20px 48px', borderRadius: 20}}>{p.button}</div></Pop>}
  </Area>
);

const Photo = ({sc, p}) => {
  const f = useCurrentFrame(); const dur = Math.max(60, Math.round(((sc.end ?? sc.start + 6) - sc.start + 0.5) * 30));
  const t = interpolate(f, [0, dur], [0, 1], clamp);
  const src = p.src && (/^https?:/.test(p.src) ? p.src : staticFile(p.src));
  const dx = p.move === 'left' ? 30 - 60 * t : p.move === 'right' ? -30 + 60 * t : 0;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: F, overflow: 'hidden'}}>
      {src && <Img src={src} style={{position: 'absolute', inset: -80, width: 1240, height: 2080, objectFit: 'cover', filter: 'blur(36px) brightness(0.35)'}}/>}
      <div style={{position: 'absolute', left: 0, top: 470, width: 1080, height: 720, overflow: 'hidden', background: C.panel}}>
        {src && <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${p.move === 'out' ? 1.18 - 0.14 * t : 1.06 + 0.14 * t}) translateX(${dx}px)`}}/>}
        {p.credit && <div style={{position: 'absolute', right: 20, bottom: 14, color: '#fff', background: '#0009', padding: '4px 12px', borderRadius: 8, fontSize: 26}}>Image: {p.credit}</div>}
      </div>
      {p.caption && <Pop at={at(sc, p.captionAt, 20)} style={{position: 'absolute', left: 70, right: 70, top: 1225}}><div style={{color: C.text, fontSize: fit(p.caption, 940, 56, 2), fontWeight: 900, lineHeight: 1.1}}>{p.caption}</div></Pop>}
    </AbsoluteFill>
  );
};

const Quote = ({p}) => {
  const f = useCurrentFrame(); const words = (p.text || '').split(' '), per = Math.max(2, Math.floor(60 / Math.max(1, words.length)));
  return (
    <Area>
      <div style={{color: C.acc, fontSize: 240, fontWeight: 900, lineHeight: 0.6, height: 110}}>“</div>
      <div style={{fontSize: fit(p.text, 940, 80, 7), fontWeight: 800, lineHeight: 1.24}}>{words.map((w, i) => <span key={i} style={{color: f > 8 + i * per ? C.text : C.line}}>{w} </span>)}</div>
      {p.by && <Pop at={10 + words.length * per} style={{marginTop: 40}}><div style={{color: C.dim, fontSize: 38}}>— {p.by}</div></Pop>}
    </Area>
  );
};

const Compare = ({sc, p}) => {
  const count = (p.left?.items || []).length + (p.right?.items || []).length, size = count > 6 ? 38 : 46;
  const panel = (c, delay, color) => (
    <Pop at={delay} style={{background: C.panel, border: `3px solid ${color}`, borderRadius: 30, padding: '26px 40px 14px', marginBottom: 30}}>
      <div style={{color, fontSize: 52, fontWeight: 900, marginBottom: 16}}>{c?.title}</div>
      {(c?.items || []).map((it, i) => <div key={i} style={{color: C.text, fontSize: size, lineHeight: 1.15, fontWeight: 600, marginBottom: 14}}>• {it}</div>)}
    </Pop>
  );
  return <Area><Heading>{p.heading}</Heading>{panel(p.left, 5, C.blue)}{panel(p.right, at(sc, p.rightAt, 30), C.acc)}</Area>;
};

const Timeline = ({sc, p}) => {
  const f = useCurrentFrame(); const pts = p.points || [], cues = pts.map((q, i) => at(sc, q.at, 10 + i * 30));
  return (
    <Area>
      <Heading>{p.heading}</Heading>
      <div style={{position: 'relative'}}>
        <div style={{position: 'absolute', left: 18, top: 20, bottom: 40, width: 8, borderRadius: 4, background: C.line}}/>
        <div style={{position: 'absolute', left: 18, top: 20, bottom: 40, width: 8, borderRadius: 4, background: C.acc, transformOrigin: 'top', transform: `scaleY(${interpolate(f, [0, Math.max(...cues, 1) + 15], [0, 1], clamp)})`}}/>
        {pts.map((q, i) => (
          <Pop key={i} at={cues[i]} style={{display: 'flex', gap: 44, marginBottom: 40}}>
            <div style={{width: 44, height: 44, flex: 'none', marginTop: 8, borderRadius: 22, background: C.acc, boxShadow: `0 0 30px ${C.acc}`}}/>
            <div><div style={{color: C.text, fontSize: 58, fontWeight: 900}}>{q.label}</div>{q.sub && <div style={{color: C.dim, fontSize: 44, lineHeight: 1.15, fontWeight: 600, marginTop: 4}}>{q.sub}</div>}</div>
          </Pop>
        ))}
      </div>
    </Area>
  );
};

export const SCENES_V = {hook: Hook, chat: Chat, stamp: Stamp, flow: Flow, bars: Bars, stat: Stat, list: List, title: Title,
  photo: Photo, quote: Quote, compare: Compare, timeline: Timeline};
