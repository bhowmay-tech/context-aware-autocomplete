export const DEFAULT_CORPUS = `artificial intelligence transforms modern web applications into spatial experiences.
creative developers build interactive 3d systems with three.js and react.
spatial interfaces feel alive when camera choreography meets smooth scroll physics.
modern ai workflows accelerate rapid prototyping and product development.
clean architecture makes software systems reliable fast and maintainable.
build intelligent products that solve real human problems with clarity and craft.
the best version of software ships iteratively with real user feedback.`;
export function buildModel(corpus = DEFAULT_CORPUS) {
  const words = String(corpus).toLowerCase().match(/[a-z0-9']+/g) || [];
  const uni = new Map(), bi = new Map(), tri = new Map();
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    uni.set(w, (uni.get(w) || 0) + 1);
    if (i >= 1) { const k = words[i - 1]; if (!bi.has(k)) bi.set(k, new Map()); bi.get(k).set(w, (bi.get(k).get(w) || 0) + 1); }
    if (i >= 2) { const k = words[i - 2] + ' ' + words[i - 1]; if (!tri.has(k)) tri.set(k, new Map()); tri.get(k).set(w, (tri.get(k).get(w) || 0) + 1); }
  }
  return { uni, bi, tri, vocabSize: uni.size, tokenCount: words.length };
}
export function predict(model, input, limit = 5) {
  const endsWithSpace = /\s$/.test(String(input || ''));
  const parts = String(input || '').toLowerCase().trim().match(/[a-z0-9']+/g) || [];
  const prefix = endsWithSpace ? '' : (parts.pop() || '');
  const prev1 = parts[parts.length - 1] || '';
  const prev2 = parts[parts.length - 2] || '';
  const scores = new Map();
  const add = (map, weight) => { if (!map) return; for (const [w, c] of map) if (!prefix || w.startsWith(prefix)) scores.set(w, (scores.get(w) || 0) + c * weight); };
  add(model.tri.get(prev2 + ' ' + prev1), 5);
  add(model.bi.get(prev1), 2.5);
  add(model.uni, 0.4);
  const sorted = [...scores.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
  const sum = sorted.reduce((s, [, v]) => s + v, 0) || 1;
  return { prefix, context: [prev2, prev1].filter(Boolean).join(' '), suggestions: sorted.map(([word, v]) => ({ word, confidence: Number((v / sum * 100).toFixed(1)) })) };
}