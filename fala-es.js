// Conversas em espanhol. Cada linha é "espanhol=português".
//   # id | nome | palavras que puxam o assunto          (regex, sem acentos)
//   b  frase para voltar a um assunto que você citou antes
//   h  detalhe > pergunta sobre o detalhe > respostas-modelo
//   q  pergunta > respostas-modelo        + se a resposta tiver isto > pergunta de continuação
//   y  resposta do personagem quando você devolve a pergunta
//   @  situação | título | missão | personagem        e  despedida
window.FALAS = window.FALAS || {};
window.FALAS.es = String.raw`
# dia | O seu dia | dia|hoy|manana|tarde
q ¿Cómo te fue hoy?=Como foi o seu dia hoje? > Hoy fue un día bueno=Hoje foi um dia bom > Fue un día largo y cansado=Foi um dia longo e cansativo > Hoy trabajé mucho=Hoje trabalhei muito
q ¿Qué fue lo mejor de tu día?=O que foi o melhor do seu dia? > Lo mejor fue el almuerzo=O melhor foi o almoço > Hablé con un amigo=Falei com um amigo
q ¿A qué hora te levantaste?=A que horas você se levantou? > Me levanté a las siete=Eu me levantei às sete > Me levanté tarde=Eu me levantei tarde
+ temprano|cinco|seis|siete > ¡Qué temprano! ¿Te gusta madrugar?=Que cedo! Você gosta de madrugar? > No, prefiero dormir más=Não, prefiro dormir mais > Sí, me gusta la mañana=Sim, gosto da manhã
+ tarde|nueve|diez|once|doce > ¡Qué envidia! ¿Dormiste bien?=Que inveja! Você dormiu bem? > Sí, dormí muy bien=Sim, dormi muito bem > No, dormí poco=Não, dormi pouco
q ¿Y qué vas a hacer después?=E o que você vai fazer depois? > Voy a descansar=Vou descansar > Voy a cenar con mi familia=Vou jantar com a minha família
y lucia Yo tuve un día largo. Operé a un gato y salió todo bien.=Eu tive um dia longo. Operei um gato e deu tudo certo.
y mateo Yo cociné para cincuenta personas. Estoy cansado, pero contento.=Eu cozinhei para cinquenta pessoas. Estou cansado, mas contente.

# trabajo | Trabalho | trabaj\w*|oficina|jef[ea]|empresa|cliente\w*|reunion\w*|empleo|proyecto\w*
b Antes mencionaste el trabajo. ¿Qué haces exactamente?=Antes você mencionou o trabalho. O que você faz exatamente? > Trabajo con animales=Trabalho com animais > Tengo una empresa pequeña=Tenho uma empresa pequena
h jef[ea] > ¿Y cómo es tu jefe?=E como é o seu chefe? > Mi jefe es simpático=Meu chefe é simpático > Mi jefe es muy exigente=Meu chefe é muito exigente
h reunion\w* > Uf, las reuniones. ¿Fue larga?=Ufa, as reuniões. Foi longa? > Sí, duró dos horas=Sim, durou duas horas > No, fue rápida=Não, foi rápida
h proyecto\w*|empresa > ¡Un proyecto! ¿De qué se trata?=Um projeto! Do que se trata? > Es un proyecto de tecnología=É um projeto de tecnologia > Queremos ayudar a los productores=Queremos ajudar os produtores
q ¿En qué trabajas?=Com o que você trabalha? > Trabajo en una clínica=Trabalho numa clínica > Todavía estudio=Ainda estudo
q ¿Qué es lo que más te gusta de tu trabajo?=Do que você mais gosta no seu trabalho? > Me gusta ayudar a la gente=Gosto de ajudar as pessoas > Me gustan mis compañeros=Gosto dos meus colegas
q ¿Trabajas solo o en equipo?=Você trabalha sozinho ou em equipe? > Trabajo en equipo=Trabalho em equipe > Prefiero trabajar solo=Prefiro trabalhar sozinho
+ equipo|companer\w*|amig\w* > ¿Y se llevan bien?=E vocês se dão bem? > Sí, nos llevamos muy bien=Sim, nos damos muito bem > Más o menos=Mais ou menos
q ¿Dónde te ves en cinco años?=Onde você se vê em cinco anos? > Quiero tener mi propia empresa=Quero ter a minha própria empresa > Quiero vivir en otro país=Quero morar em outro país
y lucia Yo soy veterinaria. Trabajo en una clínica pequeña en Medellín.=Eu sou veterinária. Trabalho numa clínica pequena em Medellín.
y mateo Yo soy cocinero. Tengo un restaurante pequeño en Guadalajara.=Eu sou cozinheiro. Tenho um restaurante pequeno em Guadalajara.

# estudio | Estudos | estudi\w*|universidad|facultad|examen\w*|clase\w*|profesor\w*|curso\w*|escuela|materia\w*
b Dijiste algo de los estudios. ¿Qué estudias?=Você disse algo dos estudos. O que você estuda? > Estudio veterinaria=Estudo veterinária > Estudio idiomas=Estudo idiomas
h examen\w* > ¡Un examen! ¿Fue difícil?=Uma prova! Foi difícil? > Sí, fue muy difícil=Sim, foi muito difícil > No, fue fácil=Não, foi fácil
h profesor\w* > ¿Tienes un profesor favorito?=Você tem um professor favorito? > Sí, mi profesora de cirugía=Sim, minha professora de cirurgia > No, ninguno=Não, nenhum
q ¿Cuál es tu materia favorita?=Qual é a sua matéria favorita? > Mi favorita es la cirugía=A minha favorita é a cirurgia > Me gusta la biología=Gosto de biologia
q ¿Prefieres estudiar de día o de noche?=Você prefere estudar de dia ou de noite? > Prefiero estudiar de noche=Prefiro estudar de noite > Estudio mejor por la mañana=Estudo melhor de manhã
+ noche > ¿Y no te da sueño?=E não te dá sono? > No, tomo café=Não, tomo café > Sí, siempre=Sim, sempre
q ¿Por qué quieres aprender español?=Por que você quer aprender espanhol? > Porque quiero viajar=Porque quero viajar > Lo necesito para el trabajo=Preciso dele para o trabalho
q ¿Qué es lo más difícil del español para ti?=O que é o mais difícil do espanhol para você? > Los verbos son difíciles=Os verbos são difíceis > Hablar rápido=Falar rápido
y lucia Yo estudié seis años. Todavía sueño con los exámenes de anatomía.=Eu estudei seis anos. Ainda sonho com as provas de anatomia.
y mateo Yo no fui a la universidad. Aprendí a cocinar con mi abuela.=Eu não fui à universidade. Aprendi a cozinhar com a minha avó.

# animales | Animais | animal\w*|perr\w*|gat[oa]s?|vacas?|caballo\w*|veterinari\w*|mascota\w*|gallina\w*|cerdos?|pollos? vivos|clinica
b Me quedé pensando en los animales. ¿Tienes mascota?=Fiquei pensando nos animais. Você tem bicho de estimação? > Sí, tengo un perro=Sim, tenho um cachorro > No, no tengo=Não, não tenho
h perr\w* > ¡Me encantan los perros! ¿Cómo se llama?=Adoro cachorros! Como ele se chama? > Se llama Thor=Ele se chama Thor > No es mío=Não é meu
h gat[oa]s? > Los gatos mandan en la casa, ¿verdad?=Os gatos mandam na casa, não é? > Sí, siempre=Sim, sempre > El mío duerme todo el día=O meu dorme o dia todo
h vacas?|caballo\w*|cerdos?|gallina\w* > ¡Animales de campo! ¿Trabajas con ellos?=Animais do campo! Você trabalha com eles? > Sí, trabajo en el campo=Sim, trabalho no campo > No, pero me gustan=Não, mas gosto deles
h veterinari\w*|clinica > ¡Qué bonito! ¿Qué animales atiendes más?=Que bonito! Que animais você atende mais? > Atiendo perros y gatos=Atendo cachorros e gatos > Prefiero los animales grandes=Prefiro os animais grandes
q ¿Prefieres los perros o los gatos?=Você prefere cachorros ou gatos? > Prefiero los perros=Prefiro cachorros > Me gustan los dos=Gosto dos dois
q ¿Qué animal te da miedo?=De que animal você tem medo? > Me dan miedo las serpientes=Tenho medo de cobras > Ninguno=Nenhum
+ serpiente\w*|culebra\w*|arana\w*|raton\w* > ¡A mí también! ¿Viste una de cerca?=Eu também! Você viu uma de perto? > Sí, una vez en el campo=Sim, uma vez no campo > No, por suerte=Não, por sorte
q ¿Tuviste un animal cuando eras niño?=Você teve um animal quando era criança? > Sí, tuve un perro=Sim, tive um cachorro > Tuve muchos animales=Tive muitos animais
y lucia Yo tengo una perra que se llama Canela. Duerme en mi cama.=Eu tenho uma cachorra que se chama Canela. Ela dorme na minha cama.
y mateo Mi hijo quiere un perro, pero yo digo que no hay espacio.=Meu filho quer um cachorro, mas eu digo que não tem espaço.

# familia | Família | familia\w*|herman[oa]s?|padres?|madre|mama|papa|hij[oa]s?|abuel[oa]s?|prim[oa]s?|espos[oa]|ti[oa]s?|novi[oa]
b Antes hablaste de tu familia. ¿Son muchos?=Antes você falou da sua família. Vocês são muitos? > Somos cuatro=Somos quatro > Sí, es una familia grande=Sim, é uma família grande
h herman[oa]s? > ¿Es mayor o menor que tú?=É mais velho ou mais novo que você? > Es mayor que yo=É mais velho que eu > Es menor, tiene quince años=É mais novo, tem quinze anos
h madre|mama > ¿Y cómo es tu mamá?=E como é a sua mãe? > Es muy alegre=Ela é muito alegre > Trabaja mucho=Ela trabalha muito
h padre|papa > ¿Te pareces a tu papá?=Você se parece com o seu pai? > Sí, somos iguales=Sim, somos iguais > No, me parezco a mi mamá=Não, me pareço com a minha mãe
h abuel[oa]s? > ¡Los abuelos son un tesoro! ¿Qué aprendiste de ellos?=Os avós são um tesouro! O que você aprendeu com eles? > Aprendí a cocinar=Aprendi a cozinhar > Me contaban historias=Eles me contavam histórias
h novi[oa]|espos[oa] > ¡Qué lindo! ¿Cómo se conocieron?=Que lindo! Como vocês se conheceram? > Nos conocimos en la universidad=Nós nos conhecemos na universidade > Nos conocimos en una fiesta=Nós nos conhecemos numa festa
q ¿Vives con tu familia?=Você mora com a sua família? > Sí, vivo con mis padres=Sim, moro com os meus pais > No, vivo solo=Não, moro sozinho
+ sol[oa]|no > ¿Y los extrañas?=E você sente saudade deles? > Sí, mucho=Sim, muita > Los veo los domingos=Eu os vejo aos domingos
q ¿Qué hacen cuando están todos juntos?=O que vocês fazem quando estão todos juntos? > Comemos y hablamos mucho=Comemos e conversamos muito > Hacemos un asado=Fazemos um churrasco
q ¿Quién cocina mejor en tu casa?=Quem cozinha melhor na sua casa? > Mi abuela cocina muy bien=Minha avó cozinha muito bem > Yo cocino mejor=Eu cozinho melhor
y lucia Yo tengo una hermana, Paula. Hablamos todos los días.=Eu tenho uma irmã, a Paula. Nós nos falamos todos os dias.
y mateo Yo tengo un hijo de seis años. Se llama Nico y no para nunca.=Eu tenho um filho de seis anos. Ele se chama Nico e não para nunca.

# comida | Comida | comi|comimos|comio|comer|comiendo|comida\w*|comemos|cen[aeo]\w*|almorz\w*|almuerzo|desayun\w*|cocin\w*|arroz|carne|pollo|pescado|pizza|cafe|hambre|restaurante|ensalada|frijoles|pan|queso|asado|fruta\w*
b Me dio hambre desde que hablaste de comida. ¿Cuál es tu plato favorito?=Fiquei com fome desde que você falou de comida. Qual é o seu prato favorito? > Mi plato favorito es la lasaña=Meu prato favorito é a lasanha > Me encanta el asado=Adoro churrasco
h cafe > ¿Cómo tomas el café?=Como você toma café? > Lo tomo sin azúcar=Eu tomo sem açúcar > Con leche=Com leite
h carne|asado > ¡Qué rico! ¿Te gusta la carne bien hecha?=Que gostoso! Você gosta da carne bem passada? > No, me gusta a punto=Não, gosto ao ponto > Sí, bien hecha=Sim, bem passada
h pescado > ¡Pescado! ¿Lo prefieres frito o al horno?=Peixe! Você prefere frito ou assado? > Lo prefiero frito=Prefiro frito > Al horno es más sano=Assado é mais saudável
h pizza > ¿Con piña o sin piña?=Com abacaxi ou sem abacaxi? > ¡Sin piña, por favor!=Sem abacaxi, por favor! > Con piña es buena=Com abacaxi é boa
h arroz|frijoles > Arroz y frijoles, el clásico. ¿Lo comes todos los días?=Arroz e feijão, o clássico. Você come todos os dias? > Sí, casi todos los días=Sim, quase todos os dias > Solo en casa=Só em casa
q ¿Qué comiste hoy?=O que você comeu hoje? > Comí arroz con pollo=Comi arroz com frango > Comí una ensalada=Comi uma salada
q ¿Te gusta cocinar?=Você gosta de cozinhar? > Sí, me gusta mucho=Sim, gosto muito > No, no sé cocinar=Não, não sei cozinhar
+ no|poco > ¿Y quién cocina para ti?=E quem cozinha para você? > Mi mamá cocina=Minha mãe cozinha > Pido comida=Peço comida
+ si|mucho|cocino > ¿Qué plato te sale mejor?=Que prato você faz melhor? > Hago una pasta muy buena=Faço um macarrão muito bom > Me sale bien el arroz=Meu arroz fica bom
q ¿Qué comida de tu país tengo que probar?=Que comida do seu país eu tenho que provar? > Tienes que probar el pan de queso=Você tem que provar o pão de queijo > Tienes que probar la feijoada=Você tem que provar a feijoada
q ¿Y qué comida no te gusta?=E de que comida você não gosta? > No me gusta la cebolla=Não gosto de cebola > Me gusta todo=Gosto de tudo
y lucia A mí me encantan las arepas con queso. Las como todas las mañanas.=Eu adoro arepas com queijo. Como toda manhã.
y mateo Mi especialidad es el mole de mi abuela. Lleva veinte ingredientes.=Minha especialidade é o mole da minha avó. Leva vinte ingredientes.

# deporte | Esporte | futbol|deporte\w*|gimnasio|corr[ei]\w*|partido\w*|equipo de futbol|entren\w*|nad[aeo]\w*|bicicleta|jug(?:ar|ue|amos|aba|ando|aste)|juego|juega
b Hablaste de deporte. ¿Haces ejercicio cada semana?=Você falou de esporte. Você faz exercício toda semana? > Sí, tres veces por semana=Sim, três vezes por semana > No, casi nunca=Não, quase nunca
h futbol|partido\w* > ¡El fútbol! ¿De qué equipo eres?=O futebol! Para que time você torce? > Soy del Palmeiras=Sou do Palmeiras > No tengo equipo=Não tenho time
h gimnasio|entren\w* > ¡Qué disciplina! ¿Cuántas veces por semana vas?=Que disciplina! Quantas vezes por semana você vai? > Voy cuatro veces por semana=Vou quatro vezes por semana > Voy todos los días=Vou todos os dias
q ¿Practicas algún deporte?=Você pratica algum esporte? > Juego al fútbol=Jogo futebol > Voy al gimnasio=Vou à academia
q ¿Prefieres jugar o mirar?=Você prefere jogar ou assistir? > Prefiero jugar=Prefiro jogar > Prefiero mirar en la tele=Prefiro ver na TV
q ¿Qué deporte te gustaría aprender?=Que esporte você gostaria de aprender? > Me gustaría aprender a surfear=Gostaria de aprender a surfar > Me gustaría jugar al tenis=Gostaria de jogar tênis
+ surf\w*|nad\w* > ¡En el mar! ¿Sabes nadar bien?=No mar! Você sabe nadar bem? > Sí, nado bien=Sim, nado bem > Más o menos=Mais ou menos
y lucia Yo bailo salsa. Para mí eso cuenta como deporte.=Eu danço salsa. Para mim isso conta como esporte.
y mateo Yo juego al fútbol los domingos, pero soy muy malo.=Eu jogo futebol aos domingos, mas sou muito ruim.

# musica | Música | music\w*|cancion\w*|cant\w*|guitarra|concierto\w*|bail\w*
b Me quedé con ganas de saber algo. ¿Qué música escuchas?=Fiquei com vontade de saber uma coisa. Que música você ouve? > Escucho de todo=Ouço de tudo > Escucho música brasileña=Ouço música brasileira
h bail\w* > ¿Te gusta bailar o te da vergüenza?=Você gosta de dançar ou tem vergonha? > Me encanta bailar=Adoro dançar > Me da vergüenza=Tenho vergonha
h guitarra|toc[oa]\w* > ¡Tocas! ¿Hace cuánto tiempo?=Você toca! Há quanto tempo? > Hace dos años=Há dois anos > Estoy aprendiendo=Estou aprendendo
q ¿Qué música te pone de buen humor?=Que música te deixa de bom humor? > El samba me pone feliz=O samba me deixa feliz > El rock=O rock
q ¿Fuiste a un concierto alguna vez?=Você já foi a um show? > Sí, fui el año pasado=Sim, fui no ano passado > No, nunca=Não, nunca
+ si|fui > ¡Qué bien! ¿Y cómo fue?=Que bom! E como foi? > Fue increíble=Foi incrível > Había mucha gente=Tinha muita gente
q ¿Conoces alguna canción en español?=Você conhece alguma música em espanhol? > Sí, conozco Despacito=Sim, conheço Despacito > No, todavía no=Não, ainda não
y lucia Yo escucho salsa todo el día. En la clínica también.=Eu ouço salsa o dia todo. Na clínica também.
y mateo En mi cocina siempre suena mariachi. Es la regla.=Na minha cozinha sempre toca mariachi. É a regra.

# viaje | Viagem | viaj\w*|avion|playa\w*|vacaciones|hotel|turismo|maleta|mar|montana\w*
b Mencionaste un viaje. ¿Cuál fue tu mejor viaje?=Você mencionou uma viagem. Qual foi a sua melhor viagem? > Fue un viaje a la playa=Foi uma viagem à praia > Fui a Argentina=Fui à Argentina
h playa\w*|mar > ¡La playa! ¿Prefieres nadar o tomar el sol?=A praia! Você prefere nadar ou tomar sol? > Prefiero nadar=Prefiro nadar > Prefiero tomar el sol=Prefiro tomar sol
h vacaciones > ¡Vacaciones! ¿Ya tienes planes?=Férias! Você já tem planos? > Sí, voy a la playa=Sim, vou à praia > Todavía no=Ainda não
q ¿A qué país te gustaría ir?=A que país você gostaria de ir? > Me gustaría ir a México=Gostaria de ir ao México > Quiero conocer España=Quero conhecer a Espanha
+ mexico > ¡México! ¿Qué quieres ver primero?=México! O que você quer ver primeiro? > Quiero ver las pirámides=Quero ver as pirâmides > Quiero comer tacos=Quero comer tacos
+ espana|argentina|chile|colombia|uruguay|peru > ¡Buena elección! ¿Por qué ese país?=Boa escolha! Por que esse país? > Por la comida=Pela comida > Tengo amigos allí=Tenho amigos lá
q ¿Prefieres la playa o la montaña?=Você prefere a praia ou a montanha? > Prefiero la playa=Prefiro a praia > Prefiero la montaña=Prefiro a montanha
q ¿Viajas con mucha maleta o con poca?=Você viaja com muita mala ou com pouca? > Viajo con poca=Viajo com pouca > Siempre llevo demasiado=Sempre levo demais
q ¿Te gusta más viajar solo o con amigos?=Você gosta mais de viajar sozinho ou com amigos? > Con amigos es mejor=Com amigos é melhor > Solo es más tranquilo=Sozinho é mais tranquilo
y lucia Yo quiero conocer Brasil. Dicen que la gente es muy alegre.=Eu quero conhecer o Brasil. Dizem que as pessoas são muito alegres.
y mateo Yo viajo para comer. El año pasado fui a Perú solo por el ceviche.=Eu viajo para comer. No ano passado fui ao Peru só pelo ceviche.

# clima | Clima | llov\w*|lluvia|calor|frio|sol|clima|viento|nublado|nieve
b Dijiste algo del clima. ¿Cómo está el tiempo ahora?=Você disse algo do clima. Como está o tempo agora? > Hace calor=Está calor > Está lloviendo=Está chovendo
h calor > ¡Uf, el calor! ¿Tienes aire acondicionado?=Ufa, o calor! Você tem ar-condicionado? > Sí, por suerte=Sim, por sorte > No, tengo un ventilador=Não, tenho um ventilador
h llov\w*|lluvia > A mí me gusta la lluvia. ¿Y tú qué haces cuando llueve?=Eu gosto da chuva. E você, o que faz quando chove? > Me quedo en casa=Fico em casa > Miro una serie=Vejo uma série
h frio > ¿Mucho frío? ¿Qué temperatura hace?=Muito frio? Que temperatura faz? > Hace diez grados=Faz dez graus > No sé, pero hace mucho frío=Não sei, mas faz muito frio
q ¿Te gusta más el calor o el frío?=Você gosta mais do calor ou do frio? > Prefiero el calor=Prefiro o calor > Prefiero el frío=Prefiro o frio
q ¿Cómo es el clima en tu ciudad?=Como é o clima na sua cidade? > En verano hace mucho calor=No verão faz muito calor > Llueve mucho=Chove muito
y lucia En Medellín siempre es primavera. No me puedo quejar.=Em Medellín é sempre primavera. Não posso reclamar.
y mateo Aquí hace calor, y en la cocina hace el doble.=Aqui faz calor, e na cozinha faz o dobro.

# descanso | Descanso | cansad[oa]\w*|sueno|dorm\w*|descans\w*|agotad[oa]|estres\w*|siesta
b Antes me dijiste que hay cansancio. ¿Duermes bien?=Antes você me falou de cansaço. Você dorme bem? > Duermo seis horas=Durmo seis horas > No, duermo mal=Não, durmo mal
h cansad[oa]\w*|agotad[oa]|cansancio > Te entiendo. ¿Por qué tanto cansancio?=Eu te entendo. Por que tanto cansaço? > Porque trabajé mucho=Porque trabalhei muito > Porque dormí poco=Porque dormi pouco
h estres\w* > Respira un poco. ¿Qué te estresa más?=Respira um pouco. O que te estressa mais? > Las pruebas me estresan=As provas me estressam > El dinero=O dinheiro
q ¿Qué haces para relajarte?=O que você faz para relaxar? > Escucho música=Ouço música > Salgo a caminar=Saio para caminhar
+ serie\w*|pelicula\w*|tele > ¿Y qué estás mirando ahora?=E o que você está assistindo agora? > Una serie de médicos=Uma série de médicos > Nada especial=Nada especial
q ¿Duermes la siesta?=Você tira uma soneca à tarde? > Sí, los domingos=Sim, aos domingos > No, nunca=Não, nunca
q ¿Cuántas horas duermes normalmente?=Quantas horas você dorme normalmente? > Duermo siete horas=Durmo sete horas > Duermo poco, cinco horas=Durmo pouco, cinco horas
y lucia Yo duermo poco cuando hay urgencias en la clínica.=Eu durmo pouco quando tem emergência na clínica.
y mateo Yo duermo la siesta todos los días. Es sagrada.=Eu tiro uma soneca todos os dias. É sagrada.

# salud | Saúde | enferm[oa]s?|dolor|duele\w*|medico|hospital|gripe|fiebre|cabeza|espalda
b Oye, antes hablaste de tu salud. ¿Ya te sientes mejor?=Ei, antes você falou da sua saúde. Já se sente melhor? > Sí, estoy mejor=Sim, estou melhor > No, todavía me duele=Não, ainda dói
h dolor|duele\w*|cabeza|espalda > ¡Ay, no! ¿Desde cuándo te duele?=Ai, não! Desde quando dói? > Desde ayer=Desde ontem > Desde la semana pasada=Desde a semana passada
h gripe|fiebre|enferm[oa]s? > Lo siento mucho. ¿Tomaste algo?=Sinto muito. Você tomou alguma coisa? > Sí, tomé una pastilla=Sim, tomei um comprimido > No, solo agua=Não, só água
q ¿Haces algo para cuidar tu salud?=Você faz algo para cuidar da saúde? > Sí, camino todos los días=Sim, caminho todos os dias > Tomo mucha agua=Bebo muita água
q ¿Te da miedo ir al dentista?=Você tem medo de ir ao dentista? > Sí, mucho miedo=Sim, muito medo > No, para nada=Não, de jeito nenhum
y lucia Yo cuido a los animales y me olvido de mí. No es buena idea.=Eu cuido dos animais e me esqueço de mim. Não é boa ideia.
y mateo A mí me duele la espalda. Son muchas horas de pie.=Minhas costas doem. São muitas horas em pé.

# amigos | Amigos | amig[oa]s?|fiesta\w*|salir|sali|bar|cumpleanos|cerveza\w*
b Hablaste de un amigo. ¿Se conocen hace mucho?=Você falou de um amigo. Vocês se conhecem há muito tempo? > Sí, desde la escuela=Sim, desde a escola > Hace dos años=Há dois anos
h fiesta\w*|cumpleanos > ¡Una fiesta! ¿Bailaste?=Uma festa! Você dançou? > Sí, bailé toda la noche=Sim, dancei a noite toda > No, solo comí=Não, só comi
h amig[oa]s? > ¿Y cómo es tu amigo?=E como é o seu amigo? > Es muy divertido=Ele é muito divertido > Es tranquilo=Ele é tranquilo
h bar|cerveza\w* > ¿Vas mucho a los bares?=Você vai muito a bares? > Solo los viernes=Só às sextas > No, casi nunca=Não, quase nunca
q ¿Qué te gusta hacer con tus amigos?=O que você gosta de fazer com os seus amigos? > Nos gusta ver películas=Gostamos de ver filmes > Hablamos y comemos=Conversamos e comemos
q ¿Tienes pocos amigos o muchos?=Você tem poucos amigos ou muitos? > Tengo pocos, pero buenos=Tenho poucos, mas bons > Tengo muchos amigos=Tenho muitos amigos
q ¿Cómo es tu mejor amigo?=Como é o seu melhor amigo? > Es alto y muy gracioso=Ele é alto e muito engraçado > Siempre me ayuda=Ele sempre me ajuda
y lucia Mi mejor amiga y yo bailamos todos los viernes.=Minha melhor amiga e eu dançamos toda sexta-feira.
y mateo Mis amigos solo me llaman cuando tienen hambre.=Meus amigos só me ligam quando estão com fome.

# casa | Casa e cidade | casa|apartamento|departamento|barrio|ciudad|vecin[oa]s?|limpi\w*|habitacion|centro
b Antes hablaste de tu casa. ¿Cómo es?=Antes você falou da sua casa. Como ela é? > Es pequeña pero cómoda=É pequena, mas confortável > Tiene tres habitaciones=Tem três quartos
h vecin[oa]s? > ¡Los vecinos! ¿Son tranquilos o hacen ruido?=Os vizinhos! São tranquilos ou fazem barulho? > Hacen mucho ruido=Fazem muito barulho > Son muy tranquilos=São muito tranquilos
h limpi\w* > Qué bien se siente la casa limpia, ¿no?=Como é bom a casa limpa, né? > Sí, me encanta=Sim, adoro > Sí, pero odio limpiar=Sim, mas odeio limpar
q ¿Vives en una casa o en un apartamento?=Você mora em casa ou apartamento? > Vivo en un apartamento=Moro num apartamento > Vivo en una casa=Moro numa casa
q ¿Qué es lo mejor de tu ciudad?=O que é o melhor da sua cidade? > La gente es muy amable=As pessoas são muito gentis > Hay muchos parques=Tem muitos parques
q ¿Es una ciudad grande o pequeña?=É uma cidade grande ou pequena? > Es una ciudad pequeña=É uma cidade pequena > Es bastante grande=É bem grande
+ pequen[oa] > ¿Y se conocen todos?=E todo mundo se conhece? > Sí, todos se conocen=Sim, todos se conhecem > No tanto=Nem tanto
q ¿Te gustaría vivir en otro lugar?=Você gostaria de morar em outro lugar? > Sí, cerca del mar=Sim, perto do mar > No, me gusta aquí=Não, gosto daqui
y lucia Yo vivo en un quinto piso, sin ascensor. Ese es mi gimnasio.=Eu moro no quinto andar, sem elevador. Essa é a minha academia.
y mateo Yo vivo encima de mi restaurante. Llego tarde igual.=Eu moro em cima do meu restaurante. Chego atrasado mesmo assim.

# cine | Séries, filmes e livros | pelicula\w*|serie\w*|cine|libro\w*|le[iy]\w*|netflix|leer
b Quiero una recomendación tuya. ¿Qué serie me recomiendas?=Quero uma recomendação sua. Que série você me recomenda? > Te recomiendo una serie de misterio=Recomendo uma série de mistério > No miro series=Não vejo séries
h libro\w*|leer|le[iy]\w* > ¡Un libro! ¿De qué trata?=Um livro! Sobre o que é? > Es una historia de amor=É uma história de amor > Trata de negocios=É sobre negócios
h pelicula\w*|cine|serie\w* > ¿Y te gustó?=E você gostou? > Sí, me gustó mucho=Sim, gostei muito > No, fue aburrida=Não, foi chata
q ¿Qué tipo de películas te gustan?=De que tipo de filmes você gosta? > Me gustan las comedias=Gosto de comédias > Me gustan las de terror=Gosto dos de terror
+ terror|miedo > ¿Y después puedes dormir?=E depois você consegue dormir? > Sí, sin problema=Sim, sem problema > No, dejo la luz encendida=Não, deixo a luz acesa
q ¿Prefieres leer el libro o ver la película?=Você prefere ler o livro ou ver o filme? > Prefiero la película=Prefiro o filme > El libro siempre es mejor=O livro sempre é melhor
q ¿Miras las series con subtítulos?=Você vê séries com legenda? > Sí, en español=Sim, em espanhol > No, prefiero dobladas=Não, prefiro dubladas
y lucia Yo lloro con las películas de perros. Siempre.=Eu choro com filmes de cachorro. Sempre.
y mateo Yo solo veo dibujos animados. Mi hijo manda en la tele.=Eu só vejo desenho animado. Meu filho manda na TV.

# dinero | Compras | compr(?:e|o|a|as|ar|amos|aron|aste|aba|ando)|compras|dinero|car[oa]s?|barat[oa]s?|tienda\w*|supermercado|ropa|zapatos|ahorr\w*
b Hablaste de compras. ¿Qué fue lo último que compraste?=Você falou de compras. Qual foi a última coisa que você comprou? > Compré unos zapatos=Comprei uns sapatos > Compré comida=Comprei comida
h supermercado > ¿Haces una lista o compras sin pensar?=Você faz lista ou compra sem pensar? > Siempre hago una lista=Sempre faço uma lista > Compro sin pensar=Compro sem pensar
h car[oa]s? > Todo está caro, ¿verdad? ¿Qué subió más?=Está tudo caro, né? O que subiu mais? > La carne subió mucho=A carne subiu muito > Todo subió=Tudo subiu
q ¿Prefieres ahorrar o gastar?=Você prefere economizar ou gastar? > Prefiero ahorrar=Prefiro economizar > Me gusta gastar en comida=Gosto de gastar com comida
q Si ganas la lotería, ¿qué compras primero?=Se você ganhar na loteria, o que compra primeiro? > Compro una casa=Compro uma casa > Viajo por el mundo=Viajo pelo mundo
+ casa|campo|finca > ¿Una casa en la ciudad o en el campo?=Uma casa na cidade ou no campo? > En el campo, con animales=No campo, com animais > En la ciudad=Na cidade
q ¿Compras más por internet o en la tienda?=Você compra mais pela internet ou na loja? > Compro por internet=Compro pela internet > Prefiero la tienda=Prefiro a loja
y lucia Yo gasto todo en mi perra. Ella vive mejor que yo.=Eu gasto tudo com a minha cachorra. Ela vive melhor que eu.
y mateo Yo compro cuchillos. Mi esposa dice que son demasiados.=Eu compro facas. Minha esposa diz que são demais.

# planes | Planos | fin de semana|sabado|domingo|viernes|planes|navidad|ano nuevo|proxim[oa]
b Volvamos a tus planes. ¿Qué vas a hacer el fin de semana?=Voltando aos seus planos. O que você vai fazer no fim de semana? > Voy a visitar a mi familia=Vou visitar a minha família > Voy a descansar=Vou descansar
h navidad|ano nuevo > ¡Las fiestas! ¿Con quién las pasas?=As festas de fim de ano! Com quem você passa? > Las paso con mi familia=Passo com a minha família > Las paso con amigos=Passo com amigos
q ¿Tienes planes para el fin de semana?=Você tem planos para o fim de semana? > Voy a salir con mis amigos=Vou sair com os meus amigos > No tengo planes=Não tenho planos
+ no|nada > Perfecto. ¿Un día sin hacer nada te gusta?=Perfeito. Você gosta de um dia sem fazer nada? > Sí, me encanta=Sim, adoro > No, me aburro=Não, fico entediado
q ¿Cómo es tu domingo ideal?=Como é o seu domingo ideal? > Dormir mucho y comer bien=Dormir muito e comer bem > Ir a la playa=Ir à praia
q ¿Qué quieres aprender este año?=O que você quer aprender este ano? > Quiero hablar bien español=Quero falar bem espanhol > Quiero aprender a cocinar=Quero aprender a cozinhar
y lucia El sábado voy a bailar y el domingo no me muevo de la cama.=No sábado vou dançar e no domingo não saio da cama.
y mateo Los fines de semana trabajo. Mi domingo es el lunes.=Nos fins de semana eu trabalho. Meu domingo é a segunda-feira.

# campo | Campo | campo|finca|granja|rancho|tractor|cosecha|ganado|peces|productor\w*
b Mencionaste el campo. ¿Vas mucho?=Você mencionou o campo. Você vai muito? > Voy todos los meses=Vou todos os meses > Voy poco=Vou pouco
h peces > ¿Peces? ¡Qué interesante! ¿Los crías?=Peixes? Que interessante! Você cria? > Sí, crío tilapias=Sim, crio tilápias > No, solo los estudio=Não, só os estudo
h finca|granja|rancho|ganado > ¡Una finca! ¿Qué animales hay?=Uma fazenda! Que animais tem lá? > Hay vacas y caballos=Tem vacas e cavalos > Hay muchas gallinas=Tem muitas galinhas
q ¿Te gusta más el campo o la ciudad?=Você gosta mais do campo ou da cidade? > Prefiero el campo=Prefiro o campo > Prefiero la ciudad=Prefiro a cidade
q ¿Podrías vivir sin internet en el campo?=Você conseguiria viver sem internet no campo? > No, necesito internet=Não, preciso de internet > Sí, sería tranquilo=Sim, seria tranquilo
q ¿Sabes montar a caballo?=Você sabe andar a cavalo? > Sí, aprendí de niño=Sim, aprendi quando criança > No, me da miedo=Não, tenho medo
+ si|aprendi > ¡Qué bien! ¿Te caíste alguna vez?=Que bom! Você já caiu alguma vez? > Sí, dos veces=Sim, duas vezes > No, nunca=Não, nunca
y lucia Yo voy al campo una vez por mes a vacunar vacas.=Eu vou ao campo uma vez por mês para vacinar vacas.
y mateo Yo compro todo directo del campo. El sabor es otro.=Eu compro tudo direto do campo. O sabor é outro.

# yo | Sobre você | me llamo|soy de|brasil\w*|anos
q ¿De dónde eres?=De onde você é? > Soy de Brasil=Sou do Brasil > Soy de una ciudad pequeña=Sou de uma cidade pequena
q ¿Cómo te describen tus amigos?=Como os seus amigos te descrevem? > Dicen que soy tranquilo=Dizem que sou tranquilo > Soy un poco tímido=Sou um pouco tímido
q ¿Qué te hace reír?=O que te faz rir? > Me hacen reír los videos de gatos=Vídeos de gatos me fazem rir > Mis amigos=Meus amigos
q ¿Eres más de mañana o de noche?=Você é mais da manhã ou da noite? > Soy más de noche=Sou mais da noite > Me gusta la mañana=Gosto da manhã
y lucia Yo soy de Medellín. Hablo mucho y rápido, perdón.=Eu sou de Medellín. Falo muito e rápido, desculpa.
y mateo Yo soy de Guadalajara. Soy tranquilo, menos en la cocina.=Eu sou de Guadalajara. Sou tranquilo, menos na cozinha.

@ cafe | Na cafeteria | Peça uma bebida e algo para comer, e pague. | Rosa
q ¡Hola, buenos días! ¿Qué le pongo?=Olá, bom dia! O que vai querer? > Un café con leche, por favor=Um café com leite, por favor > Quiero un jugo de naranja=Quero um suco de laranja
+ cafe > ¿El café lo quiere grande o pequeño?=O café, grande ou pequeno? > Pequeño, por favor=Pequeno, por favor > Grande, gracias=Grande, obrigado
+ jugo|agua|te|refresco > ¿Con hielo o sin hielo?=Com gelo ou sem gelo? > Sin hielo, por favor=Sem gelo, por favor > Con hielo=Com gelo
q ¿Algo para comer? Hoy tenemos tarta de manzana.=Algo para comer? Hoje temos torta de maçã. > Sí, un pedazo de tarta=Sim, um pedaço de torta > No, gracias=Não, obrigado
q ¿Es para tomar aquí o para llevar?=É para consumir aqui ou para viagem? > Para llevar=Para viagem > Para tomar aquí=Para consumir aqui
q Son ocho euros. ¿Paga con tarjeta o en efectivo?=São oito euros. Paga com cartão ou em dinheiro? > Con tarjeta, por favor=Com cartão, por favor > En efectivo=Em dinheiro
q ¿Quiere el recibo?=Quer o recibo? > Sí, por favor=Sim, por favor > No hace falta, gracias=Não precisa, obrigado
e ¡Aquí tiene! Que tenga un buen día.=Aqui está! Tenha um bom dia.

@ restaurante | No restaurante | Consiga uma mesa, peça a comida e a conta. | Andrés
q Buenas noches. ¿Tiene reserva?=Boa noite. Tem reserva? > Sí, a nombre de Silva=Sim, no nome de Silva > No, no tengo reserva=Não, não tenho reserva
+ no > No hay problema. ¿Una mesa para cuántas personas?=Sem problema. Mesa para quantas pessoas? > Para dos, por favor=Para duas, por favor > Somos cuatro=Somos quatro
q Aquí está el menú. ¿Qué desea para beber?=Aqui está o cardápio. O que deseja para beber? > Agua sin gas, por favor=Água sem gás, por favor > Una cerveza=Uma cerveja
q ¿Y ya sabe qué va a comer?=E já sabe o que vai comer? > Quiero el pescado con arroz=Quero o peixe com arroz > ¿Qué me recomienda?=O que você me recomenda?
+ recomienda\w*|recomendacion > Le recomiendo el pescado del día. ¿Se lo traigo?=Recomendo o peixe do dia. Posso trazer? > Sí, perfecto=Sim, perfeito > Prefiero carne=Prefiro carne
q ¿Tiene alguna alergia?=Tem alguma alergia? > Soy alérgico al camarón=Sou alérgico a camarão > No, ninguna=Não, nenhuma
q ¿Todo bien con la comida?=Tudo certo com a comida? > Sí, está muy rica=Sim, está muito gostosa > Está un poco fría=Está um pouco fria
+ fri[oa]|mal|sal > Perdón, lo cambio ahora mismo. ¿Algo más?=Desculpe, troco agora mesmo. Algo mais? > No, gracias=Não, obrigado > Otra agua, por favor=Outra água, por favor
q ¿Quiere postre o le traigo la cuenta?=Quer sobremesa ou trago a conta? > La cuenta, por favor=A conta, por favor > Un helado, por favor=Um sorvete, por favor
e Muchas gracias por su visita. ¡Vuelva pronto!=Muito obrigado pela visita. Volte logo!

@ migracion | Na imigração | Responda às perguntas e entre no país. | Oficial Vega
q Buenos días. Su pasaporte, por favor. ¿De dónde viene?=Bom dia. Seu passaporte, por favor. De onde vem? > Vengo de Brasil=Venho do Brasil > Aquí está. Soy de Brasil=Aqui está. Sou do Brasil
q ¿Cuál es el motivo de su viaje?=Qual é o motivo da sua viagem? > Vengo de vacaciones=Venho de férias > Vengo por trabajo=Venho a trabalho
+ trabajo|negocios|congreso > ¿Para qué empresa trabaja?=Para que empresa trabalha? > Trabajo para una empresa brasileña=Trabalho para uma empresa brasileira > Vengo a un congreso=Venho para um congresso
+ vacaciones|turismo|pasear|conocer > ¿Qué lugares va a visitar?=Que lugares vai visitar? > Voy a visitar el centro=Vou visitar o centro > Voy a la playa=Vou à praia
q ¿Cuántos días se va a quedar?=Quantos dias vai ficar? > Me quedo diez días=Fico dez dias > Una semana=Uma semana
q ¿Dónde se va a alojar?=Onde vai se hospedar? > En un hotel en el centro=Num hotel no centro > En casa de un amigo=Na casa de um amigo
q ¿Trae comida, plantas o animales?=Traz comida, plantas ou animais? > No, nada=Não, nada > Solo traigo café=Só trago café
q ¿Es su primera vez aquí?=É a sua primeira vez aqui? > Sí, es la primera vez=Sim, é a primeira vez > No, ya vine antes=Não, já vim antes
e Muy bien. Bienvenido y buen viaje.=Muito bem. Seja bem-vindo e boa viagem.

@ hotel | Check-in no hotel | Faça o check-in e resolva um problema no quarto. | Carmen
q Bienvenido. ¿Tiene una reserva?=Bem-vindo. Tem uma reserva? > Sí, tengo una reserva=Sim, tenho uma reserva > Quiero una habitación=Quero um quarto
q ¿A nombre de quién?=Em nome de quem? > A nombre de Silva=Em nome de Silva > Mi apellido es Souza=Meu sobrenome é Souza
q ¿Prefiere una cama grande o dos camas?=Prefere uma cama grande ou duas camas? > Una cama grande=Uma cama grande > Dos camas, por favor=Duas camas, por favor
q El desayuno es de siete a diez. ¿Tiene alguna pregunta?=O café da manhã é das sete às dez. Tem alguma pergunta? > ¿Cuál es la clave del wifi?=Qual é a senha do wi-fi? > ¿Hay piscina?=Tem piscina?
+ wifi|clave|internet|contrasena > La clave es el número de su habitación. ¿Algo más?=A senha é o número do seu quarto. Algo mais? > No, gracias=Não, obrigado > ¿A qué hora es la salida?=A que horas é a saída?
+ piscina|gimnasio > Sí, está en el último piso. ¿Necesita toallas?=Sim, fica no último andar. Precisa de toalhas? > Sí, dos toallas=Sim, duas toalhas > No, gracias=Não, obrigado
q Recepción, buenas noches. ¿Hay algún problema en su habitación?=Recepção, boa noite. Há algum problema no seu quarto? > El aire no funciona=O ar não funciona > No hay agua caliente=Não tem água quente
q Lo siento mucho. ¿Quiere cambiar de habitación?=Sinto muito. Quer trocar de quarto? > Sí, por favor=Sim, por favor > No, pero necesito un técnico=Não, mas preciso de um técnico
e Ya lo arreglamos. ¡Que descanse!=Já vamos resolver. Bom descanso!

@ taxi | No táxi | Diga aonde vai, puxe assunto e pague a corrida. | Don Julio
q ¡Buenas! ¿Adónde vamos?=Olá! Para onde vamos? > Al aeropuerto, por favor=Para o aeroporto, por favor > Voy al centro=Vou ao centro
q Hay mucho tráfico hoy. ¿Tiene prisa?=Tem muito trânsito hoje. Está com pressa? > Sí, tengo prisa=Sim, estou com pressa > No, no tengo prisa=Não, não estou com pressa
+ si|prisa > Entonces voy por la otra avenida. ¿A qué hora tiene que llegar?=Então vou pela outra avenida. A que horas precisa chegar? > Tengo que llegar a las cinco=Tenho que chegar às cinco > En media hora=Em meia hora
q Usted no es de aquí, ¿verdad? ¿De dónde es?=Você não é daqui, né? De onde é? > Soy brasileño=Sou brasileiro > Soy de Brasil=Sou do Brasil
q ¡Brasil! ¿Y qué le parece nuestra ciudad?=Brasil! E o que está achando da nossa cidade? > Es muy bonita=É muito bonita > Me gusta mucho=Gosto muito
q Ya casi llegamos. ¿Lo dejo en la esquina o en la puerta?=Já estamos quase chegando. Deixo na esquina ou na porta? > En la puerta, por favor=Na porta, por favor > En la esquina está bien=Na esquina está bom
q Son doce mil pesos. ¿Necesita cambio?=São doze mil pesos. Precisa de troco? > Sí, por favor=Sim, por favor > Quédese con el cambio=Fique com o troco
e ¡Gracias! Que le vaya muy bien.=Obrigado! Tudo de bom.

@ farmacia | Na farmácia | Explique o que você sente e entenda como tomar o remédio. | Inés
q Buenas tardes. ¿En qué le puedo ayudar?=Boa tarde. Em que posso ajudar? > Me duele la cabeza=Estou com dor de cabeça > Necesito algo para la tos=Preciso de algo para tosse
q ¿Desde cuándo se siente así?=Desde quando se sente assim? > Desde ayer=Desde ontem > Hace tres días=Faz três dias
q ¿Tiene fiebre?=Está com febre? > Sí, un poco=Sim, um pouco > No, no tengo fiebre=Não, não estou com febre
+ si|poco > ¿Cuánto tiene de fiebre?=Quanto está de febre? > Tengo treinta y ocho=Estou com trinta e oito > No sé, no la medí=Não sei, não medi
q ¿Es alérgico a algún medicamento?=É alérgico a algum medicamento? > Sí, a la penicilina=Sim, à penicilina > No, a ninguno=Não, a nenhum
q Tome una pastilla cada ocho horas, después de comer. ¿Entendió?=Tome um comprimido a cada oito horas, depois de comer. Entendeu? > Sí, cada ocho horas=Sim, a cada oito horas > ¿Puede repetir, por favor?=Pode repetir, por favor?
q ¿Necesita algo más?=Precisa de mais alguma coisa? > También quiero protector solar=Também quero protetor solar > No, eso es todo=Não, é só isso
e Si no mejora en tres días, vaya al médico. ¡Que se mejore!=Se não melhorar em três dias, vá ao médico. Melhoras!

@ tienda | Comprando roupa | Ache o tamanho certo e pechinche. | Rosa
q ¡Hola! ¿Busca algo en especial?=Olá! Procura algo em especial? > Busco una camisa=Procuro uma camisa > Solo estoy mirando=Só estou olhando
+ mirando|no > Claro, sin problema. ¿Es para usted o para regalo?=Claro, sem problema. É para você ou para presente? > Es para mí=É para mim > Es un regalo=É um presente
q ¿Qué talla usa?=Que tamanho usa? > Uso talla mediana=Uso tamanho médio > La talla cuarenta y dos=O tamanho quarenta e dois
q ¿Qué color le gusta?=De que cor gosta? > Me gusta la azul=Gosto da azul > La quiero negra=Quero preta
q El probador está al fondo. ¿Cómo le queda?=O provador fica no fundo. Como ficou? > Me queda bien=Ficou bom > Me queda grande=Ficou grande
+ grande|pequen[oa]|apretad[oa]|cort[oa]|larg[oa] > Le traigo otra talla. ¿Así está mejor?=Vou trazer outro tamanho. Assim está melhor? > Sí, esta es perfecta=Sim, esta é perfeita > No, no me gusta=Não, não gosto
q Cuesta cuarenta euros. ¿Se la lleva?=Custa quarenta euros. Vai levar? > Es un poco cara=É um pouco cara > Sí, me la llevo=Sim, vou levar
+ car[oa]|descuento|rebaja|menos|mucho > Se la dejo en treinta y cinco. ¿Trato hecho?=Deixo por trinta e cinco. Negócio fechado? > Trato hecho=Negócio fechado > Treinta y me la llevo=Trinta e eu levo
e Perfecto. ¡Gracias por su compra!=Perfeito. Obrigada pela compra!

@ consulta | Tutor na clínica | Você é o veterinário. Descubra o que o cachorro tem. | Andrés | vet
q Buenas tardes, doctor. Mi perro no quiere comer.=Boa tarde, doutor. Meu cachorro não quer comer. > ¿Desde cuándo no come?=Desde quando ele não come? > ¿Cómo se llama el perro?=Como o cachorro se chama?
q Desde el lunes. Se llama Bruno y tiene cuatro años.=Desde segunda. Ele se chama Bruno e tem quatro anos. > ¿Tiene vómitos o diarrea?=Ele tem vômito ou diarreia? > ¿Está tomando agua?=Ele está bebendo água?
q Sí, ayer vomitó dos veces. ¿Es grave?=Sim, ontem ele vomitou duas vezes. É grave? > Tengo que examinarlo=Tenho que examiná-lo > ¿Comió algo diferente?=Ele comeu algo diferente?
q Creo que comió huesos de pollo en la calle.=Acho que ele comeu ossos de frango na rua. > Vamos a hacer una radiografía=Vamos fazer uma radiografia > ¿Le duele la barriga?=A barriga dele dói?
q ¿Y tiene que quedarse en la clínica?=E ele tem que ficar na clínica? > Sí, esta noche se queda aquí=Sim, esta noite ele fica aqui > No, puede ir a casa=Não, pode ir para casa
q ¿Qué tengo que hacer en casa?=O que eu tenho que fazer em casa? > Tiene que darle este medicamento=Tem que dar este medicamento a ele > Solo agua hoy=Só água hoje
e Muchas gracias, doctor. Bruno y yo le agradecemos.=Muito obrigado, doutor. O Bruno e eu agradecemos.

r bom | ¡Qué bueno!=Que bom! ; ¡Me alegro mucho!=Fico muito feliz! ; ¡Qué bien suena eso!=Isso parece ótimo! ; ¡Genial!=Genial!
r ruim | Ay, lo siento.=Ai, sinto muito. ; Uf, te entiendo.=Ufa, te entendo. ; Qué pena.=Que pena. ; Ánimo, ya va a pasar.=Força, vai passar.
r neutro | Ajá, entiendo.=Aham, entendi. ; ¿En serio?=Sério? ; Mira qué interesante.=Olha que interessante. ; Claro.=Claro. ; Ya veo.=Entendo. ; No lo sabía.=Eu não sabia.
r mais | Cuéntame un poco más.=Me conta um pouco mais. ; ¿Y eso por qué?=E por quê? ; ¿Por ejemplo?=Por exemplo?
r repete | Claro, te lo repito.=Claro, eu repito. ; Tranquilo, lo digo otra vez.=Calma, digo de novo.
r naoentendi | Perdón, no te entendí bien. ¿Me lo dices de otra forma?=Desculpa, não entendi bem. Pode dizer de outro jeito?
r naoentendiu | Perdón, ¿cómo dice?=Desculpe, como disse?
r muda | Cambiando de tema.=Mudando de assunto. ; Oye, una pregunta.=Ei, uma pergunta. ; Por cierto.=A propósito. ; Ahora quiero saber otra cosa.=Agora quero saber outra coisa.
r tchau | ¡Me encantó hablar contigo! Hasta la próxima.=Adorei conversar com você! Até a próxima. ; ¡Hablas cada vez mejor! Nos vemos.=Você fala cada vez melhor! A gente se vê.
r pergunta | ¡Buena pregunta! Te la debo.=Boa pergunta! Fico te devendo.
r valeu | ¡De nada!=De nada!
r euvolta | ¿Y tú?=E você?
i lucia | ¡Hola! Soy Lucía. ¡Qué gusto conocerte!=Oi! Eu sou a Lucía. Que prazer te conhecer! ; ¡Hola otra vez! Qué bueno verte.=Oi de novo! Que bom te ver.
i mateo | ¡Hola! Me llamo Mateo. ¡Mucho gusto!=Oi! Eu me chamo Mateo. Muito prazer! ; ¡Qué onda! Me alegra verte de nuevo.=E aí! Que bom te ver de novo.
`;
