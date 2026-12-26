// Lógica pura, sem tela: lê as conversas, conduz o papo e corrige o que foi dito.
window.Cerebro = (() => {
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const limpo = s => semAcento(String(s).toLowerCase()).replace(/[’‘`´]/g, "'").replace(/[^\p{L}\p{N}' ]/gu, ' ').replace(/\s+/g, ' ').trim();
const acha = src => new RegExp(`(?:^| )(?:${src})(?= |$)`);
const sorteia = a => a[Math.floor(Math.random() * a.length)];

// ---------- leitura dos arquivos fala-*.js ----------
const par = s => { const i = s.indexOf('='); return { t: s.slice(0, i).trim(), p: s.slice(i + 1).trim() }; };
function ler(txt) {
  const d = { temas: [], cenas: [], r: {}, oi: {} };
  let alvo = null, no = null;
  for (const linha of txt.split('\n')) {
    const k = linha[0], resto = linha.slice(2).trim(), pt = resto.split(/ > /);
    if (k === '#') { const [id, nome, re] = resto.split(/ \| /); d.temas.push(alvo = { id, nome, re: acha(re.trim()), volta: null, ganchos: [], nos: [], eu: {} }); }
    else if (k === '@') { const [id, nome, missao, quem, papel] = resto.split(/ \| /); d.cenas.push(alvo = { id, nome, missao, quem: quem.trim(), papel, nos: [] }); }
    else if (k === 'b') alvo.volta = { ...par(pt[0]), m: pt.slice(1).map(par) };
    else if (k === 'h') alvo.ganchos.push({ re: acha(pt[0]), ...par(pt[1]), m: pt.slice(2).map(par) });
    else if (k === 'q') alvo.nos.push(no = { ...par(pt[0]), m: pt.slice(1).map(par), se: [] });
    else if (k === '+') no.se.push({ re: acha(pt[0]), ...par(pt[1]), m: pt.slice(2).map(par) });
    else if (k === 'y') { const i = resto.indexOf(' '); alvo.eu[resto.slice(0, i)] = par(resto.slice(i + 1)); }
    else if (k === 'e') alvo.fim = par(resto);
    else if (k === 'r' || k === 'i') { const [n, l] = resto.split(/ \| /); (k === 'r' ? d.r : d.oi)[n.trim()] = l.split(/ ; /).map(par); }
  }
  return d;
}

// ---------- entender a resposta ----------
const SENT = {
  es: { bom: 'bien|buen[oa]?s?|feliz|genial|excelente|increible|divertid[oa]|content[oa]|encanta\\w*|perfect[oa]|maravillos[oa]|alegre|lind[oa]|mejor|logre|gane|termine', ruim: 'mal|mal[oa]s?|triste|cansad[oa]|dificil\\w*|enferm[oa]|duele\\w*|aburrid[oa]|estresad[oa]|horrible|problema\\w*|perdi|murio|terrible|pesad[oa]|agotad[oa]|peor|miedo|solo y triste', nao: 'no|nunca|nada|tampoco' },
  en: { bom: 'good|great|nice|happy|amazing|awesome|love[ds]?|excited|fun|perfect|wonderful|excellent|better|proud|won|enjoyed', ruim: "bad|sad|tired|difficult|hard|sick|hurts?|boring|stress\\w*|horrible|problems?|lost|died|terrible|awful|worse|exhaust\\w*|busy|afraid", nao: "not|never|no|don't|didn't|isn't|wasn't|nothing" }
};
const META = {
  es: { repete: 'repit\\w*|repet\\w*|otra vez|no entend\\w*|no entiendo|no te entend\\w*|mas despacio|mas lento|como dice\\w*|que significa', tchau: 'adios|chao|hasta luego|hasta manana|me voy|tengo que irme|nos vemos|hasta la proxima', valeu: 'gracias', volta: '(?:y|e) (?:tu|vos|usted|ustedes|a ti|contigo)', q: /^(?:y |pero |oye )?(?:que|cual|de donde|donde|como|cuantos|cuantas|tienes|eres|te gustan?|vives|trabajas|prefieres|por que|tu)(?= )/, tu: 'tu|te|ti|tus|eres|tienes|haces|vives|estas|prefieres|trabajas|estudias|comes|usted' },
  en: { repete: "repeat\\w*|say (?:that|it) again|(?:don't|didn't|do not|did not|can't) (?:understand|get it|catch that)|pardon|slower|more slowly|what does \\w+ mean|come again", tchau: "bye|goodbye|see you(?: later| soon| tomorrow)?|i have to go|i've got to go|i gotta go|gotta go|talk to you later", valeu: 'thank you|thanks', volta: '(?:what|how) about you|and you|and yours|(?:what|how) about yours', q: /^(?:and |but |so |well )?(?:do|are|have|what|what's|where|where's|how|who|can|did|which|why|when|is)(?= )/, tu: 'you|your|yours|you\'re' }
};
const T = {}; for (const L in SENT) { T[L] = {}; for (const k in SENT[L]) T[L][k] = acha(SENT[L][k]); for (const k of ['repete', 'tchau', 'valeu', 'volta', 'tu']) T[L][k] = acha(META[L][k]); T[L].q = META[L].q; }
function humor(u, L) {
  const b = T[L].bom.test(u), r = T[L].ruim.test(u), n = T[L].nao.test(u);
  if (r && !b) return n ? 'neutro' : 'ruim';
  if (b && !r) return n ? 'neutro' : 'bom';
  return 'neutro';
}

// ---------- conduzir a conversa ----------
// c.ditas guarda o que o personagem já disse, para nunca repetir na mesma conversa.
function comeca(d, L, op) { // op: {quem, cena, voltou, evitar:Set}
  const c = { d, L, quem: op.quem, cena: op.cena ? d.cenas.find(x => x.id === op.cena) : null, i: 0, ditas: new Set(), evitar: op.evitar || new Set(), tema: null, fundo: 0, guardados: [], usados: new Set(), falas: 0, ultima: null, reag: [], acabou: false };
  if (c.cena) return [c, solta(c, [], c.cena.nos[0])];
  c.tema = d.temas[0]; c.usados.add(c.tema.id);
  const oi = d.oi[c.quem][op.voltou ? 1 : 0];
  return [c, solta(c, [oi], c.tema.nos[0])];
}
function solta(c, antes, q) {
  const linhas = [...antes, q].filter(Boolean).map(({ t, p }) => ({ t, p }));
  if (q) { c.ditas.add(q.t); c.ultima = q; }
  return { linhas, m: q?.m || [], fim: c.acabou };
}
function reage(c, tipo) {
  const op = c.d.r[tipo].filter(x => !c.reag.includes(x.t)), x = sorteia(op.length ? op : c.d.r[tipo]);
  c.reag = [x.t, ...c.reag].slice(0, 4);
  return x;
}
const VAZIAS = new Set('que cual como donde cuando para por con sin una uno los las del muy mas eres esta este hoy the you your what how when where which who are did does have has for and with would could like most more about that this from ever any been gusta gustan'.split(' '));
const conteudo = s => limpo(s).split(' ').filter(w => w.length > 3 && !VAZIAS.has(w));
const parente = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i >= 3 && i >= Math.min(a.length, b.length) * .6; };
// a pessoa já contou isso? compara as palavras da pergunta com as últimas falas
function jaContou(c, x) {
  if (!c.memoria?.length) return false;
  const q = conteudo(x.t), n = q.filter(w => c.memoria.some(m => m.some(v => parente(w, v)))).length;
  return q.length > 0 && n >= Math.min(2, q.length);
}
const nova = (c, x) => x && !c.ditas.has(x.t);
function responde(c, texto) {
  const u = limpo(texto), L = c.L, R = T[L]; c.falas++;
  c.memoria = [conteudo(u), ...(c.memoria || [])].slice(0, 4);
  const curta = u.split(' ').length <= 2;
  if (!u) return solta(c, [reage(c, c.cena ? 'naoentendiu' : 'naoentendi')], c.ultima);
  if (R.repete.test(u) && u.split(' ').length <= 9) return { ...solta(c, [reage(c, 'repete')], c.ultima), devagar: true };
  return c.cena ? cena(c, u) : livre(c, u, curta, /\?/.test(texto));
}
function cena(c, u) {
  const no = c.cena.nos[c.i], ramo = c.ultima === no && no.se.find(s => nova(c, s) && s.re.test(u));
  if (ramo) return solta(c, [], ramo);
  c.i++;
  if (c.i < c.cena.nos.length) return solta(c, [], c.cena.nos[c.i]);
  c.acabou = true;
  return { linhas: [c.cena.fim], m: [], fim: true };
}
function livre(c, u, curta, interroga) {
  const { d, L } = c, R = T[L];
  if (R.tchau.test(u) && u.split(' ').length <= 8) { c.acabou = true; return { linhas: [reage(c, 'tchau')], m: [], fim: true }; }
  // guarda todo assunto citado, para puxar agora ou voltar nele depois
  const citados = d.temas.slice(1, -1).filter(t => t.re.test(u));
  for (const t of citados) if (!c.usados.has(t.id) && !c.guardados.includes(t)) c.guardados.push(t);
  const pergunta = R.volta.test(u) || ((interroga || R.q.test(u)) && R.tu.test(u));
  const tom = humor(u, L), antes = [];
  if (pergunta) {
    const t = citados[0] || c.tema, eu = t.eu[c.quem];
    if (nova(c, eu)) { antes.push(eu); c.ditas.add(eu.t); } else antes.push(reage(c, 'pergunta'));
    const q = proxima(c, t); return solta(c, q.pre ? [...antes, q.pre] : antes, q.no);
  }
  if (c.ultima?.se) { const s = c.ultima.se.find(s => nova(c, s) && s.re.test(u)); if (s) { c.fundo++; return solta(c, [], s); } }
  // um detalhe da fala: primeiro no assunto atual, depois nos outros
  for (const t of [c.tema, ...citados.filter(x => x !== c.tema)]) {
    const g = t.ganchos.find(g => nova(c, g) && g.re.test(u));
    if (g && (t === c.tema || !c.usados.has(t.id))) { entra(c, t); return solta(c, [], g); }
  }
  if (R.valeu.test(u) && curta) antes.push(reage(c, 'valeu')); else antes.push(reage(c, tom));
  // resposta curta: às vezes pede mais, como uma pessoa faria
  if (curta && !c.pediu && c.falas > 1 && !R.valeu.test(u)) { c.pediu = 4; const m = reage(c, 'mais'); c.ultima = { ...m, m: c.ultima?.m || [] }; return { linhas: [antes[0], m], m: c.ultima.m, fim: false }; }
  if (c.pediu) c.pediu--;
  const novo = citados.find(t => !c.usados.has(t.id));
  if (novo) { entra(c, novo); const q = novo.nos.find(n => nova(c, n) && !jaContou(c, n)); if (q) { c.fundo++; return solta(c, antes, q); } }
  const q = proxima(c, c.tema);
  return solta(c, q.pre ? [antes[0], q.pre] : antes, q.no);
}
function entra(c, t) { if (c.tema !== t) { c.tema = t; c.fundo = 0; } c.usados.add(t.id); c.guardados = c.guardados.filter(x => x !== t); }
function proxima(c, t) {
  if (t !== c.tema) entra(c, t);
  if (c.fundo < 3) { const n = c.tema.nos.find(n => nova(c, n) && !c.evitar.has(n.t) && !jaContou(c, n)); if (n) { c.fundo++; return { no: n }; } }
  const g = c.guardados.find(x => nova(c, x.volta)); // memória: retoma o que ficou no ar
  if (g) { entra(c, g); return { no: g.volta }; }
  const livres = c.d.temas.slice(1).filter(x => !c.usados.has(x.id));
  const bons = livres.filter(x => x.nos.some(n => !c.evitar.has(n.t)));
  const x = sorteia(bons.length ? bons : livres);
  if (x) { entra(c, x); c.fundo = 1; return { pre: reage(c, 'muda'), no: x.nos.find(n => !c.evitar.has(n.t)) || x.nos[0] }; }
  const resto = c.d.temas.flatMap(x => x.nos).find(n => nova(c, n));
  if (resto) return { pre: reage(c, 'muda'), no: resto };
  c.acabou = true; return { no: reage(c, 'tchau') };
}

// ---------- correção ----------
// fim de palavra: ou o trecho já terminou em espaço, ou a próxima letra não continua a palavra
const A = '(?<![\\p{L}\'])', Z = '(?:(?<=[^\\p{L}\'])|(?![\\p{L}\']))';
const P = src => new RegExp(A + '(?:' + src + ')' + Z, 'giu');
const G = { es: [], en: [] };
const add = (L, src, por, nota) => G[L].push([typeof src === 'string' ? P(src) : src, por, nota]);

// --- espanhol: palavras que ainda são português
const PT = `eu yo|você tú|voce tú|vocês ustedes|nós nosotros|não no|nao no|sim sí|com con|em en|um un|uma una|do del|na en la|os los|ou o|meu mi|minha mi|meus mis|minhas mis|seu su|sua su|ontem ayer|hoje hoy|amanhã mañana|amanha mañana|trabalhei trabajé|trabalho trabajo|trabalhar trabajar|estudei estudié|falei hablé|falar hablar|falo hablo|fiz hice|fazer hacer|faço hago|foi fue|comprei compré|cheguei llegué|joguei jugué|jogar jugar|jogo juego|irmão hermano|irmao hermano|irmã hermana|irma hermana|irmãos hermanos|pai padre|mãe madre|mae madre|filho hijo|filha hija|avó abuela|avô abuelo|escola escuela|faculdade universidad|prova examen|dinheiro dinero|obrigado gracias|obrigada gracias|janela ventana|cedo temprano|bom bueno|boa buena|melhor mejor|maior mayor|também también|tambem también|então entonces|entao entonces|quando cuando|onde donde|quem quien|coisa cosa|coisas cosas|tudo todo|depois después|agora ahora|ainda todavía|só solo|sempre siempre|acho creo|tenho tengo|tem tiene|tinha tenía|quero quiero|posso puedo|vou voy|estou estoy|estava estaba|sou soy|moro vivo|feijão frijoles|feijao frijoles|frango pollo|peixe pescado|leite leche|pão pan|pao pan|queijo queso|cerveja cerveza|água agua|praia playa|cidade ciudad|fazenda finca|gado ganado|galinha gallina|porco cerdo|cavalo caballo|remédio medicamento|remedio medicamento|doente enfermo|chuva lluvia|quente caliente|viagem viaje|ônibus autobús|onibus autobús|assistir ver|assisti vi|filme película|livro libro|ler leer|futebol fútbol|gostaria me gustaría|preciso necesito|pouco poco|outro otro|outra otra|noite noche|mulher mujer|homem hombre|criança niño|crianças niños|esqueci olvidé|dormi dormí|comi comí|bebi bebí|muita mucha|muitos muchos|muitas muchas|amigos amigos|segunda-feira lunes|terça-feira martes|quarta-feira miércoles|quinta-feira jueves|sexta-feira viernes`.split('|').map(x => { const i = x.indexOf(' '); return [x.slice(0, i), x.slice(i + 1)]; }).filter(([a, b]) => a !== b);
const PTM = new Map(PT);
const SOACENTO = new Set(PT.filter(([a, b]) => semAcento(a) === semAcento(b)).map(x => x[0]));
add('es', '(?:yo |eu )?gosto (?:muito |mucho )?d(?:e|o|a|os|as) (el |la |los |las )?', (m, art) => 'me gusta ' + (art || (/(?:do) $/i.test(m) ? 'el ' : /da $/i.test(m) ? 'la ' : '')), 'Em espanhol não se "gosta de": a coisa é que agrada você. Me gusta el café.');
add('es', 'muito (trabajo|trabalho|calor|frío|frio|dinero|dinheiro|tiempo|tempo|sueño)', 'mucho $1', 'Antes de substantivo: mucho.');
add('es', 'e (?!h?i)', 'y ', '"E" em espanhol é y. Só vira e antes de som de i.');
add('es', 'muito(?= *(?:$|[.,!?])| (?:hoy|hoje|ayer|ontem|en|em|con|com|de|y|e|a|la|el|por|para))', 'mucho', 'Depois do verbo: mucho.');
add('es', 'muito', 'muy', '"Muito" é português. Antes de adjetivo se usa muy; depois do verbo, mucho.');
G.es.push([new RegExp(A + `(${PT.map(x => x[0]).sort((a, b) => b.length - a.length).join('|')})` + Z, 'giu'), (m, w) => PTM.get(w.toLowerCase()), m => SOACENTO.has(m.toLowerCase()) ? null : `"${m}" é português. Em espanhol: ${PTM.get(m.toLowerCase())}.`]);

const GUSTAR = 'me|te|le|nos|les';
add('es', 'yo (?:no )?me (gusta|gustan|encanta|encantan|duele)', (m, v) => `a mí ${/ no /i.test(m) ? 'no ' : ''}me ${v}`, 'Com gustar, encantar e doler não se usa "yo": a mí me gusta.');
add('es', '(?:yo )?gusto (?:mucho )?de (el |la |los |las )?', (m, a) => /l[oa]s /i.test(a || '') ? `me gustan ${a}` : `me gusta ${a || ''}`, 'Em espanhol não se "gosta de": a coisa é que agrada você. Me gusta la playa.');
add('es', `(?<!más )(${GUSTAR}) (gusta|gustan|gustó) (mucho )?de`, (m, a, v, k) => `${a} ${v}${k ? ' ' + k.trim() : ''}`, 'Gustar não leva "de": me gusta el fútbol.');
add('es', `(${GUSTAR}) (gusta|encanta|duele) (mucho )?(los|las|mis|tus|sus)`, (m, a, v, k, b) => `${a} ${v}n ${k || ''}${b}`, 'O verbo concorda com a coisa. Plural: me gustan los perros.');
add('es', `(${GUSTAR}) (gustan|encantan) (el|la|mi|tu)(?= \\p{L}+(?:$|[.,!?]))`, (m, a, v, b) => `${a} ${v.slice(0, -1)} ${b}`, 'O verbo concorda com a coisa. Singular: me gusta el café.');
add('es', '(voy|vas|va|vamos|van|iba|fui) ((?!lugar|hogar|mujer|ayer|bar|mar|militar|azar)\\p{L}{2,}(?:ar|er|ir))', '$1 a $2', 'Entre ir e o outro verbo entra "a": voy a comer.');
add('es', '(?:estoy|estou|estaba) con (hambre|sueño|sed|frío|frio|calor|miedo|prisa|dolor|ganas|fiebre)', (m, n) => `${/estaba/i.test(m) ? 'tenía' : 'tengo'} ${n}`, 'Fome, sono, frio e medo se "têm" em espanhol: tengo hambre.');
add('es', '(?:yo )?soy (cansad[oa]|enferm[oa]|triste|ocupad[oa]|preocupad[oa]|content[oa]|list[oa])', 'estoy $1', 'Estado passageiro usa estar: estoy cansado.');
add('es', 'est(?:oy|á|a) (brasileñ[oa]|estudiante|veterinari[oa]|médic[oa]|profesora?|soltero|soltera|alt[oa]|baj[oa])', (m, x) => `${/oy/i.test(m) ? 'soy' : 'es'} ${x}`, 'Profissão, origem e jeito de ser usam ser: soy brasileño.');
add('es', 'soy (\\p{L}+ (?:y \\p{L}+ )?años)', 'tengo $1', 'Idade usa tener: tengo veinte años.');
add('es', 'hice (\\p{L}+(?: y \\p{L}+)? años)', 'cumplí $1', 'Fazer aniversário é cumplir años.');
add('es', 'estoy (buen[oa])(?= *(?:$|[.,!?]))', 'estoy bien', 'Para dizer como você está: estoy bien. "Estoy bueno" quer dizer "sou gostoso".');
add('es', 'muy (trabajo|calor|frío|gente|hambre|sueño|dinero|tiempo|sed|miedo|agua|comida|ruido|tráfico|cosas|amigos|animales|personas)', (m, n) => `${/^(gente|hambre|sed|agua|comida)$/i.test(n) ? 'mucha' : /^(cosas|personas)$/i.test(n) ? 'muchas' : /s$/i.test(n) ? 'muchos' : 'mucho'} ${n}`, 'Antes de substantivo vai mucho/mucha. Muy só vem antes de adjetivo.');
add('es', 'mucho (cansad[oa]|buen[oa]|mal[oa]|feliz|triste|difícil|fácil|bonit[oa]|grande|pequeñ[oa]|ocupad[oa]|car[oa]|lejos|cerca|temprano|tarde|bien|mal|interesante|divertid[oa]|important[e])', 'muy $1', 'Antes de adjetivo vai muy: muy cansado.');
const MASC = 'café|té|jugo|vaso|plato|pedazo|poco|amigo|perro|gato|caballo|hermano|hijo|primo|tío|abuelo|novio|carro|coche|taxi|autobús|avión|viaje|hotel|cuarto|problema|día|mes|año|minuto|libro|curso|examen|profesor|trabajo|restaurante|bar|partido|equipo|pescado|pollo|sándwich|helado|postre|recibo|descuento|regalo|teléfono|celular|médico|remedio|medicamento|apartamento|barrio|lugar|país|idioma|proyecto|cliente|jefe|hombre|niño|momento|plan|sueño|dolor|animal';
add('es', `(uno|alguno|ninguno|primero|tercero|bueno|malo) (${MASC})`, (m, a, x) => `${{ uno: 'un', alguno: 'algún', ninguno: 'ningún', primero: 'primer', tercero: 'tercer', bueno: 'buen', malo: 'mal' }[a.toLowerCase()]} ${x}`, 'Antes de substantivo masculino a palavra perde o -o: un café, buen amigo, primer día.');
add('es', 'más (buen[oa]|bien)', 'mejor', 'Más bueno vira mejor.');
add('es', 'más (mal[oa]|mal)', 'peor', 'Más malo vira peor.');
add('es', '(?:en|no|na) (?:el |la )?(lunes|martes|miércoles|jueves|viernes|sábado|domingo)', 'el $1', 'Dia da semana vai só com o artigo: el lunes, sem "en".');
add('es', '(la|una|esta|mucha) (viaje|mensaje|color|dolor|árbol|puente|origen|equipaje|garaje|paisaje|lunes|martes|viernes|análisis|computador)', (m, a, n) => ({ la: 'el', una: 'un', esta: 'este', mucha: 'mucho' })[a.toLowerCase()] + ' ' + n, m => `"${m.split(' ').pop()}" é masculino em espanhol.`);
add('es', '(el|un|este|mucho) (leche|sal|sangre|nariz|costumbre|miel|señal|sonrisa|risa|gente|computadora|legumbre)', (m, a, n) => ({ el: 'la', un: 'una', este: 'esta', mucho: 'mucha' })[a.toLowerCase()] + ' ' + n, m => `"${m.split(' ').pop()}" é feminino em espanhol.`);
add('es', '(fui|fue|fuimos|voy|va|vamos|ir|vas) en (el|la|los|las|un|una|casa|mi)(?! (?:coche|carro|autobús|avión|tren|bicicleta|moto|metro|taxi|barco))', (m, v, a) => a.toLowerCase() === 'el' ? `${v} al` : `${v} a ${a}`, 'Quem vai, vai a algum lugar: fui a la playa.');
add('es', '(llegué|llegamos|llego|llegó|llegar) en', '$1 a', 'Llegar pede "a": llegué a casa.');
add('es', '(fui|voy|vamos|fuimos|viajé|ir|viajar) de (coche|carro|autobús|avión|tren|bicicleta|moto|metro|taxi)', '$1 en $2', 'Meio de transporte usa "en": voy en autobús.');
add('es', '(vi|visité|visitar|conocí|ayudé|ayudar|llamé|extraño|quiero mucho|busqué|encontré) (mi|mis|un|una) (madre|padre|mamá|papá|herman[oa]s?|abuel[oa]s?|amig[oa]s?|padres|hij[oa]s?|novi[oa]|espos[oa]|famili(?:a|ares)|prim[oa]s?|profesora?|jef[ea])', '$1 a $2 $3', 'Quando a ação cai sobre uma pessoa, entra "a": visité a mi abuela.');
add('es', 'la gente (son|están|tienen|hablan|quieren|van|trabajan|viven|hacen|comen)', (m, v) => 'la gente ' + ({ son: 'es', 'están': 'está', tienen: 'tiene', hablan: 'habla', quieren: 'quiere', van: 'va', trabajan: 'trabaja', viven: 'vive', hacen: 'hace', comen: 'come' })[v.toLowerCase()], 'La gente é singular: la gente es amable.');
add('es', 'tod[oa] mundo', 'todo el mundo', 'Todo mundo é todo el mundo.');
add('es', '(?:tenía|tiene|tenia) (mucha gente|muchas personas|mucho tráfico|una fiesta|un problema en)', (m, x) => (/^tiene/i.test(m) ? 'hay ' : 'había ') + x, 'Quando "ter" é "existir", use haber: había mucha gente.');
add('es', 'hacen (\\p{L}+ (?:años|días|meses|horas|semanas))', 'hace $1', 'Tempo passado usa hace, sempre no singular: hace dos años.');
add('es', '(?:yo )?me llamo es', 'me llamo', 'Diga me llamo Ana, ou mi nombre es Ana.');
add('es', '(?<!me )(?:yo )?levanté (a las|temprano|tarde)', 'me levanté $1', 'Levantarse leva "me": me levanté a las siete.');
add('es', '(?:yo )?(?:me )?acordé (a las|temprano|tarde)', 'me desperté $1', 'Acordar em espanhol é lembrar ou combinar. Acordar do sono é despertarse.');
add('es', 'tomé (?:el )?desayuno', 'desayuné', 'Tomar café da manhã é um verbo só: desayunar.');
add('es', '(peg(?:ué|ar|o)) (el|un) (autobús|taxi|tren|avión|metro)', (m, v, a, n) => `${{ 'pegué': 'tomé', pegar: 'tomar', pego: 'tomo' }[v.toLowerCase()]} ${a} ${n}`, 'Pegar em espanhol é bater ou colar. Transporte se "toma".');
add('es', '(?:brinqué|brincar|brinco) con', m => ({ brinqué: 'jugué', brincar: 'jugar', brinco: 'juego' })[m.split(' ')[0].toLowerCase()] + ' con', 'Brincar em espanhol é pular. Brincar é jugar.');
add('es', 'de el(?! \\p{Lu})', 'del', 'De + el vira del.');
add('es', 'a el(?! \\p{Lu})', 'al', 'A + el vira al.');
add('es', 'y (?=h?i(?!e))', 'e ', 'Antes de som de i, o y vira e: padre e hijo.');
// yo + verbo na 3ª pessoa; e "ayer" + verbo no presente
const VES = 'trabajo trabaja trabajé|estudio estudia estudié|hablo habla hablé|como come comí|vivo vive viví|tengo tiene tuve|quiero quiere quise|voy va fui|hago hace hice|soy es fui|estoy está estuve|puedo puede pude|juego juega jugué|duermo duerme dormí|salgo sale salí|veo ve vi|compro compra compré|cocino cocina cociné|necesito necesita necesité|prefiero prefiere preferí|creo cree creí|digo dice dije|sé sabe supe|llego llega llegué|tomo toma tomé|miro mira miré|leo lee leí|escucho escucha escuché|camino camina caminé|ayudo ayuda ayudé|viajo viaja viajé|termino termina terminé|empiezo empieza empecé'.split('|').map(x => x.split(' '));
const EU3 = new Map(VES.map(v => [v[1], v[0]])), AYER = new Map(VES.map(v => [v[0], v[2]]));
for (const [a, b] of [['fue', 'fui'], ['hizo', 'hice'], ['tuvo', 'tuve'], ['comió', 'comí'], ['trabajó', 'trabajé'], ['habló', 'hablé'], ['estuvo', 'estuve'], ['durmió', 'dormí'], ['llegó', 'llegué'], ['compró', 'compré'], ['salió', 'salí'], ['vio', 'vi']]) EU3.set(a, b);
add('es', `yo (no )?(${[...EU3.keys()].join('|')})`, (m, n, v) => `yo ${n || ''}${EU3.get(v.toLowerCase())}`, m => `Com yo o verbo muda: yo ${EU3.get(m.split(' ').pop().toLowerCase())}.`);
add('es', `(ayer|anoche|la semana pasada|el año pasado)(,? (?:yo )?(?:no )?)(${[...AYER.keys()].join('|')})`, (m, a, b, v) => a + b + AYER.get(v.toLowerCase()), 'Ação que terminou ontem vai no passado: ayer trabajé.');
add('es', `(${[...AYER.keys()].filter(v => !/^(como|soy|estoy|creo|sé|trabajo|estudio|camino)$/.test(v)).join('|')})((?: \\p{L}+){0,4} (?:ayer|anoche))`, (m, v, r) => AYER.get(v.toLowerCase()) + r, 'Ação que terminou ontem vai no passado: ayer fui.');

// --- inglês
const E3 = "go goes went|have has had|do does did|work works worked|live lives lived|like likes liked|want wants wanted|need needs needed|know knows knew|think thinks thought|make makes made|take takes took|get gets got|eat eats ate|see sees saw|say says said|come comes came|play plays played|study studies studied|watch watches watched|speak speaks spoke|buy buys bought|sleep sleeps slept|wake wakes woke|meet meets met|leave leaves left|feel feels felt|find finds found|tell tells told|give gives gave|write writes wrote|read reads read|run runs ran|drink drinks drank|teach teaches taught|help helps helped|call calls called|visit visits visited|cook cooks cooked|start starts started|finish finishes finished|talk talks talked|travel travels traveled|spend spends spent|try tries tried|arrive arrives arrived|lose loses lost|win wins won|forget forgets forgot|love loves loved".split('|').map(x => x.split(' '));
const TERC = new Map(E3.map(v => [v[0], v[1]])), PASS = new Map(E3.map(v => [v[0], v[2]])), BASE = new Map();
for (const v of E3) if (v[2] !== v[0]) BASE.set(v[2], v[0]);
const PART = 'seen seen|went gone|did done|ate eaten|took taken|wrote written|spoke spoken|came come|knew known|gave given|forgot forgotten|drank drunk|ran run'.split('|').map(x => x.split(' ')).filter(x => x[0] !== x[1]);
const bases = [...TERC.keys()].join('|');
const NUM = '(?:\\d+|a|an|one|two|three|four|five|six|seven|eight|nine|ten|many|several|some|twenty|a few|a couple of)';
add('en', "i (?:have|has|'ve|had) ((?:\\d+|[a-z]+(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?) years old)", "I'm $1", 'Idade usa to be: I am twenty years old.');
add('en', "i have ((?:eighteen|nineteen|(?:twenty|thirty|forty|fifty)(?:[- ][a-z]+)?|1[5-9]|[2-6]\\d) years)(?! of)", "I'm $1 old", 'Idade usa to be: I am twenty years old.');
add('en', "(i'm|i am|he's|she's|we're|they're|are you|we are|they are) (?:not )?agree", (m, a) => { const n = /not agree/i.test(m); return ({ "i'm": 'I', 'i am': 'I', "he's": 'he', "she's": 'she', "we're": 'we', "they're": 'they', 'we are': 'we', 'they are': 'they', 'are you': 'do you' })[a.toLowerCase()] + (n ? (/^(he|she)/i.test(a) ? " doesn't agree" : " don't agree") : /^(he|she)/i.test(a) ? ' agrees' : ' agree'); }, 'Agree já é verbo, não leva "to be": I agree.');
add('en', '(people|they|we|you) (is|was|has)(?= )', (m, s, v) => `${s} ${{ is: 'are', was: 'were', has: 'have' }[v.toLowerCase()]}`, m => `${m.split(' ')[0]} pede o verbo no plural.`);
add('en', "(did|didn't|did not) (" + [...BASE.keys()].join('|') + '|was|were)', (m, d, v) => `${d} ${BASE.get(v.toLowerCase()) || 'be'}`, 'O did já marca o passado. O verbo volta à forma base: didn\'t go.');
add('en', "(?:he|she|it|my (?:mother|father|mom|dad|brother|sister|boss|friend|wife|husband|son|daughter|dog|cat|teacher)) (?:don't|have not got)", m => m.replace(/don't|have not got/i, "doesn't"), 'He, she e it pedem doesn\'t.');
add('en', `(?:i|we|they)(?: have|'ve) ([a-z]+) ((?:[a-z']+ ){0,4})(yesterday|last night|last week|last year|last month)`, (m, v, r, q) => { const p = ({ seen: 'saw', gone: 'went', been: 'was', done: 'did', eaten: 'ate', taken: 'took' })[v.toLowerCase()] || (/ed$/.test(v) ? v : null); return p ? `${m.match(/^[a-z]+/i)[0]} ${p} ${r}${q}` : m; }, 'Com data definida no passado, use o past simple, sem have.');
const QDO = "yesterday|last (?:night|week|month|year|weekend|monday|friday|sunday|saturday)|(?:two|three|four|five|a few|\\d+) (?:days|weeks|months|years) ago";
const passa = (m, v) => { const p = PASS.get(v.toLowerCase()); return p === v.toLowerCase() ? m : m.replace(new RegExp(`\\b${v}\\b`, 'i'), p); };
add('en', `(?:${QDO}),? (?:i|we|they|he|she) (?!have (?:to )?[a-z]+(?:ed|en|ne) )(${bases})`, passa, 'Tempo que já acabou pede passado: yesterday I went.');
add('en', `(?:i|we|they|he|she) (?!have (?:to )?[a-z]+(?:ed|en|ne) )(${bases})(?: [a-z']+){0,5} (?:${QDO})`, passa, 'Tempo que já acabou pede passado: I went yesterday.');
add('en', "(^|[.,!?] |and |but |because |so |that |when |if )?(he|she|my (?:mother|father|mom|dad|brother|sister|boss|friend|wife|husband|son|daughter|dog|cat|teacher)) (always |never |usually |really |often |also )?(" + bases + ')', (m, a, s, adv, v, ...r) => { const off = r[r.length - 2], str = r[r.length - 1], ant = str.slice(0, off).toLowerCase(); return /(?:did|does|do|can|could|will|would|should|must|let|make|made|might|help|see|saw|n't|and i|me and|if i) *$/.test(ant) || (a || '') === '' && /\p{L} *$/u.test(ant) && !/(?:and|but|because|so|that|when|yesterday|today|now|then) *$/.test(ant) || v.toLowerCase() === 'read' ? m : `${a || ''}${s} ${adv || ''}${TERC.get(v.toLowerCase())}`; }, 'Com he, she ou it o verbo ganha s no presente: she works. Se já passou, use o passado.');
add('en', `i seen`, 'I saw', 'Seen só anda com have. Sozinho, o passado é saw.');
for (const [a, b] of PART) add('en', `(have|has|i've|we've|they've|haven't|hasn't) (ever |never |already |just )?${a}`, (m, h, k) => `${h} ${k || ''}${b}`, `Depois de have vai o particípio: have ${b}.`);
add('en', `(i|we) (live|work|study|know|have(?= (?:a|an|my|this|the|two|three) )) ((?:[a-z']+ ){0,5})(since|for (?:\\d+|two|three|four|five|six|ten|many|a few)(?= years| months| weeks))`, (m, s, v, r, k) => `${s}'ve ${{ live: 'lived', work: 'worked', study: 'studied', know: 'known', have: 'had' }[v.toLowerCase()]} ${r}${k}`, 'Começou antes e continua até hoje: I\'ve lived here since 2015.');
add('en', '(have|has|\'ve|\'s) ((?:[a-z]+ ){1,5})since ((?:\\d+|one|two|three|four|five|six|ten|many) (?:years|months|weeks|days|hours))', "$1 $2for $3", 'Duração usa for; since marca o começo: for three years, since 2020.');
add('en', 'depends? of', m => m.replace(/of$/i, 'on'), 'Depend pede on: it depends on the weather.');
add('en', 'married with', 'married to', 'Married pede to.');
add('en', 'interested (?:on|for)', 'interested in', 'Interested pede in.');
add('en', '(good|bad) in (?=[a-z]+ing|math|english|sports|soccer|football|cooking)', '$1 at ', 'Good e bad pedem at: good at cooking.');
add('en', '(listen|listening|listened) (?=music|the radio|podcasts?|songs|rock|a podcast)', '$1 to ', 'Listen pede to: listen to music.');
add('en', "(arrived?|arriving) (?:in|to|at) home", '$1 home', 'Home não leva preposição aqui: arrive home.');
add('en', '(go|went|going|come|came|goes) to home', '$1 home', 'Home não leva to: go home.');
add('en', '(went|go|going|traveled|came) (?:in|at) (?=the (?:beach|gym|mall|doctor|farm|party|supermarket|university)|school|work)', '$1 to ', 'Quem vai, vai to: went to the beach.');
add('en', '(?:in|at) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?', m => 'on ' + m.split(' ')[1], 'Dia da semana usa on: on Monday.');
add('en', '(?:in|on) the night', 'at night', 'Fala-se at night.');
add('en', "(explain|explained|suggest|suggested) (me|him|her|us|them)", '$1 to $2', 'Explain e suggest pedem to antes da pessoa: explain to me.');
add('en', "(say|said) (me|him|her|us|them)", (m, v, p) => `${/said/i.test(v) ? 'told' : 'tell'} ${p}`, 'Say não leva a pessoa direto. Use tell: he told me.');
add('en', '(make|made|making|do|did) (a|some|many) (questions?)', (m, v, a, q) => `${{ make: 'ask', made: 'asked', making: 'asking', do: 'ask', did: 'asked' }[v.toLowerCase()]} ${a} ${q}`, 'Pergunta se "ask": ask a question.');
add('en', '(make|made) a party', (m, v) => `${/made/i.test(v) ? 'had' : 'have'} a party`, 'Dar uma festa: have a party.');
add('en', '(lost|lose) (the|my) (bus|flight|train|plane|class)', (m, v, a, n) => `${/lost/i.test(v) ? 'missed' : 'miss'} ${a} ${n}`, 'Perder transporte ou aula é miss: I missed the bus.');
add('en', '(win|won|winning) (?=(?:a lot of |good |much |more )?money (?:at|in|from|with) (?:my|the) (?:job|work))', (m, v) => ({ win: 'earn ', won: 'earned ', winning: 'earning ' })[v.toLowerCase()], 'Ganhar trabalhando é earn.');
add('en', '(informations|advices|homeworks|furnitures|equipments|researches|knowledges|luggages|feedbacks|softwares)', (m, w) => w.replace(/e?s$/i, x => /researches/i.test(w) ? '' : x === 'es' ? 'e' : ''), m => `${m.replace(/s$/, '')} não tem plural em inglês.`);
add('en', 'much (people|friends|things|animals|days|books|problems|farmers|questions|hours|years|cows|dogs)', 'many $1', 'O que se conta usa many: many people.');
add('en', 'less (people|friends|things|animals|days|books|problems|farmers|meetings)', 'fewer $1', 'O que se conta usa fewer: fewer people.');
add('en', 'every (days|weeks|years|months|weekends|mornings)', (m, n) => 'every ' + n.slice(0, -1), 'Every pede singular: every day.');
add('en', 'there is (many|a lot of people|some people|two|three|four|five|people)', 'there are $1', 'Plural pede there are.');
add('en', '(can|must|should|could|will|would|might) to (?=[a-z])', '$1 ', 'Depois de can, must, should o verbo vem sem to.');
add('en', 'more (better|worse|easier|bigger|faster|cheaper|older|younger|happier|smaller)', '$1', 'O -er já compara. Não use more junto.');
add('en', 'to can', 'to be able to', 'Can não tem forma com to. Use to be able to.');
add('en', 'for to (?=[a-z])', 'to ', 'Para + verbo é só to: to learn.');
add('en', "(enjoy|enjoyed|enjoying|finish|finished|avoid|avoided) to ([a-z]+)", (m, v, x) => `${v} ${ing(x)}`, 'Depois de enjoy, finish e avoid vai -ing: enjoy cooking.');
add('en', "looking forward to (?!the|my|your|this|that|it|seeing|going|next|christmas)([a-z]+)(?<!ing)(?= |$)", (m, x) => `looking forward to ${ing(x)}`, 'Aqui to é preposição e pede -ing: looking forward to meeting you.');
add('en', "i (?:was )?born(?! )|i born", 'I was born', 'Nascer é passivo em inglês: I was born.');
add('en', "i like (very much|a lot) (?!of)(?=[a-z])", 'I really like ', 'O complemento vem colado no verbo: I really like music.');
add('en', "(i'm|i am|he's|she's|we're) (study|work|live|learn|play|watch|think|try|wait|read|eat|do|make|go|look)(?= )", (m, a, v) => `${a} ${ing(v)}`, 'Depois de to be vai o -ing: I\'m studying.');
add('en', '(wait|waiting|waited) (you|me|him|her|them|my|the)', '$1 for $2', 'Wait pede for: wait for me.');
add('en', "(?:i )?have (hungry|thirsty|cold|hot|afraid|fear|sleepy|hunger)", (m, x) => `I'm ${{ fear: 'afraid', hunger: 'hungry' }[x.toLowerCase()] || x}`, 'Fome, sede, frio e medo usam to be: I\'m hungry.');
add('en', "i (?:stay|stayed) (happy|sad|tired|sick|nervous|angry)", (m, x) => (/stayed/i.test(m) ? 'I got ' : 'I get ') + x, 'Ficar triste, cansado, doente é get.');
add('en', "i (?:have|had) (?:a )?(\\d+|twenty|fifteen|ten|eighteen) years when", "I was $1 when", 'Idade usa to be, também no passado: I was ten when…');
add('en', "the (life|people|nature|society) (is|are|was) (beautiful|short|hard|good|bad|difficult|friendly|important)", '$1 $2 $3', 'Ao falar em geral, sem the: life is short.');
add('en', /(^|[.!?] |, (?:but|and|because|so) )(is|was|depends|rains|isn't) (?=(?:very|really|a|an|the|not|good|bad|hard|difficult|easy|raining|hot|cold|nice|important|on|my|so|too)\b)(?![^?.!]*\?)/gi, (m, a, v) => `${a}it ${v.toLowerCase()} `, 'Frase em inglês precisa de sujeito: it is good.');
add('en', "a (?=(?:apple|animal|hour|hours|idea|interesting|important|engineer|exam|email|old|easy|app|english|umbrella|amazing|office|orange|egg|ice|internship|unexpected|artist|exhausting|honest)(?: |$|[.,!?]))", 'an ', 'Antes de som de vogal vai an.');
add('en', "an (?=(?:university|european|useful|uniform|user|one)(?: |$|[.,!?]))", 'a ', 'University começa com som de "iú", então é a university.');
add('en', '(i|we|he|she|they) (?:pretend|pretends|pretended) to (?=do|go|be|travel|work|study|start|finish|visit|learn|open|buy)', (m, s) => `${s} ${/^(he|she)$/i.test(s) ? 'intends' : 'intend'} to `, 'Pretend é fingir. Pretender é intend ou plan.');
add('en', '(?:do|did|made|make) (?:a )?exercises?', m => /did|made/i.test(m) ? 'exercised' : 'exercise', 'Fazer exercício: exercise ou work out.');
add('en', "don't (have|know|want|need|like|do|say) (nothing|nobody|no one)", (m, v, n) => `don't ${v} ${{ nothing: 'anything', nobody: 'anybody', 'no one': 'anyone' }[n.toLowerCase()]}`, 'Só uma negação por frase: I don\'t know anything.');
add('en', "didn't (have|know|want|need|like|do|say|eat|see) (nothing|nobody|no one)", (m, v, n) => `didn't ${v} ${{ nothing: 'anything', nobody: 'anybody', 'no one': 'anyone' }[n.toLowerCase()]}`, 'Só uma negação por frase: I didn\'t see anything.');
function ing(v) { v = v.toLowerCase(); return /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^aeio]e$/.test(v) || /ke$|te$|ve$/.test(v) ? v.slice(0, -1) + 'ing' : /^(run|swim|stop|get|plan|sit|cut|put|win|shop|chat)$/.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing'; }

const maius = (de, para) => /^\p{Lu}/u.test(de) && !/^I\b/.test(para) ? para[0].toUpperCase() + para.slice(1) : para;
function corrige(texto, L) {
  let s = texto.replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim(); const notas = [], ori = s;
  for (const [re, por, nota] of G[L]) {
    s = s.replace(re, (...a) => {
      const g = a.findIndex((x, i) => i && typeof x === 'number');
      let r = typeof por === 'function' ? por(...a.slice(0, g), a[g], a[g + 1]) : por.replace(/\$(\d)/g, (_, n) => a[n] ?? '');
      if (r == null || r === a[0]) return a[0];
      r = maius(a[0], r);
      if (r === a[0]) return a[0];
      const n = typeof nota === 'function' ? nota(a[0].trim()) : nota;
      if (n && !notas.includes(n)) notas.push(n);
      return r;
    });
  }
  s = s.replace(/\s+/g, ' ').replace(/ ([.,!?])/g, '$1').trim();
  if (L === 'en') s = s.replace(/\bi(?=( |'m|'ve|'d|'ll|$))/g, 'I');
  return { ok: !notas.length, de: ori, para: notas.length ? s : ori, notas };
}
// marca as palavras que mudaram: [[palavra, mudou], ...]
function difere(a, b) {
  const x = a.split(' '), y = b.split(' '), n = x.length, m = y.length, f = w => limpo(w), t = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) t[i][j] = f(x[i]) === f(y[j]) && w2(x[i], y[j]) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const o = []; let i = 0, j = 0;
  while (j < m) { if (i < n && f(x[i]) === f(y[j]) && w2(x[i], y[j])) { o.push([y[j], false]); i++; j++; } else if (i < n && t[i + 1][j] >= t[i][j + 1]) i++; else o.push([y[j++], true]); }
  return o;
}
const w2 = (a, b) => a.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '') === b.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');

// quanto da frase pedida foi dita: usado no treino de repetir
function confere(pedida, dita, L) {
  const n = s => { s = limpo(s); if (L === 'en') s = s.replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'d\b/g, ' would'); return s.split(' ').filter(Boolean); };
  const x = n(pedida), y = n(dita), t = Array.from({ length: x.length + 1 }, () => Array(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) t[i][j] = x[i] === y[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const ok = new Set(); let i = 0, j = 0;
  while (i < x.length && j < y.length) { if (x[i] === y[j]) { ok.add(i); i++; j++; } else if (t[i + 1][j] >= t[i][j + 1]) i++; else j++; }
  return { nota: x.length ? Math.round(ok.size / x.length * 100) : 0, faltou: x.filter((_, k) => !ok.has(k)) };
}
return { ler, comeca, responde, corrige, difere, confere, limpo, humor, semAcento };
})();
