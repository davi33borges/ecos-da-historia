import json, io
BASE = ("Narrador brasileiro de documentário histórico, português do Brasil, sotaque neutro, sem sotaque de Portugal (fale 'di', 'tchi' e 'dji' como no Brasil). "
"Voz masculina grave, encorpada e envolvente, próxima do microfone, como quem conta uma história para uma pessoa só. Ritmo firme e envolvente de Short (cerca de 155 palavras por minuto), "
"sem pausas longas, dicção clara, nunca robótico e nunca com cara de anúncio. Respeite as reticências como pausas curtas de suspense. "
"Leia SOMENTE o texto fornecido, palavra por palavra, sem pular, repetir ou acrescentar nenhuma frase, saudação ou despedida. Datas e números por extenso. ")
D = {
"1": {"style": BASE + "Nomes estrangeiros: Calais (ca-LÉ), Fortitude (FÓR-ti-tud), Normandia (nor-man-DÍ-a), George Patton (DJÓRDJ PÉ-ton), Juan Pujol (rruán pu-JÓL), Garbo (GÁR-bo). "
 "Este Short: tom de quem conta um truque genial, curiosidade crescente; primeira frase forte para prender; 'era uma mentira' com suspense; final com um sorriso na voz.",
 "text": """Em mil novecentos e quarenta e quatro, os aliados preparavam a maior invasão da história. E a arma mais importante dela… era uma mentira.

Hitler sabia que o ataque vinha. Só não sabia onde. O caminho mais curto entre a Inglaterra e a França era Calais, e era ali que ele esperava a invasão. Os aliados decidiram fazer ele continuar acreditando nisso.

Nasce a Operação Fortitude. No sudeste da Inglaterra, bem em frente a Calais, eles montam um exército inteiro que não existe. Tanques de borracha, inflados como bexigas. Caminhões e barcos de madeira e lona. Acampamentos vazios. Visto do alto, pelos aviões alemães, parecia uma força gigantesca pronta para atravessar o mar.

Para comandar esse exército de mentira, escolhem um general de verdade: George Patton, o americano que os alemães mais temiam.

O rádio também mentia. Operadores passavam o dia trocando mensagens falsas, entre unidades que não existiam.

E havia o espião. Juan Pujol, codinome Garbo. Os alemães achavam que ele trabalhava para eles. Na verdade, ele trabalhava para os ingleses, e tinha inventado uma rede inteira de informantes que nunca existiram.

Seis de junho. Os aliados desembarcam na Normandia. E Garbo avisa Berlim: isso é só uma distração. O ataque principal ainda vai ser em Calais.

Hitler acredita. Por semanas, segura um exército inteiro parado em Calais, esperando uma invasão que nunca chegou.

E Garbo? Ganhou uma medalha da Alemanha… e outra da Inglaterra."""},
"2": {"style": BASE + "Nomes estrangeiros: Southampton (sau-TRÂMP-ton), David Blair (DÊI-vid BLÉR), Frederick Fleet (FRÉ-de-rik FLÍT), Titanic (ti-TÂ-nic). "
 "Este Short: começa intrigante, quase em segredo ('Esta pequena chave…'); a cena do iceberg tensa e acelerando; 'Não dá tempo.' seco; a resposta de Fleet com peso; última frase leve, de curiosidade.",
 "text": """Esta pequena chave pode ter custado o Titanic.

Southampton, Inglaterra. Abril de mil novecentos e doze. Faltam poucos dias para a viagem inaugural do maior navio do mundo. E, de última hora, a companhia muda os oficiais. Um deles, o segundo oficial David Blair, é tirado do navio.

Ele desce a rampa e vai embora. E leva no bolso, sem perceber, uma chave. A chave do armário onde ficavam os binóculos dos vigias.

O Titanic parte. E lá no alto do mastro, no cesto da gávea, os vigias passam a viagem inteira olhando o mar a olho nu.

Catorze de abril. Quase meia-noite. Noite sem lua, mar liso como um espelho. Sem ondas batendo no gelo, um iceberg é quase invisível no escuro.

O vigia Frederick Fleet enxerga uma mancha preta à frente. Toca o sino três vezes e liga para a ponte: iceberg, bem em frente!

O navio começa a virar. Mas sobram só uns trinta e sete segundos. Não dá tempo. O gelo raspa no casco e abre frestas embaixo da água. Menos de três horas depois, o Titanic está no fundo do Atlântico. Mais de mil e quinhentas pessoas morrem.

Fleet sobreviveu. No inquérito, perguntaram se, com binóculos, ele teria visto o iceberg antes. Ele respondeu que sim. A tempo de sair do caminho.

Os historiadores discutem até hoje se isso é verdade.

Mas a chave existe. Em dois mil e sete, ela foi leiloada por noventa mil libras."""},
}
io.open("blocos.json","w",encoding="utf-8").write(json.dumps(D,ensure_ascii=False,indent=1))
for k,v in D.items(): print(k, len(v["text"].split()), "palavras")
