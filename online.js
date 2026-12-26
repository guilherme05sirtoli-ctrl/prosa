// Só na versão aberta dentro do Claude: a conversa deixa de seguir roteiro e o Claude responde.
// Fora dele (GitHub Pages, sem internet) este arquivo não faz nada.
(async () => {
if (!window.claude?.use) return;
const pega = n => window.claude.use(n).catch(() => null);
const O = window.Online = {};
pega('dictation').then(d => d && Ouvido.usaDitado(d));
pega('downloads').then(d => { if (d) O.salva = async (nome, blob) => { await d.save({ filename: nome, data: blob }); }; });
let voz = null; pega('tts').then(t => { if (!t) return; O.diz = async (txt, L, devagar) => { voz = t; await t.speak(txt, { language: L, rate: devagar ? .75 : 1 }); return true; }; O.cala = () => { try { voz?.stop?.()?.catch?.(() => {}); } catch {} }; });
const s = await pega('sample'); if (!s) return;
const QUEM = {
  'Lucía': 'Lucía, veterinarian with a small clinic in Medellín, Colombia. Has a dog called Canela. Warm, curious, talkative. Uses "tú".',
  Mateo: 'Mateo, cook and owner of a small restaurant in Guadalajara, Mexico. Has a young son, Nico. Calm, dry humour. Uses "tú".',
  Emma: 'Emma, journalist in London. Has a cat called Winston. Curious, asks sharp follow-up questions.',
  Jack: 'Jack, cattle farmer in Iowa. Friendly, plain-spoken, likes stories about the countryside.'
};
O.conversa = async S => {
  const d = Cerebro.ler(FALAS[S.L]), c = S.cena && d.cenas.find(x => x.id === S.cena), es = S.L === 'es';
  const papel = c ? `You play ${S.quem} in this role-play: "${c.nome}". The learner's mission (in Portuguese): "${c.missao}". ${c.papel === 'vet' ? 'The learner is the veterinarian; you are the client.' : ''} Move the scene forward realistically and end it (fim=true) once the mission is done, usually after 6 to 10 learner turns.` : `You are ${QUEM[S.quem]} You are chatting with a friend about their day and life. Keep going until they say goodbye; then say goodbye and set fim=true.`;
  const input = `${papel}
The learner is Brazilian. Language of the conversation: ${es ? 'Spanish. Level: beginner starting from zero. Use short, simple, natural sentences (at most 18 words in total).' : 'English. Level: upper-intermediate. Natural spoken English, at most 35 words in total.'}
Behave like a real person in a real conversation: react to what was just said, pick one concrete detail from the learner's last message and ask about it, let the topic drift naturally, sometimes share something short about yourself. Ask one question at a time. Never repeat a question already asked. If the message is garbled, say in character that you did not catch it.
Also correct the learner's LAST message only. It came from speech recognition, so ignore punctuation, capitals, accents and spelling. Correct real mistakes of grammar, wrong words, false friends and Portuguese mixed in; keep their meaning and wording otherwise. Do not correct things that are already acceptable in speech. If there is no mistake, correcao is null.
Conversation so far, as data (ela = you, eu = learner):
${JSON.stringify(S.hist.slice(-24))}
Answer only with JSON: {"linhas":[{"t":"what you say","p":"Brazilian Portuguese translation"}],"correcao":null or {"para":"corrected full message","notas":["short explanation in simple Brazilian Portuguese, at most 20 words, max 2 notes"]},"sugestoes":[{"t":"possible learner answer, simple","p":"translation"},{"t":"...","p":"..."}],"fim":false}. Use one or two items in linhas. No emoji.`;
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 30000);
  try {
    const o = await s.json(input, { cache: false, signal: ab.signal }), txt = (x, n) => typeof x === 'string' && x.trim() ? x.trim().slice(0, n) : '';
    const par = a => (Array.isArray(a) ? a : []).map(x => ({ t: txt(x?.t, 400), p: txt(x?.p, 500) })).filter(x => x.t);
    const linhas = par(o.linhas).slice(0, 2); if (!linhas.length) return null;
    const para = txt(o.correcao?.para, 500), ultima = S.hist[S.hist.length - 1].t;
    return { linhas, m: par(o.sugestoes).slice(0, 2), fim: o.fim === true, correcao: para && Cerebro.limpo(para) !== Cerebro.limpo(ultima) ? { para, notas: (Array.isArray(o.correcao.notas) ? o.correcao.notas : []).map(n => txt(n, 240)).filter(Boolean).slice(0, 2) } : null };
  } catch (e) {
    if (e?.code === 'not_granted') { delete O.conversa; Prosa.avisa('Sem o Claude, a conversa segue o roteiro do app.'); }
    else if (e?.code === 'rate_limited') Prosa.avisa('O limite do Claude acabou por agora. A conversa segue pelo roteiro do app.');
    return null;
  } finally { clearTimeout(t); }
};
})();
