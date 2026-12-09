"""Gera os blocos de narração do AI Studio a partir de roteiro.md: texto com marcas de pausa e Style por bloco."""
import json, re, io

ROT = io.open("roteiro.md", encoding="utf-8").read()
corpo = ROT.split("## Texto para narrar")[1].split("## Na tela")[0]

BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal "
        "(fale 'di', 'tchi' e 'dji' como no Brasil, vogais finais fechadas: 'dez di abril', 'novicentos'). "
        "Voz masculina grave, encorpada e envolvente, próxima do microfone, como quem conta uma história para uma pessoa só. "
        "Ritmo pausado (cerca de 150 palavras por minuto), dicção clara, nunca robótico e nunca com cara de anúncio. "
        "Respeite as reticências como pausas de suspense e as marcas <short pause> e <long pause>. "
        "Leia SOMENTE o texto fornecido, palavra por palavra, sem acrescentar nenhuma frase, saudação ou despedida. "
        "Datas e números por extenso, falados com calma. Siglas: URSS (u-érre-ésse-ésse), KGB (cá-gê-bê), ONU (Ô-nu). "
        "Nomes estrangeiros: Mikhail Gorbachev (mi-ka-ÍL gor-ba-TCHÓF), Boris Yeltsin (BÓ-ris IÉL-tsin), Leonid Brejnev (le-o-NÍD BRÉJ-nef), "
        "Iuri Andropov (Í-u-ri an-DRÓ-pof), Konstantin Chernenko (kons-tan-TÍN tcher-NÉN-ko), Lênin (LÊ-nin), Josef Stalin (JÓ-zef ISTÁ-lin), "
        "Nikita Khrushchev (ni-KÍ-ta khrus-TCHÓF), Holodomor (ro-lo-do-MÓR), Alexander Dubček (a-le-KSAN-der DÚB-tchek), Sputnik (ISPÚT-nik), "
        "Iuri Gagarin (Í-u-ri ga-GÁ-rin), Politburo (po-lit-BÚ-ro), Margaret Thatcher (MÁR-ga-ret TÉ-tcher), Gosplan (gos-PLÁN), "
        "perestroika (pe-res-TRÓI-ka), glasnost (GLÁS-nost), Chernobyl (tcher-NÓ-bil), Pripyat (PRÍ-piat), Mathias Rust (ma-TÍ-as RÚST), "
        "Reykjavik (RÊI-quia-vik), Ronald Reagan (RÔ-nald RÊI-gan), Solidariedade, Günter Schabowski (GÚN-ter xa-BÓF-ski), "
        "Leipzig (LÁIP-tsig), Bornholmer (BÓRN-rol-mer), Harald Jäger (RÁ-ralt IÉ-guer), Sinatra (si-NÁ-tra), My Way (MÁI UÊI), "
        "Václav Havel (VÁ-tslaf RÁ-vel), Nicolae Ceaușescu (ni-co-LÁ-e tchau-CHÉS-cu), Timișoara (ti-mi-CHUÁ-ra), "
        "László Tőkés (LÁS-lô TÊ-kêch), Securitate (se-cu-ri-TÁ-te), Nagorno-Karabakh (na-GÓR-no ka-ra-BÁKH), Tbilisi (tbi-LÍ-si), "
        "Vilnius (VÍL-nius), Eduard Shevardnadze (e-du-ÁRD che-var-NÁD-ze), Foros (FÓ-ros), Guennadi Ianaiev (gue-NÁ-di ia-NÁ-ief), "
        "Tchaikovsky (tchai-KÓF-ski), Dmitri Komar (DMÍ-tri KÔ-mar), Vladimir Usov (vla-DÍ-mir Ú-sof), Ilia Kritchevski (I-lia kri-TCHÉF-ski), "
        "Félix Dzerjinski (FÉ-liks dzer-JÍN-ski), Leonid Kravchuk (le-o-NÍD krav-TCHÚK), Stanislau Shushkevich (is-ta-nis-LÁU chuch-KIÉ-vitch), "
        "George Bush (DJÓRDJ BÚCH), Alma-Ata (ÁL-ma a-TÁ), Vladimir Putin (vla-DÍ-mir PÚ-tin).")

# Como cada capítulo deve soar (vai no fim do Style de cada bloco do capítulo).
TOM = {
    "Abertura": "abertura de documentário, como cena de cinema: começa baixo, solene e contido, como quem descreve uma cerimônia triste; 'E ele está ali para avisar que vai embora.' com peso; a descida da bandeira devagar; 'E mesmo assim, o maior país do mundo simplesmente deixou de existir.' quase em voz baixa, impressionado. 'Esta é a história da queda da União Soviética.' firme. Depois, tom curioso de quem propõe um mistério ao espectador, e a pergunta final com peso.",
    "Capítulo um": "panorama histórico em ritmo mais ágil, como quem folheia um século: tom firme e envolvente; nas partes sobre a fome e o Grande Terror, mais grave, mais lento e respeitoso, sem dramatizar; nos feitos espaciais, um leve tom de admiração; a última frase do capítulo ('Ou pelo menos, era o que parecia.') baixa e com um toque de mistério.",
    "Capítulo dois": "tom levemente irônico e seco na sequência dos três líderes que morrem um atrás do outro ('De novo.' curto e seco); quando Gorbachev entra, a voz se abre, mais viva e esperançosa; a última frase com um tom de alerta.",
    "Capítulo três": "tom explicativo e próximo, como um bom professor contando um caso curioso; o exemplo dos pregos com um leve sorriso na voz; o ditado soviético com ironia; as partes do Afeganistão e do petróleo mais sérias; 'E dá muito errado.' com ênfase; termina em suspense ('acontece algo que vai mudar a cabeça do próprio Gorbachev').",
    "Capítulo quatro": "tom tenso e sombrio, como relato de catástrofe: frases curtas, pausadas; a explosão dita com gravidade, sem gritar; 'Eles nunca mais voltaram.' baixo e lento; a parte da Suécia com espanto contido; termina com firmeza ao apresentar a palavra glasnost.",
    "Capítulo cinco": "tom mais leve e animado no começo (a liberdade chegando); grave ao falar dos crimes de Stalin; a história do avião de Mathias Rust com humor discreto, quase incrédulo; a frase de Reagan dita como citação, com força mas sem imitar sotaque; termina baixo e carregado de significado: 'Os tanques não vêm mais.'",
    "Capítulo seis": "tom de crescendo, como uma onda que ganha força; 'Moscou não manda tanques.' repetida sempre do mesmo jeito, seca e marcante; a noite de nove de novembro narrada como suspense de cinema, devagar; 'pelo que eu sei, imediatamente. Sem demora.' como citação hesitante; a abertura do muro com emoção contida; a Romênia mais sombria e séria; a frase final do capítulo com peso.",
    "Capítulo sete": "tom sério e tenso de crise política; Yeltsin apresentado com energia; a parte das prateleiras vazias com cansaço na voz; a morte em Vilnius com gravidade e respeito; os números do referendo claros e pausados; 'Ela nunca acontece.' baixo, como gancho de suspense.",
    "Capítulo oito": "thriller político: tom tenso, ritmo de suspense, frases curtas; 'Ele está preso.' seco; o balé na TV com estranheza; 'As mãos de Ianaiev tremem.' devagar, quase sussurrado; Yeltsin no tanque com energia e coragem; os nomes dos três jovens lidos com respeito, devagar; 'Em três dias, eles acabaram com ela.' com peso.",
    "Capítulo nove": "tom de despedida, solene e melancólico; a cena da cabana na floresta como uma conspiração tranquila; 'Gorbachev é um presidente sem país.' com peso; o discurso final de Gorbachev com respeito; 'No alto do Kremlin, a bandeira vermelha desce.' lento e baixo; a última frase do capítulo como um epitáfio.",
    "Epílogo": "tom reflexivo e maduro, de fechamento de documentário; a lista dos quinze países em ritmo regular, sem pressa; a parte dos anos noventa mais grave; a resposta à pergunta 'o que matou a União Soviética?' em crescendo, cada causa com uma pequena pausa; 'E a casa veio abaixo.' baixo e definitivo; a volta à bandeira como a abertura, solene.",
    "Antes de você ir": "tom caloroso, direto e simpático, como quem conversa com o espectador, sem cara de anúncio.",
}

# Marcas de pausa e de interpretação, presas a trechos exatos do texto.
MARCAS = [
    ("E ele está ali para avisar que vai embora.", "<short pause> E ele está ali para avisar que vai embora. <short pause>"),
    ("Nenhum tiro foi disparado naquela noite.", "Nenhum tiro foi disparado naquela noite. <short pause>"),
    ("simplesmente deixou de existir.", "simplesmente deixou de existir. <long pause>"),
    ("Esta é a história da queda da União Soviética.", "Esta é a história da queda da União Soviética. <long pause>"),
    ("Em menos de sete anos, tudo isso desmoronou.", "<short pause> Em menos de sete anos, tudo isso desmoronou."),
    ("o que matou a União Soviética?\n", "o que matou a União Soviética? <long pause>\n"),
    ("E a promessa vira medo.", "<short pause> E a promessa vira medo."),
    ("A morte pela fome.", "<short pause> A morte pela fome. <short pause>"),
    ("E quando a guerra acaba, ele não volta para casa.", "<short pause> E quando a guerra acaba, ele não volta para casa."),
    ("A primavera acaba em uma noite.", "<short pause> A primavera acaba em uma noite."),
    ("Ou pelo menos, era o que parecia.", "<short pause> Ou pelo menos... era o que parecia. <long pause>"),
    ("caixão. De novo.", "caixão. <short pause> De novo. <short pause>"),
    ("Mikhail Gorbachev. Cinquenta e quatro anos.", "<short pause> Mikhail Gorbachev. Cinquenta e quatro anos."),
    ("Ele quer salvá-la.", "<short pause> Ele quer salvá-la."),
    ("muito mais quebrada do que parecia.", "muito mais quebrada do que parecia. <long pause>"),
    ("Na prática, o plano erra o tempo todo.", "<short pause> Na prática, o plano erra o tempo todo."),
    ("A meta é cumprida. O problema continua.", "A meta é cumprida. <short pause> O problema continua."),
    ("E dá muito errado.", "<short pause> E dá muito errado. <short pause>"),
    ("o açúcar.", "<short pause> o açúcar."),
    ("O caixa do país começa a secar.", "<short pause> O caixa do país começa a secar. <short pause>"),
    ("o reator número quatro explode.", "<short pause> o reator número quatro explode. <short pause>"),
    ("Eles nunca mais voltaram.", "<short pause> Eles nunca mais voltaram. <short pause>"),
    ("a primeira reação é o silêncio.", "a primeira reação é o silêncio. <short pause>"),
    ("Em russo, transparência.", "Em russo, transparência. <long pause>"),
    ("E o povo fala.", "<short pause> E o povo fala."),
    ("Muitas passam a não querer comunismo nenhum.", "Muitas passam a não querer comunismo nenhum. <short pause>"),
    ("Senhor Gorbachev, derrube este muro.", "<short pause> Senhor Gorbachev, derrube este muro! <short pause>"),
    ("Os tanques não vêm mais.", "<short pause> Os tanques não vêm mais. <long pause>"),
    ("Moscou não manda tanques.", "<short pause> Moscou não manda tanques."),
    ("E então chega a noite de nove de novembro.", "<long pause> E então chega a noite de nove de novembro."),
    ("Schabowski olha para as folhas. Procura. E responde: pelo que eu sei, imediatamente. Sem demora.",
     "Schabowski olha para as folhas... Procura... E responde: <short pause> pelo que eu sei, imediatamente. Sem demora. <short pause>"),
    ("Ele tem duas escolhas: atirar ou abrir.", "Ele tem duas escolhas: <short pause> atirar ou abrir. <short pause>"),
    ("Por um erro numa entrevista coletiva.", "<short pause> Por um erro numa entrevista coletiva. <long pause>"),
    ("A transmissão é cortada.", "<short pause> A transmissão é cortada. <short pause>"),
    ("Em doze meses, nenhum deles era mais.", "<short pause> Em doze meses, nenhum deles era mais. <long pause>"),
    ("uma ditadura está chegando.", "<short pause> uma ditadura está chegando. <short pause>"),
    ("A maioria dos soviéticos queria continuar junta.", "<short pause> A maioria dos soviéticos queria continuar junta. <short pause>"),
    ("E Yeltsin, da Rússia, que foi.", "<short pause> E Yeltsin, da Rússia, que foi."),
    ("Ela nunca acontece.", "<short pause> Ela nunca acontece. <long pause>"),
    ("Ele está preso.", "<short pause> Ele está preso. <short pause>"),
    ("Tanques entram em Moscou.", "<short pause> Tanques entram em Moscou. <short pause>"),
    ("As mãos de Ianaiev tremem.", "<short pause> <whispers> As mãos de Ianaiev tremem. </whispers> <short pause>"),
    ("Dmitri Komar, Vladimir Usov e Ilia Kritchevski.", "<short pause> Dmitri Komar... Vladimir Usov... e Ilia Kritchevski. <short pause>"),
    ("Em três dias, eles acabaram com ela.", "<short pause> Em três dias, eles acabaram com ela. <short pause>"),
    ("Mas o poder agora é de Yeltsin.", "<short pause> Mas o poder agora é de Yeltsin."),
    ("Nem para os russos.", "<short pause> Nem para os russos. <short pause>"),
    ("Gorbachev é um presidente sem país.", "<short pause> Gorbachev é um presidente sem país. <long pause>"),
    ("No alto do Kremlin, a bandeira vermelha desce.\n", "<short pause> No alto do Kremlin, a bandeira vermelha desce. <long pause>\n"),
    ("Sem guerra. Sem invasão. Quase sem tiros.", "Sem guerra. <short pause> Sem invasão. <short pause> Quase sem tiros. <long pause>"),
    ("No lugar de um país, surgem quinze.", "No lugar de um país, surgem quinze. <short pause>"),
    ("Quis consertá-la.", "<short pause> Quis consertá-la. <long pause>"),
    ("Não foi uma guerra. Não foi uma bomba. Não foi um único homem.", "<short pause> Não foi uma guerra. Não foi uma bomba. Não foi um único homem. <short pause>"),
    ("Gorbachev abriu a porta achando que ia arejar a casa.", "<short pause> Gorbachev abriu a porta achando que ia arejar a casa."),
    ("E a casa veio abaixo.", "<short pause> E a casa veio abaixo. <long pause>"),
    ("pela última vez.\n\n### Antes", "pela última vez. <long pause>\n\n### Antes"),
]
for a, b in MARCAS:
    n = corpo.count(a)
    if n == 0:
        raise SystemExit(f"marca não encontrada: {a!r}")
    corpo = corpo.replace(a, b)

# Capítulos -> parágrafos. O título do capítulo é falado ("Capítulo um. O império vermelho.").
caps = re.split(r"^### ", corpo, flags=re.M)[1:]
LIMITE = 2600  # caracteres por bloco (sem as marcas), para a voz não improvisar
blocos = []
for c in caps:
    titulo, _, texto = c.partition("\n")
    chave = next(k for k in TOM if titulo.startswith(k))
    pars = [p.strip() for p in texto.strip().split("\n") if p.strip()]
    if titulo.startswith("Capítulo") or titulo.startswith("Epílogo"):
        pars.insert(0, f"{titulo}. <long pause>")
    limpo = lambda x: len(re.sub(r"<[^>]+>", "", x))
    total = sum(limpo(p) for p in pars)
    alvo = total / max(1, -(-total // LIMITE))  # divide o capítulo em partes de tamanho parecido
    atual = []
    for p in pars:
        tam = sum(limpo(x) for x in atual)
        if atual and tam + limpo(p) / 2 > alvo:
            blocos.append((chave, atual)); atual = []
        atual.append(p)
    if atual:
        # epílogo e "antes de você ir" curtos andam juntos
        if chave == "Antes de você ir" and blocos and blocos[-1][0] == "Epílogo":
            blocos[-1] = ("Epílogo", blocos[-1][1] + atual)
        else:
            blocos.append((chave, atual))

# Junta blocos pequenos demais (menos de 900 caracteres) ao anterior do mesmo capítulo.
fim = []
for ch, ps in blocos:
    if fim and fim[-1][0] == ch and sum(len(p) for p in ps) < 900:
        fim[-1] = (ch, fim[-1][1] + ps)
    else:
        fim.append((ch, ps))

saida = {}
txt = ["VÍDEO: A queda da União Soviética: a história completa (%d blocos, cerca de 30 min)\n" % len(fim),
       "COMO GERAR",
       "1. Abra aistudio.google.com/generate-speech (sem chave de API = grátis). Speaker: CHARON.",
       "2. Para cada bloco: apague o campo \"Style\" e cole o STYLE inteiro do bloco (entre as linhas -----).",
       "3. Cole o TEXTO do bloco (entre as linhas =====), gere, OUÇA ATÉ O FIM e baixe.",
       "4. Se a voz acrescentar qualquer frase que não está no texto, ou ler uma marca em voz alta, gere o bloco de novo.",
       "5. Baixe na ordem (bloco 1, 2, 3...). Eles vão para a pasta Downloads; eu junto tudo.\n"]
for i, (ch, ps) in enumerate(fim, 1):
    style = BASE + "\n\nEste trecho: " + TOM[ch]
    texto = "\n\n".join(ps).replace("Chernobyl", "Chernobyu")  # grafia para a voz pronunciar certo (só na narração)
    saida[str(i)] = {"style": style, "text": texto}
    palavras = len(re.sub(r"<[^>]+>", "", texto).split())
    txt += [f"\n----- STYLE DO BLOCO {i} (copie daqui) -----", style, "----- fim do style -----\n",
            f"TEXTO DO BLOCO {i} (copie daqui, cerca de {palavras} palavras):", f"===== BLOCO {i} =====", texto, f"===== FIM DO BLOCO {i} =====\n"]
io.open("blocos.json", "w", encoding="utf-8").write(json.dumps(saida, ensure_ascii=False, indent=1))
io.open("narracao-BLOCOS.txt", "w", encoding="utf-8").write("\n".join(txt))
for k, v in saida.items():
    print(k, len(v["text"]), v["text"][:60].replace("\n", " "))
