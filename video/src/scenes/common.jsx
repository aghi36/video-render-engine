import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {C} from '../theme.js';

export const Pop = ({at = 0, children, style}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 12, stiffness: 140}});
  return <div style={{transform: `scale(${s}) translateY(${(1 - s) * 40}px)`, opacity: Math.min(1, s * 1.5), ...style}}>{children}</div>;
};

export const Background = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${C.line}55 1px, transparent 1px), linear-gradient(90deg, ${C.line}55 1px, transparent 1px)`, backgroundSize: '80px 80px', transform: `translateY(${-(f * 0.4) % 80}px)`, opacity: 0.5}}/>
      <div style={{position: 'absolute', width: 1200, height: 1200, borderRadius: '50%', left: -300 + Math.sin(f / 90) * 120, top: -500, background: `radial-gradient(circle, ${C.acc}33, transparent 60%)`}}/>
      <div style={{position: 'absolute', width: 1000, height: 1000, borderRadius: '50%', right: -300, bottom: -500 + Math.cos(f / 80) * 100, background: `radial-gradient(circle, ${C.blue}2a, transparent 60%)`}}/>
    </AbsoluteFill>
  );
};

export const Icon = ({kind, color, size = 120}) => {
  const p = {
    user: <><circle cx="50" cy="34" r="18" fill={color}/><path d="M18 88c4-20 18-30 32-30s28 10 32 30z" fill={color}/></>,
    server: <>{[18, 44, 70].map(y => <rect key={y} x="18" y={y} width="64" height="20" rx="5" fill={color}/>)}{[28, 54, 80].map(y => <circle key={y} cx="70" cy={y} r="4" fill={C.bg}/>)}</>,
    chip: <><rect x="26" y="26" width="48" height="48" rx="8" fill={color}/>{[34, 50, 66].map(v => <g key={v}><rect x={v - 3} y="10" width="6" height="14" fill={color}/><rect x={v - 3} y="76" width="6" height="14" fill={color}/><rect x="10" y={v - 3} width="14" height="6" fill={color}/><rect x="76" y={v - 3} width="14" height="6" fill={color}/></g>)}<rect x="38" y="38" width="24" height="24" rx="4" fill={C.bg}/></>,
    bolt: <path d="M56 8L22 56h24l-6 36 36-50H52z" fill={color}/>,
    bank: <><path d="M50 8L8 30h84z" fill={color}/>{[20, 40, 60, 80].map(x => <rect key={x} x={x - 5} y="36" width="10" height="40" fill={color}/>)}<rect x="8" y="80" width="84" height="10" fill={color}/></>,
    store: <><rect x="12" y="40" width="76" height="48" fill={color}/><path d="M8 40l10-26h64l10 26z" fill={color}/><rect x="40" y="58" width="20" height="30" fill={C.bg}/></>,
    coin: <><circle cx="50" cy="50" r="40" fill={color}/><text x="50" y="66" fontSize="46" textAnchor="middle" fill={C.bg} fontWeight="900">$</text></>,
    card: <><rect x="8" y="22" width="84" height="56" rx="8" fill={color}/><rect x="8" y="34" width="84" height="10" fill={C.bg}/><rect x="18" y="58" width="30" height="8" rx="3" fill={C.bg}/></>,
    chart: <><rect x="14" y="56" width="16" height="30" fill={color}/><rect x="42" y="36" width="16" height="50" fill={color}/><rect x="70" y="16" width="16" height="70" fill={color}/></>,
    globe: <><circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="8"/><ellipse cx="50" cy="50" rx="16" ry="38" fill="none" stroke={color} strokeWidth="6"/><path d="M12 50h76" stroke={color} strokeWidth="6"/></>,
  }[kind] || <circle cx="50" cy="50" r="36" fill={color}/>;
  return <svg width={size} height={size} viewBox="0 0 100 100">{p}</svg>;
};
