import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Caps, GOLD, K, setIcons} from './cast.jsx';
import {HOST} from './host.jsx';
import {World} from './worlds.jsx';

// A stand-alone Short (format "show"). world "host" = one scene component per scene; other worlds = one continuous camera.
const Beat = ({sc, env, from}) => {
  const f = useCurrentFrame(), m = ((env[f + from] || 0) + (env[f + from + 1] || 0)) / 2, X = HOST[sc.type] || HOST.stage;
  return <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{transform: `scale(${1 + f * .00022})`}}><X f={f} m={m} sc={sc} p={sc.props || {}}/></svg></AbsoluteFill>;
};
export const Show = job => {
  const {scenes, duration, env = [], brand = {}, world = 'host', icons} = job, acc = brand.accent || GOLD; setIcons(icons);
  const at = i => i === 0 ? 0 : i >= scenes.length ? Math.ceil(duration * 30) : Math.round((scenes[i].start - .15) * 30);
  return <AbsoluteFill style={{background: K}}>
    {world === 'host' ? scenes.map((sc, i) => <Sequence key={i} from={at(i)} durationInFrames={Math.max(1, at(i + 1) - at(i))}><Beat sc={{...sc, start: at(i) / 30}} env={env} from={at(i)}/></Sequence>) : <World job={job}/>}
    <Caps scenes={scenes} acc={acc}/>
    <div style={{position: 'absolute', top: 96, left: 60, fontFamily: 'Inter, sans-serif', fontWeight: 900, letterSpacing: 5, fontSize: 32, color: '#fff', WebkitTextStroke: '8px #120C18', paintOrder: 'stroke fill'}}>{(brand.name || '').toUpperCase()}</div>
    <Audio src={staticFile('voice.wav')}/>
  </AbsoluteFill>;
};
