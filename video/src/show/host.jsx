// Money Lens host scenes: our raccoon detective, an animal guest, everyday objects, real numbers.
// f = frame inside the scene, m = mouth opening from the voice, p = props from the job. `...At` props name a spoken word.
import React from 'react';
import {interpolate as ip, Easing} from 'remotion';
import {K, GOLD, PC, O, cl, sp, wat, money, T, Raccoon, Guest, Shelf, Tag, Coin, Store, Icon, Product, Banner, Hang, Eyes} from './cast.jsx';
const who = p => ({kind: 'penguin', ...(p.guest || {})});
const Thing = ({icon, x, y, on, s = 1}) => icon ? <g opacity={on ? 1 : .22} transform={`translate(${x} ${y}) scale(${s})`}><Icon n={icon} s={108} line={5}/></g> : <Store x={x} y={y} on={on} s={s}/>;
const Aisle = ({f, m, sc, p}) => {
  const back = wat(sc, p.lookAt, 40), tr = wat(sc, p.stepsAt, 100), z = ip(f, [0, 200], [1, 1.22], cl), vx = 600, vy = 640;
  const P = (x, y, d) => [vx + (x - vx) / d, vy + (y - vy) / d];
  const side = (X, sgn) => [0, 1, 2, 3, 4, 5].reverse().map(b => { const d1 = 1 + b * .62, d2 = 1 + (b + 1) * .62; return <g key={b}>{[0, 1, 2, 3].map(r => { const t = -40 + r * 400, h = 400; const a = P(X, t, d1), b2 = P(X, t, d2), c = P(X, t + h, d2), e = P(X, t + h, d1); return <g key={r}><path d={`M${a} L${b2} L${c} L${e}Z`} fill="#33283F" stroke={K} strokeWidth={3}/>
    {[0, 1, 2].map(i => { const q1 = d1 + (d2 - d1) * (i + .08) / 3, q2 = d1 + (d2 - d1) * (i + .9) / 3, top = t + 90 + ((i * 5 + r * 3 + b) % 3) * 40; const p = [P(X, top, q1), P(X, top, q2), P(X, t + h - 50, q2), P(X, t + h - 50, q1)]; const lab = [P(X, top + 90, q1), P(X, top + 90, q2), P(X, top + 170, q2), P(X, top + 170, q1)]; return <g key={i}><path d={`M${p.join('L')}Z`} fill={PC[(i + r * 2 + b * 3 + (sgn > 0 ? 2 : 0)) % 7]} stroke={K} strokeWidth={5 / q1}/><path d={`M${lab.join('L')}Z`} fill="#FFF4DD"/></g>; })}
    <path d={`M${P(X, t + h - 50, d1)} L${P(X, t + h - 50, d2)} L${c} L${e}Z`} fill="#E9DFCF" stroke={K} strokeWidth={4 / d1}/></g>; })}<path d={`M${P(X, -40, d1)} L${P(X, 1560, d1)}`} stroke="#0006" strokeWidth={8 / d1}/></g>; });
  const walk = ip(f, [tr - 30, tr + 70], [0, 1], cl);
  const [fx1, fy1] = P(140, 170, 4.72), [fx2, fy2] = P(1060, 1560, 4.72);
  return <><g transform={`translate(${vx} ${vy}) scale(${z}) translate(${-vx} ${-vy})`}>
    <rect x={-400} y={-400} width={2000} height={2800} fill="#F0DDBB"/>
    <path d={`M-400 -400 L1600 -400 L${P(1060, -40, 4.72)} L${P(140, -40, 4.72)}Z`} fill="#FBF0D8"/>
    {[1, 1.6, 2.5, 3.6].map(d => { const a = P(420, -120, d), b = P(780, -120, d); return <path key={d} d={`M${a} L${b} L${P(740, -120, d + .5)} L${P(460, -120, d + .5)}Z`} fill="#fff" stroke="#D8C8A4" strokeWidth={3}/>; })}
    <path d={`M-900 2400 L2100 2400 L${P(1060, 1560, 4.72)} L${P(140, 1560, 4.72)}Z`} fill="#D9BE93"/>
    {[...Array(9)].map((_, i) => { const d = 1 + (i / 8) ** 1.6 * 3.7; const a = P(-300, 1560, d), b = P(1500, 1560, d); return <path key={i} d={`M${a}L${b}`} stroke="#C2A578" strokeWidth={6 / d}/>; })}
    {[...Array(9)].map((_, i) => <path key={i} d={`M${P(140 + i * 115, 1560, 4.72)} L${P(140 + i * 115, 1560, .45)}`} stroke="#C2A578" strokeWidth={4}/>)}
    <rect x={fx1} y={fy1 - 14} width={fx2 - fx1} height={fy2 - fy1 + 14} fill="#DDF3FF" stroke={K} strokeWidth={5}/>
    <rect x={fx1 - 4} y={fy1 - 50} width={fx2 - fx1 + 8} height={42} fill="#3A86C8" stroke={K} strokeWidth={5}/><T x={(fx1 + fx2) / 2} y={fy1 - 17} s={33}>{p.goal}</T>
    {p.goalIcon ? [0, 1, 2, 3].map(r => <g key={r}>{[0, 1, 2, 3].map(i => <Icon key={i} n={p.goalIcon} x={fx1 + 26 + i * 48} y={fy1 + 40 + r * 66} s={46} line={3}/>)}<rect x={fx1} y={fy1 + 69 + r * 66} width={fx2 - fx1} height={5} fill="#8FB9D6"/></g>) : [0, 1, 2, 3].map(r => <g key={r}>{[...Array(7)].map((_, i) => <g key={i} transform={`translate(${fx1 + 12 + i * 26} ${fy1 + 68 + r * 66})`}><path d="M3 -46h12v10l5 8v28h-22v-28l5 -8Z" fill="#fff" stroke={K} strokeWidth={2.5}/><rect x={-2} y={-20} width={22} height={11} fill="#3A86C8"/></g>)}<rect x={fx1} y={fy1 + 69 + r * 66} width={fx2 - fx1} height={5} fill="#8FB9D6"/></g>)}
    <circle cx={vx} cy={vy} r={210} fill="#DDF3FF" opacity={.16 + .08 * Math.sin(f / 8)}/>
    {side(140, -1)}{side(1060, 1)}
    {[...Array(12)].map((_, i) => { const d = 1.15 + (11 - i) * .3; const [x, y] = P(600 + Math.sin(i * 1.1) * 210, 1560, 4.6 - (4.6 - 1.05) * (1 - i / 11)); return walk * 12 > i ? <ellipse key={i} cx={x} cy={y} rx={62 / (4.6 - 3.55 * (1 - i / 11))} ry={28 / (4.6 - 3.55 * (1 - i / 11))} fill="#C2331F" stroke={K} strokeWidth={3}/> : null; })}
  </g>
  <Raccoon x={330} y={1345} s={1.27} m={m} f={f} lx={f > back - 10 && f < tr - 20 ? .8 : 0} ly={f > back - 10 && f < tr - 20 ? -.7 : 0} l={[-150, 230]} r={f > back - 10 ? [190, ip(sp(f, back - 10), [0, 1], [210, -50])] : [150, 220]} tilt={f > tr ? -4 : 2}/>
  <Banner f={f} sc={sc} list={p.banners} y={330}/></>;
};
const Dock = ({f, m, sc, p}) => {
  const tk = ip(f, [0, 34], [-560, 0], {...cl, easing: Easing.out(Easing.cubic)}), ul = wat(sc, p.unloadAt, 60), fr2 = ul + 60;
  return <><rect width={1080} height={1920} fill="#5D6F92"/><rect y={1090} width={1080} height={830} fill="#7B6B58"/><rect y={1090} width={1080} height={14} fill={K}/>
    <rect x={560} y={330} width={560} height={762} fill="#CDEBFA" {...O}/><rect x={560} y={330} width={560} height={90} fill="#3A86C8" {...O}/><T x={830} y={392} s={48}>{p.room}</T>
    <rect x={500} y={300} width={62} height={792} fill="#8B8FA3" {...O}/><path d={`M500 640 h62 v452 h-62Z`} fill="#4B5068"/>
    {[0, 1, 2].map(r => <g key={r}><rect x={600} y={600 + r * 200} width={470} height={18} fill="#6E93AE" {...O} strokeWidth={5}/>{[0, 1, 2, 3, 4].map(i => { const at = ul + (r * 5 + i) * 3; const k = sp(f, at, 14); return f > at ? <g key={i} transform={`translate(${ip(k, [0, 1], [330, 626 + i * 88])} ${600 + r * 200}) `}>{p.goods ? <Icon n={p.goods} x={28} y={-62} s={96} line={5}/> : <><path d="M8 -128h40v26l14 22v80h-68v-80l14 -22Z" fill="#fff" {...O} strokeWidth={6}/><rect x={-5} y={-54} width={66} height={32} fill="#3A86C8"/></>}</g> : null; })}</g>)}
    <rect x={562} y={420} width={556} height={670} fill="#BFE8FF" opacity={.18 + (f > fr2 ? .16 : 0)}/>
    <g transform={`translate(${tk} 0)`}><rect x={-120} y={560} width={590} height={430} rx={14} fill="#F7F3EC" {...O}/><rect x={-120} y={800} width={590} height={60} fill="#3A86C8"/><T x={190} y={745} s={Math.min(120, 440 / (p.label.length * .66))} c="#3A86C8">{p.label}</T><rect x={-120} y={988} width={600} height={34} fill="#3A3444" {...O}/>{[60, 340].map(x => <g key={x}><circle cx={x} cy={1046} r={58} fill="#2A2433" {...O}/><circle cx={x} cy={1046} r={22} fill="#A29BB0"/></g>)}<rect x={452} y={590} width={26} height={390} fill="#4B5068" {...O} strokeWidth={6}/></g>
    <Raccoon x={300} y={1440} s={1.06} m={m} f={f} lx={.7} ly={-.6} l={[-150, 200]} r={[210, ip(sp(f, ul), [0, 1], [190, -60])]}/>
    <Banner f={f} sc={sc} list={p.banners} y={220} s={58}/></>;
};
const Rent = ({f, m, sc, p}) => { const r = wat(sc, p.signAt, 90), pan = ip(f, [0, 60], [-120, 0], {...cl, easing: Easing.out(Easing.cubic)}); return <>
  <rect width={1080} height={1920} fill="#4A3A56"/><g transform={`translate(${pan} 0)`}>{[560, 850, 1140, 1430].map((y, i) => <Shelf key={y} x={-160} y={y} w={1400} n={9} h={230} seed={i * 5 + 1}/>)}
  {[[230, 560], [700, 560], [540, 850], [850, 850], [385, 1140]].map(([x, y], i) => <Hang text={p.sign || 'FOR RENT'} key={i} x={x} y={y + 30} f={f} at={r - 12 + i * 5}/>)}</g>
  <rect width={1080} height={1920} fill="#1B1420" opacity={.18}/>
  <Raccoon x={300} y={1400} s={1.18} m={m} f={f} lx={.7} ly={-.8} r={[200, 0]} hold={<g transform="rotate(20)"><rect x={-12} y={-90} width={24} height={90} fill="#8A6136" {...O} strokeWidth={6}/><circle cx={0} cy={-150} r={72} fill="#BFE8FF88" {...O} strokeWidth={14} stroke={K}/><circle cx={0} cy={-150} r={72} fill="none" stroke={GOLD} strokeWidth={7}/><path d="M-36 -176 Q-20 -204 14 -204" stroke="#fff" strokeWidth={8} fill="none"/></g>}/>
  <g transform={`translate(${ip(sp(f, r + 8), [0, 1], [420, 0])} 0)`}><Guest {...who(p)} x={890} y={1190} s={.82} f={f} lx={-.9} happy l={[-190, 60]} r={[150, 190]}/></g></>; };
const Fee = ({f, m, sc, p}) => { const pay = wat(sc, p.payAt, 70), up = wat(sc, p.moveAt, 110), k = ip(f, [up, up + 22], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const bx = ip(k, [0, 1], [300, 540]), by = ip(k, [0, 1], [1290, 668]) - Math.sin(k * Math.PI) * 220, s = ip(k, [0, 1], [1, .6]);
  return <><rect width={1080} height={1920} fill="#5B4767"/><rect y={1240} width={1080} height={680} fill="#C9AC7F"/><rect y={1240} width={1080} height={12} fill={K}/>
  <Shelf x={90} y={670} w={900} n={5} h={250} seed={3} skip={[2]}/><g>{f > up + 24 && <path d="M540 380 L380 700 L700 700Z" fill="#FFE9A8" opacity={.35}/>}</g>
  <Guest {...who(p)} x={810} y={1050} s={.95} f={f} lx={-.8} ly={f > up ? -.6 : .2} happy l={[-200, ip(sp(f, pay), [0, 1], [170, 90])]} r={[160, 180]}/>
  {[0, 1, 2, 3, 4].map(i => { const t = ip(f, [pay + i * 5, pay + 18 + i * 5], [0, 1], cl); return t > 0 && t < 1 ? <Coin key={i} x={ip(t, [0, 1], [400, 620])} y={ip(t, [0, 1], [1150, 1130]) - Math.sin(t * Math.PI) * 170}/> : null; })}
  <g transform={`translate(${bx} ${by}) scale(${s})`}>{k < .02 && <path d="M-46 0 v66 h-24 M46 0 v66 h24" {...O} strokeWidth={16} fill="none"/>}<g transform={`translate(0 ${Math.sin(f / 7) * 4})`}><Product icon={p.product} f={f} lx={k > 0 ? 0 : .8} ly={k > 0 ? .5 : 0} m={k > .9 ? .6 : 0}/></g></g>
  <Banner f={f} sc={sc} list={p.banners} s={76}/></>; };
const Receipt = ({f, m, sc, p}) => { const a = wat(sc, p.fromAt, 100), b = p.to == null ? 1e6 : wat(sc, p.toAt, a + 40), h = ip(f, [0, 60], [260, 850], {...cl, easing: Easing.out(Easing.cubic)});
  const line = (at, y, t) => f > at && <g opacity={ip(f, [at, at + 6], [0, 1], cl)}><T x={300} y={y} s={Math.min(44, 470 / (t.length * .56))} c={K} a="start" w={800}>{t}</T><path d={`M${790} ${y - 16} l14 16 l28 -34`} fill="none" stroke="#2F8F6B" strokeWidth={10}/></g>;
  const lo = ip(f, [a, a + 20], [0, p.from], cl), hi = ip(f, [b, b + 26], [0, p.to || 0], {...cl, easing: Easing.out(Easing.cubic)}); const c = n => money(n, p);
  return <><rect width={1080} height={1920} fill="#2E3C5C"/>{[...Array(9)].map((_, i) => <rect key={i} x={i * 130 - 20} width={64} height={1920} fill="#33436680"/>)}
  <clipPath id="rc"><rect x={0} y={260} width={1080} height={h + 60}/></clipPath><g clipPath="url(#rc)"><path d={`M230 200 H850 V${260 + h} ${[...Array(10)].map((_, i) => `l-31 ${i % 2 ? -28 : 28} l-31 ${i % 2 ? 28 : -28}`).join(' ')}Z`} fill="#FFFDF6" {...O}/>
  <T x={540} y={360} s={Math.min(50, 560 / (p.heading.length * .64))} c={K}>{p.heading}</T><T x={540} y={410} s={Math.min(32, 560 / (p.note.length * .54))} c="#6B6474" w={700}>{p.note}</T><path d="M280 440 H800" stroke={K} strokeWidth={5} strokeDasharray="16 12"/>
  <T x={540} y={500} s={Math.min(36, 560 / (p.label.length * .62))} c="#6B6474" w={800}>{p.label}</T>{f > a && <T x={540} y={592} s={88} c={K}>{c(lo)}</T>}{f > b && <><T x={540} y={640} s={36} c="#6B6474">to</T><g transform={`translate(540 750) scale(${1 + .12 * (1 - sp(f, b + 24, 8))})`}><T x={0} y={0} s={Math.min(118, 560 / (c(p.to || 0).length * .62))} c="#C2331F">{c(hi)}</T></g></>}
  <path d="M280 785 H800" stroke={K} strokeWidth={5} strokeDasharray="16 12"/>{(p.lines || []).slice(0, 3).map((l, i) => <g key={i}>{line(wat(sc, l.at, b + 40 + i * 25), 860 + i * 70, l.text)}</g>)}</g>
  <rect x={190} y={200} width={700} height={64} rx={20} fill="#1F2A44" {...O}/>
  {[...Array(12)].map((_, i) => { const t = (f - b - i * 4) / 26; return p.coins && t > 0 && t < 1 ? <Coin key={i} x={870 + Math.sin(i * 2.3) * 110} y={ip(t, [0, 1], [900, 1420])} r={30}/> : null; })}{p.countAt && [...Array(Math.min(7, p.count || 7))].map((_, i) => { const n = wat(sc, p.countAt, 50) + i * 5; return f > n && f < a ? <Thing icon={p.countIcon} key={i} x={[355, 478, 602, 725, 417, 540, 663][i]} y={i < 4 ? 610 : 725} on s={.85 * sp(f, n)}/> : null; })}<Raccoon x={230} y={1400} s={.86} m={m} f={f} lx={.6} ly={-.9} r={[150, 40]}/><Guest {...who(p)} x={880} y={1395} s={.78} f={f} lx={-.7} ly={f > b ? .8 : -.5} l={[-150, 200]} r={[150, 200]}/></>; };
const Nation = ({f, m, sc, p}) => { const a = wat(sc, p.bigAt, 80), n = ip(f, [0, a + 20], [1, 42], cl); return <><rect width={1080} height={1920} fill="#25324F"/>
  {[...Array(42)].map((_, i) => { const q = (i * 17) % 42; return <Thing icon={p.icon} key={i} x={120 + (i % 7) * 140} y={320 + Math.floor(i / 7) * 128} on={q < n} s={q < n ? .8 + .2 * sp(n * 3 - q * 3, 0) : .9}/>; })}
  {f > a && <g transform={`translate(540 650) scale(${sp(f, a, 11)}) rotate(-2)`}><rect x={-440} y={-150} width={880} height={270} rx={30} fill={GOLD} {...O}/><T x={0} y={-10} s={Math.min(132, 800 / (p.big.length * .62))} c={K}>{p.big}</T><T x={0} y={70} s={Math.min(42, 820 / (p.sub.length * .56))} c="#5A3B08" w={800}>{p.sub}</T></g>}
  <Raccoon x={540} y={1370} s={1.24} m={m} f={f} l={[-230, ip(sp(f, a), [0, 1], [190, 20])]} r={[230, ip(sp(f, a), [0, 1], [190, 20])]} ly={-.4}/></>; };
const Close = ({f, m, sc, p}) => { const nx = wat(sc, p.lightAt, 60), tg = wat(sc, p.tagAt, 130), z = ip(f, [tg - 10, tg + 40], [1, 1.12], {...cl, easing: Easing.inOut(Easing.cubic)}); return <><rect width={1080} height={1920} fill="#3A2D47"/><g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
  <Shelf x={-60} y={640} w={1200} n={7} h={260} seed={2} skip={[3]}/><Shelf x={-60} y={960} w={1200} n={7} h={240} seed={9}/><Shelf x={-60} y={1280} w={1200} n={7} h={240} seed={4}/>
  <rect x={-200} y={-200} width={1500} height={2300} fill="#120C18" opacity={ip(f, [nx - 10, nx + 14], [.25, .66], cl)}/>
  {f > nx && <path d="M540 -100 L330 660 L750 660Z" fill="#FFE9A8" opacity={.38 * sp(f, nx, 20)}/>}
  <g transform="translate(540 640) scale(.62)"><Product icon={p.product} f={f} ly={.7} m={.4}/></g>
  {f > tg && <g transform={`translate(690 610) rotate(14) scale(${sp(f, tg, 9)})`}><path d="M-20 0 L20 -40 H190 V40 H20Z" fill={GOLD} {...O}/><T x={108} y={17} s={Math.min(48, 150 / (p.tag.length * .64))} c={K}>{p.tag}</T></g>}</g>
  <Raccoon x={540} y={1290} s={1.45} m={m} f={f} mad={f > tg - 20} l={[-150, 200]} r={f > tg ? [ip(sp(f, tg + 22), [0, 1], [150, 165]), ip(sp(f, tg + 22), [0, 1], [200, -190])] : [150, 200]} tip={sp(f, tg + 30, 14) * (f > tg + 30 ? .5 : 0)}/></>; };
const BG = {day: ['#8CC7E8', '#7FB069'], wall: ['#5B4767', '#C9AC7F'], night: ['#25324F', '#1C2540'], office: ['#C7D3DE', '#8C7B6B'], kitchen: ['#F3D9A4', '#C98B5A'], teal: ['#2B6E73', '#1E4E55']};
const Room = ({bg = 'wall', f, y = 1240}) => { const [a, b] = BG[bg] || BG.wall; return <><rect width={1080} height={1920} fill={a}/>
  {bg === 'day' && [0, 1, 2].map(i => <g key={i} fill="#fff" opacity={.85} transform={`translate(${((i * 420 + f * .7) % 1400) - 160} ${470 + i * 130})`}><ellipse rx={92} ry={32}/><ellipse cx={-26} cy={-24} rx={46} ry={34}/><ellipse cx={28} cy={-30} rx={54} ry={40}/></g>)}
  {bg === 'night' && [...Array(40)].map((_, i) => <circle key={i} cx={(i * 397) % 1080} cy={(i * 211) % 1150} r={2 + i % 3} fill="#fff" opacity={.35 + .3 * Math.sin(f / 9 + i)}/>)}
  {bg === 'office' && [0, 1, 2].map(i => <g key={i}><rect x={60 + i * 340} y={430} width={280} height={430} fill="#A9D3EA" {...O} strokeWidth={7}/><path d={`M${200 + i * 340} 430 v430 M${60 + i * 340} 640 h280`} stroke={K} strokeWidth={6}/></g>)}
  {(bg === 'kitchen' || bg === 'teal') && [...Array(8)].map((_, i) => <path key={i} d={`M0 ${330 + i * 118} H1080 M${(i % 2) * 90 + 45} ${330 + i * 118} v118 M${(i % 2) * 90 + 405} ${330 + i * 118} v118 M${(i % 2) * 90 + 765} ${330 + i * 118} v118`} stroke="#0000001f" strokeWidth={6}/>)}
  {bg === 'wall' && [...Array(9)].map((_, i) => <rect key={i} x={i * 130 - 20} width={64} height={y} fill="#ffffff0d"/>)}
  <rect y={y} width={1080} height={1920 - y} fill={b}/><rect y={y} width={1080} height={12} fill={K}/></>; };
const Lab = ({x, y, c = '#fff', s = 40, w = 300, children}) => <T x={x} y={y} s={Math.min(s, w / (String(children).length * .6))} c={c} stroke={K} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">{children}</T>;
// Host in front of 1-3 objects that pop in as they are named; optional guest.
const Stage = ({f, m, sc, p}) => { const L = (p.items || []).slice(0, 3).map((q, i) => ({...q, t: wat(sc, q.at, 20 + i * 30)})), n = L.length, last = L.filter(q => f >= q.t).pop(), xs = [[540], [320, 760], [210, 540, 870]][Math.max(0, n - 1)], w = [420, 320, 250][Math.max(0, n - 1)], hx = p.guest ? 260 : 540;
  return <><Room bg={p.bg} f={f}/>{L.map((q, i) => f >= q.t && <g key={i} transform={`translate(${xs[i]} ${690 + Math.sin(f / 12 + i * 2) * 8}) scale(${sp(f, q.t, 10)})`}>{q === last && <circle r={w * .62} fill="#fff" opacity={.22}/>}<Icon n={q.icon} s={w}/>{q.label && <Lab x={0} y={w * .62 + 34} w={1000 / n - 30} s={52}>{q.label}</Lab>}</g>)}
  <Raccoon x={hx} y={p.guest ? 1400 : 1370} s={p.guest ? 1.0 : 1.12} m={m} f={f} lx={last ? Math.sign(xs[L.indexOf(last)] - hx) * .6 : 0} ly={last ? -.8 : 0} l={[-150, 200]} r={last ? [205, ip(sp(f, last.t), [0, 1], [190, -30])] : [150, 200]}/>
  {p.guest && <g transform={`translate(${ip(sp(f, wat(sc, p.guest.at, 10)), [0, 1], [460, 0])} 0)`}><Guest {...who(p)} at={undefined} x={840} y={1330} s={.9} f={f} lx={-.8} happy l={[-190, 90]} r={[160, 180]}/></g>}
  <Banner f={f} sc={sc} list={p.banners}/></>; };
// Two things face to face, each with one number.
const Versus = ({f, m, sc, p}) => <><Room bg={p.bg || 'teal'} f={f} y={1180}/><path d="M540 380 V1080" stroke="#fff" strokeWidth={8} strokeDasharray="22 20" opacity={.6}/>
  {['left', 'right'].map((k, i) => { const q = p[k], t = wat(sc, q.at, 20 + i * 50), x = i ? 800 : 280; return f >= t && <g key={k} transform={`translate(${x} 620) scale(${sp(f, t, 10)})`}><Icon n={q.icon} s={330}/><Lab x={0} y={240} s={52} w={460}>{q.label}</Lab><Lab x={0} y={340} s={104} w={470} c={i ? GOLD : '#fff'}>{q.value}</Lab></g>; })}
  <Raccoon x={540} y={1400} s={1.02} m={m} f={f} lx={f >= wat(sc, p.right.at, 70) ? .8 : -.8} ly={-.7} l={[-220, 60]} r={[220, 60]}/><Banner f={f} sc={sc} list={p.banners} y={290}/></>;
// One price split into named parts: [{label, value, at}], bar height follows the numbers.
const Split = ({f, m, sc, p}) => { const tot = p.parts.reduce((a, q) => a + q.value, 0), H = 720; let y = 380; return <><Room bg={p.bg || 'kitchen'} f={f}/><Icon n={p.icon} x={250} y={650} s={380}/>{p.total && <Lab x={250} y={930} s={92} w={420}>{p.total}</Lab>}
  {p.parts.map((q, i) => { const h = Math.max(74, q.value / tot * H), y0 = y; y += h; const t = wat(sc, q.at, 30 + i * 35), k = sp(f, t, 14), on = f >= t; return <g key={i}><rect x={500} y={y0} width={500} height={h} fill={on ? PC[(i * 2 + (p.color || 0)) % 7] : '#0002'} {...O} strokeWidth={7}/>{on && <g transform={`translate(${ip(k, [0, 1], [180, 0])} 0)`} opacity={Math.min(1, k)}><T x={524} y={y0 + h / 2 + 14} s={Math.min(42, 300 / (q.label.length * .6))} a="start">{q.label}</T><T x={980} y={y0 + h / 2 + 18} s={Math.min(54, 150 / (money(q.value, p).length * .58))} a="end">{money(q.value, p)}</T></g>}</g>; })}
  <Raccoon x={300} y={1400} s={1.05} m={m} f={f} lx={.8} ly={-.7} r={[215, 0]}/><Banner f={f} sc={sc} list={p.banners} y={280}/>{p.source && <Lab x={750} y={1330} s={32} w={560}>{p.source}</Lab>}</>; };
// Then and now: big year, object, one line each.
const Years = ({f, m, sc, p}) => { const L = [p.then, p.now], t2 = wat(sc, p.now.at, 90), q = f >= t2 ? L[1] : L[0], t = f >= t2 ? t2 : 0, k = sp(f, t, 12); return <><Room bg={p.bg || 'day'} f={f}/>
  <g transform={`translate(540 440) scale(1 ${Math.max(.05, k)})`}><rect x={-270} y={-120} width={540} height={210} rx={26} fill="#FFFDF6" {...O}/><path d="M-270 -76 v-18 q0 -26 26 -26 h488 q26 0 26 26 v18Z" fill="#C2331F" {...O}/><T x={0} y={62} s={150} c={K}>{q.year}</T></g>
  <g transform={`translate(700 860) scale(${k})`}><Icon n={q.icon} s={400}/><Lab x={0} y={262} s={64} w={660}>{q.label}</Lab></g><Raccoon x={270} y={1400} s={1.05} m={m} f={f} lx={.8} ly={-.6} r={[210, ip(k, [0, 1], [190, 0])]}/></>; };
export const HOST = {aisle: Aisle, truck: Dock, shelf: Rent, pay: Fee, study: Receipt, many: Nation, spot: Close, stage: Stage, versus: Versus, split: Split, years: Years};
