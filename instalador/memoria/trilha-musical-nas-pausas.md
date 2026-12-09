---
name: trilha-musical-nas-pausas
description: "Nos vídeos do Ecos da História, usar trilha musical/pad de fundo em vez do efeito \"vento\" nos silêncios"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 9f823019-772e-4867-9ba8-94adb27da8bf
  modified: 2026-11-26T03:14:05.603Z
---

Nos vídeos do Ecos da História, não usar o efeito "vento" (ruído gerado) para preencher silêncios: o usuário achou que soa como um mar estranho. Usar uma trilha musical de fundo contínua (pad de acordes ou frequência musical suave), que baixa sob a voz e sobe um pouco nas pausas, para o vídeo não ficar "quadrado".

**Why:** pedido do usuário em 26/11/2026, depois do vídeo do Dia D: "quando fica em silêncio, faz um som estranho, como se fosse de mar... poderia deixar uma música, ou um efeito de uma frequência musical". O Dia D ficou como estava (aprovado).

**How to apply:** a partir do próximo vídeo, gerar a trilha com `scripts/gerar-trilha.mjs` e tocar com o componente `Trilha` (ducking pelo captions.json); tirar os "vento" longos da lista de efeitos. Relaciona com [[ritmo-visual-4-6s]] e [[personagens-fieis-a-vida-real]].
