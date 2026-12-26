(() => {
'use strict';
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const C = Cerebro, D = { es: C.ler(FALAS.es), en: C.ler(FALAS.en) };
const NOME = { es: 'espanhol', en: 'inglês' }, AMIGOS = { es: ['Lucía', 'Mateo'], en: ['Emma', 'Jack'] };
const BIO = { 'Lucía': 'Veterinária, Medellín', Mateo: 'Cozinheiro, Guadalajara', Emma: 'Jornalista, Londres', Jack: 'Pecuarista, Iowa' };
const chave = Gente.chave, espera = ms => new Promise(r => setTimeout(r, ms));
const PASSO = [0, 1, 3, 7, 16, 35, 80], META = 30;

// ---------- progresso ----------
const dia = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const zero = () => ({ v: 1, apar: novoId(), dias: {}, papos: {}, erros: {}, ditas: {}, cfg: { L: 'es', com: { es: 'Lucía', en: 'Emma' }, pausa: 2.5, livre: true, trad: { es: true, en: false }, dicas: { es: true, en: false }, lento: { es: false, en: false }, tema: '' } });
let P = zero();
try { const x = JSON.parse(localStorage.getItem('prosa1')); if (x?.v === 1) P = { ...P, ...x, cfg: { ...P.cfg, ...x.cfg } }; } catch {}
let avisouSalvar = false;
const salva = () => { try { localStorage.setItem('prosa1', JSON.stringify(P)); } catch { if (!avisouSalvar) { avisouSalvar = true; avisa('Este navegador não está guardando o seu progresso. Saia do modo anônimo ou exporte em Ajustes.'); } } };
const pontosDe = d => Object.values(P.dias[d] || {}).reduce((a, b) => a + b, 0);
function ganha(n) { const d = P.dias[dia()] ||= {}, antes = pontosDe(dia()); d[P.apar] = (d[P.apar] || 0) + n; salva(); topo(); if (antes < META && antes + n >= META) avisa('Meta de hoje cumprida!'); }
function seguidos() { let n = 0, i = pontosDe(dia()) ? 0 : -1; while (pontosDe(dia(i))) { n++; i--; } return n; }
// junta dois progressos sem contar nada duas vezes: cada aparelho tem a sua conta por dia
function junta(o) {
  for (const d in o.dias || {}) for (const a in o.dias[d]) (P.dias[d] ||= {})[a] = Math.max(P.dias[d][a] || 0, +o.dias[d][a] || 0);
  for (const i in o.papos || {}) if (!P.papos[i] || o.papos[i].falas > P.papos[i].falas) P.papos[i] = o.papos[i];
  for (const i in o.erros || {}) if (!P.erros[i] || (o.erros[i].em || 0) > (P.erros[i].em || 0)) P.erros[i] = o.erros[i];
  for (const i in o.ditas || {}) P.ditas[i] = [...new Set([...(P.ditas[i] || []), ...o.ditas[i]])].slice(-150);
}
const paraRever = L => Object.entries(P.erros).filter(([, e]) => e.L === L && e.due <= dia()).sort((a, b) => a[1].due < b[1].due ? -1 : 1);

// ---------- desenhos pequenos ----------
const svg = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const I = {
  som: svg('<path d="M4 9.500v5h3.500L12 18.500V5.500L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.300 6.500a8 8 0 0 1 0 11"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  pronto: svg('<path d="M5 12.500l4.500 4.500L19 7.500" stroke-width="3"/>'),
  fogo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2c1 4 6 6 6 12a7 7 0 0 1-14 0c0-3 1.500-4.500 3-6 .3 1.500 1 2.300 2 2.700C10 8 10.500 4.500 13 2z" fill="#ff6a3d"/><path d="M12 21a3.500 3.500 0 0 1-3.500-3.500c0-2 2-3 3-5 2 1.500 4 3 4 5A3.500 3.500 0 0 1 12 21z" fill="#ffd35a"/></svg>',
  laranja: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="14" r="8.500" fill="#ff8f1f"/><path d="M12 6c0-2 2-4 6-3-1 3-3 4-6 3z" fill="#5fae4b"/></svg>'
};
const capy = '<svg class="fimcapy" viewBox="0 0 128 104" aria-hidden="true"><path d="M8 92C2 62 20 44 48 46c6-20 24-26 42-23 20 2 31 10 32 24 1 13-6 22-18 23-7 1-10 4-11 10l-2 12z" fill="#a8663a"/><path d="M8 92c-1-6-1-11 0-16 20 10 50 12 85 4l-2 12z" fill="#874d29"/><path d="M96 26c16 1 25 9 26 21 1 13-6 22-18 23-9-8-13-28-8-44z" fill="#874d29"/><path d="M52 50c-14-1-26 3-33 12" stroke="#c4824f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M58 31c-5-9 3-15 9-10 4 4 2 10-2 13z" fill="#874d29"/><path d="M61 29c-1-4 2-6 4-4" stroke="#5e3218" stroke-width="2.500" fill="none"/><path d="M79 41q5-6 10 0" fill="none" stroke="#2a1610" stroke-width="3" stroke-linecap="round"/><ellipse cx="113" cy="40" rx="4" ry="2.800" fill="#3d200f"/><path d="M100 58q6 5 12 0" stroke="#3d200f" stroke-width="2.800" fill="none" stroke-linecap="round"/><ellipse cx="83" cy="54" rx="6" ry="3.500" fill="#d98a5b"/><circle cx="84" cy="13" r="11" fill="#ff8f1f"/><path d="M77 20a11 11 0 0 0 16-1 13 13 0 0 1-16 1z" fill="#d96a08"/><path d="M84 3c1-4 6-5 10-3-2 4-6 5-10 3z" fill="#4f9a45"/></svg>';
let tAviso; function avisa(t, ms = 5200) { const e = $('#toast'); e.textContent = t; e.hidden = false; clearTimeout(tAviso); tAviso = setTimeout(() => e.hidden = true, ms); }

// ---------- voz dos personagens ----------
const som = new Audio(); som.preload = 'auto';
const pacotes = {}; let fala = 0, soltou = false, solta = null;
function silencio() { // 0,1 s de silêncio: libera o som no celular no primeiro toque
  const n = 800, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
}
document.addEventListener('click', () => { if (soltou) return; soltou = true; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} som.src = silencio(); som.play().catch(() => { soltou = false; }); }, true);
function pacote(k) {
  return pacotes[k] ||= (async () => {
    const r = await fetch(`audio/${k}.bin`); if (!r.ok) throw Error(k);
    const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true);
    return { i: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), b, o: 4 + n };
  })().catch(e => { delete pacotes[k]; throw e; });
}
const pacoteDe = (L, quem) => `${L}-${AMIGOS[L].includes(quem) ? '' : 'c-'}${chave(quem)}`;
async function acha(t, ...ks) { for (const k of ks) { const p = await pacote(k).catch(() => null), x = p?.i[t]; if (x) return new Blob([p.b.slice(p.o + x[0], p.o + x[0] + x[1])], { type: 'audio/mpeg' }); } return null; }
const vozes = () => { try { return speechSynthesis.getVoices(); } catch { return []; } }; vozes();
function calar() { fala++; som.pause(); try { speechSynthesis.cancel(); } catch {} window.Online?.cala?.(); solta?.(); solta = null; $('.palco')?.classList.remove('falando'); }
// fala uma frase e espera acabar. Devolve false se foi interrompida ou não saiu som.
async function diz(t, L, ks, { devagar = false, boca = true } = {}) {
  calar(); const eu = fala, taxa = devagar ? .72 : 1, b = await acha(t, ...ks); if (eu !== fala) return false;
  const palco = boca && $('.palco'); let deu = true;
  const fim = new Promise(r => solta = r);
  if (b) {
    const u = URL.createObjectURL(b); som.src = u; som.defaultPlaybackRate = som.playbackRate = taxa; som.preservesPitch = true;
    som.onended = () => solta?.(); som.onerror = () => { deu = false; solta?.(); }; som.onplaying = () => eu === fala && palco?.classList.add('falando');
    som.play().catch(e => { if (eu !== fala || e.name === 'AbortError') return; deu = false; if (e.name === 'NotAllowedError') avisa('O navegador segurou o som. Toque em Ouvir para liberar.'); solta?.(); });
    await fim; URL.revokeObjectURL(u);
  } else if (window.Online?.diz) { palco?.classList.add('falando'); deu = await window.Online.diz(t, L, devagar).catch(() => false); if (!deu && eu === fala) deu = await doAparelho(); }
  else deu = await doAparelho();
  if (eu !== fala) return false;
  palco?.classList.remove('falando'); return deu;
  async function doAparelho() {
    const v = vozes().filter(v => v.lang.toLowerCase().startsWith(L)), pref = v.find(v => /natural|enhanced|premium|google|paulina|samantha/i.test(v.name)) || v[0];
    if (!v.length) { await Promise.race([fim, espera(500 + t.length * 45)]); return false; }
    const s = new SpeechSynthesisUtterance(t); s.voice = pref; s.lang = pref.lang; s.rate = devagar ? .7 : .95; s.onstart = () => palco?.classList.add('falando'); s.onend = s.onerror = () => solta?.();
    speechSynthesis.speak(s); await Promise.race([fim, espera(3000 + t.length * 160)]); return true;
  }
}

// ---------- telas principais ----------
let aba = 'conversar', baixaL = null, baixaEm = 0;
const L = () => P.cfg.L;
function topo() {
  document.body.dataset.l = L(); P.cfg.tema ? document.documentElement.dataset.theme = P.cfg.tema : delete document.documentElement.dataset.theme;
  for (const x of ['es', 'en']) $('#l-' + x).setAttribute('aria-pressed', L() === x);
  document.querySelectorAll('nav button').forEach(b => b.dataset.v === aba ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  const x = pontosDe(dia()), s = seguidos();
  $('#stats').innerHTML = `<span role="img" title="Dias seguidos" aria-label="${s} dias seguidos">${I.fogo}${s}</span><span role="img" title="Pontos de hoje" aria-label="${x} de ${META} pontos hoje">${I.laranja}${x}/${META}</span>`;
}
function desenha() { topo(); $('#main').innerHTML = { conversar, treinar, progresso, ajustes }[aba](); if (aba !== 'progresso' && aba !== 'treinar') pintaBaixa(); }
const feitas = (l, cena) => Object.values(P.papos).filter(p => p.L === l && p.cena === cena && p.fim).length;
function conversar() {
  const l = L(), q = P.cfg.com[l], d = D[l], voltou = Object.values(P.papos).some(p => p.L === l && p.quem === q), oi = d.oi[chave(q)][voltou ? 1 : 0], p1 = d.temas[0].nos[0];
  return `<div class="home"><section class="heroi"><div class="cena">${Gente.retrato(q)}<div class="balao" lang="${l}">${esc(p1.t)}<small lang="pt-BR">${esc(p1.p)}</small></div></div>
   <h1 style="font-size:clamp(30px,6vw,42px)">Conte o seu dia em ${NOME[l]}</h1>
   <div class="quem" role="group" aria-label="Com quem conversar">${AMIGOS[l].map(n => `<button data-a="com" data-q="${n}" aria-pressed="${n === q}"><span class="retrato">${Gente.pessoa(n)}</span><span><b>${n}</b><small>${BIO[n]}</small></span></button>`).join('')}</div>
   <button class="btn" data-a="papo" data-q="${q}">Conversar com ${q}</button></section>
   <div class="faixa" id="faixa" hidden></div>
   <section style="display:grid;gap:12px"><h2>Situações para ensaiar</h2><div class="sits">${d.cenas.map(c => `<button data-a="papo" data-q="${esc(c.quem)}" data-c="${c.id}">${Gente.retrato(c.quem)}<span class="t"><b>${esc(c.nome)}</b>${esc(c.missao)}${feitas(l, c.id) ? ' <em>Feita</em>' : ''}</span></button>`).join('')}</div></section></div>`;
}
function treinar() {
  const l = L(), r = paraRever(l), todas = Object.values(P.erros).filter(e => e.L === l).length;
  return `<div class="page"><h1>Treinar a fala</h1>
  <section class="card"><h2>Suas frases corrigidas</h2>${r.length ? `<p>${r.length === 1 ? 'Uma frase espera' : `${r.length} frases esperam`} por você hoje. O app mostra o que você disse e você fala do jeito certo.</p><div><button class="btn" data-a="rever">Rever ${Math.min(r.length, 12)}</button></div>` : `<p>${todas ? 'Nada para rever hoje. As frases voltam em alguns dias, até ficarem na memória.' : 'Quando você errar algo numa conversa, a frase certa vem para cá e volta em alguns dias.'}</p>`}</section>
  <section class="card"><h2>Ouvir e repetir</h2><p>Oito frases prontas por assunto. Bom para aquecer antes de uma conversa.</p>
  <div class="chips">${D[l].temas.map(t => `<button data-a="repete" data-t="${t.id}">${esc(t.nome)}</button>`).join('')}</div>
  <h3>Para as situações</h3><div class="chips">${D[l].cenas.map(c => `<button data-a="repete" data-c="${c.id}">${esc(c.nome)}</button>`).join('')}</div></section></div>`;
}
function progresso() {
  const l = L(), ps = Object.values(P.papos), falas = ps.reduce((a, p) => a + p.falas, 0), certas = ps.reduce((a, p) => a + p.certas, 0), s = seguidos(), x = pontosDe(dia());
  const w = [...Array(7)].map((_, i) => dia(i - 6)), mx = Math.max(META, ...w.map(pontosDe));
  const ult = Object.entries(P.papos).sort((a, b) => b[1].em - a[1].em).slice(0, 8);
  return `<div class="page"><h1>Seu progresso</h1><section class="card"><h2>${x >= META ? 'Meta de hoje cumprida' : `Faltam ${META - x} pontos hoje`}</h2><div class="barra" role="img" aria-label="${x} de ${META} pontos"><i style="transform:scaleX(${Math.min(1, x / META)})"></i></div><p class="nota">Cada fala sua vale 5 pontos.</p>
  <div class="semana">${w.map(d => { const v = pontosDe(d); return `<div>${v || ''}<i style="height:${Math.round(v / mx * 68)}%"></i>${'dom seg ter qua qui sex sáb'.split(' ')[new Date(d + 'T12:00').getDay()]}</div>`; }).join('')}</div></section>
  <section class="card"><div class="nums"><div><b>${s}</b>${s === 1 ? 'dia seguido' : 'dias seguidos'}</div><div><b>${falas}</b>${falas === 1 ? 'fala sua' : 'falas suas'}</div><div><b>${falas ? Math.round(certas / falas * 100) + '%' : '0%'}</b>sem erro achado</div></div></section>
  <section class="card"><h2>Últimas conversas</h2>${ult.length ? `<div class="lista">${ult.map(([i, p]) => `<button data-a="verpapo" data-i="${i}"><span><b>${esc(p.cena ? D[p.L].cenas.find(c => c.id === p.cena)?.nome || p.quem : 'Papo com ' + p.quem)}</b><br><span class="nota">${NOME[p.L]}, ${new Date(p.em).toLocaleDateString('pt-BR')}</span></span><span class="nota">${p.certas} de ${p.falas} sem erro</span></button>`).join('')}</div>` : '<p>Sua primeira conversa aparece aqui.</p>'}</section></div>`;
}
const liga = (a, on, t, sub) => `<button class="chave" role="switch" aria-checked="${!!on}" data-a="liga" data-k="${a}"><span>${t}${sub ? `<br><span class="nota">${sub}</span>` : ''}</span><i></i></button>`;
function ajustes() {
  const l = L(), c = P.cfg, on = !!window.claude;
  return `<div class="page"><h1>Ajustes</h1>
  <section class="card" id="faixa" ${on ? 'hidden' : ''}><h2>Funcionar sem internet</h2></section>
  <section class="card"><h2>Na conversa em ${NOME[l]}</h2>${liga('trad', c.trad[l], 'Mostrar a tradução')}${liga('dicas', c.dicas[l], 'Sugerir o que dizer')}${liga('lento', c.lento[l], 'Voz mais lenta')}${liga('livre', c.livre, 'Mãos livres', 'O microfone abre sozinho depois que a pessoa fala')}
  <h3>Quanto esperar quando você faz uma pausa</h3><div class="chips" role="group">${[[1.500, 'Pouco'], [2.5, 'Normal'], [4, 'Bastante']].map(([v, n]) => `<button data-a="pausa" data-v="${v}" aria-pressed="${c.pausa === v}">${n}</button>`).join('')}</div></section>
  <section class="card"><h2>Testes</h2><div class="row"><button class="btn alt" data-a="testasom">Testar o som</button><button class="btn alt" data-a="testamic">Testar o microfone</button></div><p id="teste" class="nota" aria-live="polite">Se não sair som, confira o volume de mídia do aparelho.</p></section>
  <section class="card"><h2>Aparência</h2><div class="chips" role="group">${[['', 'Automática'], ['light', 'Clara'], ['dark', 'Escura']].map(([v, n]) => `<button data-a="tema" data-v="${v}" aria-pressed="${c.tema === v}">${n}</button>`).join('')}</div></section>
  <section class="card"><h2>Guardar o progresso</h2><p>O progresso fica neste aparelho. Exporte de vez em quando ou para passar a outro celular. Importar soma, sem contar nada duas vezes.</p><div class="row"><button class="btn alt" data-a="exporta">Exportar</button><button class="btn alt" data-a="importa">Importar</button></div></section>
  <section class="card nota"><h2 style="color:var(--ink)">O que este app não faz</h2><p>A correção usa regras para os erros mais comuns de brasileiros. Quando ele diz que não achou erro, ainda pode ter algum. Ele também não dá nota de sotaque.</p><p>Reconhecimento de fala: modelos Kroko-ASR, da Banafo (CC BY-SA 4.0), no motor sherpa-onnx (Apache 2.0). Vozes gravadas com Kokoro (Apache 2.0). Fontes Baloo 2 e Figtree (OFL).</p></section></div>`;
}

// ---------- baixar para usar sem internet ----------
const MB = n => Math.round(n / 1e6) + ' MB';
const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const instalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
async function pintaBaixa() {
  const e = $('#faixa'); if (!e || window.claude) return;
  const l = L(), quer = aba === 'ajustes' ? ['es', 'en'] : [l], est = {}; for (const x of quer) est[x] = await Ouvido.estado(x).catch(() => null);
  if ($('#faixa') !== e) return;
  const linha = x => { const s = est[x]; if (!s) return '';
    if (baixaL === x) return `<div style="display:grid;gap:8px"><b>Baixando o ${NOME[x]}</b><div class="barra"><i data-barra style="transform:scaleX(${baixaEm})"></i></div><div class="row"><span data-quanto class="nota"></span><button class="txt" data-a="parabaixa">Parar</button></div></div>`;
    if (s.ok) return aba === 'ajustes' ? `<div class="row" style="justify-content:space-between"><span><b>${NOME[x][0].toUpperCase() + NOME[x].slice(1)}</b> pronto (${MB(s.total)})</span><button class="txt" data-a="apaga" data-l="${x}">Apagar</button></div>` : '';
    return `<div class="row" style="justify-content:space-between"><span style="flex:1 1 220px"><b>${s.tem > 2e7 ? `Falta terminar o ${NOME[x]}` : `Baixe o ${NOME[x]}: ${MB(s.total)}`}</b><br><span class="nota">Uma vez só, de preferência no Wi-Fi. Depois ele te ouve sem internet.</span></span><button class="btn" data-a="baixa" data-l="${x}" ${baixaL ? 'disabled' : ''}>${s.tem > 2e7 ? 'Continuar' : 'Baixar'}</button></div>`; };
  const corpo = quer.map(linha).join('');
  const dica = iphone && !instalado() && corpo ? '<p class="nota">No iPhone, primeiro toque em Compartilhar e depois em Adicionar à Tela de Início. Abra por lá e baixe dentro do app, porque o Safari guarda as duas coisas separadas.</p>' : '';
  const trava = Ouvido.travou() ? '<p class="nota">O modelo não coube na memória deste aparelho e foi desligado. <button class="txt" data-a="tentamodelo">Tentar de novo</button></p>' : '';
  e.innerHTML = (aba === 'ajustes' ? '<h2>Funcionar sem internet</h2>' : '') + (corpo || (aba === 'ajustes' ? '<p>Este navegador não consegue guardar o reconhecimento de fala. Você ainda pode escrever.</p>' : '')) + dica + trava; e.hidden = !corpo && aba !== 'ajustes';
}
async function baixar(x) {
  if (baixaL) return; baixaL = x; baixaEm = 0; pintaBaixa(); let trava; try { trava = await navigator.wakeLock?.request('screen'); } catch {}
  try {
    const vozesProntas = guardaVozes(x);
    await Ouvido.baixa(x, (a, b) => { baixaEm = a / b; const i = $('[data-barra]'), q = $('[data-quanto]'); if (i) i.style.transform = `scaleX(${a / b})`; if (q) q.textContent = `${MB(a)} de ${MB(b)}. Deixe esta tela aberta.`; });
    await vozesProntas;
    avisa(`Pronto! O ${NOME[x]} já funciona sem internet.`);
  } catch (e) { if (e.name !== 'AbortError') avisa(e.name === 'QuotaExceededError' ? 'Não há espaço livre no aparelho para guardar o modelo.' : 'A internet caiu no meio. Toque em Continuar: o que já baixou fica guardado.'); }
  baixaL = null; trava?.release?.().catch(() => {}); pintaBaixa();
}
const chavesVoz = l => [...AMIGOS[l].map(q => pacoteDe(l, q)), ...new Set(D[l].cenas.map(c => pacoteDe(l, c.quem))), l + '-dicas'];
async function guardaVozes(l) { if (!navigator.serviceWorker) return; for (const k of chavesVoz(l)) for (let i = 0; i < 4; i++) { const ok = await fetch(`audio/${k}.bin`).then(async r => { await r.arrayBuffer(); return r.ok; }).catch(() => false); if (ok) break; await espera(1500 * (i + 1)); } }

// ---------- ouvir você ----------
const ERRO = { negado: 'O microfone está bloqueado. Libere nas configurações do navegador, ou escreva.', semmic: 'Não achei um microfone neste aparelho. Dá para escrever.', rede: 'Sem internet, o reconhecimento do navegador não funciona. Baixe o idioma em Ajustes, ou escreva.', servico: 'O ditado está desligado neste aparelho. Baixe o idioma em Ajustes, ou escreva.', memoria: 'O modelo não coube na memória deste aparelho. Você pode escrever.', motor: 'O reconhecimento parou. Toque no microfone para tentar de novo.', sem: '' };
let ouve = null;
async function ouvir(vivo) { // devolve o texto, '' se ficou em silêncio, null se foi cancelado
  if (ouve) { ouve.acaba(); return null; }
  calar(); const l = S.L, m = $('.mic'), est = $('.estado');
  const pinta = e => { m?.classList.toggle('on', e === 'ouvindo'); m?.classList.toggle('pensa', e === 'abrindo' || e === 'pensando'); $('.palco')?.classList.toggle('ouvindo', e === 'ouvindo'); if (m) { m.innerHTML = e === 'ouvindo' ? I.pronto : I.mic; m.setAttribute('aria-label', e === 'ouvindo' ? 'Terminei de falar' : 'Falar'); } const t = { abrindo: 'Abrindo o microfone', ouvindo: 'Pode falar', pensando: 'Entendendo' }[e] || ''; if (est) { est.textContent = t; est.hidden = !t; } const r = $('#micnota'); if (r) r.textContent = t; };
  const s = ouve = Ouvido.escuta({ L: l, pausa: P.cfg.pausa, aoVivo: vivo, nivel: n => m?.style.setProperty('--n', 1 + n * .7), estado: pinta, aviso: () => avisa('O modelo não coube na memória. Vou usar o reconhecimento do navegador.') });
  try { return await s.fim; }
  catch (e) { if (e.code === 'sem') faltaOuvido(); else avisa(ERRO[e.code] || ERRO.motor, 7000); if (S) S.micOk = false; return null; }
  finally { if (ouve === s) ouve = null; pinta(''); }
}
function faltaOuvido() { avisa(window.claude ? 'Aqui o microfone do app não abre. Toque em Escrever e use o microfone do teclado.' : `Para eu te ouvir, baixe o ${NOME[S?.L || L()]} na tela inicial. Enquanto isso, dá para escrever.`, 7000); escreve(true); }
function escreve(on) { const f = $('.escreve'); if (!f) return; f.hidden = !on; $('[data-a=teclado]')?.setAttribute('aria-expanded', on); if (on) f.querySelector('input').focus(); }
// uma palavra solta às vezes é ouvida torta; aqui voltam as mais comuns
const ajeita = (t, l) => {
  const u = C.limpo(t);
  if (l === 'es') { if (/^(seiba|ceiba|si|sy|see|siva|sello|seillo|seguimos|seguida|seguir|sei|se iba|si yo)$/.test(u)) return 'Sí'; if (/^(knows?|nos|nose|now|noes)$/.test(u)) return 'No'; if (/^(si|sy|see) (claro|gracias|por favor)$/.test(u)) return u.replace(/^\S+/, 'Sí'); }
  else if (/^(yeah|yep|yas|yess)$/.test(u)) return 'Yes';
  return t.trim();
};

// ---------- a conversa ----------
let S = null;
function abre(html, simples) { ouve?.larga(); ouve = null; calar(); const p = $('#papo'); p.className = simples ? 'simples' : ''; p.style.height = ''; p.innerHTML = html; if (p.hidden) { p.hidden = false; document.body.classList.add('preso'); $('#main').inert = true; $('header').inert = true; try { history.pushState({ prosa: 1 }, ''); } catch {} } p.querySelector('button')?.focus({ preventScroll: true }); }
function fecha(volta) { ouve?.larga(); ouve = null; calar(); S = null; $('#papo').hidden = true; $('#papo').innerHTML = ''; document.body.classList.remove('preso'); $('#main').inert = false; $('header').inert = false; if (!volta && history.state?.prosa) { try { history.back(); } catch {} } desenha(); }
addEventListener('popstate', () => { if (!$('#papo').hidden) fecha(true); });
const doca = `<div class="doca"><form class="escreve" hidden><input class="campo" name="t" autocomplete="off" autocapitalize="sentences" enterkeyhint="send" aria-label="Escreva a sua resposta" placeholder="Escreva aqui"><button class="btn">Enviar</button></form><span id="micnota" hidden></span><div class="botoes">`;
async function papo(quem, cena) {
  const l = L(), d = D[l], c = cena && d.cenas.find(x => x.id === cena), pers = `${l}|${chave(quem)}`, voltou = Object.values(P.papos).some(p => p.L === l && p.quem === quem && !p.cena), f = Gente.fundo(quem);
  S = { L: l, quem, cena, id: novoId(), ks: [pacoteDe(l, quem)], pers, falas: 0, certas: 0, corr: [], m: [], hist: [], vez: 0, micOk: false };
  const cfg = P.cfg;
  abre(`<div class="topo"><button class="x" data-a="sai" aria-label="Sair da conversa">×</button><div><b>${esc(quem)}</b><small>${esc(c ? c.missao : BIO[quem] || '')}</small></div><button data-a="opc" data-k="trad" aria-pressed="${cfg.trad[l]}">Tradução</button></div>
  <div class="palco" style="background:${f.cor}">${f.svg}${Gente.pessoa(quem)}<span class="estado" hidden></span></div><div class="fio" aria-live="polite"></div>
  ${doca}<button class="lado" data-a="opc" data-k="dicas" aria-pressed="${cfg.dicas[l]}">O que dizer?</button><button class="mic" data-a="mic" aria-label="Falar">${I.mic}</button><button class="lado" data-a="teclado" aria-expanded="false">Escrever</button></div></div>`);
  Ouvido.temJeito(l).then(j => { if (j === 'local') Ouvido.abre(l).catch(() => {}); });
  const [cer, r] = C.comeca(d, l, { quem: chave(quem), cena, voltou, evitar: new Set(cena ? [] : P.ditas[pers] || []) }); S.c = cer;
  await turno(r);
}
const poe = (h, cls) => { const f = $('.fio'); if (!f) return; const e = document.createElement('div'); e.className = cls || ''; e.innerHTML = h; f.append(e); f.scrollTo({ top: f.scrollHeight, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); return e; };
const bolha = x => `<p lang="${S.L}">${esc(x.t)}</p><p class="pt" ${P.cfg.trad[S.L] ? '' : 'hidden'}>${esc(x.p)}</p><div class="row"><button class="mini" data-a="ouvir" data-t="${esc(x.t)}">${I.som}Ouvir</button><button class="mini" data-a="ouvir" data-t="${esc(x.t)}" data-s="1">Devagar</button></div>`;
async function turno(r) {
  const eu = S, v = ++S.vez; S.m = r.m || []; $('.dicas')?.remove();
  for (const x of r.linhas) {
    if (S !== eu || v !== S.vez) return;
    poe(bolha(x), 'msg dela' + S.falas); S.hist.push({ de: 'ela', t: x.t }); S.dito = x.t;
    await diz(x.t, S.L, S.ks, { devagar: r.devagar || P.cfg.lento[S.L] }); if (S === eu && v === S.vez) await espera(160);
  }
  if (S !== eu || v !== S.vez) return;
  if (r.fim) { await espera(500); if (S === eu) resumo(true); return; }
  dicas(); if (P.cfg.livre && S.micOk && !ouve) falar();
}
function dicas() { $('.dicas')?.remove(); if (!S?.m.length || !P.cfg.dicas[S.L]) return; poe(`<h3>Você pode dizer algo assim. Toque para ouvir.</h3>${S.m.slice(0, 3).map(x => `<button data-a="ouvir" data-d="1" data-t="${esc(x.t)}">${I.som}<span><span lang="${S.L}">${esc(x.t)}</span><small>${esc(x.p)}</small></span></button>`).join('')}`, 'dicas'); }
async function falar() {
  if (ouve) return ouve.acaba();
  const eu = S; if (!S.treino) S.vez++; let viva = null;
  const t = await ouvir(x => { if (!x || S !== eu) return; if (S.treino) { const e = $('#ouvi'); if (e) e.textContent = x; return; } viva ||= poe('', 'msg eu vivo'); viva.textContent = x; const f = $('.fio'); f.scrollTop = f.scrollHeight; });
  viva?.remove(); if (S !== eu || t === null) return;
  S.micOk = true; const a = ajeita(t, S.L);
  if (!a) { avisa('Não entendi. Toque no microfone e fale mais perto, de preferência uma frase inteira.'); S.micOk = false; return; }
  S.treino ? S.treino.responde(a) : diga(a);
}
const marcado = (a, b) => C.difere(a, b).map(([w, m]) => m ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ');
function cartao(k) { return k.ok ? 'Não achei erro.' : `<h3>Fica melhor assim</h3><p class="certo" lang="${S.L}">${marcado(k.de, k.para)}</p>${k.notas.length ? `<ul>${k.notas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}<div class="row" style="margin:-4px 0 -6px -8px"><button class="mini" data-a="ouvir" data-t="${esc(k.para)}" data-n="1">${I.som}Ouvir o certo</button></div>`; }
const foto = c => ({ ...c, ditas: new Set(c.ditas), usados: new Set(c.usados), guardados: [...c.guardados], reag: [...c.reag] });
async function diga(t) {
  if (!S?.c || S.ocupado) return; const eu = S; calar(); ouve?.larga(); S.vez++; $('.dicas')?.remove(); $('.refaz')?.remove();
  t = t.trim().slice(0, 400); t = t[0].toUpperCase() + t.slice(1);
  S.antes = { c: foto(S.c), falas: S.falas, certas: S.certas, corr: S.corr.length, hist: S.hist.length, m: S.m };
  S.falas++; S.hist.push({ de: 'eu', t });
  poe(`<p lang="${S.L}">${esc(t)}</p>`, 'msg eu');
  let k, r;
  if (window.Online?.conversa) {
    S.ocupado = true; const est = $('.estado'); est.textContent = 'Pensando'; est.hidden = false;
    const o = await window.Online.conversa(S).catch(() => null); if (S !== eu) return; S.ocupado = false; est.hidden = true;
    if (o) { k = { ok: !o.correcao, de: t, para: o.correcao?.para || t, notas: o.correcao?.notas || [] }; r = o; }
  }
  k ||= C.corrige(t, S.L); r ||= C.responde(S.c, t);
  if (k.ok) S.certas++; else { S.corr.push(k); guardaErro(k); }
  poe(cartao(k), 'corr' + (k.ok ? ' bom' : ''));
  poe('Não foi isso que eu disse', 'refaz').outerHTML = '<button class="refaz mini" style="align-self:flex-end;margin-top:-6px" data-a="refaz">Não foi isso que eu disse</button>';
  ganha(5); anota(); await espera(k.ok ? 350 : 1100); if (S === eu) turno(r);
}
function guardaErro(k) { const i = S.L + '|' + C.limpo(k.para); P.erros[i] = { L: S.L, de: k.de, para: k.para, notas: k.notas, s: 0, due: dia(), em: Date.now() }; const e = Object.entries(P.erros); if (e.length > 400) { e.sort((a, b) => a[1].em - b[1].em); delete P.erros[e[0][0]]; } salva(); }
function anota(fim) { if (!S?.falas) return; P.papos[S.id] = { L: S.L, quem: S.quem, cena: S.cena || '', em: P.papos[S.id]?.em || Date.now(), falas: S.falas, certas: S.certas, fim: !!fim, corr: S.corr.slice(-20).map(({ de, para, notas }) => ({ de, para, notas })) }; if (!S.cena) P.ditas[S.pers] = [...new Set([...(P.ditas[S.pers] || []), ...S.c.ditas])].slice(-60); const e = Object.entries(P.papos); if (e.length > 300) for (const [, p] of e.sort((a, b) => a[1].em - b[1].em).slice(0, e.length - 300)) p.corr = []; salva(); }
function refaz() { // o app ouviu errado: volta uma fala e deixa você arrumar o texto
  const a = S.antes; if (!a || S.ocupado) return; calar(); ouve?.larga(); S.vez++;
  const dito = S.hist[a.hist].t; for (const k of S.corr.slice(a.corr)) delete P.erros[S.L + '|' + C.limpo(k.para)];
  Object.assign(S, { c: a.c, falas: a.falas, certas: a.certas, m: a.m, antes: null }); S.corr.length = a.corr; S.hist.length = a.hist;
  const f = $('.fio'), eus = f.querySelectorAll('.msg.eu'), u = eus[eus.length - 1]; while (u.nextSibling) u.nextSibling.remove(); u.remove();
  const d = P.dias[dia()]; if (d?.[P.apar]) d[P.apar] = Math.max(0, d[P.apar] - 5); if (S.falas) anota(); else delete P.papos[S.id]; salva(); topo();
  escreve(true); const i = $('.escreve input'); i.value = dito; i.select(); dicas();
}
function resumo(fim, p) {
  const x = p || S; if (!p) anota(fim); const l = x.L, corr = x.corr || [], c = x.cena && D[l].cenas.find(c => c.id === x.cena); if (!p) S.acabou = true; else S = { L: l, ks: [], c: null, corr };
  const uni = [...new Map(corr.map(k => [k.para, k])).values()];
  S.lista = uni;
  abre(`<div class="topo"><button class="x" data-a="fecha" aria-label="Fechar">×</button><div><b>${p ? 'Como foi' : fim ? 'Fim da conversa' : 'Conversa até aqui'}</b></div></div><div class="folha"><div>${p ? '' : capy}<h1 style="text-align:center">${c && fim ? 'Situação resolvida!' : x.falas === 1 ? 'Você falou uma vez' : `Você falou ${x.falas} vezes`}</h1>
  <div class="nums" style="text-align:center"><div><b>${x.falas}</b>${x.falas === 1 ? 'fala' : 'falas'}</div><div><b>${x.certas}</b>sem erro achado</div><div><b>+${x.falas * 5}</b>pontos</div></div>
  ${uni.length ? `<h2>O que ajustar</h2>${uni.map(k => `<div class="corr" style="max-width:none"><p style="text-decoration:line-through;text-decoration-thickness:1px;color:var(--soft)" lang="${l}">${esc(k.de)}</p>${cartao({ ...k, ok: false }).replace('<h3>Fica melhor assim</h3>', '')}</div>`).join('')}` : '<p style="text-align:center">Não achei erro nas suas falas.</p>'}</div></div>
  <div class="doca"><div class="row">${uni.length ? `<button class="btn" style="flex:1 1 200px" data-a="treinalista">Treinar ${uni.length === 1 ? 'esta frase' : `estas ${uni.length} frases`}</button>` : ''}<button class="btn alt" style="flex:1 1 140px" data-a="fecha">Voltar</button></div></div>`, true);
}

// ---------- treino de fala ----------
const embaralha = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function frasesDe(l, { t, c }) { const a = t ? D[l].temas.find(x => x.id === t) : D[l].cenas.find(x => x.id === c), m = [...(a.nos || []), ...(a.ganchos || [])].flatMap(n => [...n.m, ...(n.se || []).flatMap(s => s.m)]); return embaralha([...new Map(m.map(x => [x.t, x])).values()]).slice(0, 8); }
function treina(itens, l = L()) { S = { L: l, ks: [l + '-dicas'], treino: { itens, i: 0, bons: 0 }, micOk: false }; S.treino.responde = respondeTreino; Ouvido.temJeito(l).then(j => { if (j === 'local') Ouvido.abre(l).catch(() => {}); }); passo(); }
function passo() {
  const T = S.treino, x = T.itens[T.i]; if (!x) return fimTreino(); T.viu = false; T.tent = 0;
  abre(`<div class="topo"><button class="x" data-a="fecha" aria-label="Fechar">×</button><div class="barra" role="img" aria-label="${T.i + 1} de ${T.itens.length}"><i style="transform:scaleX(${T.i / T.itens.length})"></i></div></div>
  <div class="folha"><div><h1>${x.de ? 'Diga do jeito certo' : 'Ouça e repita'}</h1><div class="pedida" lang="${S.L}">${x.de ? `<small lang="pt-BR">Você tinha dito</small><span>${esc(x.de)}</span>` : `<span id="frase">${esc(x.t)}</span><small lang="pt-BR">${esc(x.p)}</small><span class="row" style="margin-left:-8px"><button class="mini" data-a="ouvir" data-d="1" data-t="${esc(x.t)}">${I.som}Ouvir</button><button class="mini" data-a="ouvir" data-d="1" data-s="1" data-t="${esc(x.t)}">Devagar</button></span>`}</div>
  ${x.de && x.notas?.[0] ? `<p><b>Dica:</b> ${esc(x.notas[0])}</p>` : ''}<p id="ouvi" lang="${S.L}" style="font-size:19px;font-weight:600;min-height:28px"></p><div id="veio" aria-live="polite"></div></div></div>
  ${doca}<button class="lado" data-a="${x.de ? 'mostra' : 'pula'}">${x.de ? 'Ver a resposta' : 'Pular'}</button><button class="mic" data-a="mic" aria-label="Falar">${I.mic}</button><button class="lado" data-a="teclado" aria-expanded="false">Escrever</button></div></div>`, true);
  $('#micnota').hidden = false; $('#micnota').style.textAlign = 'center'; $('#micnota').textContent = 'Toque no microfone e fale';
  if (!x.de) diz(x.t, S.L, S.ks, { devagar: P.cfg.lento[S.L] });
}
function respondeTreino(t) {
  const T = S.treino, x = T.itens[T.i], alvo = x.de ? x.para : x.t, r = C.confere(alvo, t, S.L), bom = r.nota >= 85; T.tent++;
  $('#ouvi').textContent = ''; const falta = new Set(r.faltou); setTimeout(() => $('#veio')?.scrollIntoView({ block: 'nearest' }), 30); const pinta = alvo.split(' ').map(w => C.limpo(w).split(' ').some(y => falta.has(y)) ? `<mark class="f">${esc(w)}</mark>` : esc(w)).join(' ');
  if (!x.de) $('#frase').innerHTML = pinta;
  $('#veio').innerHTML = `<div class="veio ${bom ? 'r' : ''}"><b>${bom ? 'Isso mesmo!' : r.nota >= 50 ? 'Quase' : 'Ainda não'}</b><span>Eu ouvi: <span lang="${S.L}">${esc(t)}</span></span>${x.de && (bom || T.tent > 1) ? `<span class="pedida" style="padding:8px 0;background:none;font-size:20px" lang="${S.L}">${pinta}</span>` : ''}${!bom ? `<span>${x.de && T.tent < 2 ? 'Tente mais uma vez, ou veja a resposta.' : 'As palavras marcadas não chegaram direito. Tente de novo.'}</span>` : ''}</div>`;
  if (bom) { if (!T.viu && T.tent <= 2) T.bons++; ganha(5); agenda(x, !T.viu && T.tent <= 2); segue('Continuar'); } else if (T.tent > 1) { T.viu = true; segue('Seguir assim', x); }
}
function segue(t, erra) { let b = $('#segue'); if (!b) { b = document.createElement('button'); b.id = 'segue'; b.className = 'btn'; $('.doca').prepend(b); } b.textContent = t; b.dataset.a = erra ? 'seguemal' : 'segue'; if (!erra) { $('.doca .botoes').hidden = true; $('.escreve').hidden = true; $('#micnota').hidden = true; b.focus(); } }
function agenda(x, bom) { const e = x.i && P.erros[x.i]; if (!e) return; e.s = bom ? Math.min(e.s + 1, PASSO.length - 1) : 0; e.due = dia(bom ? PASSO[e.s] : 1); e.em = Date.now(); salva(); }
function fimTreino() { const T = S.treino; S.treino = { itens: [] }; abre(`<div class="topo"><button class="x" data-a="fecha" aria-label="Fechar">×</button><div><b>Treino feito</b></div></div><div class="folha"><div>${capy}<h1 style="text-align:center">${T.bons} de ${T.itens.length} sem ajuda</h1><p style="text-align:center">${T.itens[0]?.de ? 'As que você acertou voltam daqui a alguns dias. As outras voltam amanhã.' : 'Agora use essas frases numa conversa.'}</p></div></div><div class="doca"><button class="btn" data-a="fecha">Voltar</button></div>`, true); }
const itensErro = r => r.slice(0, 12).map(([i, e]) => ({ i, de: e.de, para: e.para, notas: e.notas }));

// ---------- botões ----------
const A = {
  idioma: b => { if (P.cfg.L === b.dataset.l) return; P.cfg.L = b.dataset.l; salva(); desenha(); },
  aba: b => { aba = b.dataset.v; desenha(); scrollTo(0, 0); },
  com: b => { P.cfg.com[L()] = b.dataset.q; salva(); desenha(); },
  papo: b => papo(b.dataset.q, b.dataset.c),
  mic: () => falar(),
  teclado: b => escreve(b.getAttribute('aria-expanded') !== 'true'),
  ouvir: b => { ouve?.larga(); if (S) S.vez++; diz(b.dataset.t, S.L, b.dataset.n ? [] : b.dataset.d ? [S.L + '-dicas'] : S.ks, { devagar: !!b.dataset.s, boca: !b.dataset.d && !b.dataset.n }).then(ok => { if (!ok && b.dataset.n && !vozes().some(v => v.lang.startsWith(S?.L))) avisa('Este aparelho não tem voz instalada para esta frase.'); if (S?.c && !S.acabou && !$('.dicas') && !ouve) dicas(); }); },
  refaz, sai: () => S?.falas ? resumo(false) : fecha(), fecha: () => fecha(),
  opc: b => { const o = P.cfg[b.dataset.k]; o[S.L] = !o[S.L]; salva(); b.setAttribute('aria-pressed', o[S.L]); if (b.dataset.k === 'trad') document.querySelectorAll('.pt').forEach(e => e.hidden = !o[S.L]); else dicas(); },
  rever: () => treina(itensErro(paraRever(L()))),
  treinalista: () => { const l = S.L; treina(S.lista.slice(0, 12).map(k => ({ i: l + '|' + C.limpo(k.para), de: k.de, para: k.para, notas: k.notas })), l); },
  repete: b => treina(frasesDe(L(), { t: b.dataset.t, c: b.dataset.c })),
  segue: () => { S.treino.i++; passo(); }, seguemal: () => { agenda(S.treino.itens[S.treino.i], false); S.treino.i++; passo(); }, pula: () => { S.treino.i++; passo(); },
  mostra: () => { const x = S.treino.itens[S.treino.i]; S.treino.viu = true; $('#veio').innerHTML = `<div class="pedida" lang="${S.L}"><span>${marcado(x.de, x.para)}</span><button class="mini" style="justify-self:start;margin-left:-8px" data-a="ouvir" data-n="1" data-t="${esc(x.para)}">${I.som}Ouvir</button><small lang="pt-BR">Agora fale você.</small></div>`; segue('Seguir assim', x); $('#veio').scrollIntoView({ block: 'nearest' }); },
  verpapo: b => { const p = P.papos[b.dataset.i]; if (p) resumo(p.fim, p); },
  baixa: b => baixar(b.dataset.l), parabaixa: () => Ouvido.para(),
  apaga: async b => { await Ouvido.apaga(b.dataset.l); pintaBaixa(); avisa(`${NOME[b.dataset.l][0].toUpperCase() + NOME[b.dataset.l].slice(1)} apagado deste aparelho. Seu progresso continua aqui.`); },
  tentamodelo: () => { Ouvido.tentaDeNovo(); pintaBaixa(); },
  liga: b => { const k = b.dataset.k, l = L(); if (k === 'livre') P.cfg.livre = !P.cfg.livre; else P.cfg[k][l] = !P.cfg[k][l]; salva(); b.setAttribute('aria-checked', k === 'livre' ? P.cfg.livre : P.cfg[k][l]); },
  pausa: b => { P.cfg.pausa = +b.dataset.v; salva(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  tema: b => { P.cfg.tema = b.dataset.v; salva(); topo(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  testasom: async () => { const l = L(), q = P.cfg.com[l], ok = await diz(D[l].oi[chave(q)][0].t, l, [pacoteDe(l, q)]); const e = $('#teste'); if (e) e.textContent = ok ? 'O som tocou até o fim. Se você não ouviu, aumente o volume de mídia.' : 'O som não tocou. Confira a internet ou baixe o idioma acima.'; },
  testamic: async () => { const e = $('#teste'); if (ouve) return ouve.acaba(); calar(); S = { L: L() }; e.textContent = 'Abrindo o microfone'; const s = ouve = Ouvido.escuta({ L: L(), pausa: P.cfg.pausa, aoVivo: t => e.textContent = 'Estou ouvindo: ' + t, estado: x => { if (x === 'ouvindo') e.textContent = `Pode falar em ${NOME[L()]}.`; } }); try { const t = await s.fim; if (t !== null) e.textContent = t ? 'Eu ouvi: ' + t : 'Não ouvi nada. Fale mais perto do microfone.'; } catch (x) { e.textContent = ERRO[x.code] || `Para eu te ouvir, baixe o ${NOME[L()]} acima.`; } if (ouve === s) ouve = null; if (S && !S.c && !S.treino) S = null; },
  exporta: async () => { const nome = `prosa-${dia()}.json`, b = new Blob([JSON.stringify(P)], { type: 'application/json' }); if (window.claude && !window.Online?.salva) return avisa('Para exportar, abra esta página no computador.'); if (window.Online?.salva) return window.Online.salva(nome, b).catch(() => avisa('Não consegui salvar o arquivo.')); const f = new File([b], nome, { type: 'application/json' }); if (iphone && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(() => {}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); avisa('Progresso exportado.'); },
  importa: () => $('#arquivo').click()
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b); });
document.addEventListener('submit', e => { e.preventDefault(); const i = e.target.elements.t, t = i.value.trim(); if (!t || !S || S.ocupado) return; i.value = ''; S.micOk = false; ouve?.larga(); S.treino ? S.treino.responde(t) : diga(t); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#papo').hidden) (S?.c && !S.acabou ? A.sai() : fecha()); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { ouve?.larga(); if (S) S.micOk = false; calar(); } });
$('#arquivo').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (o?.v !== 1 || !o.dias || !o.papos) throw 0; junta(o); salva(); desenha(); avisa('Progresso somado ao deste aparelho.'); } catch { avisa('Este arquivo não é um progresso do Prosa.'); } };
// com o teclado do celular aberto, a conversa encolhe para caber acima dele
const vv = window.visualViewport; vv?.addEventListener('resize', () => { const p = $('#papo'), tec = innerHeight - vv.height > 120; p.style.height = tec ? vv.height + 'px' : ''; p.classList.toggle('tecla', tec); if (tec) { scrollTo(0, 0); const f = $('.fio'); if (f) f.scrollTop = f.scrollHeight; } });
desenha();
window.Prosa = { avisa, desenha };
if ('serviceWorker' in navigator && !window.claude && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
