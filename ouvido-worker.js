// Reconhecimento de fala dentro do aparelho (sherpa-onnx em WebAssembly). Nada sai daqui.
// o motor foi compilado para o Node: aqui vai o pouco de "path" que ele usa
const parte = p => { const r = []; for (const x of p.split('/')) if (x === '..') r.pop(); else if (x && x !== '.') r.push(x); return r; };
const caminho = {
  isAbsolute: p => p[0] === '/', normalize: p => (p[0] === '/' ? '/' : '') + parte(p).join('/') || '.', join: (...a) => caminho.normalize(a.filter(Boolean).join('/')),
  dirname: p => { const i = p.lastIndexOf('/'); return i < 0 ? '.' : i ? p.slice(0, i) : '/'; }, basename: p => p.slice(p.lastIndexOf('/') + 1), extname: p => (/\.[^./]+$/.exec(p) || [''])[0],
  resolve: (...a) => { let r = ''; for (const p of a) r = p[0] === '/' ? p : r + '/' + p; return '/' + parte(r).join('/'); },
  relative: (a, b) => { const x = parte(a), y = parte(b); while (x.length && x[0] === y[0]) { x.shift(); y.shift(); } return [...x.map(() => '..'), ...y].join('/'); }
};
caminho.posix = caminho;
self.require = n => { if (n === 'path') return caminho; throw Error('sem ' + n); };
importScripts('lib/sherpa.js', 'lib/sherpa-asr.js');
let M, rec, fluxo, taxa = 0, ultimo = '';
const manda = (tipo, x = {}) => postMessage({ tipo, ...x });
async function junta(arq, nomeCache) {
  const c = await caches.open(nomeCache), total = arq.p.reduce((a, x) => a + x[1], 0), b = new Uint8Array(total); let i = 0;
  for (const [url, tam] of arq.p) {
    const r = await c.match(url); if (!r) throw Error('falta ' + url);
    const x = new Uint8Array(await r.arrayBuffer()); if (x.length !== tam) throw Error('incompleto ' + url);
    b.set(x, i); i += x.length;
  }
  return b;
}
async function abre({ lista, cache }) {
  const [motor, ...modelo] = lista;
  M = { wasmBinary: await junta(motor, 'prosa-motor'), print() {}, printErr() {} };
  await Module(M);
  for (const a of modelo) M.FS.writeFile('/' + a.n, await junta(a, cache), { canOwn: true });
  rec = createOnlineRecognizer(M, { featConfig: { sampleRate: 16000, featureDim: 80 }, modelConfig: { transducer: { encoder: '/encoder', decoder: '/decoder', joiner: '/joiner' }, tokens: '/tokens', numThreads: 1, provider: 'cpu', debug: 0, modelType: '' }, decodingMethod: 'greedy_search', maxActivePaths: 4, enableEndpoint: 0 });
  for (const a of modelo) M.FS.unlink('/' + a.n);
  manda('pronto');
}
const roda = () => { while (rec.isReady(fluxo)) rec.decode(fluxo); return rec.getResult(fluxo).text.trim(); };
onmessage = async ({ data: d }) => {
  try {
    if (d.tipo === 'abre') await abre(d);
    else if (d.tipo === 'comeca') { fluxo?.free(); fluxo = rec.createStream(); ultimo = ''; taxa = 0; }
    // o motor não aceita mudar de taxa no meio: o silêncio do começo e do fim usa a mesma do microfone
    else if (d.tipo === 'som' && fluxo) { if (!taxa) fluxo.acceptWaveform(taxa = d.taxa, new Float32Array(Math.round(taxa * .3))); fluxo.acceptWaveform(d.taxa, d.x); const t = roda(); if (t !== ultimo) manda('parcial', { texto: ultimo = t, n: d.n }); }
    else if (d.tipo === 'fim' && fluxo) { fluxo.acceptWaveform(taxa ||= 16000, new Float32Array(Math.round(taxa * 1.5))); fluxo.inputFinished(); const t = roda(); fluxo.free(); fluxo = null; manda('final', { texto: t, n: d.n }); }
    else if (d.tipo === 'larga') { fluxo?.free(); fluxo = null; }
  } catch (e) { manda('erro', { msg: String(e?.message || e) }); }
};
