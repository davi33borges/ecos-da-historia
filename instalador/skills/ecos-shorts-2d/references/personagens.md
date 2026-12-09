# Personagens em marionete de recorte (SVG)

Modelo aprovado: `assets/exemplo-cabral/Cabral.tsx`. Para um personagem novo, **copie esse arquivo e troque roupa, cabelo e acessórios**. Mantenha as proporções e a lógica de pose, para todos os personagens do canal parecerem da mesma "família".

## Proporções (busto, escala 1, quadro com 1080 de largura)
- **Origem (0,0):** base do pescoço. O corpo vai até y ≈ +560, e a cabeça fica centrada em y ≈ −150.
- **Rosto:** elipse de 142×170. A cabeça é grande em relação ao corpo, com cerca de 1/3 da altura do busto.
- **Olhos:** elipses brancas pequenas (17×20) com pupila escura e um ponto de brilho. Ficam afastados (x = ±56).
- **Nariz:** uma linha em L na cor da sombra da pele. **Boca:** uma curva fina, que vira sorriso pela prop `sorriso`.
- **Bochechas:** elipses rosadas a 50% de opacidade. Elas são a "assinatura" do estilo.
- **Cabelo, barba e chapéu:** blocos sólidos com uma única sombra de um tom mais escuro. **Sem contorno preto.**
- **Roupa:** formas grandes, com 1 ou 2 detalhes de época (gola, corrente, botões, cruz, crachá). Personagens também podem segurar um objeto que os identifica (livro, pergaminho, carta, mapa).

## Paleta de pele e cabelo usada
- Pele: `#f1c7a0`, sombra `#dfa985`, bochecha `#e8937c`.
- Barba castanha: `#5a3823`, sombra `#43281a`. Preto da roupa: `#1d1b22` e `#2b2832`. Ouro: `#d9a43a`.

## Props de pose (tudo calculado a partir do frame)
| Prop | Uso |
|---|---|
| `respira` | `t / 3.4`: o peito escala ±1,2% |
| `piscar` | 1 por 3 a 4 frames, a cada 2 a 4 s, em momentos diferentes para cada personagem |
| `olhos` | 1 normal, 1,3 susto/surpresa |
| `sobrancelha` | px para cima, de 6 (atenção) a 22 (espanto) |
| `sorriso` | 0 a 1 |
| `cabeca` | inclinação em graus, de ±3 a 4 para reagir a um som ou fala |
| `olhar` | −1..1, as pupilas viram para o lado de onde vem a ação |
| `vento` | fase: barba, capa e chapéu balançam de leve |

## Enquadramentos
- **Busto (plano principal):** `translate(540 1250) scale(1.2)`. O rosto fica por volta de 55% da altura e a legenda (66%) cai na gola ou no peito.
- **Close de reação:** `translate(560 1330) scale(2.05)` e zoom rápido da câmera até 1,12.
- **De costas, por cima do ombro:** use a variante "costas" (`CabralCostas`), pequena no canto inferior (`scale ≈ 0.95`, com a cabeça por volta de 83% da altura), olhando para o horizonte.
- **Dupla:** dois bustos a `x = 300` e `x = 780`, com escala de cerca de 1,0, um pouco sobrepostos.
- **Figurantes de corpo inteiro:** pequenos (altura de 250 a 350 px), em perfil, na camada do meio, com ciclo de caminhada de 2 a 4 poses (pernas alternando a cada 6 frames).

## Fidelidade histórica
- **Regra do usuário: o personagem tem que ser reconhecível como a pessoa real.** O estilo é 2D flat, mas os traços que identificam a pessoa são obrigatórios: formato e cor do cabelo (repartido, calvo, grisalho), bigode e barba exatos (ex.: Hitler com o bigode pequeno "escovinha" só embaixo do nariz e a franja repartida caindo na testa; Stálin com o bigodão grosso e o cabelo para trás), idade aparente na data do evento, cor dos olhos quando marcante, uniforme, quepe, medalhas e insígnias do posto **naquela data**.
- Antes de desenhar, faça uma ficha por personagem com 4 a 6 traços marcantes tirados de fotos ou retratos da época, e mostre a ficha junto com a prancha do elenco para aprovação.
- Pesquise a roupa da época e da função: navegador, padre, soldado, nobre. Prefira um detalhe certo a muitos detalhes genéricos.
- Para personagens sem retrato confiável (como Cabral), use a iconografia tradicional e não afirme que é o rosto real.
