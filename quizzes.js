/*
  QUIZZES DO CLUBE

  Cada quiz aparece na área "Quiz" do site, e cada um ganha a sua própria página.

  Para acrescentar um quiz novo:
  1. Copie o bloco inteiro de um quiz (do "{" depois de "window.QUIZZES = [" até o "}," dele)
     e cole antes do "];" do fim do arquivo.
  2. Troque o id (sem espaço nem acento, por exemplo "personagem-2027"). Ele vira o endereço
     da página: inconfidentes.online/#quiz-personagem-2027
  3. Troque título, descrição, personagens e perguntas.

  Campos do quiz:
    id          endereço da página do quiz
    titulo      título grande do quiz
    descricao   texto curto que aparece no cartão e na abertura
    personagens os resultados possíveis. Cada um tem um apelido (ex.: bilbo) e:
                  nome    nome do personagem
                  livro   nome do livro, IGUAL ao da estante (vira link para a página do livro)
                  texto   descrição que aparece no resultado
                  tracos  três palavrinhas que aparecem como etiquetas
                  perfil  (opcional) cinco números de -2 a 2, nesta ordem:
                          [ordem→caos, razão→emoção, recolhido→expansivo, luz→sombra, pé no chão→místico]
    perguntas   cada pergunta tem:
                  pergunta     o texto da pergunta
                  tema         rótulo curto usado no "Por que você é…" (ex.: "No spoiler")
                  alternativas a lista de respostas. Cada uma tem:
                    texto   o texto da alternativa
                    pontos  apelidos dos personagens que essa resposta favorece
                    perfil  (opcional) cinco números de -2 a 2, na mesma ordem do perfil do personagem

  Dica: use o mesmo número de alternativas em todas as perguntas e faça cada personagem
  aparecer em "pontos" pelo menos duas vezes, para todos terem chance de sair.
  Não use a crase ` dentro dos textos.
*/

window.QUIZZES = [

{
  id: "personagem-2026",
  titulo: "Que personagem das leituras de 2026 você seria?",
  descricao: "Doze livros, trinta e cinco personagens e dez perguntas. Não tem resposta certa: escolha o que mais combina com você. Vale responder mesmo sem ter lido todos.",
  personagens: {
    vera: { nome: "Vera Claythorne", livro: "E Não Sobrou Nenhum",
      texto: "Cabeça fria quando todo mundo surta. Você repara em tudo, desconfia de todos e já montou a lista de suspeitos antes de acabar o primeiro capítulo.",
      tracos: ["observadora","sangue-frio","desconfiada"], perfil: [-1,0,-1,1,-1] },
    lombard: { nome: "Philip Lombard", livro: "E Não Sobrou Nenhum",
      texto: "Aventureiro, cínico e prático. Dorme com um olho aberto, confia mais no próprio instinto do que em qualquer pessoa e sempre tem um plano B (e C).",
      tracos: ["aventureiro","cínico","esperto"], perfil: [1,-1,1,1,-2] },
    emily: { nome: "Emily Brent", livro: "E Não Sobrou Nenhum",
      texto: "Moral de ferro, postura impecável e opinião formada sobre a vida de todo mundo. Não perdoa atraso, decote nem livro que não foi lido até o fim.",
      tracos: ["rígida","julgadora","disciplinada"], perfil: [-2,-2,-1,1,0] },
    criatura: { nome: "A Criatura", livro: "Frankenstein",
      texto: "Sensível, inteligente e autodidata: aprendeu a ler sozinha com Milton e Goethe. Tudo o que você quer é ser vista e acolhida, e sente a injustiça com uma intensidade enorme.",
      tracos: ["intensa","autodidata","incompreendida"], perfil: [1,2,-2,1,0] },
    victor: { nome: "Victor Frankenstein", livro: "Frankenstein",
      texto: "Gênio obsessivo: começa um projeto às 3 da manhã e foge dele quando dá medo. Brilhante, ambicioso e com a responsabilidade afetiva ainda em construção.",
      tracos: ["genial","obsessivo","fujão"], perfil: [1,1,-1,1,1] },
    janina: { nome: "Janina Duszejko", livro: "Sobre os Ossos dos Mortos",
      texto: "Excêntrica com orgulho. Ama William Blake, defende os bichos contra quem for e tem uma explicação astrológica para tudo. Divide opiniões, e não está nem aí.",
      tracos: ["excêntrica","dos bichos","astróloga"], perfil: [1,1,-1,1,2] },
    dyzio: { nome: "Dyzio", livro: "Sobre os Ossos dos Mortos",
      texto: "O amigo leal e de fala mansa que passa as noites traduzindo William Blake. Discreto, gentil e o melhor parceiro para uma sopa e uma conversa sobre poesia.",
      tracos: ["leal","gentil","tradutor de Blake"], perfil: [-1,1,-2,-2,1] },
    eduardo: { nome: "Eduardo Marciano", livro: "Encontro Marcado",
      texto: "Inquieto, intenso, cheio de perguntas e de amigos. Vive em busca de si mesmo, de preferência numa mesa de bar com os amigos.",
      tracos: ["inquieto","boêmio","em busca"], perfil: [1,2,1,0,-1] },
    gaspar: { nome: "Gaspar Heredia", livro: "A Pista de Gelo",
      texto: "Poeta de alma e vigia da noite num camping do litoral. Fala pouco, repara em tudo e encontra beleza nos cantos mais estranhos do mundo.",
      tracos: ["poeta","noturno","melancólico"], perfil: [0,1,-2,0,0] },
    enric: { nome: "Enric Rosquelles", livro: "A Pista de Gelo",
      texto: "Funcionário público certinho que, por amor a uma patinadora, apronta uma loucura escondida. Planilha na mão e coração em chamas.",
      tracos: ["metódico","apaixonado","doidinho"], perfil: [-1,2,-1,1,-1] },
    ursula: { nome: "Úrsula Iguarán", livro: "Cem Anos de Solidão",
      texto: "O pilar da casa. Trabalhadora, teimosa e lúcida, você segura a família enquanto todo mundo se perde em delírios. Sem você, nada fica em pé.",
      tracos: ["matriarca","incansável","lúcida"], perfil: [-2,0,1,-1,-1] },
    jose: { nome: "José Arcadio Buendía", livro: "Cem Anos de Solidão",
      texto: "Sonhador incurável: fundou uma cidade, montou um laboratório de alquimia e cismou que a Terra é redonda feito uma laranja. Toda semana tem uma ideia nova.",
      tracos: ["sonhador","inventor","caótico"], perfil: [2,1,0,0,2] },
    aureliano: { nome: "Coronel Aureliano Buendía", livro: "Cem Anos de Solidão",
      texto: "Calado, intenso e misterioso. Passou por guerra atrás de guerra e encontrou paz fazendo peixinhos de ouro em silêncio. Seu hobby é o seu refúgio.",
      tracos: ["calado","intenso","artesão"], perfil: [0,-1,-2,1,1] },
    melquiades: { nome: "Melquíades", livro: "Cem Anos de Solidão",
      texto: "O cigano sábio que chega com ímãs, lupas e manuscritos que ninguém entende. Você parece saber coisas que ainda nem aconteceram.",
      tracos: ["sábio","misterioso","viajante"], perfil: [1,0,0,0,2] },
    samuel: { nome: "Samuel", livro: "A Cabeça do Santo",
      texto: "Chega desconfiado e meio ranzinza, mas tem um dom: escutar o que as pessoas não dizem em voz alta. Acaba virando ponte entre corações e mexendo com uma cidade inteira.",
      tracos: ["bom ouvinte","casamenteiro","ranzinza fofo"], perfil: [-1,-1,-2,0,1] },
    francisco: { nome: "Francisco", livro: "A Cabeça do Santo",
      texto: "O primeiro amigo de Samuel em Candeia e rei das ideias de negócio: viu num dom milagroso a chance de cobrar consulta. Empreendedor nato, faz amizade com a cidade inteira.",
      tracos: ["esperto","empreendedor","enturmado"], perfil: [1,0,2,0,-1] },
    rosa: { nome: "Rosa", livro: "O Escravo",
      texto: "Sonhadora e talentosa, quer viver da arte (no caso dela, do piano). Ama com sinceridade e enfrenta um mundo que tenta decidir por ela, sem largar os próprios sonhos.",
      tracos: ["sonhadora","artista","resiliente"], perfil: [-1,2,-1,-2,0] },
    renato: { nome: "Renato", livro: "O Escravo",
      texto: "Estudante de medicina de família rica, apaixonado até o último fio de cabelo. Sente tudo demais, e quando não consegue o que deseja, o mundo desaba.",
      tracos: ["apaixonado","intenso","dramático"], perfil: [1,2,0,0,-1] },
    mariaemilia: { nome: "Maria Emília", livro: "O Escravo",
      texto: "A matriarca que decide a vida de todo mundo em nome da família. Controladora, ambiciosa e com opinião firme sobre quem pode casar com quem.",
      tracos: ["controladora","ambiciosa","mandona"], perfil: [-2,-1,1,2,-2] },
    bilbo: { nome: "Bilbo Bolseiro", livro: "O Hobbit",
      texto: "Ama conforto, chá e despensa cheia, até descobrir que tem coragem de sobra. Engenhoso, gentil e bem mais aventureiro do que imagina.",
      tracos: ["caseiro","engenhoso","corajoso sem saber"], perfil: [-2,0,0,-2,0] },
    gandalf: { nome: "Gandalf", livro: "O Hobbit",
      texto: "Aparece sem avisar, bagunça a rotina dos outros e some na hora mais tensa, mas volta sempre com a solução. Organizador profissional de aventuras alheias.",
      tracos: ["sábio","organizador","enigmático"], perfil: [1,0,1,-1,2] },
    thorin: { nome: "Thorin Escudo-de-Carvalho", livro: "O Hobbit",
      texto: "Líder orgulhoso, teimoso e leal aos seus, mas com um apego sério a tesouros. Quando o assunto é ouro (ou livro em promoção), perde a linha.",
      tracos: ["líder","orgulhoso","teimoso"], perfil: [0,1,1,1,-1] },
    smaug: { nome: "Smaug", livro: "O Hobbit",
      texto: "Dorme em cima de uma montanha de tesouro e acorda furioso se alguém mexer numa moedinha. Vaidoso, inteligente e extremamente territorial com a própria estante.",
      tracos: ["vaidoso","acumulador","territorial"], perfil: [0,-1,-1,2,1] },
    gollum: { nome: "Gollum", livro: "O Hobbit",
      texto: "Vive no escuro com seu precioso e conversa sozinho. Ama charadas, desconfia de visita e não divide nada. Nem o marcador de página.",
      tracos: ["enigmático","apegado","imprevisível"], perfil: [2,2,-2,1,0] },
    margarida: { nome: "Margarida", livro: "O Mestre e a Margarida",
      texto: "Apaixonada, ousada e sem medo de quebrar regras. Por quem ama, você encara até o diabo em pessoa, e ainda sai voando por cima de Moscou.",
      tracos: ["ousada","apaixonada","leal"], perfil: [2,2,1,0,1] },
    woland: { nome: "Woland", livro: "O Mestre e a Margarida",
      texto: "Elegante, irônico e muito bem informado. Chega como professor estrangeiro, entrega o cartão de visita e vira a cidade de cabeça para baixo. Você é o caos com classe.",
      tracos: ["elegante","irônico","misterioso"], perfil: [0,-2,1,1,2] },
    behemoth: { nome: "Behemoth", livro: "O Mestre e a Margarida",
      texto: "Gato preto gigante, falante e debochado. Joga xadrez, anda de bonde, arranja confusão onde passa e sai com a melhor história da noite.",
      tracos: ["debochado","caótico","gatão"], perfil: [2,0,2,1,1] },
    mestre: { nome: "O Mestre", livro: "O Mestre e a Margarida",
      texto: "Escritor recluso que só quer terminar o romance em paz. Sensível, melancólico e apaixonado. Já pensou em jogar o manuscrito no fogo? Ele já.",
      tracos: ["recluso","sensível","escritor"], perfil: [-1,1,-2,-1,1] },
    ivan: { nome: "Ivan Karamazov", livro: "Os Irmãos Karamazov",
      texto: "Mente brilhante e inquieta. Questiona Deus, a moral e a justiça do mundo e não aceita resposta fácil. Discussão com você nunca é rasa.",
      tracos: ["questionador","cerebral","polêmico"], perfil: [0,-2,-1,1,-1] },
    aliocha: { nome: "Aliócha Karamazov", livro: "Os Irmãos Karamazov",
      texto: "O coração do grupo. Gentil, paciente e capaz de escutar todo mundo sem julgar. Faz as pazes até entre irmãos que nem se falam.",
      tracos: ["gentil","paciente","conciliador"], perfil: [-1,1,0,-2,1] },
    dmitri: { nome: "Dmítri Karamazov", livro: "Os Irmãos Karamazov",
      texto: "Paixão, festa e escândalo. Gasta o que não tem, ama demais, briga demais e se arrepende logo depois. Intensidade nível Dostoiévski.",
      tracos: ["passional","festeiro","exagerado"], perfil: [2,2,2,0,-1] },
    richard: { nome: "Richard Papen", livro: "História Secreta",
      texto: "Encantado pela beleza, pelo saber e por gente fascinante. Às vezes se sente de fora, só observando, e faria muito para pertencer ao círculo certo.",
      tracos: ["esteta","observador","quer pertencer"], perfil: [0,1,-1,1,0] },
    henry: { nome: "Henry Winter", livro: "História Secreta",
      texto: "Erudito, frio e brilhante. Lê em grego antigo, planeja tudo nos mínimos detalhes e dá um pouco de medo quando fica quieto.",
      tracos: ["erudito","frio","planejador"], perfil: [-2,-2,-1,2,1] },
    bunny: { nome: "Bunny Corcoran", livro: "História Secreta",
      texto: "O piadista do grupo: fala alto, conta tudo e vive pedindo para alguém pagar a conta. Divertido, folgado e incapaz de guardar segredo.",
      tracos: ["piadista","folgado","fofoqueiro"], perfil: [1,0,2,0,-2] },
    julian: { nome: "Julian Morrow", livro: "História Secreta",
      texto: "O professor carismático que todo mundo quer impressionar. Fala dos gregos e da beleza como se fosse simples e encanta qualquer roda de conversa.",
      tracos: ["carismático","culto","encantador"], perfil: [-1,0,1,0,1] }
  },
  perguntas: [
    { pergunta: "O livro do mês tem 500 páginas e um começo bem difícil. Você…", tema: "No livro difícil",
      alternativas: [
        { texto: "Lê cochilando e acorda sem fazer ideia do que aconteceu.", pontos: ["bilbo","gaspar"], perfil: [0,0,-1,-1,0] },
        { texto: "Audiobook na velocidade 2x e fé.", pontos: ["bunny","francisco"], perfil: [1,0,1,0,-1] },
        { texto: "Termina em dois dias, com post-it colorido em cada capítulo.", pontos: ["henry","ursula"], perfil: [-2,-1,0,0,0] },
        { texto: "Pesquisa a biografia do autor, vê três análises no YouTube… e o livro fica pra depois.", pontos: ["victor","richard"], perfil: [1,0,0,0,1] },
        { texto: "Fica no mesmo capítulo a semana inteira.", pontos: ["mestre","enric"], perfil: [0,1,-1,0,0] },
        { texto: "Vai ao encontro sem ter lido, só pela conversa.", pontos: ["behemoth","dmitri"], perfil: [2,1,2,0,0] }
      ] },
    { pergunta: "Dia de encontro do clube. Você…", tema: "No dia de encontro",
      alternativas: [
        { texto: "Chega antes e ajuda a arrumar as cadeiras.", pontos: ["ursula","aliocha"], perfil: [-2,0,1,-2,-1] },
        { texto: "Chega atrasado porque confundiu o horário.", pontos: ["jose","melquiades"], perfil: [2,0,0,0,1] },
        { texto: "Quase desiste de ir, mas no fim acaba indo.", pontos: ["bilbo","eduardo"], perfil: [0,1,-1,-1,0] },
        { texto: "Só sai de casa se alguém te carregar.", pontos: ["smaug","aureliano"], perfil: [0,0,-2,1,0] },
        { texto: "Não vai, mas pede para alguém guardar os brindes.", pontos: ["gollum","thorin"], perfil: [1,1,-2,1,0] },
        { texto: "Chega com a melhor fofoca da semana.", pontos: ["bunny","behemoth"], perfil: [2,1,2,1,0] }
      ] },
    { pergunta: "Qual personagem você mandaria para a terapia, urgente?", tema: "Na terapia",
      alternativas: [
        { texto: "Eduardo Marciano, sem dúvida nenhuma.", pontos: ["vera","ursula"], perfil: [-1,-1,0,0,-1] },
        { texto: "Victor Frankenstein: criou e fugiu, né, querido?", pontos: ["criatura","aliocha"], perfil: [-1,1,0,-1,0] },
        { texto: "Ivan Karamazov e as crises existenciais dele.", pontos: ["aliocha","julian"], perfil: [0,1,1,-1,1] },
        { texto: "Macondo inteira, em terapia familiar.", pontos: ["melquiades","francisco"], perfil: [1,1,1,0,1] },
        { texto: "Eu mesmo, depois desse ano de leituras.", pontos: ["gaspar","richard"], perfil: [1,2,-1,0,0] },
        { texto: "Ninguém. Terapia é para os fracos.", pontos: ["henry","mariaemilia","smaug"], perfil: [0,-2,0,2,-1] }
      ] },
    { pergunta: "Alguém dá spoiler do livro que você está lendo. Você…", tema: "No spoiler",
      alternativas: [
        { texto: "Finge que não ouviu e corta a pessoa da sua vida.", pontos: ["emily","ivan"], perfil: [-1,-1,-1,1,-1] },
        { texto: "Perdoa. Spoiler não estraga livro bom.", pontos: ["aliocha","rosa"], perfil: [0,1,0,-2,0] },
        { texto: "Planeja uma vingança à altura do crime.", pontos: ["janina","smaug"], perfil: [1,1,-1,2,1] },
        { texto: "Desconfia que é mentira e continua lendo.", pontos: ["vera","lombard"], perfil: [-1,-1,0,1,-1] },
        { texto: "Já que começou, pede pra contar o resto.", pontos: ["margarida","bunny"], perfil: [2,1,1,0,0] },
        { texto: "Nem liga: você já sentia que ia acontecer.", pontos: ["melquiades","woland"], perfil: [0,-1,0,0,2] }
      ] },
    { pergunta: "Você recebe o cartão de visita do Prof. Woland com um convite para um baile à meia-noite.", tema: "No baile do Woland",
      alternativas: [
        { texto: "Vou de preto e sem medo nenhum.", pontos: ["margarida"], perfil: [2,1,2,1,1] },
        { texto: "Vou, mas fico de olho na saída.", pontos: ["vera","lombard"], perfil: [-1,-1,0,1,-1] },
        { texto: "Não vou. Isso tem cara de golpe.", pontos: ["emily","mariaemilia"], perfil: [-2,-1,-1,0,-2] },
        { texto: "Eu sou o anfitrião.", pontos: ["woland","julian"], perfil: [0,-2,1,2,2] },
        { texto: "Vou só pela comida e pelo gato.", pontos: ["behemoth","bilbo"], perfil: [2,0,1,0,0] },
        { texto: "Vou e passo a noite inteira rindo das confusões.", pontos: ["dmitri","francisco"], perfil: [2,1,1,0,1] }
      ] },
    { pergunta: "Seu cantinho de leitura ideal é…", tema: "No cantinho de leitura",
      alternativas: [
        { texto: "Uma toca com despensa cheia e chaleira no fogo.", pontos: ["bilbo"], perfil: [-2,0,-1,-1,0] },
        { texto: "Uma casa isolada perto da floresta, com neve e cachorros.", pontos: ["janina","dyzio"], perfil: [0,1,-2,0,1] },
        { texto: "A cabeça oca de um santo gigante, ouvindo as rezas da cidade.", pontos: ["samuel"], perfil: [0,0,-2,0,2] },
        { texto: "Uma caverna escura, só eu e o meu precioso (o Kindle).", pontos: ["gollum","smaug"], perfil: [1,1,-2,1,0] },
        { texto: "Um campus antigo, com aula de grego e drinque no fim da tarde.", pontos: ["richard","henry","julian"], perfil: [-1,0,0,1,1] },
        { texto: "Uma mesa de bar em BH até o sol nascer.", pontos: ["eduardo","dmitri"], perfil: [2,1,2,0,-1] }
      ] },
    { pergunta: "Quantos autores latino-americanos você já leu?", tema: "Nos latino-americanos",
      alternativas: [
        { texto: "Só brasileiros. Conta?", pontos: ["rosa","francisco"], perfil: [-1,0,0,0,-1] },
        { texto: "Alguns. Dá pra melhorar.", pontos: ["bilbo","aliocha"], perfil: [0,0,0,-1,0] },
        { texto: "Muitos: García Márquez e Bolaño são de casa.", pontos: ["gaspar","melquiades","enric"], perfil: [1,1,1,0,1] },
        { texto: "Nem sei, nunca anoto nada.", pontos: ["jose","bunny"], perfil: [2,0,0,0,0] },
        { texto: "Sei o número exato: anoto tudo em planilha.", pontos: ["henry","emily"], perfil: [-2,-1,0,0,0] },
        { texto: "Nenhum ainda, mas a lista de quero-ler só cresce.", pontos: ["smaug","eduardo"], perfil: [1,0,0,1,0] }
      ] },
    { pergunta: "No grupo do clube, você é quem…", tema: "No grupo do clube",
      alternativas: [
        { texto: "Manda promoção de livro toda hora.", pontos: ["thorin","smaug"], perfil: [1,0,2,0,-1] },
        { texto: "Solta uma teoria polêmica sobre o livro.", pontos: ["ivan","bunny"], perfil: [1,1,1,1,0] },
        { texto: "Manda uma figurinha e some.", pontos: ["gollum","gaspar"], perfil: [1,0,-1,0,0] },
        { texto: "Lembra todo mundo do encontro e marca as datas.", pontos: ["gandalf","ursula"], perfil: [-2,0,1,-2,-1] },
        { texto: "Escuta os áudios de todo mundo e dá conselho amoroso.", pontos: ["samuel","aliocha"], perfil: [0,1,0,-2,1] },
        { texto: "Lê tudo e não responde nada.", pontos: ["mestre","aureliano","dyzio"], perfil: [-1,0,-2,0,0] }
      ] },
    { pergunta: "Seu maior defeito como leitor:", tema: "No defeito de leitor",
      alternativas: [
        { texto: "Lê vários livros ao mesmo tempo (e não termina nenhum).", pontos: ["jose","victor"], perfil: [2,0,1,0,0] },
        { texto: "Compra pela capa.", pontos: ["richard","margarida"], perfil: [1,1,1,0,0] },
        { texto: "Espia o final antes de chegar lá.", pontos: ["vera","lombard"], perfil: [1,-1,0,1,-1] },
        { texto: "Chora (ou grita) com o livro em público.", pontos: ["renato","criatura"], perfil: [1,2,1,-1,0] },
        { texto: "Compra mais livros do que consegue ler.", pontos: ["smaug","thorin"], perfil: [0,1,0,1,0] },
        { texto: "Julga quem dobra a orelha da página.", pontos: ["emily","mariaemilia"], perfil: [-2,-1,0,1,0] }
      ] },
    { pergunta: "Se a sua vida virasse livro, seria…", tema: "Na vida que virou livro",
      alternativas: [
        { texto: "Um drama de chorar no ônibus.", pontos: ["criatura","rosa","gaspar"], perfil: [0,2,-1,0,0] },
        { texto: "Um romance com amor proibido.", pontos: ["margarida","mestre","renato"], perfil: [1,2,1,-1,1] },
        { texto: "Uma comédia de erros, com muita fofoca.", pontos: ["bunny","francisco","dmitri"], perfil: [1,0,2,1,-1] },
        { texto: "Uma fantasia cheia de magos e profecias.", pontos: ["gandalf","melquiades","aliocha"], perfil: [0,-1,0,-1,2] },
        { texto: "Um suspense em que todo mundo é suspeito.", pontos: ["lombard","henry","janina"], perfil: [0,-1,0,2,0] },
        { texto: "Realismo mágico: nada faz sentido e tá tudo bem.", pontos: ["behemoth","jose"], perfil: [2,1,2,1,1] }
      ] }
  ]
}

];
