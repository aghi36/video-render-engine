import React from 'react';
import {useCurrentFrame, interpolate as ip, spring} from 'remotion';
const K = '#1B1420', cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const GOLD = '#F5B83D', F = 'Inter, sans-serif';
const sp = (f, at = 0, d = 12, s = 160) => spring({frame: f - at, fps: 30, config: {damping: d, stiffness: s}});
const wat = (sc, w, fb = 0) => { const n = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''); if (!w) return fb; const x = sc.words.find(q => n(q.w).startsWith(n(w))); return x ? Math.round((x.s - sc.start) * 30) + 4 : fb; };
const O = {stroke: K, strokeWidth: 9, strokeLinejoin: 'round', strokeLinecap: 'round'};
const T = ({x, y, s = 40, c = '#fff', w = 900, a = 'middle', children, ...r}) => <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} fontFamily={F} {...r}>{children}</text>;
const Limb = ({d, c, w = 58}) => <><path d={d} fill="none" stroke={K} strokeWidth={w + 18} strokeLinecap="round" strokeLinejoin="round"/><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/></>;
const Hand = ({x, y, c = '#4A4454', r = 36}) => <circle cx={x} cy={y} r={r} fill={c} {...O}/>;
const Mouth = ({m, w = 40, y = 0}) => m < 0.16
  ? <path d={`M${-w} ${y} Q0 ${y + 20} ${w} ${y}`} fill="none" {...O} strokeWidth={8}/>
  : <g><path d={`M${-w} ${y} Q0 ${y - 6} ${w} ${y} Q${w * .7} ${y + 24 + m * 46} 0 ${y + 26 + m * 50} Q${-w * .7} ${y + 24 + m * 46} ${-w} ${y}Z`} fill="#5A1625" {...O} strokeWidth={8}/><ellipse cx={0} cy={y + 20 + m * 34} rx={w * .45} ry={6 + m * 10} fill="#E8707A"/></g>;
const Eyes = ({f, dx = 48, y = 0, lx = 0, ly = 0, r = 27, mad = 0}) => {
  const b = f % 97 > 92 ? 0.1 : 1;
  return [-1, 1].map(s => <g key={s} transform={`translate(${s * dx} ${y}) scale(1 ${b})`}><ellipse rx={r} ry={r * 1.18} fill="#fff" {...O} strokeWidth={6}/><circle cx={lx * 10} cy={ly * 10} r={r * .52} fill={K}/><circle cx={lx * 10 + 5} cy={ly * 10 - 6} r={r * .17} fill="#fff"/>{mad ? <path d={`M${-r - 6} ${-r * 1.3 - (s < 0 ? 8 : -14)} L${r + 6} ${-r * 1.3 + (s < 0 ? 14 : -8)} L${r + 6} ${-r * 1.9} L${-r - 6} ${-r * 1.9}Z`} fill="#3A3444"/> : null}</g>);
};
// Our own host: a raccoon detective in a trench coat.
const Raccoon = ({x, y, s = 1, m = 0, f, lx = 0, ly = 0, l = [-150, 190], r = [150, 190], tilt = 0, flip, mad, tip = 0, hold}) => {
  const bob = Math.sin(f / 11) * 5, h = tilt + Math.sin(f / 19) * 1.6;
  const arm = (p, k) => `M${k * 104} 60 Q${(k * 170 + p[0]) / 2 + k * 40} ${(p[1] + 60) / 2 + 46} ${p[0]} ${p[1]}`;
  return <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
    <g transform={`rotate(${Math.sin(f / 14) * 6} 100 330)`}><path d="M90 330 Q300 330 290 130 Q285 70 330 40" fill="none" stroke={K} strokeWidth={98} strokeLinecap="round"/><path d="M90 330 Q300 330 290 130 Q285 70 330 40" fill="none" stroke="#A29BB0" strokeWidth={80} strokeLinecap="round"/><path d="M90 330 Q300 330 290 130 Q285 70 330 40" fill="none" stroke="#3A3444" strokeWidth={80} strokeDasharray="36 48"/></g>
    <path d="M-120 30 Q-150 240 -176 470 L-184 860 L184 860 L176 470 Q150 240 120 30 Q0 -20 -120 30Z" fill="#C99A5B" {...O}/>
    <path d="M-48 10 L0 190 L48 10Z" fill="#F4EBDD" {...O} strokeWidth={6}/><path d="M-14 30 L14 30 L22 130 L0 160 L-22 130Z" fill="#A8323E" {...O} strokeWidth={5}/>
    <path d="M-60 4 L-116 46 L-70 120 L0 210 L70 120 L116 46 L60 4 L4 190Z" fill="#B5854A" {...O} strokeWidth={7}/>
    <path d="M-160 300 L160 300 L164 346 L-164 346Z" fill="#8A6136" {...O} strokeWidth={7}/><rect x={-30} y={292} width={60} height={62} rx={8} fill={GOLD} {...O} strokeWidth={7}/>
    <g transform={`rotate(${h} 0 -20) translate(0 -130)`}>
      {[-1, 1].map(k => <g key={k}><path d={`M${k * 62} -86 Q${k * 160} -190 ${k * 152} -30Z`} fill="#A29BB0" {...O}/><path d={`M${k * 88} -84 Q${k * 136} -140 ${k * 134} -56Z`} fill="#F0C9C9"/></g>)}
      <path d="M-160 10 Q-160 -130 0 -132 Q160 -130 160 10 Q190 50 150 70 Q90 142 0 142 Q-90 142 -150 70 Q-190 50 -160 10Z" fill="#A29BB0" {...O}/>
      <path d="M-154 56 Q-120 -6 -60 -8 Q0 -30 60 -8 Q120 -6 154 56 Q90 136 0 138 Q-90 136 -154 56Z" fill="#F1EBF4"/>
      <path d="M-146 12 Q-110 -66 -24 -30 Q-10 10 -34 40 Q-90 74 -150 40Z M146 12 Q110 -66 24 -30 Q10 10 34 40 Q90 74 150 40Z" fill="#3A3444"/>
      <Eyes f={f} dx={64} y={0} lx={flip ? -lx : lx} ly={ly} mad={mad}/>
      <ellipse cx={0} cy={46} rx={24} ry={17} fill={K}/><ellipse cx={-7} cy={40} rx={7} ry={4} fill="#fff8"/>
      <g transform="translate(0 82)"><Mouth m={m} w={36}/></g>
      <g transform={`translate(0 ${-tip * 60}) rotate(${-tip * 14})`}><path d="M-104 -96 Q-92 -222 -30 -206 Q0 -190 34 -208 Q94 -218 104 -96Z" fill="#6E5136" {...O}/><path d="M-107 -122 Q0 -98 107 -122 L104 -88 Q0 -66 -104 -88Z" fill={GOLD} {...O} strokeWidth={6}/><path d="M-196 -92 Q0 -30 196 -92 Q150 -58 0 -52 Q-150 -58 -196 -92Z" fill="#6E5136" {...O}/></g>
    </g>
    <Limb d={arm(l, -1)} c="#C99A5B"/><Hand x={l[0]} y={l[1]}/>
    <Limb d={arm(r, 1)} c="#C99A5B"/>{hold && <g transform={`translate(${r[0]} ${r[1]})`}>{hold}</g>}<Hand x={r[0]} y={r[1]}/>
  </g>;
};
// Guests share one rig; colours, ears and nose make them different animals.
const GUEST = {penguin: ['#2B3350', '#F7F3EC', '#F2952F'], bear: ['#8A5A3A', '#E8CDA8', '#3A2418'], frog: ['#4E9A51', '#DDEFC0', '#2F6B35'], pig: ['#E79AA8', '#FBDDE0', '#C76B80'], owl: ['#7A5A8C', '#EBDDF2', '#F2B134']};
const Ears = ({kind, c}) => kind === 'bear' ? [-1, 1].map(k => <circle key={k} cx={k * 104} cy={-226} r={44} fill={c} {...O}/>)
  : kind === 'pig' ? [-1, 1].map(k => <path key={k} d={`M${k * 50} -240 L${k * 138} -300 L${k * 136} -190Z`} fill={c} {...O}/>)
  : kind === 'owl' ? [-1, 1].map(k => <path key={k} d={`M${k * 40} -244 L${k * 128} -318 L${k * 142} -176Z`} fill={c} {...O}/>)
  : kind === 'frog' ? [-1, 1].map(k => <circle key={k} cx={k * 62} cy={-236} r={50} fill={c} {...O}/>) : null;
const Guest = ({kind = 'penguin', role = '', apron = '#2F8F6B', x, y, s = 1, f, lx = 0, ly = 0, l = [-170, 150], r = [170, 150], m = 0, happy, flip}) => <g transform={`translate(${x} ${y + Math.sin(f / 9) * 5}) scale(${flip ? -s : s} ${s})`}>
  <Ears kind={kind} c={GUEST[kind][0]}/>
  {[-1, 1].map(k => <ellipse key={k} cx={k * 66} cy={352} rx={62} ry={24} fill={GUEST[kind][2]} {...O}/>)}
  <path d="M0 -250 Q150 -250 156 -80 Q220 150 150 330 Q0 380 -150 330 Q-220 150 -156 -80 Q-150 -250 0 -250Z" fill={GUEST[kind][0]} {...O}/>
  <path d="M0 -168 Q50 -214 104 -168 Q132 -90 96 -40 Q166 160 112 316 Q0 350 -112 316 Q-166 160 -96 -40 Q-132 -90 -104 -168 Q-50 -214 0 -168Z" fill={GUEST[kind][1]}/>
  <path d="M-118 70 L118 70 L128 300 Q0 336 -128 300Z" fill={apron} {...O} strokeWidth={7}/><path d="M-118 74 L-70 -20 M118 74 L70 -20" {...O} strokeWidth={12} stroke={apron}/>{role && <><rect x={-94} y={106} width={188} height={52} rx={8} fill="#fff" {...O} strokeWidth={5}/><T x={0} y={142} s={Math.min(30, 168 / (role.length * .66))} c={K}>{role}</T></>}
  <Eyes f={f + 40} dx={48} y={-116} lx={flip ? -lx : lx} ly={ly} r={24}/>
  <path d={`M-44 -76 Q0 -108 44 -76 Q0 ${-48} -44 -76Z`} fill={GUEST[kind][2]} {...O} strokeWidth={7}/>{(m > .16 || happy) && <path d={`M-36 -70 Q0 -52 36 -70 Q0 ${-30 + m * 20} -36 -70Z`} fill="#C96F14" {...O} strokeWidth={6}/>}
  <path d="M-46 -22 L0 -4 L46 -22 L46 22 L0 4 L-46 22Z" fill="#A8323E" {...O} strokeWidth={6}/>
  {[[l, -1], [r, 1]].map(([p, k]) => <Limb key={k} d={`M${k * 150} -10 Q${k * 190} ${p[1] * .5 + 20} ${p[0]} ${p[1]}`} c={GUEST[kind][0]} w={48}/>)}
</g>;
const PC = ['#E4572E', '#3A86C8', '#F2B134', '#5BAA6A', '#9A5BB0', '#E07A9A', '#34A0A4'];
const Pack = ({x, y, w, h, i, face}) => { const k = i % 4, c = PC[(i * 3 + (i >> 2)) % 7]; return <g transform={`translate(${x} ${y})`}>
  {k === 1 ? <><rect x={w * .12} y={-h} width={w * .76} height={h} rx={w * .16} fill={c} {...O} strokeWidth={5}/><rect x={w * .12} y={-h * .7} width={w * .76} height={h * .36} fill="#FFF4DD"/><rect x={w * .2} y={-h - 8} width={w * .6} height={14} rx={5} fill="#D8D8E0" {...O} strokeWidth={4}/></>
    : k === 3 ? <><path d={`M${w * .36} ${-h} h${w * .28} v${h * .22} q${w * .24} ${h * .1} ${w * .24} ${h * .3} v${h * .48} h${-w * .76} v${-h * .48} q0 ${-h * .2} ${w * .24} ${-h * .3}Z`} fill={c} {...O} strokeWidth={5}/><rect x={w * .14} y={-h * .45} width={w * .72} height={h * .26} fill="#FFF4DD"/></>
      : <><rect x={0} y={-h} width={w} height={h} rx={6} fill={c} {...O} strokeWidth={5}/><circle cx={w / 2} cy={-h * .42} r={w * .27} fill="#FFF4DD"/><rect x={w * .14} y={-h * .88} width={w * .72} height={h * .13} rx={4} fill="#FFF4DD"/>{face}</>}
</g>; };
const Shelf = ({x, y, w, n, h = 190, seed = 0, skip = [], tag = true}) => { const g = w / n; return <g>
  <rect x={x} y={y - h - 40} width={w} height={h + 44} fill="#33283F"/><rect x={x} y={y - h - 40} width={w} height={34} fill="#0005"/>
  {[...Array(n)].map((_, i) => skip.includes(i) ? null : <Pack key={i} x={x + i * g + g * .1} y={y} w={g * .8} h={h * (.72 + ((i * 7 + seed) % 4) * .09)} i={i + seed}/>)}
  <rect x={x - 10} y={y} width={w + 20} height={36} fill="#E9DFCF" {...O} strokeWidth={6}/>{tag && [...Array(n)].map((_, i) => <rect key={i} x={x + i * g + g * .28} y={y + 7} width={g * .44} height={20} rx={3} fill="#fff" stroke="#B9AD9C" strokeWidth={2}/>)}</g>; };
const Tag = ({x, y, f, at = 0, children, c = GOLD, s = 62, rot = -2}) => { const k = sp(f, at, 11); if (f < at) return null; const w = String(children).length * s * .66 + 70; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><rect x={-w / 2} y={-s * .92} width={w} height={s * 1.55} rx={18} fill={c} {...O}/><T x={0} y={s * .22} s={s} c={K}>{children}</T></g>; };
const Coin = ({x, y, r = 34}) => <g><circle cx={x} cy={y} r={r} fill={GOLD} {...O} strokeWidth={6}/><T x={x} y={y + r * .42} s={r * 1.2} c="#8A5A10">$</T></g>;

const Store = ({x, y, on, s = 1}) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={on ? 1 : .35}><rect x={-52} y={-40} width={104} height={80} fill={on ? '#FFE9A8' : '#54648A'} {...O} strokeWidth={5}/><path d="M-62 -40 L-50 -74 H50 L62 -40Z" fill={on ? '#E4572E' : '#3E4C70'} {...O} strokeWidth={5}/><rect x={-16} y={0} width={32} height={40} fill={on ? '#8A6136' : '#3E4C70'}/></g>;
export const Caps = ({scenes, acc, y = 1440, per = 3, size = 80, max = 860, line = 16}) => { const t = useCurrentFrame() / 30; const sc = scenes.find(s => t >= s.start - .05 && t <= s.end + .25); if (!sc) return null;
  let cur = sc.words.findIndex(w => t >= w.s && t < w.e); if (cur < 0) cur = t < sc.words[0].s ? 0 : sc.words.length - 1; const c = Math.floor(cur / per) * per, ws = sc.words.slice(c, c + per), sz = Math.min(size, max / (ws.map(w => w.w).join(' ').length * .62));
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: sz, lineHeight: 1.1, WebkitTextStroke: `${line}px #120C18`, paintOrder: 'stroke fill', color: '#fff'}}>{ws.map((w, i) => <span key={i} style={{color: c + i === cur ? acc : '#fff'}}>{w.w}{' '}</span>)}</div>; };

// Everyday objects come from Fluent Emoji Flat (Microsoft, MIT); tools/icons.py copies the ones a job uses into it.
let ICONS = {};
export const setIcons = x => { ICONS = x || {}; };
const Icon = ({n, x = 0, y = 0, s = 200, line = 7}) => ICONS[n] ? <g transform={`translate(${x - s / 2} ${y - s / 2}) scale(${s / 32})`}>
  <g style={{filter: ['1 0', '-1 0', '0 1', '0 -1'].map(d => `drop-shadow(${d.split(' ').map(v => v * line / s * 26 + 'px').join(' ')} 0 ${K})`).join(' ')}} dangerouslySetInnerHTML={{__html: ICONS[n]}}/></g> : null;
// The thing being sold: an icon with eyes, or a plain NEW! box.
const Product = ({icon, f, m = 0, lx = 0, ly = 0}) => <g>{icon ? <><Icon n={icon} y={-170} s={340}/><g transform="translate(0 -170)"><Eyes f={f} dx={42} lx={lx} ly={ly} r={24}/><g transform="translate(0 52)"><Mouth m={m} w={26}/></g></g></>
  : <><rect x={-140} y={-360} width={280} height={364} rx={14} fill="#E4572E" {...O}/><rect x={-108} y={-330} width={216} height={70} rx={10} fill="#FFF4DD"/><T x={0} y={-281} s={50} c="#E4572E">NEW!</T><g transform="translate(0 -170)"><Eyes f={f} dx={46} lx={lx} ly={ly}/><g transform="translate(0 62)"><Mouth m={m} w={34}/></g></g></>}</g>;
// Headline tags that replace each other: [{text, at}].
const Banner = ({f, sc, list, y = 300, s = 70}) => { const L = (list || []).map((b, i) => ({...b, t: wat(sc, b.at, i ? 60 * i : 4)})); const b = L.filter(q => f >= q.t).pop(); return b ? <Tag x={540} y={y} f={f} at={b.t} s={Math.min(s, 860 / (b.text.length * .66 + 1))}>{b.text}</Tag> : null; };
const money = (v, {prefix = '', suffix = '', decimals = 0} = {}) => prefix + v.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals}) + suffix;
const Hang = ({x, y, f, at, text}) => { const k = sp(f, at, 9, 140), W = text.split(' '), a = W.slice(0, Math.ceil(W.length / 2)).join(' '), b = W.slice(Math.ceil(W.length / 2)).join(' '); if (f < at) return null; return <g transform={`translate(${x} ${y}) rotate(${(1 - k) * 70 + Math.sin(f / 10 + x) * 2})`}><path d="M-90 0 v36 M90 0 v36" {...O} strokeWidth={6}/><rect x={-125} y={34} width={250} height={b ? 106 : 76} rx={10} fill={GOLD} {...O}/><T x={0} y={b ? 80 : 86} s={Math.min(40, 220 / (a.length * .66))} c={K}>{a}</T>{b && <T x={0} y={126} s={Math.min(44, 220 / (b.length * .66))} c="#A8323E">{b}</T>}</g>; };
export {K, GOLD, PC, F, O, cl, sp, wat, money, T, Limb, Hand, Mouth, Eyes, Raccoon, Guest, GUEST, Pack, Shelf, Tag, Coin, Store, Icon, Product, Banner, Hang};
