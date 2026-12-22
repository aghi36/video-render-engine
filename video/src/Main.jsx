import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, Sequence} from 'remotion';
import {C, F, fr} from './theme.js';
import {Background} from './scenes/common.jsx';
import {SCENES} from './scenes/index.jsx';
import {SCENES_V, fit} from './scenes/vertical.jsx';

const Captions = ({scenes}) => {
  const t = useCurrentFrame() / 30;
  const sc = scenes.find(s => t >= s.start - 0.05 && t <= s.end + 0.3); if (!sc) return null;
  const idx = sc.words.findIndex(w => t >= w.s && t < w.e);
  const cur = Math.max(0, idx === -1 ? sc.words.length - 1 : idx);
  const chunk = Math.floor(cur / 6) * 6, ws = sc.words.slice(chunk, chunk + 6);
  return (
    <div style={{position: 'absolute', bottom: 70, width: '100%', display: 'flex', justifyContent: 'center', gap: 16, fontFamily: F}}>
      {ws.map((w, i) => { const on = chunk + i === cur; return (
        <span key={i} style={{fontSize: 54, fontWeight: 800, color: on ? '#1A0E05' : C.text, background: on ? C.acc : '#000a', padding: '6px 16px', borderRadius: 12, transform: `scale(${on ? 1.08 : 1})`}}>{w.w}</span>); })}
    </div>
  );
};

const Chrome = ({brand}) => {
  const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig();
  return <>
    <div style={{position: 'absolute', top: 0, left: 0, height: 8, width: `${f / durationInFrames * 100}%`, background: C.acc}}/>
    <div style={{position: 'absolute', top: 40, left: 60, fontFamily: F, color: C.dim, fontSize: 26, fontWeight: 800, letterSpacing: 4}}>{(brand.name || '').toUpperCase()}</div>
  </>;
};

// Shorts: bigger captions, three words at a time, above the player's own title and buttons.
const CaptionsV = ({scenes}) => {
  const t = useCurrentFrame() / 30;
  const sc = scenes.find(s => t >= s.start - 0.05 && t <= s.end + 0.3); if (!sc || sc.type === 'hook') return null;
  const idx = sc.words.findIndex(w => t >= w.s && t < w.e);
  const cur = Math.max(0, idx === -1 ? sc.words.length - 1 : idx);
  const chunk = Math.floor(cur / 3) * 3, ws = sc.words.slice(chunk, chunk + 3);
  const size = Math.min(72, 820 / (ws.map(w => w.w).join(' ').length * 0.6));
  return (
    <div style={{position: 'absolute', top: 1400, width: '100%', display: 'flex', justifyContent: 'center', gap: 10, fontFamily: F}}>
      {ws.map((w, i) => { const on = chunk + i === cur; return (
        <span key={i} style={{fontSize: size, fontWeight: 900, color: on ? '#1A0E05' : C.text, background: on ? C.acc : '#000a', padding: '8px 18px', borderRadius: 16}}>{w.w}</span>); })}
    </div>
  );
};

// Brand on top, then the hook as a fixed headline once it has been spoken.
const ChromeV = ({brand, hook, hookEnd}) => {
  const f = useCurrentFrame(); const {durationInFrames} = useVideoConfig();
  return <>
    <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${f / durationInFrames * 100}%`, background: C.acc}}/>
    <div style={{position: 'absolute', top: 150, left: 70, fontFamily: F, color: '#C3CCE0', fontSize: 34, fontWeight: 800, letterSpacing: 5}}>{(brand.name || '').toUpperCase()}</div>
    {hook && f >= hookEnd && <div style={{position: 'absolute', top: 215, left: 70, right: 70, height: 200, display: 'flex', alignItems: 'center', fontFamily: F}}>
      <div style={{borderLeft: `10px solid ${C.acc}`, paddingLeft: 28, color: C.text, fontSize: fit(hook, 880, 62, 3), lineHeight: 1.12, textWrap: 'balance', fontWeight: 900}}>{hook}</div>
    </div>}
  </>;
};

export const Main = ({scenes, duration, brand = {}, format}) => {
  if (brand.accent) C.acc = brand.accent;
  const v = format === 'short', lib = v ? SCENES_V : SCENES;
  return (
  <AbsoluteFill>
    <Background/>
    {scenes.map((sc, i) => {
      const from = fr(i === 0 ? 0 : sc.start - 0.15);
      const to = fr(scenes[i + 1] ? scenes[i + 1].start - 0.15 : duration);
      const S = lib[sc.type] || lib.stamp;
      return <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}><S sc={{...sc, start: i === 0 ? 0 : sc.start - 0.15, words: sc.words}} p={sc.props || {}}/></Sequence>;
    })}
    {v ? <CaptionsV scenes={scenes}/> : <Captions scenes={scenes}/>}
    {v ? <ChromeV brand={brand} hook={scenes[0]?.type === 'hook' ? scenes[0].props.text : ''} hookEnd={scenes[1] ? fr(scenes[1].start - 0.15) : 0}/> : <Chrome brand={brand}/>}
    <Audio src={staticFile('voice.wav')}/>
  </AbsoluteFill>
  );
};
