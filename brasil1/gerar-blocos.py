"""Blocos de narração (AI Studio) do vídeo "O Brasil antes de Cabral" (Parte 1). Gera blocos.json e narracao-BLOCOS.txt."""
import io, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))

BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal "
        "(fale 'di', 'tchi' e 'dji' como no Brasil, vogais finais fechadas: 'dez di abril', 'novicentos'). "
        "Voz masculina grave, encorpada e envolvente, próxima do microfone, como quem conta uma história para uma pessoa só. "
        "Ritmo pausado (cerca de 150 palavras por minuto), dicção clara, nunca robótico e nunca com cara de anúncio. "
        "Respeite as reticências como pausas de suspense e as marcas <short pause> e <long pause>. "
        "Leia SOMENTE o texto fornecido, palavra por palavra, do começo ao fim, sem pular, repetir ou acrescentar nenhuma frase, saudação ou despedida. "
        "Datas e números por extenso, falados com calma. "
        "Nomes: Luzia, Lagoa Santa, Pedra Furada, Serra da Capivara, Niède Guidon (ni-ÉD gui-DÕ), sambaquis (sam-ba-KÍS), Marajó (ma-ra-JÓ), marajoara, "
        "Tupinambá, tupiniquins, tapuias, Tordesilhas (tor-de-ZÍ-lhas), Pedro Álvares Cabral, Pero Vaz de Caminha (PÊ-ro VÁS di ca-MÍ-nha), Monte Pascoal, "
        "Martim Afonso de Sousa, São Vicente, Tomé de Sousa, Manuel da Nóbrega, José de Anchieta (an-xi-É-ta), Villegagnon (vi-le-ga-NHÕ), Estácio de Sá, "
        "Palmares, Zumbi, Ganga Zumba, Serra da Barriga, Domingos Jorge Velho, João Maurício de Nassau (na-SÁU), Guararapes, Filipe Camarão, Henrique Dias, "
        "André Vidal de Negreiros, João Fernandes Vieira, Antônio Raposo Tavares, Guairá (guai-RÁ), "
        "emboabas (em-bo-Á-bas), Vila Rica, Tejuco (te-JÚ-co), Aleijadinho, Congonhas, Alexandre de Gusmão, Tiradentes, Joaquim Silvério dos Reis, "
        "Cláudio Manuel da Costa, Tomás Antônio Gonzaga, Lucas Dantas, Manuel Faustino, Tejo (TÉ-jo), Leopoldina, José Bonifácio, Ipiranga, Pedro Américo, "
        "Hans Staden (RÂNS ISTÁ-den), Diogo Álvares, Caramuru, Paraguaçu, João Ramalho, Tibiriçá, kuikuros, Kahal Zur Israel (ca-RÁL TSUR is-ra-ÉL), Nova Amsterdã, Jean-Baptiste Debret (JÃ ba-TÍST de-BRÊ), Bragança, Habsburgo, Joana Angélica, Maria Quitéria, Lorde Cochrane (CÓ-cren), Quinta da Boa Vista, Paço de São Cristóvão. ")

B = []

B.append(("abertura e começo do capítulo 1: começa contido e grave, descrevendo o incêndio como cena real; 'Luzia' com carinho; "
"o título 'Esta é a história do Brasil...' firme; o mapa do vídeo com curiosidade. No capítulo um, tom de descoberta, maravilhado.",
"""Rio de Janeiro. Dois de setembro de dois mil e dezoito. Uma noite de domingo.

No meio da Quinta da Boa Vista, um palácio antigo começa a pegar fogo. É o Museu Nacional, o museu mais antigo do Brasil. Em poucas horas, as chamas tomam os três andares. Lá dentro havia cerca de vinte milhões de peças. Múmias, meteoritos, fósseis, documentos, gravações de línguas indígenas que ninguém mais fala. <short pause>

E numa gaveta, guardado com cuidado, estava o crânio de uma mulher. <short pause> Ela tinha uns vinte anos quando morreu. Os cientistas deram a ela um nome: Luzia. <short pause> E Luzia viveu aqui, onde hoje é Minas Gerais, há cerca de onze mil anos.

Quando o fogo apaga, sobra só a casca do prédio. Por semanas, ninguém sabe se Luzia virou cinza. <long pause>

Aquele palácio tinha sido a casa de um rei que fugiu da Europa para o Brasil. E foi naquela cidade, quase duzentos anos antes, que uma princesa assinou o papel que ajudou a separar o Brasil de Portugal. <short pause> No mesmo dia do ano. Dois de setembro. <long pause>

Esta é a história do Brasil, antes de Cabral e até a Independência. A parte que a escola contou com pressa. <long pause>

Neste vídeo, a gente vai atravessar mais de dez mil anos, na ordem em que as coisas aconteceram: os povos que já estavam aqui, a chegada dos portugueses, o açúcar, a escravidão, o ouro, as revoltas, um rei fugindo de Napoleão e o dia em que um príncipe com dor de barriga declarou a Independência. <short pause> E no final, fica uma pergunta: o Brasil ficou independente... mas independente para quem? <long pause>

Capítulo um. <short pause> Antes de Cabral. <long pause>

Ninguém sabe exatamente quando os primeiros seres humanos chegaram ao que hoje é o Brasil. A ideia mais aceita é que eles vieram da Ásia, atravessando para a América pelo extremo norte, e foram descendo o continente ao longo de milhares de anos.

Luzia é uma das provas mais antigas dessa chegada. O crânio dela foi encontrado nos anos setenta numa caverna perto de Lagoa Santa, em Minas Gerais. Com cerca de onze mil anos, é um dos esqueletos humanos mais antigos das Américas.

Mas há quem defenda uma data muito mais antiga. No sul do Piauí, na Serra da Capivara, a arqueóloga Niède Guidon passou a vida estudando um abrigo de pedra chamado Pedra Furada. Ela defendia que havia gente ali há dezenas de milhares de anos. A maioria dos arqueólogos ainda duvida. Mas ninguém discute o que ficou nas paredes da serra: milhares de pinturas, com caçadas, danças, animais e cenas de família, pintadas em vermelho há milhares de anos."""))

B.append(("resto do capítulo 1: tom maravilhado e de revelação, como quem mostra algo que o público não sabia; "
"'Não era uma floresta vazia.' com ênfase; final do capítulo mais grave, preparando a chegada dos navios.",
"""No litoral, outros povos deixaram uma marca diferente. Durante milhares de anos, eles comeram mariscos, ostras e peixes, e foram juntando as conchas no mesmo lugar. Com o tempo, esses montes viraram morros. São os sambaquis. Alguns têm mais de trinta metros de altura, como um prédio de dez andares feito de conchas. Dentro deles, os arqueólogos encontram ferramentas, fogueiras e sepulturas. Não era só lixo. Era também um lugar onde os mortos eram enterrados.

No norte, na ilha de Marajó, na foz do Amazonas, floresceu uma das culturas mais sofisticadas da América do Sul. Entre os anos quatrocentos e mil e quatrocentos, o povo marajoara construiu aterros enormes para escapar das cheias e fez uma cerâmica pintada que até hoje impressiona: urnas funerárias, vasos e estatuetas cobertos de desenhos geométricos.

E a própria floresta amazônica guarda uma surpresa. <short pause> Durante muito tempo, se achou que ela era uma mata intocada, quase vazia de gente. Mas nas últimas décadas, quando o desmatamento derrubou as árvores no Acre, apareceram no chão desenhos gigantes: valas em forma de círculos e quadrados perfeitos, com centenas de metros. Já foram encontrados mais de quatrocentos desses geoglifos, feitos há centenas ou milhares de anos.

Em vários pontos da Amazônia, os arqueólogos também acham a chamada terra preta: um solo escuro e fértil, criado por povos que misturavam carvão, restos de comida e cerâmica à terra durante séculos. <short pause> Não era uma floresta vazia. <short pause> Era uma floresta cultivada.

No Alto Xingu, no Mato Grosso, os arqueólogos encontraram ainda outra coisa: vestígios de aldeias grandes, cercadas por valas, ligadas umas às outras por estradas retas, com pontes e praças. Elas foram ocupadas séculos antes da chegada dos europeus. E os descendentes desses povos, como os kuikuros, vivem lá até hoje.

Quando os europeus chegaram, viviam no território que hoje é o Brasil alguns milhões de pessoas. Ninguém sabe o número exato. As estimativas vão de dois a mais de cinco milhões. Eles formavam centenas de povos diferentes, falando centenas de línguas.

No litoral, a maioria era de povos tupis, como os tupinambás. Viviam em aldeias de grandes casas compridas, plantavam mandioca, pescavam e faziam guerra com os vizinhos. Para os grupos que não falavam tupi, os portugueses usavam uma palavra só, quase um apelido: tapuias.

Os tupinambás eram temidos pelos inimigos por um ritual: em certas guerras, os prisioneiros eram mortos numa grande cerimônia, e parte do corpo era comida. Não era fome. Era uma forma de vingança e de honrar a coragem do inimigo. A gente conhece esse ritual, em parte, por causa de um alemão chamado Hans Staden, que foi capturado pelos tupinambás, escapou e escreveu um livro contando tudo.

Esses povos não chamavam a terra de Brasil. Esse nome ainda não existia. <short pause>

E no ano de mil e quinhentos, no horizonte do mar, apareceram as velas. <long pause>"""))

B.append(("capítulo 2: tom de aventura e descoberta, com curiosidade; a carta de Caminha com leveza, quase sorrindo; "
"a última frase do capítulo com ironia contida e peso.",
"""Capítulo dois. <short pause> Terra à vista. <long pause>

Seis anos antes, Portugal e Espanha já tinham dividido o mundo entre si. Em mil quatrocentos e noventa e quatro, os dois reinos assinam o Tratado de Tordesilhas. Uma linha imaginária, traçada de norte a sul no meio do Atlântico. Tudo o que ficasse a oeste seria da Espanha. Tudo o que ficasse a leste, de Portugal. <short pause> Um pedaço da América do Sul ficava do lado português. Antes mesmo de qualquer português pisar nele.

Em março de mil e quinhentos, sai de Lisboa a maior frota que Portugal já tinha mandado ao mar. Treze navios e cerca de mil e quinhentos homens. O comandante é um nobre de trinta e poucos anos, Pedro Álvares Cabral. O destino oficial é a Índia, do outro lado do mundo, atrás de especiarias.

Mas a frota se afasta muito da costa da África, em direção ao oeste. Até hoje os historiadores discutem se foi por acaso, por causa dos ventos, ou se Portugal já sabia que ia encontrar terra ali.

No dia vinte e dois de abril, os marinheiros avistam um monte alto e redondo. Dão a ele o nome de Monte Pascoal, porque era semana de Páscoa. É o litoral sul da Bahia de hoje.

Na praia, os portugueses encontram os tupiniquins. Os dois lados se olham, trocam presentes, tentam se entender por gestos. No dia vinte e seis, um domingo, é rezada a primeira missa. Os indígenas assistem, sem entender as palavras.

Tudo isso a gente sabe por causa de um homem: Pero Vaz de Caminha, o escrivão da frota. Ele escreve uma longa carta ao rei de Portugal, contando cada detalhe. Descreve as pessoas, as pinturas no corpo, as árvores, as águas. E diz que a terra é tão boa que, querendo aproveitar, nela tudo dá. A famosa frase "em se plantando, tudo dá" é um resumo que veio depois.

A carta fica esquecida num arquivo em Lisboa por mais de duzentos e cinquenta anos. Hoje, ela é chamada de certidão de nascimento do Brasil.

Cabral fica só uns dez dias. Manda um navio de volta a Portugal com a notícia, deixa dois condenados na praia para aprender a língua dos nativos e segue viagem para a Índia. <short pause>

Nos primeiros anos, Portugal quase não liga para a nova terra. Não havia ouro à vista, nem especiarias. Havia uma árvore. <short pause> Uma madeira de miolo vermelho, que soltava uma tinta cor de brasa, muito cara na Europa para tingir tecidos. O pau-brasil.

Os portugueses trocam machados, facas e espelhos com os indígenas, que cortam as árvores e carregam os troncos até os navios. A madeira dá nome à terra. <short pause> O Brasil não ganhou esse nome por causa de quem vivia nele. Ganhou por causa do que dava para tirar dele. <long pause>"""))

B.append(("capítulo 3: tom de narrador de conquista, firme e objetivo; as capitanias com leve ironia ('Quase todas fracassam.'); "
"a fundação de Salvador e de São Paulo com energia; o parágrafo das epidemias lento, triste e grave.",
"""Capítulo três. <short pause> A terra dividida. <long pause>

Durante trinta anos, o Brasil é um litoral enorme e quase sem portugueses. E outros europeus percebem. Navios franceses começam a aparecer na costa para carregar pau-brasil por conta própria, fazendo aliança com os povos indígenas.

Alguns europeus também ficam por aqui, por acaso. Um náufrago português chamado Diogo Álvares vai parar na Bahia e é acolhido pelos tupinambás. Ganha deles o apelido de Caramuru e se casa com a filha de um chefe, Paraguaçu. Em São Paulo, outro português, João Ramalho, vive entre os indígenas e se casa com a filha do cacique Tibiriçá. Esses homens viram intérpretes e pontes entre os dois mundos, e os filhos deles, mestiços, estão entre os primeiros brasileiros.

Portugal reage. Em mil quinhentos e trinta, manda uma expedição comandada por Martim Afonso de Sousa para expulsar os franceses e ocupar a terra. Dois anos depois, ele funda São Vicente, no litoral do que hoje é São Paulo. É a primeira vila do Brasil.

Mas o rei não tem dinheiro para colonizar sozinho um território desse tamanho. A solução é dividir. Em mil quinhentos e trinta e quatro, o litoral é cortado em faixas enormes, de leste a oeste, as capitanias hereditárias. Cada uma é entregue a um nobre, o donatário, que tem que ocupar, proteger e explorar a terra com o próprio dinheiro. Em troca, a capitania passa de pai para filho. <short pause>

Quase todas fracassam. <short pause> Alguns donatários nem chegam a vir ao Brasil. Outros perdem tudo em naufrágios ou em guerras com os indígenas. Só duas prosperam de verdade: São Vicente, no sul, e Pernambuco, no nordeste.

Então, em mil quinhentos e quarenta e nove, o rei muda de ideia e manda um governador para comandar tudo. Tomé de Sousa chega à Bahia com cerca de mil pessoas e funda uma cidade para ser a capital: Salvador. Por mais de duzentos anos, Salvador vai ser a capital do Brasil.

Com Tomé de Sousa chegam também os primeiros padres jesuítas, liderados por Manuel da Nóbrega. Eles vêm para converter os indígenas ao catolicismo. Reúnem aldeias inteiras em povoados, ensinam a doutrina, aprendem as línguas nativas. Em mil quinhentos e cinquenta e quatro, os jesuítas Nóbrega e José de Anchieta fundam um colégio no alto de uma colina. <short pause> Em volta dele vai nascer a cidade de São Paulo.

Os franceses ainda não desistiram. Em mil quinhentos e cinquenta e cinco, um almirante chamado Villegagnon se instala numa ilha da Baía de Guanabara e cria uma colônia: a França Antártica. Os portugueses levam anos para expulsá-los. Em mil quinhentos e sessenta e cinco, Estácio de Sá funda uma nova cidade na entrada da baía para garantir o lugar. O Rio de Janeiro. <short pause>

Mas nesses mesmos anos, acontece uma tragédia silenciosa. <short pause> Os europeus trouxeram doenças que nunca tinham existido na América: varíola, sarampo, gripe. Os povos indígenas não tinham nenhuma defesa contra elas. Nos anos sessenta do século dezesseis, uma epidemia de varíola mata dezenas de milhares de indígenas na Bahia. As aldeias se esvaziam. <short pause>

Junto com as doenças vieram a guerra e a escravidão. Ao longo dos séculos seguintes, a população indígena vai cair de milhões para algumas centenas de milhares. <long pause>"""))

B.append(("capítulo 4: tom sério e pesado; a riqueza do açúcar dita com frieza; a travessia do Atlântico lenta, grave, sem dramatizar demais; "
"os números com peso; Palmares com admiração e força; a morte de Zumbi em voz baixa.",
"""Capítulo quatro. <short pause> O açúcar e o Atlântico. <long pause>

O que finalmente faz Portugal ganhar dinheiro com o Brasil é uma planta trazida de longe: a cana-de-açúcar. O clima quente e úmido do litoral do Nordeste é perfeito para ela. E na Europa, o açúcar é um luxo caríssimo.

No litoral de Pernambuco e da Bahia, surgem os engenhos. Um engenho é quase uma pequena cidade: a casa-grande, onde mora o senhor, a capela, a moenda que esmaga a cana, as fornalhas que fervem o caldo dia e noite, e os canaviais a perder de vista. No começo do século dezessete, o Brasil já é o maior produtor de açúcar do mundo.

Mas quem faz esse trabalho? <short pause> No começo, os portugueses escravizam indígenas. Só que muitos morrem das doenças, outros fogem para o interior, que eles conhecem bem, e os jesuítas pressionam contra essa escravidão. Os senhores de engenho, então, se voltam para outro lugar. <short pause> A África.

Começa um dos maiores crimes da história. <short pause> Homens, mulheres e crianças são capturados em guerras ou vendidos no litoral africano, em lugares como Angola, o Congo e a Costa da Mina. São colocados nos porões dos navios negreiros, acorrentados, quase sem ar e sem água, por semanas de viagem. Muitos morrem no caminho. Os corpos são jogados no mar.

Ao longo de três séculos, perto de cinco milhões de africanos chegam vivos ao Brasil. <short pause> Quase quarenta por cento de todos os escravizados trazidos para as Américas vieram para cá. Nenhum outro lugar recebeu tantos. E o Brasil vai ser o último país das Américas a acabar com a escravidão.

Nos engenhos, o trabalho vai do nascer ao pôr do sol, e na época da moagem, entra pela noite. Muitos escravizados morrem poucos anos depois de chegar. <short pause> Mas a resistência começa desde o primeiro dia. Há fugas, sabotagens, revoltas. E há os quilombos: comunidades livres escondidas no mato, formadas por quem conseguia fugir.

O maior de todos fica na Serra da Barriga, no que hoje é Alagoas. Palmares. <short pause> Não é uma aldeia. É um conjunto de vários povoados, com plantações, comércio e milhares de moradores, que resiste por quase cem anos. Expedição atrás de expedição é mandada para destruir Palmares. E Palmares resiste.

Em mil seiscentos e setenta e oito, o líder Ganga Zumba aceita um acordo com o governo de Pernambuco. Mas um jovem chefe recusa. Ele não aceita uma paz em que outros continuariam escravizados. O nome dele é Zumbi.

Zumbi lidera Palmares até o fim. Em mil seiscentos e noventa e quatro, um exército comandado pelo bandeirante Domingos Jorge Velho cerca e destrói a capital do quilombo. Zumbi escapa. <short pause> Mas no ano seguinte, traído, ele é encontrado e morto. <short pause> Era vinte de novembro de mil seiscentos e noventa e cinco. <short pause> Hoje, esse dia é feriado nacional: o Dia da Consciência Negra. <long pause>"""))

B.append(("capítulo 5: tom de aventura e guerra, mais acelerado; Nassau e o Recife holandês com admiração e curiosidade; "
"a reação nos Guararapes com energia; a indenização com ironia leve; final com suspense.",
"""Capítulo cinco. <short pause> Os holandeses. <long pause>

Enquanto isso, na Europa, as coisas mudam. Em mil quinhentos e oitenta, o trono de Portugal fica sem herdeiro direto e passa para o rei da Espanha. Por sessenta anos, os dois reinos ficam sob a mesma coroa.

O problema é que a Espanha está em guerra com a Holanda. E os holandeses eram justamente grandes compradores e refinadores do açúcar brasileiro. Se não podiam mais comprar... <short pause> decidiram tomar.

Em mil seiscentos e vinte e quatro, uma frota holandesa ataca e toma Salvador. Fica só um ano, até ser expulsa. Mas em mil seiscentos e trinta, eles voltam, agora para Pernambuco, a capitania mais rica do açúcar. Dessa vez, ficam vinte e quatro anos.

Para governar o Brasil holandês, chega em mil seiscentos e trinta e sete um conde alemão: João Maurício de Nassau. Ele transforma o Recife. Constrói pontes, palácios, jardins, um observatório. Traz pintores que fazem alguns dos primeiros retratos detalhados das paisagens, dos animais e das pessoas do Brasil. Tolera judeus e católicos numa época de muita perseguição religiosa. Em pouco tempo, o Recife vira uma das cidades mais modernas das Américas. É lá que funciona a primeira sinagoga das Américas, a Kahal Zur Israel.

Quando os holandeses perdem a guerra, muitos judeus do Recife precisam ir embora. Um pequeno grupo, de vinte e poucas pessoas, acaba chegando em mil seiscentos e cinquenta e quatro a uma vila holandesa na América do Norte, chamada Nova Amsterdã. <short pause> Hoje, essa vila se chama Nova York. E aquele grupo que saiu do Recife é lembrado como a primeira comunidade judaica da cidade.

Mas Nassau volta para a Europa em mil seiscentos e quarenta e quatro. A companhia holandesa passa a cobrar as dívidas dos senhores de engenho sem nenhuma paciência. E os moradores se revoltam.

A guerra para expulsar os holandeses junta gente de origens diferentes: senhores de engenho, como André Vidal de Negreiros e João Fernandes Vieira, o indígena Filipe Camarão e o negro Henrique Dias, cada um comandando os seus homens. Nos morros dos Guararapes, perto do Recife, eles vencem duas batalhas decisivas, em mil seiscentos e quarenta e oito e mil seiscentos e quarenta e nove.

Em mil seiscentos e cinquenta e quatro, os holandeses se rendem e deixam o Brasil. <short pause> Mesmo derrotados, conseguem uma última vitória: anos depois, num tratado de paz, Portugal aceita pagar uma indenização aos holandeses para que eles desistam do Nordeste de vez.

Os holandeses vão embora, mas levam o que aprenderam. No Caribe, começa a crescer uma produção de açúcar concorrente, com preços menores. O açúcar brasileiro começa a perder valor. <short pause>

Portugal precisava de uma nova riqueza. <short pause> E ela estava escondida no interior. <long pause>"""))

B.append(("capítulo 6: começo com tom de expedição dura e sem romantizar os bandeirantes; a descoberta do ouro com empolgação crescente; "
"a corrida do ouro acelerada; a arte e o Aleijadinho com admiração; final do capítulo com a crítica clara e calma.",
"""Capítulo seis. <short pause> O ouro. <long pause>

Em São Paulo, uma vila pobre e isolada no alto da serra, muitos moradores viviam de uma atividade: as bandeiras. Grupos armados que saíam a pé pelo interior, durante meses ou anos, subindo rios e abrindo caminho no mato.

Hoje eles têm estátuas e nomes de rodovias. Mas um dos principais negócios dos bandeirantes era caçar gente. Eles capturavam indígenas para vender como escravos. Atacavam até as missões dos jesuítas espanhóis, onde milhares de indígenas viviam reunidos. Por volta de mil seiscentos e trinta, bandeiras lideradas por homens como Antônio Raposo Tavares destroem as missões do Guairá, no atual Paraná, e levam milhares de prisioneiros.

Mas as bandeiras fazem outra coisa. Elas vão empurrando o Brasil para o oeste, muito além da linha de Tordesilhas. E procuram o que todo mundo sonhava encontrar: metais preciosos.

No fim do século dezessete, elas encontram. <short pause> Nos rios das montanhas do que vai ser Minas Gerais, aparece ouro. Muito ouro. <short pause>

A notícia se espalha. Começa uma das maiores corridas do ouro da história. Chegam paulistas, baianos, pernambucanos, e centenas de milhares de portugueses atravessam o oceano ao longo do século. Chegam também muitos milhares de africanos escravizados, levados para trabalhar nas minas, dentro da água fria dos rios e em túneis escuros.

Logo vem a briga pelo ouro. Os paulistas, que tinham descoberto as minas, chamam os recém-chegados de emboabas. Entre mil setecentos e sete e mil setecentos e nove, os dois grupos entram em guerra. Os paulistas perdem e seguem mais para o oeste, onde acham ouro em Mato Grosso e Goiás.

As vilas crescem depressa. Vila Rica, a atual Ouro Preto, vira uma das cidades mais ricas das Américas. Nos anos de mil setecentos e vinte, aparecem também diamantes, perto do arraial do Tejuco, a atual Diamantina.

A Coroa quer a sua parte. Cobra o quinto: um quinto de todo o ouro tirado do chão vai para o rei. Para fiscalizar, cria casas de fundição, onde o ouro é derretido e carimbado. Quem é pego com ouro sem selo pode ser preso.

O ouro paga igrejas cobertas de dourado por dentro. Em Minas, nasce um estilo de arte próprio, o barroco mineiro. Seu maior nome é filho de um português com uma mulher escravizada: Antônio Francisco Lisboa. Uma doença deformou o corpo dele, e ele ficou conhecido como Aleijadinho. Mesmo assim, segundo os relatos, ele seguiu esculpindo com as ferramentas amarradas às mãos. Os doze profetas de pedra-sabão em Congonhas são até hoje uma das obras-primas da arte brasileira.

Com o ouro, o centro do Brasil se muda para o sul. Em mil setecentos e sessenta e três, a capital sai de Salvador e vai para o Rio de Janeiro, o porto mais perto das minas. E uns anos antes, em mil setecentos e cinquenta, Portugal e Espanha assinam o Tratado de Madri. O diplomata brasileiro Alexandre de Gusmão defende uma ideia simples: a terra fica com quem já está nela. Tordesilhas é enterrado. O mapa do Brasil começa a ganhar, mais ou menos, a forma que tem hoje.

Mas a maior parte do ouro não fica aqui. <short pause> Atravessa o oceano para pagar o luxo da corte em Lisboa. E boa parte acaba na Inglaterra, que vendia a Portugal tecidos e quase tudo mais. <long pause>"""))

B.append(("capítulo 7: tom de conspiração e suspense, um pouco mais baixo; a traição de Silvério com desprezo contido; "
"a execução de Tiradentes grave e lenta; a revelação sobre o rosto de Tiradentes com ar de 'a escola não contou'; "
"a Conjuração Baiana com peso e respeito.",
"""Capítulo sete. <short pause> Os rebeldes. <long pause>

No fim do século dezoito, o ouro de Minas começa a acabar. Mas Portugal não acredita. Acha que os mineiros estão escondendo ouro. E o governo prepara a derrama: uma cobrança forçada dos impostos atrasados, de uma vez só.

Em Vila Rica, um grupo de homens ricos e cultos começa a se reunir em segredo. Poetas, padres, militares, donos de minas. Eles leram sobre a independência dos Estados Unidos, que tinha acabado de acontecer. E planejam fazer algo parecido: no dia da derrama, se revoltar e criar uma república em Minas.

O mais animado do grupo não é rico. É um alferes, um oficial de patente baixa, que também tinha prática em arrancar dentes. Por isso, o apelido: Tiradentes. O nome dele é Joaquim José da Silva Xavier.

O plano nunca sai do papel. <short pause> Em mil setecentos e oitenta e nove, um dos envolvidos, Joaquim Silvério dos Reis, que devia muito dinheiro à Coroa, denuncia todo mundo ao governador. Em troca, ganha o perdão das suas dívidas.

Os conspiradores são presos. O processo dura quase três anos. O poeta Cláudio Manuel da Costa aparece morto na prisão. O poeta Tomás Antônio Gonzaga é mandado para a África. Vários são condenados à morte, mas a rainha troca a pena da maioria por exílio. <short pause> Só um não é perdoado. <short pause> O de patente mais baixa. O que tinha assumido a culpa.

No dia vinte e um de abril de mil setecentos e noventa e dois, Tiradentes é enforcado no Rio de Janeiro. O corpo é cortado em pedaços, que são expostos pelo caminho até Minas. A cabeça fica num poste em Vila Rica, para que ninguém mais pensasse em se revoltar.

E aqui vai um detalhe que a escola quase nunca conta. <short pause> Você conhece o rosto de Tiradentes: barba longa, cabelo comprido, parecido com as imagens de Jesus Cristo. <short pause> Esse rosto foi criado muito depois, quando a República precisava de um herói. Não existe nenhum retrato dele feito em vida. Ninguém sabe como ele era. <short pause> E o dia da morte dele, vinte e um de abril, virou feriado nacional.

Poucos anos depois, em mil setecentos e noventa e oito, outra revolta é planejada, desta vez em Salvador. A Conjuração Baiana. Papéis aparecem colados nos muros da cidade: pedem uma república, igualdade entre as pessoas e o fim da escravidão. Desta vez, os rebeldes não são ricos. São alfaiates, soldados, artesãos, a maioria negros e mulatos.

A punição é ainda mais dura. Quatro deles são enforcados em praça pública em Salvador: Lucas Dantas, Manuel Faustino, Luís Gonzaga das Virgens e João de Deus. <long pause>"""))

B.append(("capítulo 8: tom de aventura quase divertida no começo (a fuga da corte), com ritmo mais rápido; "
"o 'Ponha-se na rua' com humor leve; as mudanças no Rio com empolgação; final com tensão crescente.",
"""Capítulo oito. <short pause> O rei que fugiu para o Brasil. <long pause>

Novembro de mil oitocentos e sete. Lisboa. <short pause> As tropas de Napoleão marcham em direção à capital de Portugal. O imperador francês tinha dado uma ordem: Portugal precisava fechar os portos aos ingleses. Portugal não obedeceu.

Quem governa o reino é o príncipe regente, Dom João. A mãe dele, a rainha Dona Maria primeira, estava doente, considerada louca. E Dom João toma uma decisão que nenhum rei europeu tinha tomado antes. <short pause> Em vez de ficar e lutar, ou de se render, ele leva o governo para a colônia.

No dia vinte e nove de novembro, uma frota portuguesa, protegida pela marinha inglesa, deixa o rio Tejo. Leva a família real, ministros, nobres, criados, documentos e o tesouro. Milhares de pessoas. As tropas francesas entram em Lisboa logo depois.

Em janeiro de mil oitocentos e oito, a corte chega a Salvador. E ali, Dom João assina a primeira grande mudança: a abertura dos portos. Depois de três séculos, o Brasil pode fazer comércio direto com outras nações amigas, e não só com Portugal. Na prática, principalmente com a Inglaterra.

Em março, a corte chega ao Rio de Janeiro. A cidade não estava pronta para receber tanta gente. Para alojar os nobres, o governo manda marcar casas da cidade com duas letras na porta: P R, de Príncipe Regente. Os donos tinham que sair. E o povo, logo, traduziu as letras de outro jeito: Ponha-se na rua.

Mas o Rio muda depressa. Em poucos anos, ganha uma imprensa, o primeiro Banco do Brasil, o Jardim Botânico, escolas de medicina, uma biblioteca, um teatro. Chegam artistas e cientistas estrangeiros. Em mil oitocentos e dezesseis, desembarca um grupo de artistas franceses. Um deles, Jean-Baptiste Debret, passa quinze anos no Rio desenhando tudo: a corte, as ruas, os vendedores, e a violência da escravidão. Muito do que a gente imagina do Brasil daquela época vem dos desenhos dele. A cidade colonial vira a sede de um império espalhado pelo mundo.

Dom João passa a morar num palácio na Quinta da Boa Vista, o Paço de São Cristóvão. <short pause> O mesmo prédio que, duzentos anos depois, seria o Museu Nacional.

Em mil oitocentos e quinze, o Brasil deixa oficialmente de ser colônia. Vira um reino, unido a Portugal. E em mil oitocentos e dezoito, depois da morte da rainha, Dom João é aclamado no Rio de Janeiro: Dom João sexto. Pela primeira vez, um rei europeu é aclamado nas Américas.

Mas nem todo mundo está satisfeito. Em mil oitocentos e dezessete, Pernambuco se revolta, entre outras coisas, contra os impostos que pagavam o luxo da corte no Rio. Os rebeldes proclamam uma república, que dura uns dois meses, até ser esmagada. <short pause>

E em Portugal, a raiva é ainda maior. Napoleão já tinha sido derrotado havia anos, e o rei continuava no Brasil. Portugal se sentia a colônia da colônia. Em mil oitocentos e vinte, estoura uma revolução na cidade do Porto. Os revoltosos exigem a volta do rei. E muitos querem que o Brasil volte a ser o que era antes.

Em abril de mil oitocentos e vinte e um, Dom João sexto embarca de volta para Lisboa. Antes de partir, segundo a tradição, ele diz ao filho mais velho, que fica no Brasil como regente: se o Brasil tiver que se separar, que seja com você, e não com um desses aventureiros. <long pause>"""))

B.append(("capítulo 9: tom de clímax, com ritmo firme; Leopoldina com admiração; a cena do Ipiranga com humor leve e respeitoso "
"('com dor de barriga', 'numa mula'); depois tom épico nas guerras da independência; Maria Quitéria com admiração; final com ironia sobre a indenização.",
"""Capítulo nove. <short pause> Independência ou morte? <long pause>

O filho que fica é Dom Pedro. Tem vinte e poucos anos, é impulsivo, adora cavalgar e é muito popular no Rio. Ao lado dele está a mulher, a princesa Leopoldina. Ela veio da Áustria, da família que governava um dos maiores impérios da Europa. É culta, fala várias línguas e estuda plantas e minerais. E vai ter um papel decisivo no que vem a seguir.

Em Lisboa, as Cortes, o parlamento português, mandam ordens cada vez mais duras: tirar poder do Rio de Janeiro, devolver o comando a Lisboa e fazer Dom Pedro voltar para a Europa.

Em nove de janeiro de mil oitocentos e vinte e dois, Dom Pedro recebe um pedido com milhares de assinaturas para que ele fique. E responde que fica. <short pause> É o Dia do Fico. Ao lado dele, como principal conselheiro, está José Bonifácio, um cientista paulista que vai ficar conhecido como Patriarca da Independência.

Em agosto, Dom Pedro viaja para São Paulo para acalmar uma briga política. Deixa Leopoldina no Rio, governando no lugar dele. E no dia dois de setembro, chegam novas ordens de Lisboa, ainda mais duras. Leopoldina reúne o conselho de ministros. Ela e José Bonifácio decidem que não dá mais para esperar. Leopoldina assina a decisão do conselho e manda cartas ao marido, pedindo que ele rompa com Portugal.

O mensageiro corre por dias até encontrar Dom Pedro. <short pause> Sete de setembro de mil oitocentos e vinte e dois, à tarde. Dom Pedro está voltando de Santos, perto de um riacho chamado Ipiranga. E segundo uma testemunha, ele está com dor de barriga, parando várias vezes no caminho. Também não está num cavalo de raça. Para subir a serra, viajava numa mula.

Ele lê as cartas. E segundo os relatos, arranca do chapéu o laço com as cores de Portugal e declara o Brasil separado. As testemunhas não concordam nem nas palavras exatas. A frase que ficou foi: Independência ou morte! <short pause>

O quadro famoso, com Dom Pedro num cavalo, de espada para o alto, cercado de soldados em uniforme de gala, foi pintado por Pedro Américo sessenta e seis anos depois. <short pause> A cena de verdade foi bem mais simples.

Em outubro, Dom Pedro é aclamado imperador. Em dezembro, é coroado: Dom Pedro primeiro, imperador do Brasil.

O novo país ganha uma bandeira, desenhada com a ajuda de Debret. Um losango amarelo sobre um fundo verde. A explicação mais repetida é que o verde era a cor da família de Dom Pedro, os Bragança, e o amarelo, a da família de Leopoldina, os Habsburgo. <short pause> A república ia mudar o centro da bandeira muitos anos depois. Mas o verde e o amarelo ficaram.

Mas a independência não foi só um grito. <short pause> Em várias províncias, as tropas portuguesas não aceitam, e há guerra. No Pará, no Maranhão, no Piauí e, principalmente, na Bahia. Em Salvador, ainda em fevereiro daquele ano, soldados portugueses invadem um convento, e a abadessa, Joana Angélica, é morta tentando impedir a entrada.

No interior baiano, uma jovem chamada Maria Quitéria corta o cabelo, veste roupas de homem e se alista como soldado. Ela luta tão bem que, quando é descoberta, deixam que continue. Vira a primeira mulher a combater num exército brasileiro.

O governo contrata até um almirante inglês, Lorde Cochrane, para comandar a marinha. Em dois de julho de mil oitocentos e vinte e três, as tropas portuguesas deixam Salvador. Até hoje, na Bahia, o Dois de Julho é a grande data da independência.

Em mil oitocentos e vinte e cinco, Portugal finalmente reconhece o Brasil como país independente. <short pause> Mas com uma condição: o Brasil paga a Portugal dois milhões de libras esterlinas. E para pagar, o Brasil pega dinheiro emprestado... <short pause> na Inglaterra. <long pause>"""))

B.append(("epílogo: tom reflexivo, mais lento e íntimo; os contrastes com pausas curtas; a pergunta final com peso; "
"a volta ao Museu Nacional com emoção contida; a chamada para a parte dois com energia e o pedido de inscrição natural, sem cara de anúncio.",
"""Epílogo. <short pause> Independente para quem? <long pause>

Em mil oitocentos e vinte e dois, o Brasil nasce como país. Mas olhe bem para ele. <short pause>

É um império, governado pelo filho do rei de Portugal. <short pause> O poder continua nas mãos dos mesmos senhores de terra e de gente. <short pause> E mais de um milhão de pessoas continuam escravizadas. A independência não muda nada na vida delas. A escravidão ainda vai durar mais sessenta e seis anos.

Os povos indígenas, que estavam aqui havia mais de dez mil anos, continuam perdendo as suas terras. E os rebeldes pobres de Salvador, que tinham pedido liberdade para todos, quase ninguém lembra.

Então, a independência foi uma farsa? <short pause> Também não. Ela manteve unido um território imenso, enquanto a América espanhola se partia em muitos países. Criou um Estado, uma capital, uma bandeira. E abriu a porta para tudo o que veio depois. <short pause>

O Brasil ficou independente de Portugal. <short pause> Mas a pergunta sobre para quem é este país, essa ia continuar aberta por muito tempo. <long pause>

Rio de Janeiro. Outubro de dois mil e dezoito. <short pause> Um mês depois do incêndio, os pesquisadores que vasculham os escombros do Museu Nacional anunciam uma notícia. Encontraram os pedaços de Luzia. Cerca de oitenta por cento do crânio. <short pause>

O palácio onde morou um rei fugido de Napoleão queimou. <short pause> Mas a mulher que viveu aqui onze mil anos antes de todos eles... <short pause> sobreviveu. <long pause>

No próximo vídeo, a parte dois desta história: o Império, um imperador menino, a guerra mais sangrenta da América do Sul, o fim da escravidão e o golpe que derrubou a monarquia numa manhã. <short pause>

Se você chegou até aqui, me conta nos comentários: qual parte dessa história a sua escola não contou?

E se você gosta de história contada assim, do começo ao fim, se inscreve no canal, para não perder a parte dois."""))

blocos = {str(i + 1): {"style": BASE + "\n\nEste trecho: " + d, "text": t} for i, (d, t) in enumerate(B)}
json.dump(blocos, io.open("blocos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
txt = "\n\n".join(f"===== BLOCO {k} =====\n\nSTYLE:\n{v['style']}\n\nTEXTO:\n{v['text']}" for k, v in blocos.items())
io.open("narracao-BLOCOS.txt", "w", encoding="utf-8").write(txt)
tot = 0
for k, v in blocos.items():
    n = len(re.sub(r"<[^>]+>", "", v["text"]).split()); tot += n
    print(f"bloco {k}: {n} palavras (~{n/150:.1f} min), {len(v['text'])} caracteres")
print(f"total: {tot} palavras (~{tot/150:.0f} min)")
