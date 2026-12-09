"""Blocos de narração (AI Studio) do vídeo "Do Império a Vargas" (História do Brasil, Parte 2). Gera blocos.json e narracao-BLOCOS.txt."""
import io, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))

BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal "
        "(fale 'di', 'tchi' e 'dji' como no Brasil, vogais finais fechadas: 'dez di abril', 'novicentos'). "
        "Voz masculina grave, encorpada e envolvente, próxima do microfone, como quem conta uma história para uma pessoa só. "
        "Ritmo pausado (cerca de 150 palavras por minuto), dicção clara, nunca robótico e nunca com cara de anúncio. "
        "Respeite as reticências como pausas de suspense e as marcas <short pause> e <long pause>. "
        "Leia SOMENTE o texto fornecido, palavra por palavra, do começo ao fim, sem pular, repetir ou acrescentar nenhuma frase, saudação ou despedida. "
        "Datas e números por extenso, falados com calma. "
        "Nomes: Dom Pedro Segundo, Teresa Cristina, Princesa Isabel, Conde d'Eu (CÔN-di DÊ), Ilha Fiscal, Parnaíba, Frei Caneca, Confederação do Equador, "
        "Cisplatina, Domitila, Regência, Cabanagem, Farroupilha, Sabinada, Balaiada, malês (ma-LÊS), Caxias (CA-xias), Giuseppe Garibaldi, Anita Garibaldi, "
        "Vale do Paraíba, Eusébio de Queirós, Solano López (so-LÁ-no LÓ-pes), Tríplice Aliança, Riachuelo, Tuiuti (tui-u-TÍ), Humaitá, Assunção, Cerro Corá, "
        "Luiz Gama, André Rebouças, José do Patrocínio, Joaquim Nabuco, Dragão do Mar, jangadeiros, caifazes, Jabaquara, "
        "Deodoro da Fonseca, Benjamin Constant (bên-ja-MÍN cons-TÃ), Aristides Lobo, Floriano Peixoto, Antônio Conselheiro, Canudos, Euclides da Cunha, "
        "Oswaldo Cruz, João Cândido, Minas Geraes, Kasato Maru (ca-SA-to MA-ru), Contestado, Coluna Prestes, Luís Carlos Prestes, Júlio Prestes, João Pessoa, "
        "Getúlio Vargas, Olga Benário, Plano Cohen (CÔ-en), Estado Novo, Volta Redonda, Monte Castello, Petrópolis. ")

B = []

B.append(("abertura: começa contido, quase sussurrado, a madrugada do exílio como cena real; o baile da Ilha Fiscal com ironia leve; "
"o título firme; o mapa do vídeo com curiosidade; a pergunta final no ar.",
"""Rio de Janeiro. Dezessete de novembro de mil oitocentos e oitenta e nove. Quase duas horas da madrugada. <short pause>

Um homem de sessenta e três anos, de barba toda branca, é acordado no palácio da cidade. Do lado de fora, soldados. Ele recebe a ordem de deixar o país. Não amanhã. Agora. <short pause>

Segundo quem estava lá, ele reclama. Diz que não é um fugitivo para sair escondido no meio da noite. Não adianta. Ele, a mulher, a filha, o genro e os netos são levados até o cais e embarcam num pequeno navio, rumo à Europa. <short pause>

Esse homem é Dom Pedro Segundo. Imperador do Brasil por quase cinquenta anos. <short pause> E ele está sendo expulso do único país em que já tinha vivido. <long pause>

Oito dias antes, a corte ainda dançava. Numa ilhazinha na baía de Guanabara, a Ilha Fiscal, o governo deu o maior baile da história do Império. Milhares de convidados, banda, luzes, comida até de madrugada. <short pause> Foi o último baile da monarquia. E quase ninguém ali sabia disso. <long pause>

Como um país inteiro troca de regime em uma manhã, sem guerra, sem multidão na rua? <short pause> E o que acontece com ele depois? <long pause>

Esta é a história do Brasil, do Império a Vargas. A segunda parte da série. <long pause>

Na primeira parte, a gente viu o Brasil nascer, em mil oitocentos e vinte e dois, como um império governado pelo filho do rei de Portugal. <short pause> Agora, a gente vai atravessar cento e vinte e três anos, na ordem em que as coisas aconteceram: um imperador que abdica, um menino que vira rei aos catorze anos, um país quase se partindo em revoltas, o café, a guerra mais sangrenta da história da América do Sul, o fim da escravidão, o golpe da República, os sertões, as revoltas nas cidades, e um gaúcho que governou o Brasil por quinze anos seguidos. <short pause>

E no final, fica uma pergunta: em todas essas mudanças... onde estava o povo? <long pause>"""))

B.append(("capítulo 1: tom de crônica política, com ironia nas contradições de Dom Pedro Primeiro; Frei Caneca com gravidade; "
"a abdicação como cena, o menino de cinco anos dormindo com ternura.",
"""Capítulo um. <short pause> O imperador que foi embora. <long pause>

Mil oitocentos e vinte e dois. O Brasil é independente, e Dom Pedro Primeiro tem vinte e quatro anos. Ele é popular, impulsivo, e gosta de mandar. <short pause>

No ano seguinte, uma assembleia se reúne para escrever a primeira Constituição do país. Mas os deputados querem limitar o poder do imperador. Dom Pedro não gosta. <short pause> Manda o exército cercar o prédio, fecha a assembleia e prende alguns deputados. <short pause>

Em mil oitocentos e vinte e quatro, ele mesmo entrega ao país uma Constituição pronta. Nela, existe um quarto poder, acima dos outros três: o Poder Moderador. Com ele, o imperador pode dissolver a Câmara, escolher ministros e senadores, e dar a última palavra. <short pause> Na prática, quem manda é ele.

Em Pernambuco, a reação vem rápido. Rebeldes de várias províncias do Nordeste proclamam uma república separada: a Confederação do Equador. O governo esmaga o movimento. Um dos líderes, um padre chamado Frei Caneca, é condenado à forca. <short pause> Mas nenhum carrasco aceita enforcá-lo. No fim, ele é fuzilado. <long pause>

E os problemas continuam. No sul, o Brasil entra em guerra por uma província chamada Cisplatina. A guerra é cara, impopular, e termina mal: a Cisplatina vira um país independente. O Uruguai. <short pause>

Em casa, a vida do imperador também é um escândalo público. Ele mantém por anos uma amante famosa, Domitila de Castro, a quem dá título de nobreza e casa perto do palácio. A imperatriz Leopoldina, aquela que tinha ajudado na Independência, morre em mil oitocentos e vinte e seis, humilhada e doente. <short pause>

E Dom Pedro continua de olho em Portugal. Quando o pai dele morre, ele chega a ser aclamado rei de Portugal, e passa a coroa para a filha, ainda criança. Para muitos brasileiros, ele parece mais preocupado com Lisboa do que com o Rio. <long pause>

Sete de abril de mil oitocentos e trinta e um. Depois de dias de protestos e brigas de rua no Rio, a tropa se junta ao povo contra o imperador. <short pause> De madrugada, Dom Pedro assina um papel. Abdica do trono em favor do filho. <short pause>

O filho se chama Pedro, como o pai. E tem cinco anos de idade. <short pause>

Dom Pedro Primeiro volta para a Europa, luta uma guerra contra o próprio irmão pelo trono de Portugal, e vence. Mas morre pouco depois, de tuberculose, aos trinta e cinco anos. <short pause> O menino que ficou no Brasil nunca mais vê o pai. <long pause>"""))

B.append(("capítulo 2: tom de urgência, um país à beira de se partir; cada revolta com seu nome bem dito; Cabanagem com peso; "
"a Revolta dos Malês com respeito; o Golpe da Maioridade com ironia.",
"""Capítulo dois. <short pause> O país sem rei. <long pause>

Um menino de cinco anos não governa ninguém. Então, até ele crescer, o Brasil passa a ser governado por regentes, políticos escolhidos para mandar no lugar do imperador. <short pause> É o período da Regência. E são quase dez anos em que o país parece que vai se desmanchar. <short pause>

No Pará, em mil oitocentos e trinta e cinco, explode a Cabanagem. Indígenas, negros e mestiços pobres, que moravam em cabanas na beira dos rios, tomam Belém. A repressão é brutal. Estima-se que dezenas de milhares de pessoas morreram. Talvez um terço de toda a população da província. <short pause>

Na Bahia, a Sabinada. No Maranhão, a Balaiada. <short pause> E no Rio Grande do Sul, a revolta mais longa de todas: a Farroupilha. Os grandes criadores de gado gaúchos, irritados com os impostos sobre o charque, declaram uma república separada. A guerra dura dez anos. Do lado dos rebeldes, luta até um italiano que depois ficaria famoso na Europa, Giuseppe Garibaldi, ao lado de uma brasileira de Santa Catarina, Anita. <long pause>

E em Salvador, numa madrugada de janeiro de mil oitocentos e trinta e cinco, acontece uma revolta diferente de todas. <short pause> Centenas de africanos escravizados e libertos, a maioria muçulmanos, saem às ruas armados. Eles eram chamados de malês. Muitos sabiam ler e escrever em árabe, e tinham planejado tudo em segredo. <short pause> A revolta é derrotada em poucas horas. Mas assusta tanto os senhores de escravos que, por anos, africanos em Salvador passam a ser vigiados, revistados e expulsos. <long pause>

Para apagar esses incêndios, o governo cria uma Guarda Nacional e manda tropas para as províncias. Muitas vezes, comandadas por um militar que vai aparecer bastante nesta história: Luís Alves de Lima e Silva. O futuro Duque de Caxias. Ele derrota a Balaiada e, anos depois, negocia o fim da Farroupilha. <short pause>

Mas, enquanto isso, os políticos do Rio chegam a uma conclusão. Para o país não se partir, era preciso um imperador de novo. <short pause> E o único que existia era um adolescente. <long pause>

Em mil oitocentos e quarenta, o Parlamento faz uma manobra que a lei não previa: declara que Pedro, com catorze anos, já é maior de idade. <short pause> É o chamado Golpe da Maioridade. <short pause> No ano seguinte, aos quinze anos, ele é coroado Dom Pedro Segundo. <long pause>"""))

B.append(("capítulo 3: tom de retrato, curioso e humano sobre Pedro Segundo; o café com peso econômico; "
"o tráfico que continua ilegal com indignação contida; as leis de 1850 com clareza didática.",
"""Capítulo três. <short pause> O império do café. <long pause>

O novo imperador é quase o contrário do pai. Tímido, sério, estudioso. Lê o tempo todo, aprende várias línguas, gosta de astronomia, de fotografia, de ciência. Conta-se que, numa exposição nos Estados Unidos, foi um dos primeiros a experimentar o telefone. <short pause> Casa-se com uma princesa italiana, Teresa Cristina. E vai governar o Brasil por quase cinquenta anos. <short pause>

O Brasil que ele governa vive de uma planta: o café. <long pause>

A partir dos anos de mil oitocentos e trinta, o café vira o principal produto que o Brasil vende para o mundo. As plantações sobem pelos morros do Vale do Paraíba, entre o Rio e São Paulo. Os fazendeiros ficam tão ricos que ganham títulos de nobreza. Viram barões. Os barões do café. <short pause>

E quem planta, colhe e carrega esse café? <short pause> Pessoas escravizadas. <long pause>

Desde mil oitocentos e trinta e um, existia uma lei que proibia trazer africanos escravizados para o Brasil. Mas ninguém cumpria. Era uma lei, como se dizia na época, só para inglês ver. <short pause> Nas duas décadas seguintes, centenas de milhares de africanos chegam ilegalmente, desembarcados em praias escondidas, longe da fiscalização. <short pause>

Quem pressiona de verdade é a Inglaterra. A Marinha britânica passa a perseguir e afundar navios negreiros, até dentro de portos brasileiros. <short pause> Em mil oitocentos e cinquenta, o governo cede e aprova a Lei Eusébio de Queirós. Dessa vez, o tráfico acaba de fato. <short pause>

Mas, duas semanas depois, sai outra lei, muito menos lembrada. A Lei de Terras. A partir dela, terra no Brasil só pode ser conseguida comprando. <short pause> Quem não tem dinheiro, não tem terra. E isso vai pesar, décadas depois, quando centenas de milhares de pessoas forem libertadas sem nada nas mãos. <long pause>

Com o fim do tráfico, os fazendeiros começam a procurar outros trabalhadores. Logo, começam a chegar os primeiros imigrantes europeus. <short pause>

O dinheiro que antes ia para o tráfico procura outro destino. E aparece um empresário que parecia de outro século: Irineu Evangelista de Sousa, o Barão de Mauá. <short pause> Ele monta estaleiros, bancos, fábricas, e constrói a primeira ferrovia do Brasil, em mil oitocentos e cinquenta e quatro. <short pause> Mas num país de fazendeiros e escravizados, quase ninguém acompanha. Anos depois, Mauá vai à falência.

O imperador viaja, recebe cientistas, financia artistas. O Rio ganha iluminação a gás, mais ferrovias, o telégrafo. Por fora, o Império parece um país moderno. <short pause> Mas a base de tudo continua sendo a mesma. <long pause>

E é nesse momento que o Brasil entra numa guerra que ninguém imaginava que fosse durar tanto. <long pause>"""))

B.append(("capítulo 4, primeira metade: tom de guerra, tenso, sem glória; as batalhas com peso; "
"os escravizados enviados no lugar dos filhos dos senhores com indignação contida.",
"""Capítulo quatro. <short pause> A guerra. <long pause>

No fim de mil oitocentos e sessenta e quatro, o Brasil se mete numa briga política no Uruguai e invade o país vizinho para apoiar um dos lados. <short pause> Do outro lado do rio, alguém vê nisso uma ameaça. <short pause> É Francisco Solano López, o presidente do Paraguai. <short pause>

O Paraguai era um país pequeno, sem saída para o mar, mas com o exército mais preparado da região. Solano López reage e invade o Mato Grosso, e depois uma província da Argentina. <short pause>

Em maio de mil oitocentos e sessenta e cinco, Brasil, Argentina e Uruguai assinam um acordo contra ele. A Tríplice Aliança. <short pause> Todos acham que a guerra vai durar alguns meses. <short pause> Vai durar mais de cinco anos. <long pause>

Em junho de mil oitocentos e sessenta e cinco, a Marinha brasileira vence a batalha naval do Riachuelo, e o Paraguai fica cercado pelos rios. <short pause> Em maio de mil oitocentos e sessenta e seis, vem a batalha de Tuiuti. Dezenas de milhares de soldados, num campo de pântanos. É considerada a maior batalha campal da história da América do Sul. <short pause>

Mas a guerra emperra. Na frente, há uma fortaleza enorme, Humaitá, que trava o avanço dos aliados por mais de dois anos. <short pause> Os soldados morrem mais de doença do que de bala. Cólera, disenteria, fome. <long pause>

O Brasil não tinha soldados suficientes. Então, o governo chama voluntários, os Voluntários da Pátria. No começo, muitos vão por vontade própria. Depois, vão à força. <short pause> E acontece uma coisa que diz muito sobre o país: senhores ricos mandam para a guerra homens que eles escravizavam, no lugar dos próprios filhos. Em troca, esses homens ganham a liberdade. Se sobreviverem para aproveitá-la. <short pause>

Milhares de negros lutam pelo Império que ainda mantinha escravizada a sua gente. <long pause>

Em mil oitocentos e sessenta e seis, Caxias assume o comando das tropas brasileiras. Reorganiza o exército, usa até balões para observar o inimigo, e em mil oitocentos e sessenta e oito, Humaitá finalmente cai. <short pause>

Em janeiro de mil oitocentos e sessenta e nove, os aliados entram em Assunção, a capital do Paraguai. <short pause> Para muitos, a guerra tinha acabado. <short pause> Mas Solano López foge para o interior, e continua lutando. <long pause>"""))

B.append(("capítulo 4, fim: tom grave e humano; a caçada final com peso; os números com respeito, sem sensacionalismo; "
"o exército que volta diferente, com sentido de prenúncio.",
"""O comando da última fase fica com o genro do imperador, um príncipe francês casado com a princesa Isabel: o Conde d'Eu. <short pause> E essa fase é a mais triste da guerra. <short pause>

Solano López recua pela mata, levando o que sobrou do exército. E o que sobrou eram velhos, feridos e crianças. Numa batalha em agosto de mil oitocentos e sessenta e nove, em Acosta Ñu, meninos paraguaios, alguns, segundo os relatos, com barbas pintadas para parecer adultos, enfrentam o exército brasileiro. <short pause> No Paraguai, até hoje, aquele dia é lembrado como o Dia das Crianças. <long pause>

Primeiro de março de mil oitocentos e setenta. Cerro Corá, no norte do Paraguai. Cercado por tropas brasileiras, Solano López é morto na beira de um riacho. <short pause> A guerra acaba. <long pause>

O Paraguai sai destruído. Ninguém sabe o número exato, mas os historiadores estimam que o país perdeu entre um quarto e mais da metade da sua população. Entre os homens adultos, a perda foi muito maior. <short pause> Durante uma geração inteira, o Paraguai foi um país de mulheres, crianças e velhos. <short pause>

Do lado brasileiro, morreram dezenas de milhares de homens. A maioria, de doença. <short pause> E o Império gastou uma fortuna, boa parte emprestada de bancos ingleses. <long pause>

Mas a guerra muda o Brasil de duas maneiras que vão aparecer logo adiante. <short pause>

A primeira: o exército. Antes da guerra, era pequeno e pouco respeitado. Depois dela, volta grande, orgulhoso, e com a sensação de que os políticos do Rio não davam a ele o valor que merecia. Muitos oficiais passam a ler ideias novas, que vinham da Europa, e a falar em república. <short pause>

A segunda: a escravidão. Os soldados brasileiros tinham lutado ao lado de negros que foram heróis na guerra. E o Brasil era agora um dos últimos países do mundo onde ainda era permitido ser dono de outra pessoa. <short pause> Nos jornais, nos teatros e nas ruas, isso começa a ficar cada vez mais difícil de defender. <long pause>"""))

B.append(("capítulo 5, primeira metade: tom de luta, crescendo; Luiz Gama com admiração e emoção contida; "
"as leis lentas com ironia; o Ceará e os jangadeiros com orgulho.",
"""Capítulo cinco. <short pause> O fim da escravidão. <long pause>

O fim não veio de uma vez. Veio devagar. Tão devagar que parecia de propósito. <short pause>

Em mil oitocentos e setenta e um, o governo aprova a Lei do Ventre Livre. A partir dela, os filhos de mulheres escravizadas nascem livres. <short pause> Mas o senhor podia ficar com a criança e usar o trabalho dela até os vinte e um anos. <short pause>

Em mil oitocentos e oitenta e cinco, vem a Lei dos Sexagenários. Liberta quem tem mais de sessenta anos. <short pause> Pouquíssimas pessoas escravizadas chegavam a essa idade. E mesmo essas ainda tinham que trabalhar mais alguns anos para o senhor, como indenização. <long pause>

Enquanto o governo andava devagar, outros brasileiros andavam depressa. <short pause>

Um deles tinha uma história difícil de acreditar. Luiz Gama nasceu livre, em Salvador, filho de uma africana liberta. Aos dez anos, foi vendido como escravo pelo próprio pai, para pagar dívidas. Foi levado para São Paulo. <short pause> Aprendeu a ler já adolescente. Conseguiu provar que tinha nascido livre. E virou advogado, sem diploma, nos tribunais. <short pause> Usando as próprias leis do Império, conseguiu a liberdade de centenas de pessoas escravizadas. <long pause>

Havia outros. André Rebouças, engenheiro negro, amigo do imperador. José do Patrocínio, jornalista, filho de uma mulher escravizada. Joaquim Nabuco, político de família rica, que fazia discursos contra a escravidão no Parlamento. <short pause>

E havia gente comum. No Ceará, os jangadeiros do porto de Fortaleza se recusam a levar pessoas escravizadas até os navios que as venderiam para o sul. O líder deles, Francisco José do Nascimento, ficou conhecido como Dragão do Mar. <short pause> Em mil oitocentos e oitenta e quatro, o Ceará liberta todas as pessoas escravizadas da província. Quatro anos antes do resto do país. <long pause>"""))

B.append(("capítulo 5, fim: tom de virada, as fugas em massa com energia; o 13 de maio com emoção, sem exagero; "
"o 'depois' com peso e honestidade.",
"""Mas quem mais empurrou o fim da escravidão foram as próprias pessoas escravizadas. <short pause>

Nos anos de mil oitocentos e oitenta, as fugas viram fugas em massa. Em São Paulo, um grupo de abolicionistas, os caifazes, ajuda escravizados a escapar das fazendas e chegar até Santos. Lá, no morro do Jabaquara, forma-se um quilombo com milhares de pessoas. <short pause>

Os fazendeiros pedem ao exército para caçar os fugitivos. <short pause> E os oficiais, muitos deles veteranos da guerra do Paraguai, se recusam. <short pause> Sem força para segurar ninguém, a escravidão começa a desmoronar por dentro. <long pause>

Treze de maio de mil oitocentos e oitenta e oito. O imperador estava doente, na Europa, e quem governava no lugar dele era a filha, a princesa Isabel. <short pause> Naquele domingo, ela assina uma lei de apenas dois artigos. A Lei Áurea. <short pause> A escravidão no Brasil está extinta. <long pause>

Na época, cerca de setecentas mil pessoas ainda eram escravizadas. Nas ruas do Rio, a festa dura dias. <short pause> O Brasil foi o último país das Américas a acabar com a escravidão. Depois de mais de três séculos. <long pause>

E depois? <short pause> A lei não dizia mais nada. <short pause>

Não houve terra para os libertos. Não houve escola, indenização, nem plano nenhum. Lembra da Lei de Terras, de mil oitocentos e cinquenta? Quem não podia comprar, não tinha onde plantar. <short pause> Muitos ficam nas mesmas fazendas, trabalhando por quase nada. Outros vão para as cidades e passam a morar nos morros e cortiços. <short pause> Enquanto isso, o governo paga a viagem de milhares de imigrantes europeus para trabalhar nas fazendas de café. <long pause>

E os fazendeiros? Muitos ficaram furiosos com a monarquia. Queriam ter sido indenizados pelas pessoas que perderam. <short pause> Alguns, de uma hora para outra, viram defensores da República. Ganharam até um apelido: republicanos de treze de maio. <short pause>

O Império tinha agora inimigos dos dois lados. E um ano e meio depois, a conta chega. <long pause>"""))

B.append(("capítulo 6: tom de suspense político, quase de thriller; Deodoro doente e hesitante com ironia; "
"'bestializado' com peso; o exílio voltando à abertura com melancolia.",
"""Capítulo seis. <short pause> A República de uma manhã. <long pause>

Em mil oitocentos e oitenta e nove, a monarquia está sozinha. <short pause> Os fazendeiros estão com raiva por causa da abolição. A Igreja tinha brigado com o imperador anos antes. Os republicanos de São Paulo querem mais poder para as províncias ricas. E o exército se sente desprezado pelos políticos. <short pause>

O imperador está velho e doente. E muita gente tem medo do próximo reinado. A herdeira é a princesa Isabel, casada com um francês que não era popular. <long pause>

Nas sombras, um grupo de oficiais republicanos prepara um golpe. O mais importante é um professor da escola militar, Benjamin Constant. <short pause> Mas eles precisam de alguém com prestígio para liderar as tropas. E escolhem o militar mais respeitado do país, o marechal Deodoro da Fonseca. <short pause> O problema é que Deodoro era monarquista. E amigo do imperador. <long pause>

Na noite de catorze de novembro, os conspiradores espalham um boato: o governo ia mandar prender Deodoro. <short pause> Na madrugada, doente, com falta de ar, Deodoro sai de casa, monta num cavalo e vai até o quartel-general, no centro do Rio. <short pause>

Na manhã de quinze de novembro, ele derruba o gabinete de ministros. <short pause> E, pelo que contam os relatos, ainda não está claro se ele pretendia acabar com a monarquia, ou só trocar o governo. <short pause> Mas, à tarde, outros republicanos se adiantam e proclamam a República na Câmara do Rio. <long pause>

Um dos republicanos daquele dia, o jornalista Aristides Lobo, escreveu que o povo assistiu a tudo bestializado. Sem entender o que estava acontecendo. Muita gente achou que era um desfile militar. <long pause>

Dois dias depois, vem a madrugada do começo deste vídeo. O imperador é acordado e mandado para o exílio. <short pause>

Dom Pedro Segundo vai morar na Europa. Morre dois anos depois, num quarto de hotel em Paris. <short pause> Segundo os relatos, no caixão, embaixo da cabeça dele, colocaram um travesseiro cheio de terra do Brasil. <long pause>"""))

B.append(("capítulo 7, primeira metade: tom de crônica crítica; o voto de cabresto com ironia; "
"Canudos como tragédia, grave e humano, sem tratar Conselheiro como louco.",
"""Capítulo sete. <short pause> A República dos coronéis. <long pause>

A República começa com uma promessa de mudança. Mas, nos primeiros anos, quem manda são os militares. <short pause> Deodoro fecha o Congresso e acaba renunciando. O vice, Floriano Peixoto, assume e governa com tanta dureza que ganha o apelido de Marechal de Ferro. <short pause> Em mil oitocentos e noventa e três, a Marinha se revolta e passa meses bombardeando a capital a partir da baía. Ao mesmo tempo, no Rio Grande do Sul, explode uma guerra civil tão violenta que os prisioneiros eram mortos a faca, degolados. <short pause> Floriano vence as duas. <short pause>

Depois, o poder passa para os civis. Para os grandes fazendeiros de São Paulo e de Minas Gerais. <short pause> Os dois estados mais ricos se revezam na presidência. Ficou conhecido como a política do café com leite. <long pause>

E como eles ganham as eleições? <short pause> O voto não era secreto. Mulheres não votavam. Quem não sabia ler, também não. E no interior, quem mandava era o coronel, o fazendeiro mais poderoso da região. <short pause> O eleitor votava na frente de todo mundo, em quem o coronel mandava. Era o voto de cabresto. <short pause> E quando isso não bastava, as atas eram simplesmente falsificadas. <long pause>

E quem ficava fora desse arranjo? <short pause> A maior parte do país. <long pause>

No sertão da Bahia, nos anos de mil oitocentos e noventa, um pregador andarilho chamado Antônio Conselheiro junta milhares de seguidores num arraial à beira de um rio. Canudos. <short pause> Eram sertanejos pobres, ex-escravizados, indígenas, gente que fugia da seca e dos coronéis. Lá, eles plantavam, rezavam e dividiam o que tinham. Em pouco tempo, Canudos tinha milhares de casas. <short pause>

Para os fazendeiros e para a Igreja, aquilo era perigoso. Para os jornais do Rio, Canudos virou um ninho de monarquistas inimigos da República. O que não era verdade. <short pause>

O governo manda uma expedição militar. É derrotada. Manda outra. Derrotada. A terceira, comandada por um coronel famoso, também é destruída, e o comandante é morto. <short pause>

A quarta expedição tem milhares de soldados e canhões. <short pause> Em outubro de mil oitocentos e noventa e sete, Canudos cai. As casas são queimadas. Muitos prisioneiros, mesmo depois de se renderem, são degolados. <long pause>

Um jornalista que acompanhou a guerra, Euclides da Cunha, escreveu depois um livro sobre ela. Os Sertões. <short pause> Ele chamou aquilo de crime. <long pause>"""))

B.append(("capítulo 7, fim: tom de cidade em ebulição, ritmo mais rápido; a Chibata com indignação e respeito por João Cândido; "
"os imigrantes com calor; os tenentes e a crise de 1929 com sensação de virada.",
"""Nas cidades, a República também é dura com os pobres. <short pause>

No Rio de Janeiro, o governo quer uma capital moderna, como Paris. Derruba cortiços inteiros, abre avenidas largas, e empurra os moradores para os morros. <short pause> Em mil novecentos e quatro, o médico Oswaldo Cruz começa uma campanha de vacinação obrigatória contra a varíola. Agentes entram nas casas sem explicar nada. A cidade explode. Por uma semana, há barricadas, bondes queimados e tiros nas ruas. É a Revolta da Vacina. <long pause>

Em mil novecentos e dez, outra revolta. Desta vez, no mar. <short pause> Na Marinha, os marinheiros, na maioria negros e pobres, ainda eram castigados a chicotadas, como no tempo da escravidão. <short pause> Depois de um marinheiro receber duzentas e cinquenta chibatadas, eles se revoltam. Tomam os navios de guerra mais modernos do país e apontam os canhões para o Rio. <short pause> O líder é um marinheiro gaúcho, João Cândido, que a imprensa apelida de Almirante Negro. <short pause>

O governo promete acabar com a chibata e dar anistia. Os marinheiros se entregam. <short pause> Poucos dias depois, a anistia é esquecida. Muitos são presos, mortos ou mandados para a Amazônia. João Cândido sobrevive, mas é expulso da Marinha e morre pobre. <long pause>

No sul, entre o Paraná e Santa Catarina, a história de Canudos se repete. Na região do Contestado, camponeses expulsos das terras por uma ferrovia americana e por madeireiras seguem líderes religiosos, os monges. O exército passa quatro anos combatendo, e usa até aviões pela primeira vez numa guerra no Brasil. <long pause>

Enquanto isso, o Brasil muda de cara. <short pause> Chegam milhões de imigrantes. Italianos, portugueses, espanhóis, alemães. Em mil novecentos e oito, atraca em Santos o navio Kasato Maru, com os primeiros imigrantes japoneses. <short pause> Nas cidades, nascem fábricas. E com elas, operários, sindicatos, greves. Em mil novecentos e dezessete, uma greve geral para São Paulo inteira. <long pause>

Em mil novecentos e vinte e dois, cem anos depois da Independência, um grupo de artistas e escritores faz uma semana de apresentações no Teatro Municipal de São Paulo. Poemas, pinturas e músicas que não pareciam com nada que o público conhecia. São vaiados. <short pause> Mas a Semana de Arte Moderna muda a cultura brasileira, que passa a olhar para o próprio país, em vez de copiar a Europa. <long pause>

No mesmo ano, a insatisfação chega aos quartéis. No Rio, um pequeno grupo de soldados do Forte de Copacabana se revolta e sai pela praia, para enfrentar sozinho as tropas do governo. Quase todos morrem. Ficaram conhecidos como os Dezoito do Forte. É o começo do tenentismo. Jovens oficiais, os tenentes, se revoltam outras vezes contra o governo dos coronéis. Uma coluna de rebeldes, comandada por Luís Carlos Prestes, atravessa o país a pé e a cavalo por mais de dois anos, sem ser derrotada. <short pause>

E em mil novecentos e vinte e nove, a bolsa de Nova York quebra. <short pause> O mundo para de comprar café. O preço despenca. E a República do café com leite fica sem chão. <long pause>"""))

B.append(("capítulo 8, primeira metade: tom de virada histórica, Vargas apresentado como figura ambígua; a Revolução de 30 como cena; "
"o voto feminino com clareza; o Plano Cohen com indignação contida.",
"""Capítulo oito. <short pause> O homem que ficou quinze anos. <long pause>

Mil novecentos e trinta. Era a vez de Minas indicar o presidente. Mas o presidente paulista indica outro paulista, Júlio Prestes. <short pause> Minas fica furiosa e se junta ao Rio Grande do Sul e à Paraíba. O candidato da oposição é o governador gaúcho. Um homem baixo, de charuto, sorriso calmo. <short pause> Getúlio Vargas. <long pause>

Júlio Prestes vence a eleição, numa votação cheia de fraudes dos dois lados. <short pause> Meses depois, o candidato a vice de Vargas, João Pessoa, é assassinado no Recife, por motivos pessoais e políticos. Mas a morte vira bandeira. <short pause> Em outubro, a oposição se levanta em armas. Em poucas semanas, o presidente é derrubado. <short pause>

Em novembro de mil novecentos e trinta, Vargas chega ao Rio. E os soldados gaúchos amarram os cavalos no obelisco da avenida principal da capital. <short pause> A República dos coronéis tinha acabado. <long pause>

Vargas assume dizendo que o governo é provisório. <short pause> Vai ficar quinze anos. <long pause>

O primeiro problema era o café. Ninguém no mundo queria comprar, e os armazéns estavam lotados. <short pause> Para segurar o preço, o governo compra a produção dos fazendeiros e queima. Ao longo dos anos seguintes, dezenas de milhões de sacas de café são destruídas. <short pause> Enquanto isso, Vargas começa a fazer leis para um grupo que nenhum governo tinha olhado antes: os trabalhadores das cidades. Cria um ministério do Trabalho e a carteira de trabalho. <long pause>

Em mil novecentos e trinta e dois, São Paulo se revolta, exigindo uma nova Constituição. A guerra dura quase três meses, e os paulistas perdem. <short pause> Mas, no mesmo ano, um novo código eleitoral traz duas mudanças enormes: o voto passa a ser secreto. E as mulheres passam a poder votar. <short pause> Em mil novecentos e trinta e quatro, sai uma nova Constituição, e Vargas é eleito presidente pelo Congresso. <long pause>

Em mil novecentos e trinta e cinco, comunistas ligados a Luís Carlos Prestes, aquele da coluna, tentam derrubar o governo com levantes em quartéis. Fracassam em poucos dias. <short pause> Prestes é preso. A mulher dele, Olga Benário, uma comunista alemã e judia, grávida, é entregue pelo governo brasileiro à Alemanha nazista. <short pause> A filha nasce numa prisão. Olga é morta, anos depois, num campo nazista. <long pause>

As eleições estavam marcadas para mil novecentos e trinta e oito. <short pause> Mas, em setembro de mil novecentos e trinta e sete, o governo anuncia ter descoberto um plano comunista para tomar o poder. O Plano Cohen. <short pause> O plano era falso. Tinha sido escrito por um militar do próprio governo. <short pause> Mas serve de desculpa. <long pause>"""))

B.append(("capítulo 8, fim: tom firme sobre a ditadura, com o contraste das leis trabalhistas; a FEB com respeito; "
"a contradição da guerra contra o fascismo com ironia; a queda de Vargas seca.",
"""Dez de novembro de mil novecentos e trinta e sete. <short pause> Vargas fecha o Congresso, cancela as eleições e anuncia uma nova Constituição, escrita sem ninguém votar. <short pause> Começa o Estado Novo. Uma ditadura. <long pause>

Os partidos são proibidos. Jornais, rádios, livros e até músicas de carnaval passam pela censura. Opositores são presos e torturados. <short pause> Numa cerimônia no Rio, as bandeiras dos estados são queimadas em público, para mostrar que agora só existe um poder: o do governo central. <short pause> E um departamento de propaganda espalha a imagem de Vargas como o pai dos pobres. <long pause>

E é aí que a história fica complicada. <short pause> Porque essa mesma ditadura cria o salário mínimo e a Justiça do Trabalho, e garante férias e jornada de oito horas. Em mil novecentos e quarenta e três, tudo isso é reunido na CLT, a Consolidação das Leis do Trabalho. <short pause> Pela primeira vez, milhões de trabalhadores das cidades têm direitos garantidos por lei. <short pause> Mas os sindicatos ficam presos ao governo, e greve vira crime. <long pause>

Lá fora, começa a Segunda Guerra Mundial. Por alguns anos, Vargas negocia com os dois lados. Até conseguir dos Estados Unidos dinheiro para construir a primeira grande siderúrgica do país, em Volta Redonda. <short pause>

Em agosto de mil novecentos e quarenta e dois, submarinos alemães afundam vários navios brasileiros na costa da Bahia e de Sergipe. Centenas de pessoas morrem. O povo vai às ruas, e o Brasil declara guerra ao Eixo. <short pause>

Em mil novecentos e quarenta e quatro, mais de vinte e cinco mil soldados brasileiros embarcam para a Itália. É a Força Expedicionária Brasileira. <short pause> No inverno, na neve, eles tomam um morro que os americanos não tinham conseguido tomar: Monte Castello. <short pause> Quase quinhentos brasileiros morrem na Itália. <long pause>

E aí aparece a contradição. <short pause> O Brasil manda soldados para lutar contra ditaduras na Europa... sendo, ele mesmo, uma ditadura. <short pause> Quando os soldados voltam, em mil novecentos e quarenta e cinco, a pergunta está em todo lugar. <long pause>

Vinte e nove de outubro de mil novecentos e quarenta e cinco. Os generais cercam o palácio. <short pause> E Getúlio Vargas, que tinha chegado com tropas, sai do mesmo jeito. Deposto pelo exército. <long pause>"""))

B.append(("epílogo e fim: tom reflexivo e calmo; o retorno dos restos do imperador com emoção contida; "
"a pergunta final no ar; anúncio da parte três com energia; CTA simples e caloroso.",
"""Epílogo. <short pause> Onde estava o povo? <long pause>

Olhe para tudo o que aconteceu neste vídeo. <short pause>

Um imperador fecha uma assembleia e escreve sozinho a Constituição. Outro assume o trono aos catorze anos por uma manobra do Parlamento. A escravidão acaba sem nenhum plano para os libertos. A República é proclamada numa manhã, enquanto o povo assiste sem entender. Os coronéis decidem quem ganha as eleições. E o homem que prometeu acabar com isso governa quinze anos, oito deles numa ditadura. <short pause>

Quase todas as grandes mudanças do Brasil foram feitas de cima para baixo. <long pause>

Mas não todas. <short pause> A abolição foi empurrada por pessoas escravizadas que fugiram aos milhares, por jangadeiros, advogados e jornalistas. Os marinheiros da chibata, os operários das greves, os sertanejos de Canudos e as mulheres que conquistaram o voto também fizeram essa história. <short pause> Quase sempre, foram derrotados. Mas deixaram marcas. <long pause>

Petrópolis. Dezembro de mil novecentos e trinta e nove. <short pause> Fazia cinquenta anos que a família imperial tinha sido expulsa do Brasil. A República já tinha revogado o banimento, e os restos de Dom Pedro Segundo e de Teresa Cristina tinham voltado da Europa. <short pause> Naquele dia, eles são levados para um túmulo na catedral da cidade. <short pause> E quem preside a cerimônia é o ditador da vez. Getúlio Vargas. <long pause>

O imperador expulso numa madrugada volta para casa com honras de chefe de Estado. <short pause> Recebido pelo homem que tinha fechado o Congresso da República que o expulsou. <long pause>

No próximo vídeo, a parte três, a última desta série: a volta de Vargas e o tiro no peito, a construção de Brasília, o golpe de mil novecentos e sessenta e quatro, a ditadura militar, as Diretas Já, e a Constituição de mil novecentos e oitenta e oito. <short pause>

Se você chegou até aqui, me conta nos comentários: qual momento dessa história mais te surpreendeu?

E se você gosta de história contada assim, do começo ao fim, se inscreve no canal, para não perder a parte três."""))

blocos = {str(i + 1): {"style": BASE + "\n\nEste trecho: " + d, "text": t} for i, (d, t) in enumerate(B)}
json.dump(blocos, io.open("blocos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
txt = "\n\n".join(f"===== BLOCO {k} =====\n\nSTYLE:\n{v['style']}\n\nTEXTO:\n{v['text']}" for k, v in blocos.items())
io.open("narracao-BLOCOS.txt", "w", encoding="utf-8").write(txt)
tot = 0
for k, v in blocos.items():
    n = len(re.sub(r"<[^>]+>", "", v["text"]).split()); tot += n
    print(f"bloco {k}: {n} palavras (~{n/150:.1f} min), {len(v['text'])} caracteres")
print(f"total: {tot} palavras (~{tot/150:.0f} min)")
