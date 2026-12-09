---
name: personagens-fieis-a-vida-real
description: "Personagens históricos dos vídeos devem reproduzir os traços reais (bigode, cabelo, cor, roupa, insígnias)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 9f823019-772e-4867-9ba8-94adb27da8bf
  modified: 2026-11-20T13:37:00.038Z
---

Nos vídeos do Ecos da História, cada personagem histórico tem que ser fiel a como era na vida real: formato e cor do cabelo, bigode/barba (ex.: Hitler com o bigode pequeno "escovinha" só embaixo do nariz), calvície, idade aparente, uniforme, quepe, medalhas e insígnias corretas para o posto e a data.

**Why:** o usuário pediu explicitamente (20/11/2026, vídeo de Stalingrado): "seja fiel aos detalhes dos personagens como eram na vida real. cabelo, cor, roupas, etc."

**How to apply:** antes de desenhar cada busto, levante os traços marcantes da pessoa (fotos/retratos da época do evento) e liste-os na prancha do elenco para aprovação; estilo continua o 2D flat do canal, mas os traços que fazem a pessoa ser reconhecida são obrigatórios. Ver skill `ecos-shorts-2d` (references/personagens.md, seção "Fidelidade histórica"). Relaciona com [[ritmo-visual-4-6s]].

**Padrão visual desde 30/11/2026:** personagens de **proporção realista** (cabeça ~1/7 da altura), meio corpo ou corpo inteiro dentro de cenários detalhados, como no teste "TesteEstiloReal" (`src/teste/CenaReal.tsx`, componente `Pessoa`), no modelo da referência Ampulheta. Pescoço curto: o queixo quase encosta na gola (o usuário reprovou pescoço comprido). Os bustos de cabeça grande ficam só nos vídeos antigos.
