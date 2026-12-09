"""Blocos de narração (AI Studio) do vídeo "Da volta de Vargas à Constituição" (História do Brasil, Parte 3). Gera blocos.json e narracao-BLOCOS.txt."""
import io, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))

BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal "
        "(fale 'di', 'tchi' e 'dji' como no Brasil, vogais finais fechadas: 'dez di abril', 'novicentos'). "
        "Voz masculina grave, encorpada e envolvente, próxima do microfone, como quem conta uma história para uma pessoa só. "
        "Ritmo pausado (cerca de 150 palavras por minuto), dicção clara, nunca robótico e nunca com cara de anúncio. "
        "Respeite as reticências como pausas de suspense e as marcas <short pause> e <long pause>. "
        "Leia SOMENTE o texto fornecido, palavra por palavra, do começo ao fim, sem pular, repetir ou acrescentar nenhuma frase, saudação ou despedida. "
        "Datas e números por extenso, falados com calma. "
        "Nomes: Getúlio Vargas, Palácio do Catete, Eurico Gaspar Dutra, Carlos Lacerda, Rua Tonelero, Gregório Fortunato, Petrobras, "
        "Café Filho, Henrique Lott, Juscelino Kubitschek (ju-ce-LI-no CU-bi-tchéque), JK (jota-CÁ), Lúcio Costa, Oscar Niemeyer (NI-mai-er), candangos, Pelé, "
        "Jânio Quadros, Che Guevara, João Goulart, Jango, Leonel Brizola, Campanha da Legalidade, Central do Brasil, Olímpio Mourão Filho, Juiz de Fora, "
        "Castelo Branco, Costa e Silva, Médici (MÉ-di-ci), Geisel (GAI-zel), Figueiredo, AI-5 (a-i-CIN-co), Arena, MDB (ê-mi-dê-BÊ), Edson Luís, Calabouço, "
        "DOI-Codi (dói-CÓ-di), Charles Elbrick, Araguaia, Transamazônica, Vladimir Herzog (HÉR-tsog), Manoel Fiel Filho, ABC (a-bê-CÊ), Riocentro, "
        "Dante de Oliveira, Candelária, Anhangabaú, Tancredo Neves, José Sarney (sar-NEI), Plano Cruzado, Ulysses Guimarães, Constituinte. ")

B = []

B.append(("abertura: começa contido, quase sussurrado, a manhã do tiro no Catete como cena real; a carta lida com gravidade; "
"o título firme; o mapa do vídeo com curiosidade; a pergunta final no ar.",
"""Rio de Janeiro. Vinte e quatro de agosto de mil novecentos e cinquenta e quatro. Pouco depois das oito e meia da manhã. <short pause>

No terceiro andar do Palácio do Catete, um homem de setenta e um anos está no quarto, de pijama. Lá fora, os jornais pedem a renúncia dele. Os generais também. <short pause> Poucas horas antes, numa reunião que varou a madrugada, ele tinha dito que só sairia dali morto. <short pause>

Então, a família ouve um tiro. <long pause>

Quando entram no quarto, ele está na cama, com o pijama manchado de sangue. Um tiro no peito, no coração. <short pause> Em cima da mesa, uma carta. <short pause> Ela termina com uma frase que todo brasileiro da época ia decorar: "Saio da vida para entrar na história". <long pause>

Esse homem é Getúlio Vargas. Ele tinha governado o Brasil quinze anos seguidos, oito deles como ditador. Tinha sido derrubado. <short pause> E tinha voltado ao poder pelo voto do povo. <short pause> Naquela manhã, multidões tomam as ruas. Choram, quebram e queimam jornais e prédios dos inimigos dele. <short pause> E um golpe que parecia certo... é adiado por dez anos. <long pause>

Esta é a história do Brasil, da volta de Vargas à Constituição. A terceira e última parte da série. <long pause>

Na parte dois, a gente terminou em mil novecentos e quarenta e cinco, com Vargas deposto pelo exército. <short pause> Agora, a gente vai atravessar quarenta e três anos, na ordem em que as coisas aconteceram: a volta de Vargas e o tiro no peito, uma capital construída no meio do cerrado, um presidente que renuncia depois de sete meses, o golpe de mil novecentos e sessenta e quatro, vinte e um anos de ditadura militar, o milagre e a tortura, a abertura lenta, as maiores manifestações da história do país, e a Constituição de mil novecentos e oitenta e oito. <short pause>

E no final, a mesma pergunta das outras partes: em todas essas mudanças... onde estava o povo? <long pause>"""))

B.append(("capítulo 1, início: tom de crônica política; a democracia frágil; a volta de Vargas com energia de campanha; "
"o petróleo é nosso com orgulho popular; Lacerda com intensidade.",
"""Capítulo um. <short pause> A volta do velho. <long pause>

Mil novecentos e quarenta e cinco. Vargas foi deposto, mas não foi preso. Ele vai para a fazenda dele, em São Borja, no Rio Grande do Sul. <short pause> E, poucas semanas depois, o candidato apoiado por ele ganha a eleição para presidente: o general Eurico Gaspar Dutra, que tinha sido ministro da Guerra do Estado Novo. <short pause>

Uma das primeiras decisões de Dutra pega o país de surpresa: ele proíbe os jogos de azar e fecha todos os cassinos do Brasil. Da noite para o dia, milhares de músicos, dançarinas e garçons ficam sem emprego. <short pause>

Em mil novecentos e quarenta e seis, o país ganha uma nova Constituição, democrática. Há partidos, eleições, imprensa livre. <short pause> Mas o mundo está entrando na Guerra Fria, a disputa entre os Estados Unidos e a União Soviética. E o Brasil escolhe o lado americano. <short pause> Em mil novecentos e quarenta e sete, o Partido Comunista, que tinha tido quase dez por cento dos votos, é colocado na ilegalidade. No ano seguinte, os deputados dele perdem os mandatos. <long pause>

E Vargas espera. <short pause> Em mil novecentos e cinquenta, aos sessenta e sete anos, ele volta a ser candidato. Viaja o país inteiro, faz discursos em praças lotadas, fala com os trabalhadores. <short pause> E ganha. Com quase quarenta e nove por cento dos votos. O ditador deposto cinco anos antes volta ao Palácio do Catete, agora eleito. <long pause>

O segundo governo Vargas tem uma bandeira: o desenvolvimento nacional. <short pause> Nas ruas, uma campanha ganha força com um lema: "O petróleo é nosso". <short pause> Em mil novecentos e cinquenta e três, Vargas cria a Petrobras, uma empresa do governo com o monopólio do petróleo no Brasil. <short pause> No ano seguinte, ele dobra o salário mínimo. <long pause>

Mas, para os adversários, tudo isso é demagogia. E o maior desses adversários tem um jornal e uma voz que ninguém consegue ignorar. <short pause> Carlos Lacerda. Jornalista, orador brilhante, e inimigo declarado de Vargas. <short pause> Todos os dias, no jornal e no rádio, Lacerda acusa o governo de corrupção e pede que o presidente saia. <short pause> Os militares escutam. <long pause>"""))

B.append(("capítulo 1, fim: tom de suspense policial no atentado da Rua Tonelero; o mar de lama com peso; "
"a última reunião tensa; o tiro e a comoção sem exagero; a carta com emoção contida.",
"""Cinco de agosto de mil novecentos e cinquenta e quatro. Madrugada. Rua Tonelero, Copacabana. <short pause>

Carlos Lacerda chega em casa de carro, acompanhado de um major da Aeronáutica, Rubens Vaz, que fazia a segurança dele por conta própria. <short pause> Um homem sai das sombras e atira. <short pause> Lacerda leva um tiro no pé. O major Vaz morre na calçada. <long pause>

A Aeronáutica abre a própria investigação. E a pista leva direto ao palácio. <short pause> O atentado tinha sido encomendado por Gregório Fortunato, o chefe da guarda pessoal do presidente. Um homem que protegia Vargas havia décadas. <short pause> Não há prova de que Vargas soubesse do plano. Mas, ao abrir os arquivos de Gregório, os investigadores encontram negócios suspeitos envolvendo gente próxima ao governo. <short pause> O próprio Vargas diria que se sentia num mar de lama. <long pause>

Os jornais pedem a renúncia. Os brigadeiros pedem a renúncia. No dia vinte e dois, um manifesto assinado por generais pede a renúncia. <short pause> Na madrugada do dia vinte e quatro, o governo se reúne no Catete. A saída combinada é uma licença: Vargas se afastaria por um tempo. <short pause> Mas, logo cedo, chega a notícia de que os militares não aceitam licença nenhuma. <short pause> Ele sobe para o quarto. E não desce mais. <long pause>

Às oito e meia, o tiro. <long pause>

A notícia corre pelo rádio. E o país vira. <short pause> No Rio, em Porto Alegre, em Belo Horizonte, multidões saem às ruas. Caminhões de jornais de oposição são queimados. A embaixada americana é apedrejada. Lacerda precisa se esconder. <short pause> O caixão de Vargas é levado pelo Rio debaixo de uma multidão enorme. <long pause>

Na carta, Vargas diz que forças estrangeiras e nacionais tinham se unido contra ele e contra o povo. <short pause> E que dava a vida em troca. <short pause> Os militares que iam derrubá-lo recuam. A morte de Vargas adia o golpe. <short pause> Mas não acaba com ele. <long pause>"""))

B.append(("capítulo 2: tom otimista e veloz, o Brasil moderno; o golpe preventivo com ironia; Brasília como epopeia; "
"a Copa e a bossa nova com alegria; a conta no fim, mais séria.",
"""Capítulo dois. <short pause> Cinquenta anos em cinco. <long pause>

Mil novecentos e cinquenta e cinco. Um médico mineiro, sorridente, ex-prefeito de Belo Horizonte, ganha a eleição para presidente. <short pause> Juscelino Kubitschek. JK. <short pause> Uma parte dos militares e Carlos Lacerda tentam impedir a posse. E quem garante que ele assuma é outro militar: o marechal Henrique Lott, ministro da Guerra, coloca os tanques na rua. <short pause> Um golpe... para garantir a posse do eleito. <long pause>

JK tem uma promessa que vira lema: fazer o Brasil avançar cinquenta anos em cinco. <short pause> No governo dele, chegam as fábricas de automóveis. O Brasil passa a produzir carros, caminhões, eletrodomésticos. Constroem-se estradas e hidrelétricas. <short pause> E, acima de tudo, uma cidade. <long pause>

A ideia de levar a capital para o centro do país estava escrita na Constituição desde mil oitocentos e noventa e um. Ninguém tinha feito. <short pause> JK faz. No meio do cerrado de Goiás, onde não havia quase nada, milhares de trabalhadores vindos do Nordeste e de Minas, os candangos, trabalham dia e noite. <short pause> O plano da cidade, desenhado por Lúcio Costa, tem a forma de um avião. Os prédios são de Oscar Niemeyer. <short pause> Em vinte e um de abril de mil novecentos e sessenta, menos de quatro anos depois do começo das obras, Brasília é inaugurada. <short pause> Os candangos que levantaram a cidade, em grande parte, não cabem nela. Vão morar em vilas improvisadas em volta, que viram cidades-satélites. <short pause> E o Rio de Janeiro, capital desde mil setecentos e sessenta e três, vira um estado: a Guanabara. <long pause>

Foram os anos dourados. <short pause> Em mil novecentos e cinquenta e oito, o Brasil ganha a sua primeira Copa do Mundo, na Suécia, com um garoto de dezessete anos chamado Pelé. <short pause> No Rio, nasce a bossa nova. <short pause> O país parece, finalmente, ter encontrado o caminho do futuro. <long pause>

Mas a conta chega. <short pause> Para pagar tudo isso, o governo imprime dinheiro e pede empréstimos lá fora. A inflação dispara, e a dívida externa cresce. <short pause> Na eleição de mil novecentos e sessenta, o candidato que ganha promete varrer a bagunça. <short pause> O símbolo da campanha dele é uma vassoura. <long pause>"""))

B.append(("capítulo 3, início: tom de comédia política que vira crise; as excentricidades de Jânio com ironia; "
"a renúncia como enigma; a Legalidade com tensão; o parlamentarismo como gambiarra.",
"""Capítulo três. <short pause> A vassoura e o comício. <long pause>

Jânio Quadros ganha a eleição com a maior votação da história do país até então. <short pause> Ele é teatral. Faz discursos comendo sanduíche de mortadela, aparece com o paletó sujo de caspa, escreve bilhetes para os ministros sobre tudo. <short pause> Como presidente, proíbe o biquíni nos concursos de miss, as brigas de galo e o lança-perfume. <short pause> E, para irritar os americanos, condecora o revolucionário cubano Che Guevara. <long pause>

Vinte e cinco de agosto de mil novecentos e sessenta e um. Com menos de sete meses de governo, Jânio manda uma carta para o Congresso. <short pause> Diz que forças terríveis se levantavam contra ele. E renuncia. <short pause> Até hoje, ninguém sabe ao certo o que ele queria. A explicação mais aceita é que ele esperava que o Congresso recusasse, e que o povo pedisse a volta dele com mais poderes. <short pause> O Congresso aceita na mesma hora. <long pause>

O vice é João Goulart. Jango. <short pause> Herdeiro político de Vargas, ligado aos sindicatos. E, naquele momento, em viagem oficial à China comunista. <short pause> Os ministros militares anunciam que não vão deixar Jango assumir. <short pause> Se ele pisar no Brasil, dizem, será preso. <long pause>

No Rio Grande do Sul, o governador Leonel Brizola, cunhado de Jango, reage. Coloca rádios em cadeia nacional, distribui armas à população, e começa a Campanha da Legalidade. <short pause> O comandante do exército no Sul fica do lado dele. O país chega perto de uma guerra civil. <long pause>

A saída é uma gambiarra. <short pause> Jango pode assumir, mas o Brasil vira parlamentarista. Quem governa de verdade passa a ser um primeiro-ministro. <short pause> A solução dura pouco mais de um ano. Em janeiro de mil novecentos e sessenta e três, um plebiscito devolve os poderes ao presidente. <short pause> Jango, que tinha voltado ao país dando a volta pelo mundo e entrando por Porto Alegre, agora governa de fato. <short pause> E o país está partido ao meio. <long pause>"""))

B.append(("capítulo 3, fim: tom de crise crescente, cada data como um passo para o abismo; o comício e a marcha com energia; "
"o detalhe de Mourão com ironia; a queda de Jango seca.",
"""Jango promete as reformas de base. Reforma agrária, para dividir as grandes fazendas improdutivas. Reforma urbana, reforma do ensino, voto para os analfabetos. <short pause> Para uns, era justiça. Para outros, era o comunismo chegando. <short pause> Era a Guerra Fria, e fazia só cinco anos da revolução em Cuba. <long pause>

Treze de março de mil novecentos e sessenta e quatro. Em frente à Central do Brasil, no Rio, Jango faz um comício para cerca de duzentas mil pessoas. Anuncia a desapropriação de terras e a estatização de refinarias. <short pause>

Seis dias depois, a resposta vem de São Paulo. Centenas de milhares de pessoas, muitas delas católicas e da classe média, marcham pelo centro da cidade contra o comunismo e contra o governo. <short pause> É a Marcha da Família com Deus pela Liberdade. <long pause>

No fim do mês, marinheiros se rebelam no Rio. Jango não os pune. Para muitos oficiais, a hierarquia militar estava sendo quebrada. <short pause> E, nos bastidores, a conspiração já estava pronta. Empresários, políticos, oficiais. E o governo dos Estados Unidos, que tinha navios prontos para apoiar o golpe, se fosse preciso. <long pause>

Trinta e um de março de mil novecentos e sessenta e quatro. O general Olímpio Mourão Filho sai de Juiz de Fora com suas tropas, rumo ao Rio. <short pause> Se o nome parece familiar, não é à toa. Em mil novecentos e trinta e sete, foi ele quem escreveu o falso Plano Cohen, que serviu de desculpa para a ditadura de Vargas. <long pause>

Quase ninguém resiste. <short pause> Na madrugada de dois de abril, com Jango ainda no Brasil, o presidente do Senado declara que o cargo de presidente está vago. <short pause> Jango vai para o exílio no Uruguai. E nunca mais volta vivo ao país. <short pause>

Muitos dos que apoiaram o golpe achavam que os militares iam arrumar a casa e devolver o poder em pouco tempo. <short pause> Eles ficariam vinte e um anos. <long pause>"""))

B.append(("capítulo 4, início: tom sóbrio, os mecanismos da ditadura explicados com clareza; os atos institucionais um a um; "
"a piada dos dois partidos com ironia.",
"""Capítulo quatro. <short pause> Os generais. <long pause>

O primeiro presidente da ditadura é o marechal Humberto Castelo Branco, escolhido por um Congresso já cercado. <short pause> E a ditadura governa com uma ferramenta nova: os atos institucionais. Decretos que ficam acima da própria Constituição. <long pause>

No primeiro dia do golpe, a sede da União Nacional dos Estudantes, no Rio, é incendiada. <short pause> Em junho, o governo cria o Serviço Nacional de Informações, o SNI, para vigiar quem fosse considerado inimigo. Anos depois, o próprio criador diria que tinha criado um monstro. <long pause>

O primeiro ato institucional, ainda em abril de mil novecentos e sessenta e quatro, permite cassar mandatos e suspender direitos políticos. <short pause> Centenas de pessoas perdem os direitos. Três ex-presidentes entram na lista: Jango, Jânio e até Juscelino Kubitschek, que era o favorito para a eleição de mil novecentos e sessenta e cinco. <short pause> Essa eleição nunca acontece. <long pause>

Em mil novecentos e sessenta e cinco, o Ato Institucional número dois acaba com todos os partidos. <short pause> No lugar deles, o governo cria só dois. A Arena, do governo. E o MDB, uma oposição consentida. <short pause> Na época, o povo fazia piada: era o partido do sim, e o partido do sim, senhor. <short pause> A eleição para presidente passa a ser indireta. Depois, a de governador também. <long pause>

Carlos Lacerda, que tinha apoiado o golpe e queria ser presidente, percebe que a eleição não vai vir. <short pause> Ele se junta aos antigos inimigos, Juscelino e Jango, numa frente contra a ditadura. <short pause> A frente é proibida. E Lacerda também perde os direitos políticos. <long pause>

Em mil novecentos e sessenta e sete, assume o segundo general: Artur da Costa e Silva. <short pause> E o ano seguinte vai ser o ano em que tudo explode. <long pause>"""))

B.append(("capítulo 4, fim: 1968 com energia e tensão crescente; a morte do estudante com gravidade; a passeata grandiosa; "
"o AI-5 lido devagar, seco, item por item.",
"""Mil novecentos e sessenta e oito. No mundo inteiro, estudantes estão nas ruas. Em Paris, nos Estados Unidos, no México. <short pause> E no Brasil também. <long pause>

Vinte e oito de março. No Rio, estudantes protestam no Calabouço, um restaurante estudantil barato, contra o preço e a qualidade da comida. <short pause> A polícia militar invade. E um estudante secundarista de dezoito anos, Edson Luís, leva um tiro no peito e morre. <short pause> Os colegas carregam o corpo para a Assembleia, para que todos vejam. O enterro vira uma das maiores manifestações que o Rio já tinha visto. <long pause>

Em junho, a Passeata dos Cem Mil toma o centro do Rio. Estudantes, artistas, padres, intelectuais, mães. <short pause> Nos festivais de música, as canções de protesto são cantadas por plateias inteiras. <short pause> Nas fábricas de Contagem, em Minas, e de Osasco, em São Paulo, operários fazem greve. <long pause>

Em setembro, um deputado do MDB, Márcio Moreira Alves, faz um discurso no Congresso. Pede que os brasileiros boicotem o desfile de Sete de Setembro. <short pause> Os militares se sentem ofendidos e exigem que ele seja processado. Para isso, o Congresso precisa autorizar. <short pause> Em dezembro, o Congresso vota. E diz não. <long pause>

No dia seguinte, treze de dezembro de mil novecentos e sessenta e oito, o governo baixa o Ato Institucional número cinco. O AI-5. <short pause> O Congresso é fechado. <short pause> O presidente pode cassar qualquer mandato, demitir juízes, e governar por decreto. <short pause> Acaba o habeas corpus para crimes políticos. Ou seja: uma pessoa pode ser presa sem que nenhum juiz possa mandar soltar. <short pause> E a censura passa a valer para jornais, livros, filmes, músicas e peças de teatro. <long pause>

O AI-5 não tinha data para acabar. <short pause> Ele vai durar dez anos. <long pause>"""))

B.append(("capítulo 5, início: tom grave e cuidadoso sobre a repressão; a guerrilha e o sequestro com suspense; "
"a tortura dita com seriedade, sem sensacionalismo; o número da Comissão da Verdade com peso.",
"""Capítulo cinco. <short pause> Os anos de chumbo. <long pause>

Mil novecentos e sessenta e nove. Costa e Silva sofre um derrame e uma junta de três militares assume. <short pause> Depois, o terceiro general: Emílio Garrastazu Médici. É o período mais duro da ditadura. <long pause>

Com todas as portas fechadas, alguns grupos de esquerda, a maioria formada por jovens, partem para a luta armada. Assaltam bancos para financiar a guerrilha. <short pause> E, em setembro de mil novecentos e sessenta e nove, sequestram no Rio o embaixador dos Estados Unidos, Charles Elbrick. <short pause> Em troca da vida dele, o governo liberta quinze presos políticos, que são mandados para o México. <short pause> Outros embaixadores seriam sequestrados nos anos seguintes. <long pause>

A resposta do governo é a máquina de repressão. <short pause> Os militares montam centros chamados DOI-Codi, onde presos são interrogados sob tortura. Choques elétricos, afogamentos, espancamentos, o pau de arara. <short pause> Pessoas desaparecem. As famílias nunca recebem os corpos. <long pause>

E a censura entra nas redações. <short pause> Censores passam a ler os jornais antes de serem impressos. Quando uma notícia era cortada, o jornal O Estado de S. Paulo publicava no lugar versos de Os Lusíadas, de Camões. O Jornal da Tarde, receitas de bolo. Era o jeito de avisar o leitor que alguma coisa tinha sido proibida. <short pause> Músicas eram vetadas, peças fechadas, livros recolhidos. Artistas como Caetano Veloso, Gilberto Gil e Chico Buarque vão para o exílio. <long pause>

No sul do Pará, na região do rio Araguaia, militantes do Partido Comunista do Brasil tentam montar uma guerrilha no campo. <short pause> O exército manda milhares de soldados. Quase todos os guerrilheiros são mortos. A maioria dos corpos nunca foi encontrada. <long pause>

Em dois mil e catorze, uma Comissão Nacional da Verdade, criada pelo próprio Estado brasileiro, publicou o relatório final. <short pause> Ela reconheceu quatrocentos e trinta e quatro mortos e desaparecidos políticos durante a ditadura. <short pause> E calculou que milhares de indígenas morreram por causa das ações e omissões do governo naquele período. <long pause>

E, enquanto tudo isso acontecia nos porões, na superfície o país vivia outra coisa. <short pause> Uma festa. <long pause>"""))

B.append(("capítulo 5, fim: tom de contraste, a euforia do milagre com energia e a sombra por baixo; a Copa de 70 com alegria; "
"o bolo com ironia; a crise do petróleo como virada.",
"""Entre mil novecentos e sessenta e oito e mil novecentos e setenta e três, a economia do Brasil cresce, em média, mais de dez por cento ao ano. <short pause> O governo chama isso de milagre brasileiro. <long pause>

Com dinheiro emprestado de fora, o governo constrói obras enormes. A ponte Rio-Niterói. A rodovia Transamazônica, que devia cortar a floresta de leste a oeste. Hidrelétricas, usinas, aeroportos. <short pause> A classe média compra o primeiro carro, a televisão, o apartamento. <long pause>

E em junho de mil novecentos e setenta, no México, a seleção de Pelé, Tostão, Gérson, Jairzinho e Rivellino vira tricampeã do mundo. <short pause> É a primeira Copa transmitida ao vivo pela televisão para o país. <short pause> O governo usa a vitória na propaganda. Nos carros, um adesivo diz: "Brasil, ame-o ou deixe-o". <long pause>

Mas o milagre tinha um lado que não aparecia na propaganda. <short pause> O salário mínimo perde valor, e os sindicatos não podem fazer greve. A riqueza cresce, mas fica concentrada no alto. <short pause> O ministro da Fazenda, Delfim Netto, costuma ser lembrado por uma ideia: era preciso primeiro fazer o bolo crescer, para depois dividir. <short pause> Na década do milagre, o Brasil se torna um dos países mais desiguais do mundo. <long pause>

E a Transamazônica nunca ficou pronta como prometido. Grande parte dela continua de terra até hoje. <long pause>

Em outubro de mil novecentos e setenta e três, os países árabes cortam a venda de petróleo e o preço quadruplica. <short pause> O Brasil importava a maior parte do petróleo que usava. <short pause> O milagre acaba. <short pause> E a conta dos empréstimos continua lá, crescendo. <long pause>"""))

B.append(("capítulo 5, o povo: tom de crônica humana, calor e saudade; a viagem do pau de arara com empatia; "
"a televisão com encanto; a favela com seriedade.",
"""Enquanto os generais se revezavam no poder, uma outra mudança, mais silenciosa, transformava o Brasil por dentro. <short pause> O país estava mudando de lugar. <long pause>

Em mil novecentos e cinquenta, de cada três brasileiros, dois moravam no campo. <short pause> Trinta anos depois, era o contrário: dois em cada três moravam nas cidades. <short pause> Foi uma das maiores migrações da história do mundo, e aconteceu em uma geração. <long pause>

Milhões de nordestinos fogem da seca e da miséria e vão para o Sudeste. Muitos viajam dias em caminhões de carga, sentados em tábuas, nos chamados paus de arara. <short pause> Em São Paulo, eles levantam os prédios, trabalham nas fábricas, abrem as estradas. <short pause> E, sem dinheiro para morar perto do trabalho, constroem as próprias casas nas periferias e nos morros. As favelas crescem junto com as cidades. <long pause>

E uma caixa de imagens entra nas casas. <short pause> Em mil novecentos e cinquenta, a primeira emissora de televisão do Brasil tinha começado a transmitir em São Paulo. Duas décadas depois, a televisão já era o centro da sala de milhões de famílias. <short pause> As novelas, o futebol e o jornal da noite passam a ser assistidos ao mesmo tempo, do Amazonas ao Rio Grande do Sul. <short pause> Pela primeira vez, o país inteiro via as mesmas imagens na mesma hora. <short pause> E a ditadura sabia disso: a televisão era o melhor alto-falante do governo. <long pause>

Esse Brasil novo, urbano, operário e conectado, é o Brasil que, alguns anos depois, vai sair às ruas. <long pause>"""))

B.append(("capítulo 6, início: tom de jogo de xadrez político; a distensão com ironia leve; a morte de Herzog com gravidade e indignação contida; "
"o culto na Sé como virada.",
"""Capítulo seis. <short pause> A abertura lenta. <long pause>

Mil novecentos e setenta e quatro. Assume o quarto general: Ernesto Geisel. <short pause> Ele promete uma abertura, nas palavras dele, lenta, gradual e segura. Os militares voltariam aos quartéis... mas no tempo deles, e sem perder o controle. <long pause>

Só que a abertura escapa do roteiro logo no primeiro teste. <short pause> Na eleição de novembro de mil novecentos e setenta e quatro, a oposição consentida, o MDB, usa a televisão e ganha dezesseis das vinte e duas vagas em disputa no Senado. <short pause> O governo leva um susto. E a linha dura do exército não gosta nada disso. <long pause>

Outubro de mil novecentos e setenta e cinco. São Paulo. <short pause> O jornalista Vladimir Herzog, diretor de jornalismo da TV Cultura, se apresenta voluntariamente ao DOI-Codi para prestar um depoimento. <short pause> No dia seguinte, está morto. <long pause>

A versão oficial diz que ele se enforcou na cela com um cinto. <short pause> O exército divulga uma foto. Nela, Herzog aparece pendurado numa grade baixa, com os joelhos dobrados e os pés no chão. <short pause> Ninguém acredita. <long pause>

Dias depois, na Catedral da Sé, um culto ecumênico, celebrado por um cardeal católico, um rabino e um pastor, reúne milhares de pessoas, apesar da polícia espalhada pela cidade. <short pause> É o maior ato contra a ditadura desde mil novecentos e sessenta e oito. <long pause>

Três meses depois, outro preso morre no mesmo lugar, com a mesma versão. O operário Manoel Fiel Filho. <short pause> Desta vez, Geisel demite o general que comandava o exército em São Paulo. <short pause> Era um recado para a linha dura: o presidente estava no comando. <long pause>

Mas a abertura de Geisel tinha limites. <short pause> Em abril de mil novecentos e setenta e sete, quando o MDB bloqueia uma reforma, ele fecha o Congresso por duas semanas. E muda as regras por decreto: um terço dos senadores passa a ser escolhido de forma indireta. O povo apelida esses senadores de biônicos. <short pause> O objetivo era claro: garantir que o governo não perdesse a maioria. <long pause>"""))

B.append(("capítulo 6, fim: tom de transição, o país despertando; as greves com energia; a anistia com emoção e a ressalva firme; "
"o Riocentro com suspense e ironia amarga; a crise econômica pesada.",
"""Mil novecentos e setenta e oito. No ABC paulista, o cinturão das fábricas de automóveis em volta de São Paulo, os metalúrgicos param. <short pause> É a primeira grande greve em dez anos. <short pause> No ano seguinte, as assembleias reúnem dezenas de milhares de operários num estádio de futebol. <short pause> O líder delas é um metalúrgico nordestino chamado Luiz Inácio da Silva, o Lula. <long pause>

No primeiro dia de mil novecentos e setenta e nove, o AI-5 deixa de valer. <short pause> Assume o quinto e último general: João Figueiredo. <long pause>

Em agosto, o Congresso aprova a Lei da Anistia. <short pause> Presos políticos são soltos. Os exilados voltam. Nos aeroportos, famílias se reencontram depois de quinze anos. <short pause> Mas a anistia tem uma outra metade. Ela também perdoa os agentes do Estado que tinham torturado e matado. <short pause> Ninguém responde por esses crimes. <long pause>

No fim do ano, a Arena e o MDB acabam, e novos partidos podem ser criados. <long pause>

Mas a linha dura não desiste. Bancas que vendem jornais de oposição são incendiadas. Bombas explodem em jornais e na sede da Ordem dos Advogados, onde uma secretária morre. <short pause>

Trinta de abril de mil novecentos e oitenta e um. No Riocentro, no Rio, milhares de jovens assistem a um show de música em homenagem ao Dia do Trabalho. <short pause> No estacionamento, uma bomba explode dentro de um carro. <short pause> No colo de um sargento do exército. Ele morre. O capitão ao lado fica gravemente ferido. <short pause> A bomba era para o show. <short pause> E o inquérito militar conclui... que os dois tinham sido vítimas de um atentado. <long pause>

E a economia afunda. <short pause> A dívida externa explode. A inflação passa de cem, depois de duzentos por cento ao ano. <short pause> Em mil novecentos e oitenta e dois, pela primeira vez desde mil novecentos e sessenta e cinco, o povo vota direto para governador. <short pause> E a oposição ganha nos estados mais ricos do país. <long pause>"""))

B.append(("capítulo 7, início: a maior emoção do vídeo; as Diretas Já crescendo como uma onda; os números das multidões grandiosos; "
"a derrota no Congresso com frustração; Tancredo com esperança e o desfecho trágico com tristeza.",
"""Capítulo sete. <short pause> Diretas Já. <long pause>

Em mil novecentos e oitenta e três, um deputado de Mato Grosso, quase desconhecido, chamado Dante de Oliveira, apresenta uma emenda à Constituição. <short pause> Ela tem uma ideia simples: o próximo presidente seria eleito pelo voto direto do povo. <long pause>

No começo, os comícios reúnem poucos milhares de pessoas. <short pause> Mas, nos primeiros meses de mil novecentos e oitenta e quatro, a campanha cresce como uma onda. Políticos rivais sobem no mesmo palanque. Artistas, jogadores de futebol, sindicalistas, estudantes. Todo mundo de amarelo. <long pause>

Dez de abril, no Rio, em frente à igreja da Candelária: cerca de um milhão de pessoas. <short pause> Dezesseis de abril, em São Paulo, no vale do Anhangabaú: mais de um milhão de pessoas. <short pause> São as maiores manifestações da história do Brasil até então. <long pause>

Vinte e cinco de abril de mil novecentos e oitenta e quatro. A emenda é votada na Câmara, em Brasília, com a cidade cercada por tropas e as emissoras de rádio e televisão proibidas de transmitir ao vivo. <short pause> A emenda tem a maioria dos votos. Mas precisava de dois terços. <short pause> Faltam vinte e dois votos. <short pause> E mais de cem deputados simplesmente não aparecem. <long pause>

O próximo presidente vai ser escolhido, de novo, de forma indireta. Por um colégio eleitoral. <short pause> Mas a oposição decide disputar assim mesmo. O candidato é um político mineiro de setenta e quatro anos, moderado, que tinha sido primeiro-ministro de Jango: Tancredo Neves. <short pause> Para o vice, uma surpresa: José Sarney, que até pouco antes presidia o partido da ditadura. <long pause>

Quinze de janeiro de mil novecentos e oitenta e cinco. Tancredo vence no colégio eleitoral. <short pause> Depois de vinte e um anos, um civil vai voltar a governar o Brasil. <long pause>

Na véspera da posse, Tancredo é levado às pressas para o hospital. <short pause> Faz sete cirurgias. O país inteiro reza na porta do hospital. <short pause> Em vinte e um de abril, dia de Tiradentes, ele morre. Sem tomar posse. <short pause> Quem governa é Sarney. <long pause>"""))

B.append(("capítulo 7, fim: tom de construção, cheio de vozes; o Cruzado com ironia e frustração; a Constituinte com grandeza; "
"o discurso de Ulysses com emoção forte; os direitos listados com clareza e orgulho.",
"""Sarney toma posse num país quebrado, com uma inflação de mais de duzentos por cento ao ano. <short pause> Em fevereiro de mil novecentos e oitenta e seis, o governo lança o Plano Cruzado. Muda a moeda e congela todos os preços. <short pause> No começo, é uma euforia. Gente comum vira fiscal do Sarney e fecha supermercados que remarcam os preços. <short pause> Mas os produtos começam a sumir das prateleiras. Logo depois da eleição de novembro, o plano desmorona. A inflação volta, ainda maior. <long pause>

Mesmo assim, o país muda. <short pause> Em mil novecentos e oitenta e cinco, os analfabetos ganham o direito de votar. Os partidos proibidos voltam à legalidade. A censura acaba. <long pause>

Primeiro de fevereiro de mil novecentos e oitenta e sete. Em Brasília, começa a Assembleia Nacional Constituinte. Quinhentos e cinquenta e nove deputados e senadores, eleitos pelo povo, vão escrever uma Constituição nova, do zero. <short pause> E, pela primeira vez, a população pode mandar propostas. <short pause> Mais de cem emendas populares chegam ao Congresso, com mais de doze milhões de assinaturas. <short pause> Indígenas, trabalhadores rurais, mulheres, pessoas com deficiência, movimento negro: todos ocupam os corredores. <long pause>

Cinco de outubro de mil novecentos e oitenta e oito. <short pause> O presidente da Constituinte, Ulysses Guimarães, um deputado de setenta e dois anos que tinha passado a ditadura inteira na oposição, levanta o livro diante do plenário. <short pause> Ele a chama de Constituição Cidadã. <short pause> E diz que tem ódio e nojo à ditadura. <long pause>

A Constituição de mil novecentos e oitenta e oito diz que o presidente será eleito pelo voto direto. Jovens de dezesseis anos e analfabetos podem votar. <short pause> Tortura passa a ser crime inafiançável. Racismo também. <short pause> Cria um sistema único de saúde, público e para todos. Garante aos povos indígenas o direito às terras que ocupam. Proíbe a censura. <long pause>

No ano seguinte, em mil novecentos e oitenta e nove, pela primeira vez em vinte e nove anos, os brasileiros vão às urnas escolher o presidente. <long pause>"""))

B.append(("epílogo e fim: tom reflexivo e calmo, fechando a série inteira; a pergunta respondida com emoção contida; "
"a volta à carta de Vargas; agradecimento caloroso; CTA simples.",
"""Epílogo. <short pause> Onde estava o povo? <long pause>

Nas três partes desta série, a gente fez a mesma pergunta. <short pause>

Na primeira, a gente viu um território habitado havia milhares de anos ser tomado, e uma independência declarada por um príncipe. <short pause> Na segunda, um império que caiu numa manhã, uma abolição sem plano, uma República feita por generais. <short pause> E, nesta terceira, a gente viu de novo um golpe, de novo uma ditadura, de novo uma eleição indireta. <long pause>

Mas a gente também viu outra coisa. <short pause> Viu multidões nas ruas pelo petróleo, chorando por Vargas. Viu os estudantes de mil novecentos e sessenta e oito, as greves do ABC, o culto na Catedral da Sé. <short pause> Viu mais de um milhão de pessoas de amarelo no Anhangabaú. E doze milhões de assinaturas entrando no Congresso. <short pause> Pela primeira vez nesta história, a maior mudança do país não foi decidida só lá em cima. <long pause>

Vargas escreveu que saía da vida para entrar na história. <short pause> Em mil novecentos e oitenta e oito, quem entrou na história foi o povo. <short pause> Não por um homem. Por milhões. <long pause>

A democracia que começou ali não resolveu tudo. A desigualdade continuou. A inflação ainda ia durar alguns anos. <short pause> Mas, desde então, quem escolhe o presidente do Brasil é quem vota. <long pause>

Aqui termina a série História do Brasil. Do primeiro povo que chegou a esta terra até a Constituição de mil novecentos e oitenta e oito. <short pause> Se você assistiu às três partes, muito obrigado por ter vindo junto até o fim. <short pause>

Me conta nos comentários: qual parte dessa história mais te surpreendeu?

E se você gosta de história contada assim, do começo ao fim, se inscreve no canal. Porque ainda tem muita história para contar."""))

blocos = {str(i + 1): {"style": BASE + "\n\nEste trecho: " + d, "text": t} for i, (d, t) in enumerate(B)}
json.dump(blocos, io.open("blocos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
txt = "\n\n".join(f"===== BLOCO {k} =====\n\nSTYLE:\n{v['style']}\n\nTEXTO:\n{v['text']}" for k, v in blocos.items())
io.open("narracao-BLOCOS.txt", "w", encoding="utf-8").write(txt)
tot = 0
for k, v in blocos.items():
    n = len(re.sub(r"<[^>]+>", "", v["text"]).split()); tot += n
    print(f"bloco {k}: {n} palavras (~{n/150:.1f} min), {len(v['text'])} caracteres")
print(f"total: {tot} palavras (~{tot/150:.0f} min)")
