// Microfone + reconhecimento. Três jeitos de ouvir, nesta ordem:
//   1. aparelho: modelo baixado, funciona sem internet
//   2. ditado do claude.ai (só na versão online)
//   3. reconhecimento do navegador, quando existe (costuma precisar de internet)
window.Ouvido = (() => {
let ctxMic = null, ruimAqui = false, lista = null, w = null, idioma = '', pronto = null, vez = 0, atual = null, ditado = null;
const cacheDe = L => 'prosa-modelo-' + L;
const Nativo = window.SpeechRecognition || window.webkitSpeechRecognition;
const podeLocal = () => !!(window.caches && window.WebAssembly && window.AudioWorkletNode && navigator.mediaDevices?.getUserMedia) && !window.claude;
async function pegaLista() {
  if (lista) return lista;
  const c = window.caches && await caches.open('prosa-motor').catch(() => null);
  try { const r = await fetch('modelo/lista.json', { cache: 'no-cache' }); if (!r.ok) throw 0; if (c) await c.put('modelo/lista.json', r.clone()); lista = await r.json(); }
  catch { const r = c && await c.match('modelo/lista.json'); if (r) lista = await r.json(); }
  return lista;
}
const pedacos = l => l.flatMap((a, i) => a.p.map(([url, tam]) => ({ url, tam, c: i ? null : 'prosa-motor' })));
// se o iPhone matar a página duas vezes ao abrir o modelo, paramos de tentar neste aparelho
const lsn = (k, v) => { try { if (v === undefined) return +localStorage.getItem(k) || 0; localStorage.setItem(k, v); } catch { return 0; } };
const travou = () => lsn('prosa-abrindo') >= 2;
const acorda = () => { try { const A = window.AudioContext || window.webkitAudioContext; ctxMic ||= new A(); if (ctxMic.state !== 'running') ctxMic.resume().catch(() => {}); } catch {} };
async function estado(L) { // {total, tem}
  if (!podeLocal()) return null;
  const l = await pegaLista().catch(() => null); if (!l) return null;
  let total = 0, tem = 0;
  for (const p of pedacos(l[L])) { total += p.tam; const c = await caches.open(p.c || cacheDe(L)); if (await c.match(p.url)) tem += p.tam; }
  return { total, tem, ok: tem === total };
}
let baixando = null;
async function baixa(L, aviso) {
  if (baixando) throw Error('ocupado');
  const ab = baixando = new AbortController();
  try {
    navigator.storage?.persist?.().catch(() => {});
    const l = await pegaLista(); if (!l) throw Error('rede');
    const ps = pedacos(l[L]), total = ps.reduce((a, p) => a + p.tam, 0); let feito = 0;
    for (const p of ps) {
      const c = await caches.open(p.c || cacheDe(L));
      if (await c.match(p.url)) { feito += p.tam; aviso(feito, total); continue; }
      const r = await fetch(p.url, { signal: ab.signal, cache: 'no-store' }); if (!r.ok) throw Error('rede ' + r.status);
      const lei = r.body.getReader(), b = new Uint8Array(p.tam); let i = 0;
      for (;;) { const { done, value } = await lei.read(); if (done) break; if (i + value.length > p.tam) throw Error('tamanho'); b.set(value, i); i += value.length; aviso(feito + i, total); }
      if (i !== p.tam) throw Error('incompleto');
      await c.put(p.url, new Response(b, { headers: { 'content-type': 'application/octet-stream' } }));
      feito += p.tam;
    }
  } finally { baixando = null; }
}
const para = () => baixando?.abort();
async function apaga(L) { if (idioma === L) fecha(); await caches.delete(cacheDe(L)); }
function fecha() { w?.terminate(); w = null; idioma = ''; pronto = null; }
function abre(L) {
  if (idioma === L && pronto) return pronto;
  fecha(); idioma = L; lsn('prosa-abrindo', lsn('prosa-abrindo') + 1);
  return pronto = (async () => {
    const l = await pegaLista(); w = new Worker('ouvido-worker.js');
    await new Promise((ok, ruim) => {
      const t = setTimeout(() => ruim(Error('demorou')), 90000);
      w.onerror = e => { clearTimeout(t); ruim(Error(e.message || 'worker')); };
      w.onmessage = ({ data: d }) => { clearTimeout(t); d.tipo === 'pronto' ? ok() : ruim(Error(d.msg)); };
      w.postMessage({ tipo: 'abre', lista: l[L], cache: cacheDe(L) });
    });
    lsn('prosa-abrindo', 0);
    w.onmessage = ({ data: d }) => { if (!atual || (d.n && d.n !== atual.n)) return; if (d.tipo === 'parcial') { atual.texto = d.texto; atual.aoVivo(d.texto); } else if (d.tipo === 'final') atual.termina(d.texto); else if (d.tipo === 'erro') atual.falha('motor'); };
  })().catch(e => { lsn('prosa-abrindo', 0); fecha(); throw e; });
}
const sessaoAudio = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} };

// op: {L, pausa (segundos de silêncio que encerram a fala), aoVivo(texto), nivel(0..1), estado('abrindo'|'ouvindo'|'pensando')} -> {fim: Promise<texto>, acaba(), larga()}
function escuta(op) {
  if (atual) atual.larga();
  acorda();
  const n = ++vez; let ok, ruim; const fim = new Promise((a, b) => { ok = a; ruim = b; });
  let limpa = () => {}, viva = true, pedeFim = () => {};
  const s = atual = {
    n, texto: '', aoVivo: t => viva && op.aoVivo?.(t),
    termina(t) { if (!viva) return; viva = false; limpa(); if (atual === s) atual = null; ok(t); },
    falha(c) { if (!viva) return; viva = false; limpa(); if (atual === s) atual = null; ruim(Object.assign(Error(c), { code: c })); },
    larga() { if (!viva) return; viva = false; limpa(); w?.postMessage({ tipo: 'larga' }); if (atual === s) atual = null; ok(null); },
    acaba() { pedeFim(); }
  };
  (async () => {
    op.estado?.('abrindo');
    const e = await estado(op.L).catch(() => null);
    if (e?.ok && !ruimAqui && !travou()) {
      try { return await local(); } catch (x) { if (x.name || x.code) { if (/NotAllowed|NotFound|Security/.test(x.name)) throw x; } if (!viva) return; ruimAqui = true; limpa(); limpa = () => {}; if (!Nativo) throw Object.assign(Error('memoria'), { code: 'memoria' }); op.aviso?.('memoria'); }
    }
    if (ditado) return ditando();
    if (Nativo) return nativo();
    throw Object.assign(Error('sem'), { code: 'sem' });
  })().catch(e => s.falha(e.code || ({ NotAllowedError: 'negado', NotFoundError: 'semmic' })[e.name] || 'motor'));

  async function local() {
    const mic = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    mic.catch(() => {});
    sessaoAudio('play-and-record');
    let m, fonte, no;
    limpa = () => { mic.then(x => x.getTracks().forEach(t => t.stop()), () => {}); try { fonte?.disconnect(); no?.disconnect(); } catch {} ctxMic?.suspend().catch(() => {}); sessaoAudio('playback'); };
    m = await mic; await abre(op.L); if (!viva) return limpa();
    acorda(); const ctx = ctxMic; await Promise.race([ctx.resume().catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    if (!ctx.comMic) { await ctx.audioWorklet.addModule('mic.js'); ctx.comMic = 1; } if (!viva) return limpa();
    fonte = ctx.createMediaStreamSource(m); no = new AudioWorkletNode(ctx, 'mic'); const mudo = ctx.createGain(); mudo.gain.value = 0;
    w.postMessage({ tipo: 'comeca' });
    let chao = .006, voz = 0, quieto = 0, tempo = 0, acabou = false;
    pedeFim = () => { if (acabou) return; acabou = true; op.estado?.('pensando'); m.getTracks().forEach(t => t.stop()); w.postMessage({ tipo: 'fim', n }); setTimeout(() => s.falha('motor'), 30000); };
    no.port.onmessage = ({ data: x }) => {
      if (acabou || !viva) return;
      let q = 0; for (let i = 0; i < x.length; i++) q += x[i] * x[i]; q = Math.sqrt(q / x.length);
      const dt = x.length / ctx.sampleRate; tempo += dt;
      // o "chão" acompanha o ruído do lugar: cai rápido, sobe devagar
      chao = q < chao ? chao * .8 + q * .2 : chao * .995 + q * .005;
      const falando = q > Math.max(.008, chao * 2.6);
      if (falando) { voz += dt; quieto = 0; } else quieto += dt;
      op.nivel?.(Math.min(1, q * 9));
      w.postMessage({ tipo: 'som', x, taxa: ctx.sampleRate, n }, [x.buffer]);
      if (voz > .2 && quieto > op.pausa) pedeFim(); else if (voz <= .2 && tempo > 14) s.termina(''); else if (tempo > 60) pedeFim();
    };
    fonte.connect(no); no.connect(mudo).connect(ctx.destination);
    op.estado?.('ouvindo');
  }
  function nativo() {
    const r = new Nativo(); r.lang = op.L === 'es' ? 'es-MX' : 'en-US'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    let t, texto = '', bate = setTimeout(() => { r.stop(); setTimeout(() => s.termina(texto), 2500); }, 14000);
    limpa = () => { clearTimeout(t); clearTimeout(bate); clearTimeout(surdo); try { r.abort(); } catch {} };
    pedeFim = () => { op.estado?.('pensando'); try { r.stop(); } catch {} };
    const surdo = setTimeout(() => s.falha('rede'), 8000); // há navegador que nunca responde
    r.onstart = () => { clearTimeout(surdo); op.estado?.('ouvindo'); };
    r.onresult = e => { clearTimeout(bate); texto = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); s.aoVivo(texto); clearTimeout(t); t = setTimeout(() => r.stop(), op.pausa * 1000 + 400); };
    r.onerror = e => { if (e.error === 'no-speech') return s.termina(texto); s.falha({ 'not-allowed': 'negado', 'service-not-allowed': 'servico', 'audio-capture': 'semmic', network: 'rede' }[e.error] || 'motor'); };
    r.onend = () => s.termina(texto);
    r.start();
  }
  async function ditando() {
    let final = '', t; const bate = setTimeout(() => s.acaba(), 14000);
    const muda = p => { clearTimeout(bate); s.aoVivo((final + ' ' + p).trim()); clearTimeout(t); t = setTimeout(() => s.acaba(), op.pausa * 1000 + 600); };
    ditado.aqui = { parcial: muda, final: x => { final = (final + ' ' + x).trim(); muda(''); }, para: () => s.termina(final) };
    limpa = () => { clearTimeout(t); clearTimeout(bate); ditado.d.stop?.().catch?.(() => {}); };
    pedeFim = () => { op.estado?.('pensando'); Promise.resolve(ditado.d.stop?.()).catch(() => {}); setTimeout(() => s.termina(final || s.texto), 900); };
    await ditado.d.start({ language: op.L }).catch(e => { throw Object.assign(Error('d'), { code: { not_granted: 'negado', unavailable: 'sem' }[e.code] || 'motor' }); });
    op.estado?.('ouvindo');
  }
  return { fim, acaba: s.acaba, larga: s.larga };
}
function usaDitado(d) {
  ditado = { d, aqui: null };
  d.onPartial(({ text }) => { if (atual) atual.texto = text; ditado.aqui?.parcial(text); });
  d.onFinal(({ text }) => ditado.aqui?.final(text));
  d.onState(({ state, reason }) => { if (state === 'idle' && reason) ditado.aqui?.para(); });
}
async function temJeito(L) { const e = await estado(L).catch(() => null); return e?.ok && !ruimAqui && !travou() ? 'local' : ditado ? 'ditado' : Nativo ? 'navegador' : null; }
return { estado, baixa, para, apaga, abre, fecha, escuta, usaDitado, temJeito, podeLocal, ocupado: () => !!baixando, acorda, travou, tentaDeNovo: () => { ruimAqui = false; lsn('prosa-abrindo', 0); } };
})();
