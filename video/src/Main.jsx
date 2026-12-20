import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, Sequence} from 'remotion';
import {C, F, fr} from './theme.js';
import {Background} from './scenes/common.jsx';
import {SCENES} from './scenes/index.jsx';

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

export const Main = ({scenes, duration, brand = {}}) => {
  if (brand.accent) C.acc = brand.accent;
  return (
  <AbsoluteFill>
    <Background/>
    {scenes.map((sc, i) => {
      const from = fr(i === 0 ? 0 : sc.start - 0.15);
      const to = fr(scenes[i + 1] ? scenes[i + 1].start - 0.15 : duration);
      const S = SCENES[sc.type] || SCENES.stamp;
      return <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)}><S sc={{...sc, start: i === 0 ? 0 : sc.start - 0.15, words: sc.words}} p={sc.props || {}}/></Sequence>;
    })}
    <Captions scenes={scenes}/>
    <Chrome brand={brand}/>
    <Audio src={staticFile('voice.wav')}/>
  </AbsoluteFill>
  );
};
