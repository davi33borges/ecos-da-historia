"""Roteiros dos 6 Shorts da série História do Brasil -> shortsbr/blocos.json (1 bloco por Short).
Uso: python -X utf8 shortsbr/gerar-blocos.py"""
import io, json

BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal "
        "(fale 'di', 'tchi' e 'dji' como no Brasil, vogais finais fechadas). Voz masculina grave, encorpada e envolvente, "
        "próxima do microfone, como quem conta uma história para uma pessoa só. Ritmo firme de vídeo curto (cerca de 160 palavras por minuto), "
        "dicção clara, nunca robótico e nunca com cara de anúncio. Respeite as reticências como pausas de suspense e as marcas "
        "<short pause> e <long pause>. Leia SOMENTE o texto fornecido, palavra por palavra, do começo ao fim, sem pular, repetir "
        "ou acrescentar nenhuma frase, saudação ou despedida. Datas e números por extenso, falados com calma. ")

S = {}
S["1"] = dict(nome="luzia", titulo="Luzia sobreviveu a 11 mil anos e a um incêndio",
  nomes="Nomes: Museu Nacional, Lapa Vermelha, Minas Gerais, Luzia (lu-ZI-a), Cabral.",
  tom="Este trecho: começa urgente com o incêndio; a gaveta e o crânio com mistério; a idade de Luzia com espanto; a busca nos escombros com tensão; 'Encontraram Luzia' com alívio; o final com emoção contida.",
  text="""Dois de setembro de dois mil e dezoito. Rio de Janeiro. <short pause> O Museu Nacional, o mais antigo do Brasil, pega fogo. Em poucas horas, as chamas engolem duzentos anos de história. <short pause>

Lá dentro havia cerca de vinte milhões de peças. Múmias, fósseis, meteoritos... e, guardado com cuidado, o crânio de uma mulher. <long pause>

Ela foi encontrada em mil novecentos e setenta e cinco, numa caverna de Minas Gerais chamada Lapa Vermelha. Tinha uns vinte anos quando morreu. Os cientistas deram a ela um nome: Luzia. <short pause>

E Luzia viveu há cerca de onze mil anos. É um dos esqueletos humanos mais antigos já encontrados nas Américas. <short pause> Muito antes de Cabral, já havia gente vivendo aqui. <long pause>

Quando o fogo apaga, sobra só a casca do prédio. Por semanas, ninguém sabe se Luzia virou cinza. <short pause>

Os pesquisadores entram nos escombros e procuram pedaço por pedaço, com pincel, como numa escavação. <short pause> Até que, em outubro, vem a notícia. <long pause>

Encontraram Luzia. <short pause>

O crânio estava quebrado, mas cerca de oitenta por cento dos fragmentos foram recuperados. <short pause> A mulher que atravessou onze mil anos... sobreviveu também ao fogo. <short pause> E virou o símbolo de um país que quase perdeu a própria memória.""")

S["2"] = dict(nome="ipiranga", titulo="Dom Pedro declarou a Independência montado numa mula",
  nomes="Nomes: Dom Pedro, Santos, Ipiranga (i-pi-RAN-ga), Leopoldina, José Bonifácio, Pedro Américo.",
  tom="Este trecho: começa desmontando o quadro com um sorriso na voz; a dor de barriga e a mula com leve ironia; as cartas com tensão; 'Independência ou morte!' com força; o final reflexivo.",
  text="""O quadro mais famoso da Independência mostra um príncipe num cavalo, de espada para o alto, cercado de soldados de uniforme de gala. <short pause> Só que quase nada ali aconteceu desse jeito. <long pause>

Sete de setembro de mil oitocentos e vinte e dois. Dom Pedro está voltando de Santos para São Paulo. <short pause> Segundo uma testemunha, ele passa o dia com dor de barriga, parando várias vezes no caminho. <short pause> E não está num cavalo de raça. Para subir a serra, viaja numa mula. <long pause>

Perto de um riacho chamado Ipiranga, chegam dois mensageiros com cartas. <short pause> Lisboa quer tirar os poderes dele e mandá-lo de volta para Portugal. A esposa, Leopoldina, e o ministro José Bonifácio pedem que ele rompa de vez. <short pause>

Dom Pedro lê as cartas. Arranca do chapéu o laço com as cores de Portugal. E declara o Brasil separado. <short pause> As testemunhas não concordam nem nas palavras exatas. A frase que ficou foi: Independência ou morte! <long pause>

E o quadro? <short pause> Foi pintado por Pedro Américo sessenta e seis anos depois, em mil oitocentos e oitenta e oito. <short pause> O pintor não estava lá. E trocou a mula por um cavalo de propósito, porque um herói precisava de um cavalo. <short pause>

No fim, a imagem que o Brasil guardou da própria Independência... foi inventada décadas depois.""")

S["3"] = dict(nome="pedro2", titulo="O menino que virou imperador aos 14 anos",
  nomes="Nomes: Dom Pedro primeiro, Pedro de Alcântara, Cabanagem, Sabinada, Balaiada, Farroupilha, Dom Pedro segundo.",
  tom="Este trecho: começa com a partida do pai, triste; a solidão do menino com ternura; as revoltas com urgência; 'Quero já!' com um sorriso; a coroação com grandeza; o final com peso.",
  text="""Sete de abril de mil oitocentos e trinta e um. Rio de Janeiro. <short pause> Dom Pedro primeiro, o homem da Independência, abdica do trono e volta para a Europa. <short pause> E deixa para trás o herdeiro: um menino de cinco anos. <long pause>

Pedro de Alcântara. A mãe já tinha morrido. Agora o pai vai embora. <short pause> Ele cresce no palácio cercado de professores, estudando do amanhecer até a noite. <short pause>

Pela Constituição, só poderia governar aos dezoito anos. Até lá, o Brasil fica nas mãos de regentes. <long pause> E esses anos são um caos. <short pause> Revoltas explodem pelo país: a Cabanagem no Pará, a Sabinada na Bahia, a Balaiada no Maranhão, a Farroupilha no Sul. <short pause> Muita gente teme que o Brasil se parta em pedaços. <long pause>

Então, em mil oitocentos e quarenta, políticos liberais têm uma ideia: e se o menino assumisse antes da hora? <short pause> Perguntam a ele se quer governar. <short pause> E segundo a tradição, ele responde: Quero já! <long pause>

Vinte e três de julho de mil oitocentos e quarenta. O Parlamento declara a maioridade de Pedro. Ele tem catorze anos. <short pause> Um ano depois, é coroado Dom Pedro segundo, imperador do Brasil. <short pause>

O menino que ficou sozinho aos cinco anos governou o país por quase meio século. <short pause> Até ser derrubado, já velho, em mil oitocentos e oitenta e nove.""")

S["4"] = dict(nome="republica", titulo="A República foi proclamada por um monarquista",
  nomes="Nomes: Deodoro da Fonseca (de-o-DO-ro), Visconde de Ouro Preto, Gaspar Silveira Martins, Petrópolis.",
  tom="Este trecho: a abertura com ironia ('era monarquista'); a doença e o boato com suspense; a cavalgada de madrugada com energia; a rivalidade por uma mulher com um sorriso; o exílio com tristeza; 'bestializado' com peso.",
  text="""Quinze de novembro de mil oitocentos e oitenta e nove. A República do Brasil foi proclamada por um homem que... era monarquista. <long pause>

Oficiais republicanos preparam um golpe contra o império. Mas precisam de alguém com prestígio para liderar as tropas. <short pause> E escolhem o militar mais respeitado do país: o marechal Deodoro da Fonseca. <short pause> O problema? Deodoro era amigo do imperador. <long pause>

Ele tem sessenta e dois anos e está de cama, doente, com falta de ar. <short pause> Então os conspiradores espalham um boato: o governo ia mandar prender Deodoro. <long pause>

Na madrugada, ele se levanta, monta num cavalo e vai até o quartel-general, no centro do Rio. <short pause> Lá, derruba o chefe do governo, o Visconde de Ouro Preto. <short pause> Mas, segundo vários relatos, ainda não fala em república. Quer só trocar o ministério. <long pause>

Aí chega outro boato: o imperador ia chamar para o governo Gaspar Silveira Martins. <short pause> Um inimigo pessoal de Deodoro. Os dois, contam, tinham disputado o amor da mesma mulher. <short pause> E Deodoro decide: é o fim da monarquia. <long pause>

Dois dias depois, o imperador e a família embarcam de madrugada para o exílio, na Europa. <short pause> O Brasil virou república por causa de dois boatos e de uma rivalidade antiga. <short pause> E o povo? <short pause> Um jornalista escreveu que o povo assistiu a tudo bestializado.""")

S["5"] = dict(nome="riocentro", titulo="A bomba que explodiu no colo de quem ia usá-la",
  nomes="Nomes: Riocentro (rio-CEN-tro), Puma, Guilherme do Rosário, Wilson Machado, Golbery.",
  tom="Este trecho: o show com alegria; o carro no escuro com suspense crescente; a explosão seca, depois silêncio; a segunda bomba com tensão; o inquérito com ironia amarga; o final firme.",
  text="""Trinta de abril de mil novecentos e oitenta e um. Rio de Janeiro. <short pause> No Riocentro, um show pelo Dia do Trabalhador reúne cerca de vinte mil pessoas. Muitos jovens. Artistas contrários à ditadura. <long pause>

No estacionamento, um carro está parado no escuro. Um Puma. <short pause> Dentro dele, dois militares do Exército, à paisana: um sargento e um capitão. <short pause> Pouco depois das nove da noite... <long pause>

uma bomba explode dentro do carro. No colo do sargento. <short pause> O sargento Guilherme do Rosário morre na hora. O capitão Wilson Machado sai do carro gravemente ferido. <long pause>

Outra bomba explode perto da casa de força que levava energia ao pavilhão. Se a luz tivesse apagado no meio do show, com milhares de pessoas no escuro... <short pause> poderia ter sido uma tragédia. <short pause>

Segundo as investigações feitas anos depois, o plano era culpar grupos de esquerda e frear a abertura política. <long pause> Mas a bomba explodiu antes. Nas mãos de quem ia usá-la. <short pause>

Mesmo assim, o inquérito militar daquele ano concluiu que os dois eram vítimas de um atentado. <short pause> Só muito depois novas investigações apontaram o contrário: a bomba era deles. <short pause> Ninguém foi condenado. <short pause>

Meses depois, o general Golbery, um dos homens mais poderosos do governo, pediu demissão. <short pause> E o regime nunca mais conseguiu esconder de onde vinham as bombas.""")

S["6"] = dict(nome="diretas", titulo="As Diretas Já perderam por 22 votos",
  nomes="Nomes: Emenda Dante de Oliveira, Candelária, Anhangabaú (a-nhan-ga-ba-Ú), Diretas Já.",
  tom="Este trecho: a abertura solene; as multidões com empolgação crescente; 'Diretas Já!' como grito de rua; as tropas e a censura com tensão; os números da votação lentos, um a um; 'cento e treze não apareceram' com indignação contida; o final com esperança.",
  text="""Vinte e cinco de abril de mil novecentos e oitenta e quatro. Brasília. <short pause> Depois de vinte anos de ditadura, o Congresso vai decidir se o povo pode voltar a escolher o presidente. <long pause>

A proposta se chama Emenda Dante de Oliveira. E nos meses antes, o país inteiro foi às ruas por ela. <short pause> Na Candelária, no Rio, cerca de um milhão de pessoas. No Anhangabaú, em São Paulo, mais de um milhão. Todo mundo de amarelo. <short pause> Diretas Já! <long pause>

Mas a emenda precisa de dois terços da Câmara: trezentos e vinte votos. <short pause> No dia, o governo decreta medidas de emergência em Brasília. Tropas nas ruas. Rádios e TVs proibidas de transmitir ao vivo. <long pause>

A votação vara a noite. O resultado sai de madrugada. <short pause> Duzentos e noventa e oito votos a favor. <short pause> Sessenta e cinco contra. <short pause> Faltaram vinte e dois. <long pause>

E o detalhe que mais dói: cento e treze deputados simplesmente não apareceram. <short pause> Não votaram nem sim, nem não. <short pause>

A emenda caiu. O presidente seguinte foi escolhido de novo de forma indireta, sem o voto do povo. <short pause> Mas aquela multidão amarela já tinha mudado o país. <short pause> A ditadura acabou no ano seguinte. <short pause> E o voto direto para presidente voltou na Constituição de mil novecentos e oitenta e oito.""")

out = {}
for k, v in S.items():
    out[k] = {"style": BASE + v["nomes"] + " \n\n" + v["tom"], "text": v["text"], "nome": v["nome"], "titulo": v["titulo"]}
io.open("shortsbr/blocos.json", "w", encoding="utf-8").write(json.dumps(out, ensure_ascii=False, indent=1))
for k, v in out.items():
    import re
    n = len(re.sub(r"<[^>]+>", " ", v["text"]).split())
    print(k, v["nome"], n, "palavras", f"~{n/160*60:.0f}s")
