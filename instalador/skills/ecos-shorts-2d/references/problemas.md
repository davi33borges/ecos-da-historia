# Problemas conhecidos e como evitar

Confira esta lista na prancha de imagens antes de cada render. Renderizar de novo custa minutos (Short) ou quase uma hora (vídeo longo).

| Problema | Causa | Solução |
|---|---|---|
| Legenda em cima do rosto | Personagem baixo demais | Rosto a ~55% da altura e legenda a 66%. No close, suba o personagem (`translate(560 1330)`) |
| Elementos se sobrepondo (naus, personagens) | Posições muito próximas para a escala | Espace pelo tamanho real: uma nau em escala 0,8 tem ~350 px de largura |
| Superfícies "piscando" (3D) | Duas faces no mesmo plano (z-fighting) | Afaste 0,03 a 0,06 ou apoie os objetos *sobre* o chão. No 2D SVG isso não acontece |
| Metal escuro (3D) | `metalness` alto sem mapa de ambiente | Use `metalness` de 0,5 ou menos |
| Render diferente da prévia | `Math.random()`, `Date` ou animação CSS | Use `random("semente")` do Remotion e tempo vindo de `useCurrentFrame()` |
| Texto cortado nos cantos | Fora da área segura do Shorts | Deixe 70 px nas laterais, ~150 px no topo e ~330 px embaixo, onde ficam os botões do app |
| Cena "morta" | Só a câmera se move | Pelo menos 2 elementos vivos: ondas, nuvens, aves, fumaça, vela, figurantes |
| `ffmpeg` sem filtro (`fps`, `volumedetect`, `rawvideo`) | O ffmpeg do Remotion é reduzido | Use `-r 2 -s 270x480` para extrair quadros e meça o volume em Node |
| Transcrição "exceeded 300s" no VoiceStudio | Áudio longo demais por chamada | `juntar-audios.mjs` transcreve bloco por bloco (até ~100 s cada) |
| `ECONNREFUSED 127.0.0.1:3900` | VoiceStudio fechado | Peça ao usuário para abrir o app |
| Datas na legenda saem "753 a .C." | Whisper separa a abreviação | `juntar-audios.mjs` já junta para "a.C." / "d.C." |
| `chrome-headless-shell.exe ENOENT` | Caminho maior que 260 caracteres no Windows | Mantenha o projeto num caminho curto, como `C:\videos-3d` |
| Usuário não vê o progresso do render | Saída redirecionada | Rode o render numa aba do terminal do usuário, sem `--log=error` |
