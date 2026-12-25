// A tale: a whole Long (16:9) told as one journey, in the look of our Shorts.
// scenes = flat list; a scene with `chapter` {name, world, ...world settings} starts a new chapter.
// World "host" = our raccoon, "board" = the same scene types without a host (space look), others = one continuous camera (worlds.jsx).
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, Sequence, interpolate as ip, Easing} from 'remotion';
import {Caps, GOLD, K, O, T, Icon, cl, sp, wat, money, setIcons} from './cast.jsx';
import {WIDE_SCENES} from './wide.jsx';
import {World} from './worlds.jsx';

const FLAT = ['host', 'board'];
const Beat = ({sc, env, from, n, world, bg}) => {
  const f = useCurrentFrame(), m = ((env[f + from] || 0) + (env[f + from + 1] || 0)) / 2, X = WIDE_SCENES[sc.type] || WIDE_SCENES.stage;
  const k = ip(f, [0, 9], [0, 1], {...cl, easing: Easing.out(Easing.cubic)}), z = 1 + Math.min(f, 420) * .00014, side = n % 2 ? 1 : -1;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{transform: `translateX(${(1 - k) * side * 90}px) scale(${z + (1 - k) * .1})`}}><X f={f} m={m} sc={sc} p={{bg, ...(sc.props || {})}} host={world === 'host'}/></svg></AbsoluteFill>;
};
// Chapter name, shown for the first seconds of a chapter.
const Sign = ({name, n, acc}) => { const f = useCurrentFrame(), k = sp(f, 4, 14), o = ip(f, [70, 82], [1, 0], cl); return <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', opacity: o}}><g transform={`translate(${ip(k, [0, 1], [-900, 0])} 0)`}><rect x={-40} y={800} width={Math.min(1300, name.length * 33 + 230)} height={96} rx={18} fill={acc} {...O}/><T x={60} y={866} s={52} c={K} a="start">{n}</T><T x={130} y={865} s={46} c={K} a="start">{name}</T></g></svg>; };
// The running total of the story (a wallet, a distance), kept on screen. A scene moves it with props.meter + meterAt.
const Meter = ({scenes, meter, acc}) => { const f = useCurrentFrame(); let v = meter.start, from = v, at = -99;
  scenes.forEach(sc => { const p = sc.props || {}; if (p.meter == null) return; const a = Math.round((sc.start || 0) * 30) + wat(sc, p.meterAt, 20); if (f >= a) { from = v; v = p.meter; at = a; } });
  const x = ip(f, [at, at + 24], [from, v], cl), bump = 1 + .16 * Math.max(0, 1 - Math.abs(f - at - 6) / 12), t = money(x, meter);
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}><g transform={`translate(252 158) scale(${bump})`}><rect x={-190} y={-60} width={380} height={112} rx={24} fill="#fff" {...O}/>{meter.icon && <Icon n={meter.icon} x={-134} y={-4} s={78} line={3}/>}<T x={36} y={-20} s={26} c="#6B6474" w={800}>{meter.label}</T><T x={36} y={34} s={Math.min(54, 230 / (t.length * .6))} c={f - at < 40 && v < from ? '#C2331F' : K}>{t}</T></g></svg>; };

export const Tale = job => {
  const {scenes, duration, env = [], brand = {}, icons, meter} = job, acc = brand.accent || GOLD; setIcons(icons);
  const at = i => i === 0 ? 0 : i >= scenes.length ? Math.ceil(duration * 30) : Math.round((scenes[i].start - .15) * 30);
  const ch = []; scenes.forEach((sc, i) => { if (sc.chapter || !i) ch.push({...(sc.chapter || {}), i0: i}); }); let named = 0; ch.forEach((c, j) => { c.i1 = ch[j + 1]?.i0 ?? scenes.length; if (c.name && j) c.no = ++named; });
  return <AbsoluteFill style={{background: K}}>
    {ch.map((c, j) => { const a = at(c.i0), list = scenes.slice(c.i0, c.i1);
      if (FLAT.includes(c.world || 'host')) return list.map((sc, q) => { const i = c.i0 + q; return <Sequence key={i} from={at(i)} durationInFrames={Math.max(1, at(i + 1) - at(i))}><Beat sc={{...sc, start: at(i) / 30}} env={env} from={at(i)} n={i} world={c.world || 'host'} bg={c.bg}/></Sequence>; });
      const sh = x => ({...x, start: x.start - a / 30, end: x.end - a / 30, words: x.words.map(w => ({w: w.w, s: w.s - a / 30, e: w.e - a / 30}))});
      return <Sequence key={`w${j}`} from={a} durationInFrames={Math.max(1, at(c.i1) - a)}><World tale job={{...job, ...c, scenes: list.map(sh)}}/></Sequence>; })}
    {ch.map((c, j) => c.no ? <Sequence key={`n${j}`} from={at(c.i0)} durationInFrames={84}><Sign name={c.name} n={c.no} acc={acc}/></Sequence> : null)}
    {meter && <Meter scenes={scenes} meter={meter} acc={acc}/>}
    <Caps scenes={scenes} acc={acc} y={962} per={5} size={58} max={1500} line={13}/>
    <div style={{position: 'absolute', top: 40, left: 52, fontFamily: 'Inter, sans-serif', fontWeight: 900, letterSpacing: 4, fontSize: 26, color: '#fff', WebkitTextStroke: '7px #120C18', paintOrder: 'stroke fill'}}>{(brand.name || '').toUpperCase()}</div>
    <Audio src={staticFile('voice.wav')}/>
  </AbsoluteFill>;
};
