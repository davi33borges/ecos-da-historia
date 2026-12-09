# Análise das referências: Shorts de história em 2D vetorial

Vídeos analisados (quadros a cada 0,5 s, cortes detectados por diferença entre quadros, quadros em tamanho real):

| Vídeo | Duração | Formato | Cortes de câmera |
|---|---|---|---|
| Hiroshima, a última hora antes das 8h15 | 62 s | 9:16 | ~12 (4,5 · 12,5 · 19 · 27 · 35 · 39,5 · 42,5 · 48,5 · 51,5 · 55 · 57 · 62) |
| O que mais matou soldados na Primeira Guerra | 61 s | 9:16 | ~6 (8,5 · 42 · 47,5 · 51 · 55 · 61) |
| A biblioteca que queimou em duas guerras | 69 s | 9:16 | ~10 (6 · 16 · 33 · 37 · 45 · 51,5 · 53 · 59 · 63 · 69) |

> Objetivo: reproduzir a **linguagem** (estilo de ilustração, câmera, ritmo, legendas, HUD, estrutura de roteiro), com personagens, cenários, textos e marca **nossos**. Não copiamos desenhos, roteiros nem a identidade do canal de referência.

## 1. Estilo visual
- **Ilustração 2D vetorial chapada** (flat), sem contorno preto. Cores sólidas com no máximo um degradê suave (céu) e sombras em bloco de um tom mais escuro.
- **Paleta dessaturada e quente**: bege, oliva, azul acinzentado, marrom, com acentos dourados (`#e2a93b` aprox.) e vermelho escuro.
- **Céu** em degradê azul claro → branco com nuvens brancas chapadas; à noite, azul-marinho quase preto.
- **Cenários de perfil (side view)** em camadas: fundo distante (montanhas, cidade), meio (prédios, trem, trincheira) e frente (chão, sacos de areia). As camadas se movem em velocidades diferentes (paralaxe).
- **Prédios e máquinas** muito detalhados em geometria simples: janelas repetidas, tijolos, telhados, rodas.
- **Granulado/papel** leve por cima de tudo.

## 2. Personagens
- **Plano de busto**: o personagem ocupa o terço inferior, cortado no peito, de frente ou em três quartos, centralizado ou em dupla lado a lado.
- **Cabeça grande** e oval, olhos pequenos (pontos escuros com brilho ou ovais com cílios), nariz em uma linha/triângulo de sombra, boca pequena, **bochechas rosadas** e orelhas simples.
- **Cabelo e barba em blocos** de cor sólida com uma sombra.
- **Roupas de época em formas grandes**: casaco, colarinho, gravata, chapéu. Detalhes pontuais: botões, medalha, cruz, crachá.
- **Objeto na mão** como identificação: livro, pergaminho, máscara de gás.
- **Figurantes de corpo inteiro** pequenos, em perfil, andando (ciclo de caminhada de 2 a 4 poses), sempre na camada do meio.

## 3. Animação
- **Personagem em "marionete" (cut-out)**: partes separadas (cabeça, olhos, boca, braços, casaco).
  - Idle: piscar a cada 2 a 4 s, respiração (peito sobe 1 a 2%), leve inclinação da cabeça, olhar que muda de direção.
  - Gestos curtos: levantar a mão, segurar objeto, virar a cabeça.
- **Cenário vivo**: trem que passa, fumaça, nuvens andando, gente caminhando, papel voando.
- **Montagem progressiva**: prédios surgem peça por peça com "pop" e leve rebote (1928, a biblioteca reconstruída).
- **Mudança de luz no mesmo plano**: dia → noite → janelas acendem em chamas (1914). O plano continua, só a luz muda.
- **Infográficos** em placa de papel envelhecido: lista com ícones, barras que enchem, porcentagens que contam e círculo vermelho marcando a resposta.

## 4. Câmera
- **Sempre em movimento**: empurrão lento (zoom de 3 a 8% por plano) ou pan lateral lento. Nunca fica parada.
- **Cortes secos no ritmo da fala**: um plano a cada 3 a 8 s, cortando junto com o início de uma frase.
- **Fusão (cross-dissolve)** de cerca de 0,5 s para pular no tempo (HOJE → 1921 → 1914) e no gancho de volta ao início.
- **Tipos de plano**: geral do cenário (estabelece lugar e época) → busto do personagem (conta a história) → detalhe (relógio, objeto, mapa) → volta ao geral.

## 5. Texto na tela
- **Legenda palavra a palavra**: 1 a 3 palavras por vez, em caixa alta, fonte condensada e pesada (estilo *Fira Sans Extra Condensed Black*), branca com sombra.
  - A palavra falada fica **dourada**.
  - Posição: centro horizontal, a cerca de 70% da altura, por cima do personagem.
  - Cada palavra entra com um "pop" curto, de escala 0,9 → 1.
- **HUD fixo no canto superior esquerdo** (âncora de tempo e lugar): número grande ("7H31", "1914") com uma linha dourada menor embaixo ("FALTAM 44 MINUTOS", "NOITE DE 25 DE AGOSTO"). Atualiza a cada salto no tempo, às vezes com contagem.
- **Dados que aparecem empilhados** abaixo do HUD ("230 A 300 MIL LIVROS", "800 INCUNÁBULOS").

## 6. Estrutura do roteiro (60 a 70 s)
1. **Gancho visual e sonoro (0 a 5 s)**: uma contagem ("Faltam 66 minutos"), uma pergunta de múltipla escolha ("Qual matou mais? A, B, C ou D") ou um paradoxo ("Queimou duas vezes").
2. **Contexto em salto no tempo (5 a 15 s)**: HUD com data e hora, e um personagem real que guia a história.
3. **Escalada (15 a 45 s)**: 3 a 5 momentos com números concretos, sempre com o HUD avançando.
4. **Virada ou revelação (45 a 55 s)**: a resposta da pergunta, o fato surpreendente.
5. **CTA (55 a 62 s)**: "vídeo completo no canal", com a miniatura do vídeo longo.
6. **Loop**: o último quadro volta ao primeiro (mesma imagem e o começo da frase do gancho), para o Short recomeçar sem emenda.
- **Narração**: frases curtas, presente histórico ("as sirenes tocam", "um pastor tira as Bíblias"), números por extenso e ritmo rápido, de cerca de 170 a 180 palavras por minuto.

> **Pendente:** transcrição completa do áudio dos três vídeos, para medir palavras por minuto e o texto exato dos ganchos. O VoiceStudio estava fechado.

## 7. Áudio
- Narração única em primeiro plano.
- Trilha discreta e efeitos pontuais: sirene, trem, fogo, papel. A conferir na transcrição e com fones.
