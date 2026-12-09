# YouTube: Ecos da História

Projeto Remotion que produz os vídeos do canal Ecos da História: ilustração 2D vetorial animada, narrada em português. O usuário fala português. Responda em português, curto e direto.

No PC antigo este projeto ficava em `C:\videos-3d`; se algum texto citar esse caminho, leia como esta pasta.

## Onde está cada coisa
- `SKILL.md` e `instalador/`: instalação em outro PC e sincronização pelo GitHub.
- `src/<video>/`: código de cada vídeo; `src/Root.tsx` registra as composições; `src/shorts/kitV.tsx` é o kit dos Shorts.
- `src/shortsbr/`: os 6 Shorts do Brasil. `brasil1/`, `brasil2/`, `brasil3/`, `shortsbr/`: roteiros e narrações.
- `public/`: legendas, trilhas e narrações (os WAV de narração não vão para o GitHub). `videos/`: capas e textos de cada vídeo; os MP4 ficam no Drive. Cada pasta tem `capa.jpg` e `titulo-e-descricao.txt`.
- `videos/Shorts/plano-de-postagem.md` e `videos/Shorts/Brasil/titulos-e-descricoes.txt`: agenda e textos dos Shorts.
- Skills: `ecos-shorts-2d` (como fazer os vídeos) e `youtube-publisher` (publicar e agendar; canal `--conta ecos`).

## Como se trabalha
- **Narração:** Google AI Studio no Chrome do usuário, voz Charon. Baixa o WAV, roda `bash <pasta>/checar.sh N` (salva, transcreve com Whisper e confere com o roteiro).
- **Conferir cenas:** `node scripts/stills.mjs <Comp> <segundos...>` e depois `python scripts/prancha.py saida.jpg 8 imagens`.
- **Vídeo longo:** `powershell -File scripts\render-em-partes.ps1 <Comp> out\x.mp4 <quadros>`. Para corrigir um trecho, apague só o `parte-NN.mp4` e o `.ok` dele em `out\partes-<Comp>` e rode de novo.
- **Short:** `npx remotion render <Comp> out/x.mp4 --props='{"hasAudio":true}' --concurrency=4` (no PC antigo, 4 núcleos).
- **Disco cheio:** apague `remotion-webpack-bundle-*` e `remotion-v4*` em `%TEMP%`.
- Scripts Python com acento: `python -X utf8`.

## Regras do usuário
- Publicar no YouTube só quando o usuário pedir ou confirmar.
- Aviões voam de nariz para a frente (`dir`). Quem discursa fica atrás do púlpito (`<Palanque orador={...}>`), sem microfone no rosto.
- Personagens fiéis à vida real; mostrar na tela o que a voz diz; pausas só com sentido; trilha contínua, sem som de vento.
- As demais preferências estão na memória do projeto.

## Situação em 09/12/2026 (confira com `agendados` antes de usar)
Série História do Brasil, playlist "História do Brasil" (`PLMvrdTNZG0dE`):
- Parte 1: `_Svpqn_7wwA`, publicada.
- Parte 2: `TPARhwH6CyY`, publicada em 09/12.
- Parte 3: `i6uLcPJDz-E`, agendada para 10/12 às 10h.
- A playlist está em ordem 2, 1, 3: falta o usuário mudar a ordenação para Manual no YouTube.

Shorts do Brasil: Luzia e Ipiranga publicados em 08/12; Pedro II e República agendados para 09/12 às 12h e 17h. **Faltam Riocentro e Diretas Já** (combinam com a Parte 3).
A fila de 19 Shorts do `plano-de-postagem.md` não foi verificada.

Pela API, não dá para fixar comentários: é manual no YouTube.
