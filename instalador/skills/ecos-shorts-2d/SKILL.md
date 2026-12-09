---
name: ecos-shorts-2d
description: Cria os vídeos do canal Ecos da História no estilo padrão do canal, ilustração 2D vetorial "flat" animada no Remotion, tanto Shorts (9:16, 60 a 70 s, legenda palavra a palavra, final em loop) quanto vídeos longos do YouTube (16:9, cerca de 8 min, mapas antigos com rotas, rótulos e citações digitadas, sem legenda). Personagens históricos em marionete de recorte, câmera sempre em movimento, cortes no ritmo da fala e HUD de data no canto. Use sempre que o usuário pedir um vídeo, Short, Reels, episódio, "refazer a animação" ou qualquer conteúdo do canal sobre história, um personagem histórico (Cabral, César, Napoleão, Cleópatra…), uma batalha, uma data, um império ou um mistério, mesmo que ele não diga "skill" ou "Remotion". Também cobre roteiro, storyboard, elenco, narração no Google AI Studio, legendas, render e publicação.
---

# Ecos da História: Shorts 2D

Produz um Short vertical de história no estilo de documentário ilustrado 2D: cenários chapados de perfil em camadas, personagem em busto que respira e pisca, câmera que nunca para, legenda palavra a palavra e HUD com a data. O padrão visual vem da análise de três Shorts de referência em `references/estilo.md`. Leia esse arquivo antes de desenhar qualquer cena, porque é ele que define o "jeito" do canal.

Reproduzimos a **linguagem visual**, não o conteúdo de terceiros: personagens, cenários, roteiros e marca são sempre nossos.

## Short ou vídeo longo?
- **Short (9:16):** siga o fluxo abaixo.
- **Vídeo longo do YouTube (16:9, cerca de 8 min):** o fluxo é o mesmo, com as diferenças de `references/longo-16x9.md`:
  - sem legenda;
  - mapas, rótulos e citações digitadas;
  - prancha do elenco para aprovar;
  - cenas em 3 lotes;
  - kit em `assets/longo/`;
  - exemplo completo e aprovado em `assets/longo/exemplo-roma/`, com 37 planos e 7 min 46 s.

  Leia esse arquivo antes de planejar. Pergunte o formato se o pedido não deixar claro.

## Skills de apoio (use sempre que ajudarem, sem esperar o usuário pedir)
O usuário pediu para usar **todas as skills instaladas que ajudem** na produção e na edição. Mapa por etapa:

| Etapa | Skill | Para quê |
|---|---|---|
| Tema | `yt-viral` | O que está funcionando no nicho de história, comparado ao tamanho de cada canal |
| Tema | `yt-plan` | Encaixar o vídeo na semana: 1 vídeo principal, 1 mais leve e 3 Shorts |
| Pesquisa | `deep-research` | Fatos, datas e fontes antigas checadas antes do roteiro (regra: nunca inventar) |
| Roteiro | `yt-script` | 5 ganchos a partir das 21 fórmulas com nota (`hookscore.py`), mantendo o tom do `~/.claude/youtube/voice.md` |
| Abertura e vinhetas | `bang-motion`, `hyperframes-registry` | Vinheta do canal, títulos de capítulo em tipografia animada, transições |
| Música e efeitos | `media-use` | Trilha e efeitos com ferramentas locais e gratuitas. Complementa `scripts/gerar-sfx.mjs` |
| Gráficos | `dataviz` | Infográficos e números em placa de papel no estilo do canal |
| Estilo de outra referência | `reverse-any-video`, `style-sampling` | Quando o usuário trouxer um vídeo novo de referência |
| Título e capa | `yt-package` | Testa o par título e capa (`title.py`): tamanho no celular e repetição de palavras |
| Descrição | `yt-seo`, `yt-chapters` | Primeiras linhas para busca, as 3 buscas-alvo e capítulos válidos |
| Cortes | `yt-shorts` | Os Shorts escondidos no vídeo longo, com uma primeira linha nova |
| Depois de publicar | `yt-retention`, `yt-comment`, `yt-audit` | CSV de retenção, respostas a comentários, auditoria com 1 correção |
| Redes | `ig-caption`, `ig-carousel`, `ig-plan` | Divulgar o vídeo no Instagram |
| Alternativa visual | `growkaz-stickman:*` | Versão em bonecos de palito, só se o usuário pedir |

Diga em uma linha quais skills entram antes de começar cada etapa. Os scripts Python das `yt-*` usam `python3`, que já está instalado. As notas de gancho foram calibradas em inglês, então em português valem como indicação.

## Onde as coisas ficam
- **Projeto Remotion:** `C:\videos-3d`, com Remotion 4, React 19 e TypeScript. Se for outro projeto, crie um com `npx create-video@latest` e copie o kit.
- **Kit visual pronto:** `assets/kit/kit.tsx`, com câmera, céu, nuvem, ondas, gaivota, legenda, HUD e textura.
  - Copie para `src/curta/kit.tsx`.
  - Instale a fonte com `npm i @remotion/google-fonts@<mesma versão do remotion>`.
- **Exemplo completo e aprovado:** `assets/exemplo-cabral/`, com o personagem Cabral e um teste de 10 s em 4 planos. Use como modelo de qualidade e de estrutura de código.
- **Scripts:** `scripts/`, para juntar os áudios, gerar as legendas, gerar os efeitos sonoros e as imagens de conferência.

## Fluxo (um vídeo)

### 1. Tema e gancho
Escolha com o usuário o assunto e **um** dos três ganchos que funcionam no formato:
- **Contagem regressiva:** "Faltam 66 minutos". O HUD conta o tempo até o evento.
- **Pergunta de múltipla escolha:** "Qual matou mais? A, B, C ou D". A resposta só vem na virada.
- **Paradoxo:** "Queimou duas vezes", "Morreu antes de nascer o filho que o sucedeu".

### 2. Roteiro de 60 a 70 s
Siga `references/roteiro.md`: estrutura em 5 partes, 170 a 200 palavras, presente histórico, números por extenso e loop no final. Entregue:
- o texto para narrar;
- a **lista de planos**: tempo, tipo de plano, movimento de câmera, o que anima, texto do HUD e efeitos sonoros;
- título, descrição curta e 3 a 5 hashtags.

Nunca invente número, citação ou fonte. Se houver controvérsia, diga isso no roteiro.

### 3. Storyboard e aprovação
Antes de animar, gere o storyboard a partir de `assets/storyboard-modelo.html`: um esboço em SVG por plano, a linha do tempo, os fatos usados e as perguntas para aprovar. Abra para o usuário e espere a aprovação. Mudar desenho no storyboard custa minutos, mudar depois do render custa um render inteiro.

### 4. Narração
- **Voz do canal:** Google AI Studio (`aistudio.google.com/generate-speech` → *Create new dialog*), sem chave de API, que é gratuito. Speaker **Charon** e o Style em `references/roteiro.md`.
- Entregue ao usuário o texto pronto para colar, em blocos de até cerca de 1.300 caracteres, com as marcações aceitas (`<short pause>`, `<long pause>`, `<whispers>`, `<breath>`, `<shout>`). O usuário gera e baixa os áudios.
- Os áudios costumam cair em `Downloads` como "Generated Audio … .wav". Copie em ordem de horário para `audio-shorts/<slug>/bloco-1.wav` …
- Rode `node scripts/juntar-audios.mjs audio-shorts/<slug>`. Ele gera `public/narracao.wav` e `public/captions.json`, com o tempo de cada palavra, transcrevendo no VoiceStudio local (`127.0.0.1:3900`). Se o VoiceStudio estiver fechado, peça ao usuário para abri-lo.
- **Se o VoiceStudio travar** (blocos longos estouram 300 s na CPU), use o transcritor local: `python scripts/legendas-whisper.py public/narracao.wav public/captions.json small "nomes difíceis"` (faster-whisper, ~10 min para 9 min de áudio).
- **Confira a fala contra o roteiro antes de animar.** A voz do AI Studio pode **inventar frases** em blocos longos (no vídeo de Stalingrado ela improvisou 28 s, com uma despedida falsa no meio). Liste as frases com o tempo e compare; para tirar um trecho: `python scripts/cortar-trecho.py public/narracao.wav public/captions.json INICIO FIM` (corta no silêncio e ajusta os tempos). Blocos de ~3 min (3 blocos por vídeo longo) funcionaram.

### 5. Cenas no Remotion
- Crie `src/curta/<Slug>.tsx` e registre uma `<Composition>` de 1080×1920, 30 fps, com a duração da narração mais 0,5 s.
- **Planos:** cada um é uma `<Sequence>`, com corte seco no início de uma frase (tempos em `captions.json`). Use fusão de 0,3 a 0,5 s só em saltos no tempo e na emenda do loop.
- **Câmera:** todo plano tem movimento: zoom de 1,00 a 1,06–1,08, pan de 20 a 40 px ou subida. Close de reação: zoom rápido até 1,12.
- **Personagem:** em `references/personagens.md`. Busto com a cabeça por volta de 55% da altura, para a legenda (a 66%) cair sobre o peito e não no rosto.
- **Cenário vivo:** pelo menos 2 elementos se movendo além da câmera, como ondas, nuvens, aves, fumaça, figurantes, vela ou bandeira.
- **Tudo depende do frame** (`useCurrentFrame`). Nada de `Math.random()`, `Date` ou CSS animation, que deixam o render diferente da prévia.
- **Legenda:** `<LegendaPalavras captions={…} />` do kit. **HUD:** `<Hud titulo="1500" linha="…" />`. **Granulado e vinheta:** `<Textura />`.
- **Sons:** `node scripts/gerar-sfx.mjs` cria vento, impacto, whoosh, riser, fogo, estrondo e tambores em `public/sons/`. Use volume de 0,25 a 0,45 sob a voz.
- **Trilha de fundo (obrigatória desde 26/11/2026):** o usuário reprovou o efeito "vento" nos silêncios ("soa como um mar estranho"). Gere um loop musical com `node scripts/gerar-trilha.mjs public/trilhas/<humor>.wav <epico|tenso|reflexivo>` e toque com `<Trilha src="trilhas/<humor>.wav" captions={captions} />` (em `src/Sons.tsx`): fica em 0,10 sob a voz e 0,32 nas pausas, com entrada e saída suaves. Use "vento" só como efeito curto (até 2 s), nunca para encher pausa.

- **Ritmo visual (regra do canal, Short e longo):** nenhuma tela fica mais de 4 a 6 s sem um evento visual novo. Conta como evento: cartão, texto que estoura, rótulo, contador, citação, lista que entra item a item, selo, punch-in ou deslocamento de câmera no meio do plano, flash de impacto ou subcorte. O usuário reprovou o vídeo de Roma por ter "muitos espaços na mesma tela, sem animações, cartões ou textos".
  - Ao planejar cada plano com mais de 6 s, marque em `captions.json` as palavras-chave da fala (números, nomes, viradas como "mas", "é mito", "nunca") e prenda um evento em cada uma, no tempo local do plano (tempo global menos `de`).
  - Varie o tipo de evento. Não repita cartão atrás de cartão; alterne cartão, texto que estoura, lista, contador e câmera.

### 6. Conferir antes do render
- `node scripts/stills.mjs <ComposicaoId> 1.2 4 7.5 …` gera um quadro por plano. Monte uma prancha com `scripts/prancha.ps1` e **olhe**.
- Confira os itens de `references/problemas.md`, principalmente legenda sobre o rosto, elementos sobrepostos, cena vazia e texto fora da área segura.

### 7. Render
- Rode `npx remotion render src/index.ts <ComposicaoId> out/<slug>.mp4`. Um Short 2D leva cerca de 3 minutos a cada 10 s neste notebook.
- Para renders longos, rode no terminal do usuário, para ele ver a porcentagem.
- Abra o MP4 para o usuário e peça que ele assista inteiro com fone.

### 8. Publicação
- Título curto em forma de pergunta ou paradoxo.
- Na descrição: 2 linhas, as fontes e o link do vídeo longo relacionado.
- Comentário fixado com a pergunta do gancho.
- Marque "conteúdo alterado/sintético" se a voz ou as cenas imitarem algo real.
- **Capa:** crie no Remotion com as mesmas peças do vídeo, para manter o estilo:
  - composição de 1920×1080 renderizada com `renderStill` em `scale: 2/3`, o que dá 1280×720;
  - personagem grande com expressão forte, cenário dramático e 2 a 4 palavras enormes no canto superior direito;
  - nada no canto inferior direito, onde o YouTube põe a duração;
  - exemplo em `assets/longo/exemplo-roma/` (MiniaturaRoma).
- **Texto de publicação** (`<tema>/publicacao.md`, modelo em `assets/longo/exemplo-roma/publicacao.md`):
  - título principal mais 3 alternativas;
  - descrição com capítulos (tempos reais tirados do `captions.json`), fontes, pergunta e convite;
  - hashtags e tags.

### 9. Organizar o vídeo pronto (sempre)
O usuário quer **cada vídeo numa pasta com a data e o título**, contendo o vídeo, a capa e o texto. Ao terminar, rode:
```
node scripts/organizar-video.mjs --titulo "<título principal>" --video out/<slug>.mp4 --capa out/<capa>.jpg --texto <tema>/publicacao.md
```
- Ele cria `videos/AAAA-MM-DD - <Título>/` com `<Título>.mp4`, `capa.jpg` e `titulo-e-descricao.txt` (texto simples, UTF-8, pronto para copiar).
- Por padrão ele **move** o vídeo e a capa de `out/`. Use `--copiar` para manter os originais.
- O título vira um nome de pasta válido no Windows (": " vira " - ").
- Não coloque caminhos de arquivo no `publicacao.md`, porque ele vai inteiro para o .txt.

## Teste rápido de estilo (10 s)
Para um personagem ou cenário novo, faça primeiro um teste de 10 s com 4 planos (geral → busto → por cima do ombro → close de reação), como em `assets/exemplo-cabral/CabralTeste.tsx`. Ele valida a fluidez, a troca de câmera, a silhueta e o detalhamento antes do vídeo inteiro.
