"""Blocos de narração (AI Studio) do vídeo do Afeganistão. Gera blocos.json e roteiro.txt nesta pasta."""
import io, json, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))

BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal "
        "(fale 'di', 'tchi' e 'dji' como no Brasil, vogais finais fechadas: 'dez di abril', 'novicentos'). "
        "Voz masculina grave, encorpada e envolvente, próxima do microfone, como quem conta uma história para uma pessoa só. "
        "Ritmo pausado (cerca de 150 palavras por minuto), dicção clara, nunca robótico e nunca com cara de anúncio. "
        "Respeite as reticências como pausas de suspense e as marcas <short pause> e <long pause>. "
        "Leia SOMENTE o texto fornecido, palavra por palavra, do começo ao fim, sem pular, repetir ou acrescentar nenhuma frase, saudação ou despedida. "
        "Datas e números por extenso, falados com calma. Siglas: ONU (Ô-nu), CIA (cí-a). "
        "Nomes estrangeiros: Cabul (ca-BÚL), Afeganistão, Talibã (ta-li-BÃ), talib (ta-LÍB), mujahidin (mu-dja-ri-DÍN), mahram (mar-RÁM), "
        "Amanullah Khan (a-ma-nu-LÁ KÁN), Soraya Tarzi (so-RÁ-ia TÁR-zi), Zahir Shah (za-ÍR XÁ), Kubra Noorzai (KÚ-bra nur-ZÁI), "
        "Mohammed Daoud (mo-RÁ-med da-ÚD), Herat (re-RÁT), Hafizullah Amin (ra-fi-zu-LÁ a-MÍN), Osama bin Laden (o-SÁ-ma bin LÁ-den), "
        "Amu Dária (Á-mu DÁ-ria), Kandahar (kan-da-RÁR), Mulá Mohammad Omar (mu-LÁ mo-RÁ-mad Ô-mar), Najibullah (na-dji-bu-LÁ), "
        "Zarmina (zar-MÍ-na), Al-Qaeda (al-KÁI-da), Bamiyan (ba-mi-IÁN), Ahmad Shah Massoud (ÁR-mad XÁ ma-SÚD), Panjshir (pandj-XÍR), "
        "Hamid Karzai (ra-MÍD kar-ZÁI), Laleh Osmany (LA-lê os-MÁ-ni), Catar (ca-TÁR), Joe Biden (DJÔU BÁI-den), Ashraf Ghani (ach-RÁF GÁ-ni), "
        "Zaki Anwari (ZÁ-ki an-UÁ-ri), Zabihullah Mujahid (za-bi-ru-LÁ mu-DJÁ-rid), Hibatullah Akhundzada (ri-ba-tu-LÁ a-khund-ZÁ-da), "
        "Balkh (BÁLKH), bibi (BÍ-bi), The Guardian (dâ GÁR-dian), Al-Azhar (al-AZ-rar), Marrocos, Indonésia. ")

B = []

B.append(("abertura e capítulo 1: começa contido e triste, como quem descreve uma cena real; a frase das meninas voltando para casa com peso; "
"'Era para ser temporário.' em voz baixa, amarga. 'Esta é a história do Afeganistão, e de como as mulheres perderam tudo.' firme. "
"No capítulo um, tom de contador de história, curioso; a rainha tirando o véu com admiração; o fim do capítulo com peso.",
"""Cabul. Vinte e três de março de dois mil e vinte e dois.

É o primeiro dia de aula do ano. Nas ruas da capital do Afeganistão, milhares de meninas caminham para a escola, de uniforme preto e lenço branco na cabeça. Muitas não entram numa sala de aula há meses. Algumas levam os livros apertados contra o peito, como quem carrega uma coisa preciosa.

Elas entram. Sentam. Algumas professoras já começam a chamada. <short pause>

E então chega um recado do governo. As escolas para meninas, a partir do sexto ano, não vão abrir. <short pause> As professoras mandam as alunas de volta para casa. Na porta das escolas, meninas choram abraçadas. Uma delas diz a um jornalista que só queria estudar para ser médica.

Era para ser temporário. <long pause>

Mais de quatro anos depois, as escolas continuam fechadas para elas. Cerca de dois milhões e quatrocentas mil meninas estão fora da escola. As universidades também fecharam para as mulheres. Os cursos de enfermagem e de parteira, também. Hoje, o Afeganistão é o único país do mundo que proíbe meninas de estudar depois dos doze anos.

E esta semana, uma notícia correu o mundo: numa província do norte do país, mulheres estariam sendo registradas nos hospitais sem o próprio nome. <short pause>

Só que nem sempre foi assim. Nos anos sessenta, as mulheres de Cabul votavam, estudavam na universidade, trabalhavam em hospitais e andavam de saia pelas ruas da capital. <long pause>

Esta é a história do Afeganistão, e de como as mulheres perderam tudo. <long pause>

Neste vídeo, a gente vai seguir cem anos de história, do rei que abriu as primeiras escolas para meninas até os decretos de hoje, na ordem em que tudo aconteceu. E no final, fica uma pergunta só: como um país chega a esse ponto? <long pause>

Capítulo um. <short pause> A rainha sem véu. <long pause>

O Afeganistão fica num lugar difícil do mapa. No meio da Ásia, sem saída para o mar, cercado de montanhas. Ao norte, ficava o Império Russo. Ao sul e a leste, a Índia Britânica. No século dezenove, os dois impérios disputaram o país como num tabuleiro. Os britânicos invadiram duas vezes. E nas duas vezes, saíram com mais problemas do que levaram.

Por dentro, o país é um mosaico. Pashtuns, tajiques, hazaras, uzbeques, cada povo com a sua língua, os seus chefes e as suas regras. A maior parte da população vive em aldeias, longe da capital, onde quem manda é o chefe da tribo e o líder religioso do lugar. Guarde isso, porque vale para a história inteira: o que se decide em Cabul nem sempre chega às montanhas.

Em mil novecentos e dezenove, um jovem rei chamado Amanullah Khan sobe ao trono. Ele tem uma ideia fixa: modernizar o Afeganistão. No mesmo ano, entra em guerra com os britânicos e conquista a independência completa do país.

Ao lado dele está a mulher, a rainha Soraya Tarzi. Ela foi criada na Síria, fala várias línguas e é filha de um intelectual que sonhava com um Afeganistão moderno. Em mil novecentos e vinte, Soraya abre em Cabul a primeira escola para meninas do país. A mãe dela cria uma revista só para mulheres.

Amanullah faz uma constituição, abre escolas, proíbe o casamento de crianças e manda meninas afegãs estudarem na Turquia. Num discurso, chega a dizer que o Islã não obriga as mulheres a cobrirem o rosto.

Entre o fim de mil novecentos e vinte e sete e o meio de mil novecentos e vinte e oito, o casal faz uma longa viagem pela Europa. Em todas as capitais, Soraya é recebida como celebridade. E os jornais europeus publicam fotos da rainha afegã com o rosto descoberto e os braços de fora.

Essas fotos chegam ao Afeganistão. <short pause> Nas aldeias, líderes religiosos e chefes tribais mostram as imagens como prova de que o rei tinha traído a religião.

Em outubro de mil novecentos e vinte e oito, numa grande reunião em Cabul, Amanullah defende de novo o fim do véu. E Soraya, na frente de todos, tira o véu do rosto.

Um mês depois, as tribos do leste se revoltam. A revolta se espalha. Em janeiro de mil novecentos e vinte e nove, os rebeldes chegam a Cabul. Amanullah abdica e foge do país. Nunca mais volta. Morre no exílio, na Europa, mais de trinta anos depois.

O homem que toma o poder fecha as escolas de meninas. <short pause>

A primeira tentativa de mudar a vida das mulheres afegãs tinha durado menos de dez anos. E ela deixa uma lição que vai se repetir: quando a mudança vem de cima, rápido demais, a reação também vem. E quem paga primeiro são elas. <long pause>"""))

B.append(("capítulos 2 e 3: começo leve e nostálgico, quase sorrindo, ao descrever a Cabul dos anos 60; 'Mas é preciso contar a outra metade dessa foto.' mais sério. "
"No capítulo três, tom tenso e grave, ritmo um pouco mais rápido nos golpes; a invasão soviética com peso; a última frase lenta.",
"""Capítulo dois. <short pause> Os anos de ouro de Cabul. <long pause>

Depois da revolta, o país anda devagar. Os reis que vêm depois de Amanullah aprenderam com o erro dele. Mudam as coisas aos poucos, quase em silêncio.

Em mil novecentos e trinta e três, sobe ao trono Zahir Shah, com apenas dezenove anos. Ele vai reinar por quarenta anos. As escolas para meninas reabrem, primeiro poucas, depois mais. Nos anos cinquenta, as primeiras mulheres entram na Universidade de Cabul.

Em agosto de mil novecentos e cinquenta e nove, na festa da independência, acontece uma cena que o país nunca esquece. No palanque oficial, as mulheres da família real e as esposas dos ministros aparecem com o rosto descoberto. Desta vez, o governo não obriga ninguém. Só avisa que, dali em diante, o véu passa a ser uma escolha.

Alguns líderes religiosos protestam e são presos. E desta vez, o país não se revolta.

Em mil novecentos e sessenta e quatro, o Afeganistão ganha uma nova constituição. Ela diz que homens e mulheres têm os mesmos direitos. As mulheres passam a votar e a se candidatar. No ano seguinte, as primeiras mulheres entram no parlamento. E Kubra Noorzai vira a primeira mulher ministra do país, no Ministério da Saúde.

Nas fotos de Cabul dessa época, dá para ver estudantes de saia na porta da universidade, alunas de medicina de jaleco branco, mulheres trabalhando em escritórios, em lojas, na rádio. Cabul vira parada da rota dos hippies, que vinham da Europa de ônibus a caminho da Índia.

Mas é preciso contar a outra metade dessa foto. <short pause> Essa Cabul moderna era uma ilha. Nas aldeias, onde vivia a maioria das pessoas, quase nada mudou. A maior parte das meninas do país continuava sem escola, e quase nenhuma mulher sabia ler. A distância entre a capital e o resto do Afeganistão, a mesma que tinha derrubado Amanullah, continuava ali.

Em mil novecentos e setenta e três, enquanto o rei está na Itália, o primo dele, Mohammed Daoud, dá um golpe e acaba com a monarquia. Vira presidente. Cinco anos depois, é a vez dele cair. <long pause>

Capítulo três. <short pause> A guerra que veio de fora. <long pause>

Abril de mil novecentos e setenta e oito. Um partido comunista afegão, com o apoio de oficiais do exército, dá um golpe em Cabul. O presidente Daoud é morto no palácio, junto com boa parte da família.

Os novos donos do poder querem transformar o Afeganistão num país socialista, no modelo soviético, e com pressa. Mandam fazer reforma agrária, trocam a bandeira por uma toda vermelha, limitam o dote pago pela família do noivo e fixam uma idade mínima para o casamento das meninas. E mandam que todo mundo, homens e mulheres, frequente aulas de alfabetização.

No papel, algumas dessas leis davam mais direitos às mulheres. Mas elas chegam às aldeias pela força. Funcionários do governo aparecem armados, obrigam as mulheres a ir às aulas, prendem quem reclama. Milhares de opositores, líderes religiosos e chefes tribais são presos, e muitos são mortos.

O país explode. Em março de mil novecentos e setenta e nove, a cidade de Herat se revolta, e a repressão deixa milhares de mortos. As revoltas se espalham pelo interior.

O governo comunista está perdendo o controle. E em Moscou, os velhos líderes soviéticos têm medo de perder um país vizinho para os rebeldes islâmicos.

No fim de dezembro de mil novecentos e setenta e nove, colunas de tanques soviéticos cruzam a fronteira. Na noite do dia vinte e sete, forças especiais soviéticas invadem o palácio presidencial em Cabul e matam o próprio presidente comunista, Hafizullah Amin, em quem Moscou já não confiava. No lugar dele, colocam um líder escolhido a dedo.

É a mesma guerra que aparece no nosso vídeo sobre a queda da União Soviética. <short pause> Uma guerra que deveria durar meses e vai durar quase dez anos. <long pause>"""))

B.append(("fim do capítulo 3 e capítulo 4: tom grave e jornalístico; 'E aqui começa uma parte da história que quase ninguém conta.' em tom de revelação, mais baixo; "
"'No plural, talibã.' com peso. No capítulo quatro, ritmo de narrativa de suspense; a lenda de Mulá Omar contada com cautela; "
"a tomada de Cabul e a morte de Najibullah sombrias; a última frase como gancho.",
"""Do outro lado estão os mujahidin, os combatentes da guerra santa. São dezenas de grupos rebeldes, divididos entre si, mas unidos contra os soviéticos.

E eles não estão sozinhos. É o auge da Guerra Fria. Os Estados Unidos enxergam no Afeganistão a chance de dar aos soviéticos o seu próprio Vietnã. Por meio da CIA, mandam bilhões de dólares em armas. A Arábia Saudita entra com outro tanto. E quem distribui tudo isso é o serviço secreto do Paquistão, que prefere entregar as armas aos grupos mais religiosos e mais radicais.

De vários países, chegam voluntários estrangeiros para lutar. Entre eles, um jovem saudita, filho de uma família riquíssima, chamado Osama bin Laden.

A guerra é devastadora. Os soviéticos bombardeiam aldeias inteiras para tirar o apoio dos rebeldes. O país fica cheio de minas terrestres. Estima-se que mais de um milhão de afegãos tenham morrido. Mais de cinco milhões fogem do país, a maioria para o Paquistão e para o Irã. Os afegãos viram o maior grupo de refugiados do planeta.

E aqui começa uma parte da história que quase ninguém conta. <short pause>

Nos campos de refugiados do Paquistão, cresce uma geração inteira de meninos afegãos que nunca viu o próprio país em paz. Muitos estudam em escolas religiosas, as madraças, pagas por doadores de países ricos do Golfo. Ali, aprendem uma versão muito rígida da religião, longe das mães, das irmãs, de qualquer mulher. O aluno dessas escolas é chamado de talib. <short pause> No plural, talibã. <long pause>

Em quinze de fevereiro de mil novecentos e oitenta e nove, o último general soviético atravessa a ponte sobre o rio Amu Dária e deixa o Afeganistão. A União Soviética perdeu cerca de quinze mil soldados. O Afeganistão perdeu muito mais.

Os americanos, que tinham pago boa parte daquela guerra, perdem o interesse e também vão embora. <long pause>

Capítulo quatro. <short pause> Os estudantes. <long pause>

O governo comunista que os soviéticos deixaram para trás ainda resiste três anos. Em abril de mil novecentos e noventa e dois, ele cai. Os mujahidin entram em Cabul como vencedores.

E aí começam a lutar entre si. <short pause>

Os mesmos comandantes que tinham enfrentado os soviéticos agora disputam a capital, bairro por bairro. Cabul, que tinha atravessado a guerra contra os soviéticos quase inteira, é destruída por foguetes disparados pelos próprios afegãos. Dezenas de milhares de civis morrem. No interior, cada estrada tem um senhor da guerra cobrando pedágio. Há relatos de saques, de execuções, e de mulheres e meninas sequestradas e violentadas por milicianos.

É nesse caos que, em mil novecentos e noventa e quatro, perto de Kandahar, no sul do país, aparece um pequeno grupo de estudantes religiosos armados. O líder é um mulá de aldeia, que tinha perdido um olho na guerra contra os soviéticos: Mulá Mohammad Omar.

O próprio Talibã conta a sua origem com uma história. Um comandante da região teria sequestrado duas meninas. Omar e trinta homens atacam a base dele, libertam as meninas e enforcam o comandante no cano de um tanque. <short pause> Ninguém sabe se a história é verdadeira. Mas ela mostra como o Talibã queria ser visto: como quem trazia ordem e protegia o povo.

E para muita gente cansada de guerra, funciona. Os talibãs acabam com os pedágios, desarmam milícias, e as estradas ficam seguras. Em novembro de mil novecentos e noventa e quatro, tomam Kandahar. Recebem armas, dinheiro e conselheiros do Paquistão. E milhares de alunos das madraças atravessam a fronteira para se juntar a eles.

Em vinte e sete de setembro de mil novecentos e noventa e seis, o Talibã entra em Cabul.

O último presidente comunista, Najibullah, estava escondido havia quatro anos num prédio da ONU. Os talibãs o tiram de lá, o matam e penduram o corpo num poste, no centro da cidade.

No dia seguinte, os moradores de Cabul ouvem pelo rádio as primeiras ordens do novo governo. <long pause>"""))

B.append(("capítulo 5: tom contido, quase de denúncia, mas sem gritar; a lista de proibições lida com pausas, uma por uma; "
"as escolas secretas com ternura e coragem; Zarmina com peso e respeito; 'Dois dias depois, é onze de setembro.' devagar, sombrio. "
"O fim, com a música voltando e as mulheres levantando a burca, com um fio de esperança.",
"""Capítulo cinco. <short pause> O país sem rosto. <long pause>

Os decretos chegam um atrás do outro. <short pause>

As mulheres estão proibidas de trabalhar fora de casa. As escolas para meninas são fechadas. A universidade, também. Nenhuma mulher pode sair na rua sem um parente homem, o mahram, e sem a burca, a veste azul que cobre o corpo inteiro, com uma tela de pano na frente dos olhos.

As janelas das casas, nos andares de baixo, devem ser pintadas, para que ninguém de fora veja uma mulher lá dentro. As mulheres não podem usar sapatos que façam barulho. Os homens são obrigados a deixar a barba crescer.

E não são só as mulheres. A televisão é proibida. A música é proibida. Fotografias, filmes, e até soltar pipa, a brincadeira preferida das crianças afegãs, tudo é proibido.

Quem fiscaliza é um ministério de nome comprido: o Ministério da Promoção da Virtude e da Prevenção do Vício. Os fiscais andam pela rua com chicotes e varas. Uma mulher com o tornozelo de fora pode apanhar ali mesmo, na frente de todos.

Em Cabul, havia milhares de mulheres que trabalhavam. Muitas eram viúvas de guerra, o único sustento da família. De um dia para o outro, perdem o emprego. Muitas passam a pedir esmola na rua, escondidas debaixo da burca. Os hospitais quase param, porque as mulheres só podem ser atendidas com muitas restrições.

Mesmo assim, as afegãs resistem do jeito que podem. Em casas comuns, mulheres organizam escolas secretas. As meninas chegam com os livros escondidos debaixo da roupa. Se a escola for descoberta, a professora pode ser presa.

Em novembro de mil novecentos e noventa e nove, uma mãe de sete filhos, chamada Zarmina, é executada diante de milhares de pessoas, no estádio de futebol de Cabul. Uma ativista afegã filma tudo, com uma câmera escondida debaixo da burca. As imagens correm o mundo.

O governo do Talibã é reconhecido por apenas três países: o Paquistão, a Arábia Saudita e os Emirados Árabes Unidos. Para o resto do mundo, o Afeganistão vira um país fechado. Ninguém de fora sabe direito o que acontece lá dentro.

Mas tem alguém que sabe muito bem. <short pause> Desde mil novecentos e noventa e seis, Osama bin Laden vive no Afeganistão, como hóspede do Talibã. Ali, a organização dele, a Al-Qaeda, monta campos de treinamento.

Em março de dois mil e um, o Talibã dinamita as duas estátuas gigantes de Buda esculpidas numa montanha em Bamiyan, cerca de mil e quinhentos anos antes. O mundo protesta. Não adianta.

No norte, um último comandante ainda resiste ao Talibã: Ahmad Shah Massoud, o Leão do Panjshir. Em nove de setembro de dois mil e um, dois homens se apresentam a ele como jornalistas. A câmera deles está cheia de explosivos. Massoud morre.

Dois dias depois, é onze de setembro. <long pause>

Quatro aviões sequestrados. As Torres Gêmeas, em Nova York. O Pentágono, em Washington. Quase três mil mortos. Os ataques foram planejados pela Al-Qaeda, a partir do Afeganistão.

Os Estados Unidos exigem que o Talibã entregue Bin Laden. Mulá Omar se recusa.

Em sete de outubro de dois mil e um, começam os bombardeios americanos. Junto com as milícias do norte, os americanos avançam rápido. Em treze de novembro, o Talibã abandona Cabul. Em dezembro, perde Kandahar.

Em Cabul, os homens fazem fila nas barbearias para tirar a barba. Alguém liga um rádio, e toca música pela primeira vez em cinco anos. <short pause> E algumas mulheres, ainda com medo, levantam a burca no meio da rua. <long pause>"""))

B.append(("capítulo 6: começo luminoso e esperançoso, ritmo mais leve ao listar as conquistas das mulheres; a campanha 'onde está o meu nome?' com carinho e curiosidade. "
"'Mas, de novo, é preciso contar a outra metade da foto.' sério. A corrupção e a guerra em tom grave; a frase sobre o acordo sem nenhuma linha sobre as mulheres "
"devagar, decepcionada. 'O Talibã não espera.' curto e seco.",
"""Capítulo seis. <short pause> Vinte anos. <long pause>

Começa um novo Afeganistão. Em dezembro de dois mil e um, numa conferência na Alemanha, os afegãos formam um governo provisório, liderado por Hamid Karzai. Dezenas de países mandam tropas, dinheiro e conselheiros.

E as meninas voltam para a escola. <short pause>

Em dois mil e um, quase nenhuma menina afegã estava matriculada. Quinze anos depois, eram milhões. Escolas foram reconstruídas, às vezes em tendas, às vezes debaixo de árvores. Nas universidades, o número de mulheres se multiplicou quase vinte vezes.

A constituição de dois mil e quatro reserva para as mulheres pelo menos sessenta e oito das duzentas e cinquenta cadeiras do parlamento. Mulheres viram juízas, policiais, pilotas da força aérea, jornalistas, apresentadoras de televisão. Uma seleção feminina de futebol entra em campo. Meninas formam uma orquestra. Uma equipe de meninas de Herat constrói robôs e ganha prêmios fora do país.

Em dois mil e dezessete, uma jovem de Herat, Laleh Osmany, começa uma campanha nas redes sociais com uma pergunta: onde está o meu nome? <short pause> Porque no Afeganistão, por tradição, o nome de uma mulher não é dito em público. Em muitas famílias, ela é chamada de mãe dos meus filhos, ou simplesmente de a casa. O nome dela não aparece no convite do próprio casamento, nem na lápide do túmulo. A campanha cresce. E em dois mil e vinte, o governo muda a lei, e o nome da mãe passa a aparecer na carteira de identidade dos filhos.

Mas, de novo, é preciso contar a outra metade da foto. <short pause>

Boa parte dessa mudança acontecia nas cidades. No interior, a guerra nunca acabou de verdade. O Talibã tinha perdido o governo, mas não tinha desaparecido. Os seus líderes se reorganizaram do outro lado da fronteira, no Paquistão. A partir de dois mil e seis, voltaram a crescer.

E o governo de Cabul não ajudava. Era um dos mais corruptos do mundo. Muitos senhores da guerra dos anos noventa voltaram ao poder como ministros e governadores. Bilhões de dólares de ajuda estrangeira sumiam no caminho. Bombardeios que matavam civis, em aldeias e até em festas de casamento, empurravam famílias inteiras para o lado do Talibã.

Em dois mil e onze, Bin Laden é morto por soldados americanos, no Paquistão. Em dois mil e treze, Mulá Omar morre doente, escondido, e a morte dele só é revelada dois anos depois. Mas a guerra continua.

Os Estados Unidos já tinham gasto mais de dois trilhões de dólares. Mais de dois mil e quatrocentos soldados americanos tinham morrido. E muitas dezenas de milhares de soldados e policiais afegãos, e de civis.

Em vinte e nove de fevereiro de dois mil e vinte, no Catar, os Estados Unidos e o Talibã assinam um acordo. Os americanos prometem tirar todas as tropas. O Talibã promete não deixar grupos terroristas usarem o país. O governo afegão nem participa da assinatura. <short pause> E no acordo, não há uma única linha sobre os direitos das mulheres. <long pause>

Em abril de dois mil e vinte e um, o presidente americano, Joe Biden, anuncia que todos os soldados vão sair até setembro.

O Talibã não espera. <long pause>"""))

B.append(("capítulos 7 e 8: capítulo sete com ritmo de urgência, quase de reportagem ao vivo; o aeroporto com impacto e respeito, a queda do garoto em voz baixa; "
"a promessa do porta-voz em tom neutro, quase irônico. No capítulo oito, a lista de decretos lida devagar, um por um, com pausas, a voz cada vez mais pesada; "
"a lei da voz feminina com incredulidade contida; a última frase triste.",
"""Capítulo sete. <short pause> Onze dias de agosto. <long pause>

No verão de dois mil e vinte e um, enquanto os americanos fazem as malas, o Talibã avança. Muitas cidades caem quase sem combate. Soldados afegãos, sem salário havia meses e sem apoio aéreo, se rendem ou trocam de lado. Em seis de agosto, cai a primeira capital de província. Em pouco mais de uma semana, caem quase todas.

Quinze de agosto de dois mil e vinte e um. Os talibãs chegam às portas de Cabul. O presidente Ashraf Ghani entra num helicóptero e foge do país. À noite, combatentes do Talibã posam para fotos sentados à mesa dele, no palácio presidencial.

Em Cabul, as mulheres correm para casa. Donos de salões de beleza pintam de branco os cartazes com rostos de mulheres. Estudantes queimam diplomas e documentos, com medo de serem identificadas.

E milhares de pessoas correm para o único lugar que ainda parecia uma saída: o aeroporto. <short pause>

No dia seguinte, o mundo assiste a imagens inacreditáveis. Uma multidão invade a pista. Centenas de pessoas correm ao lado de um avião de carga americano que está decolando. Algumas se agarram ao trem de pouso. E caem, já no ar. <short pause> Uma delas era um garoto de dezessete anos, Zaki Anwari, jogador da seleção juvenil de futebol do país.

Dois dias depois, o porta-voz do Talibã, Zabihullah Mujahid, dá a sua primeira entrevista coletiva. Promete perdão para quem trabalhou com os estrangeiros. E diz que as mulheres vão poder estudar e trabalhar, dentro das regras do Islã.

Em vinte e seis de agosto, um homem-bomba do Estado Islâmico se explode no meio da multidão, num dos portões do aeroporto. Morrem cerca de cento e setenta afegãos e treze soldados americanos.

Em trinta de agosto, pouco antes da meia-noite, o último avião americano decola de Cabul. <short pause> Vinte anos depois, o Talibã estava de volta ao poder. <long pause>

Capítulo oito. <short pause> Um decreto de cada vez. <long pause>

Desta vez, o Talibã não faz tudo de uma vez. Faz aos poucos.

Em setembro de dois mil e vinte e um, o Ministério dos Assuntos da Mulher é fechado. No prédio dele, volta a funcionar o velho Ministério da Promoção da Virtude e da Prevenção do Vício. No mesmo mês, o ensino médio reabre só para os meninos. Para as meninas, a resposta é: esperem.

Em dezembro, as mulheres ficam proibidas de viajar mais de setenta e dois quilômetros sem um parente homem.

Em março de dois mil e vinte e dois, chega o dia da volta às aulas, aquele do começo deste vídeo. E as escolas fecham na mesma manhã.

Em maio, o líder supremo do Talibã, Hibatullah Akhundzada, manda que as mulheres cubram o rosto em público. As apresentadoras de televisão passam a ler o jornal de máscara.

Em novembro, as mulheres são proibidas de entrar em parques, academias e banhos públicos.

Em vinte de dezembro de dois mil e vinte e dois, as universidades fecham para as mulheres. Alguns professores pedem demissão em protesto. Um deles rasga os próprios diplomas, ao vivo, na televisão. Quatro dias depois, as mulheres são proibidas de trabalhar em organizações humanitárias. Em abril do ano seguinte, também na ONU.

Em julho de dois mil e vinte e três, os salões de beleza são fechados. Cerca de sessenta mil mulheres perdem o emprego de uma vez.

Em agosto de dois mil e vinte e quatro, o Talibã publica uma lei da virtude e do vício. Ela diz que a voz de uma mulher não deve ser ouvida em público. <short pause> Que uma mulher não pode olhar para um homem que não seja da família. Que deve cobrir o corpo inteiro e o rosto ao sair de casa.

Em dezembro de dois mil e vinte e quatro, fecham os cursos de enfermagem e de parteira, as últimas portas de estudo que ainda estavam abertas. Num país onde, para muitas famílias, uma mulher só pode ser examinada por outra mulher, isso quer dizer que, no futuro, não vai haver quem cuide delas. <long pause>"""))

B.append(("fim do capítulo 8, epílogo e fechamento: a notícia desta semana em tom de jornalista cuidadoso, sem sensacionalismo; "
"o epílogo reflexivo, como quem pensa junto com o espectador; cada 'Está…' com uma pequena pausa, ganhando força; "
"'Em cada uma dessas viradas, quem pagou primeiro foram elas.' devagar, com emoção contida. "
"A volta à cena de Cabul baixa e triste; 'Ela só queria estudar para ser médica.' quase sussurrado. O convite final caloroso e simples.",
"""E os decretos não param. Desde que voltou ao poder, o Talibã já publicou mais de duzentos decretos e ordens. Mais de cem deles são sobre mulheres e meninas. Janelas que dão para lugares onde ficam mulheres devem ser tapadas. Livros escritos por mulheres foram tirados das universidades. Em vários lugares, uma mulher não pode entrar numa loja ou numa clínica sem um homem da família.

Em julho de dois mil e vinte e cinco, o Tribunal Penal Internacional emite mandados de prisão contra o líder supremo do Talibã e o chefe da justiça do país, pelo crime de perseguição contra mulheres e meninas. No mesmo mês, a Rússia se torna o primeiro país do mundo a reconhecer oficialmente o governo do Talibã.

E então chegamos a esta semana. <short pause>

Uma investigação de jornalistas afegãs e do jornal britânico The Guardian revelou que, em hospitais da província de Balkh, no norte do país, as mulheres estariam sendo registradas sem o próprio nome. No lugar do nome, só a palavra bibi, que quer dizer senhora. Há relatos de funcionários chamando pacientes de cabra e de vaca. O Talibã nega que exista essa ordem. Agências de checagem não encontraram uma proibição no país inteiro. Mas os relatos de mulheres de outras províncias continuam chegando.

Lembra da campanha onde está o meu nome? <short pause> Laleh Osmany, a jovem que começou tudo, foi uma das primeiras a alertar: num hospital onde todas as pacientes têm o mesmo nome, uma troca de remédio pode matar.

Hoje, uma menina afegã que tinha dez anos quando o Talibã voltou já tem quinze. Ela nunca pisou numa sala de aula do ensino médio. Segundo a ONU, metade das mulheres afegãs ouvidas numa pesquisa sai de casa só uma ou duas vezes por mês. <long pause>

Epílogo. <long pause>

Então, como um país chega a esse ponto? <short pause>

É fácil dizer que a culpa é da religião. Mas o Afeganistão é o único país do mundo que proíbe meninas de estudar. Em quase todos os países de maioria muçulmana, do Marrocos à Indonésia, as meninas vão à escola, e em vários deles há mais mulheres do que homens nas universidades. A Universidade de Al-Azhar, no Egito, uma das autoridades mais respeitadas do Islã sunita, disse que a proibição contraria a própria lei islâmica. A Arábia Saudita, o Catar e a Turquia condenaram o fechamento das universidades. E até um dos líderes do próprio Talibã pediu em público, em dois mil e vinte e cinco, que as escolas reabrissem. Pouco depois, ele deixou o país.

A resposta está nos últimos cem anos. <short pause>

Está nas mudanças que vieram de cima, rápido demais e às vezes à força, primeiro com um rei, depois com os comunistas, e que provocaram reações cada vez mais violentas. <short pause>

Está nas potências estrangeiras que transformaram o país em campo de batalha. Os soviéticos, que invadiram. Os americanos e os sauditas, que armaram os grupos mais radicais contra eles. O Paquistão, que ajudou a criar e protegeu o Talibã. <short pause>

Está em mais de quarenta anos de guerra quase sem parar, que destruíram as cidades, as escolas e qualquer ideia de futuro. <short pause>

Está numa geração de meninos criados em campos de refugiados, longe das famílias, aprendendo uma leitura da religião misturada com os costumes mais duros das aldeias. <short pause>

E está num acordo de paz assinado sem nenhuma linha sobre as mulheres. <long pause>

Em cada uma dessas viradas, quem pagou primeiro foram elas. <long pause>

Cabul. Vinte e três de março de dois mil e vinte e dois. <short pause>

Uma menina volta para casa com os livros apertados contra o peito. Quase cem anos antes, naquela mesma cidade, uma rainha tirou o véu na frente de todos. <short pause>

A menina só queria estudar para ser médica. <long pause>

Se você chegou até aqui, me conta nos comentários: na sua opinião, o que o mundo ainda pode fazer pelas meninas do Afeganistão?

E se você gosta de história contada assim, do começo ao fim, se inscreve no canal. O próximo vídeo já está sendo preparado."""))

blocos = {str(i + 1): {"style": BASE + "\n\nEste trecho: " + d, "text": t} for i, (d, t) in enumerate(B)}
json.dump(blocos, io.open("blocos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
txt = "\n\n".join(f"===== BLOCO {k} =====\n\nSTYLE:\n{v['style']}\n\nTEXTO:\n{v['text']}" for k, v in blocos.items())
io.open("narracao-BLOCOS.txt", "w", encoding="utf-8").write(txt)
tot = 0
for k, v in blocos.items():
    n = len(re.sub(r"<[^>]+>", "", v["text"]).split()); tot += n
    print(f"bloco {k}: {n} palavras (~{n/150:.1f} min)")
print(f"total: {tot} palavras (~{tot/150:.0f} min)")
