---
name: avioes-e-pulpitos
description: "Aviões voam com o nariz na direção do movimento; quem discursa fica ATRÁS do púlpito/palanque, nunca na frente"
metadata:
  node_type: memory
  type: feedback
  originSessionId: c0a5fbc3-c5a4-4032-8f3a-bd6219cad724
  modified: 2026-12-08T13:28:33.449Z
---

Em 08/12/2026 o usuário apontou dois erros na Parte 3 da série do Brasil: aviões voando de ré e oradores na frente do púlpito em vez de atrás.

**Why:** são erros visuais óbvios que o público nota e que tiram a credibilidade do canal.
**How to apply:**
- Avião: o nariz aponta para onde ele se move. `Aviao` (urss/cenarios) e `AviaoCarga` (afeg/cenarios) agora têm `dir` (1 = voa para a direita, x crescendo; -1 = para a esquerda). O `Aviao` de stalingrado/kitSt já tinha `dir`. Ao animar x diminuindo, passar `dir={-1}`. Conferir em still.
- Púlpito/palanque: o orador é desenhado ANTES da tribuna (fica atrás, só o tronco aparece). `Palanque` (brasil3/cenarios) tem a prop `orador` para isso (P com y≈860, s≈0.78). Microfones ficam na frente do orador. Vale para qualquer tribuna, mesa de discurso ou púlpito novo.
Relaciona com [[personagens-fieis-a-vida-real]].
