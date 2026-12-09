---
name: painel-de-narracao
description: "Narração do AI Studio é entregue no artifact \"Painel de Narração\" (botões copiar style/narração + check), não só em .txt"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 9f823019-772e-4867-9ba8-94adb27da8bf
  modified: 2026-12-02T20:31:20.398Z
---

A cada vídeo novo, os blocos de narração vão para o artifact **Painel de Narração** (https://claude.ai/artifact/H69e5YLdGd6KD7rsqZuM5c). Cada bloco tem um botão para copiar o style, outro para copiar a narração e uma caixa "Narrado". O usuário pediu o painel em 02/12/2026 "para eu me organizar e não me perder".

**Why:** copiar style e texto à mão de um .txt causava trabalho e risco de erro.

**How to apply:**
1. Gere o `blocos.json` do vídeo.
2. Rode `python scripts/painel-narracao.py pasta:"Título" ...`, com o vídeo novo primeiro. Isso gera `painel/narracao.html`.
3. Republique esse arquivo no mesmo URL.
4. O progresso fica no db do artifact (`progresso/<slug>`, campo `feitos`). Leia com ArtifactData para saber quais blocos já foram narrados.

Relacionado: [[narracao-ai-studio]].
