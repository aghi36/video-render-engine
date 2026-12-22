export const C = {bg:'#0A0F1E', panel:'#121A2E', line:'#22304F', text:'#F4F6FB', dim:'#8A97B4', acc:'#FF8A3D', green:'#34D399', red:'#F87171', blue:'#60A5FA', yellow:'#FACC15'};
export const F = 'Inter, sans-serif';
export const fr = (s) => Math.round(s * 30);
// frame offset (relative to scene start) of the first word starting with `w`
export const at = (sc, w, fallback = 0) => {
  if (!w) return fallback;
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9$%]/g, ''); // both sides, so "thirty-six" matches
  const x = sc.words.find(q => norm(q.w).startsWith(norm(w)));
  return x ? fr(x.s - sc.start) : fallback;
};
