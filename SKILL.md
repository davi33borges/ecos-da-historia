---
name: ecos-da-historia
description: Projeto completo do canal do YouTube Ecos da História (vídeos longos e Shorts de história em Remotion, narração no Google AI Studio, capa, agenda). Use para instalar o projeto em outro computador, continuar um vídeo ou Short do canal, saber em que pé está o canal, ou sincronizar o projeto entre PCs pelo GitHub.
---

# Ecos da História

Pasta padrão do projeto: `C:\Projetos Claude\Youtube - Ecos da Historia` (Windows).
Repositório privado: https://github.com/davi33borges/ecos-da-historia

## Instalar (a pasta não existe neste PC)

1. Confira se o Git existe (`git --version`). Se não, peça ao usuário para rodar `winget install Git.Git` e reabrir o Claude.
2. Clone. O login do GitHub abre no navegador e é o usuário quem faz:
   ```powershell
   git clone https://github.com/davi33borges/ecos-da-historia.git "C:\Projetos Claude\Youtube - Ecos da Historia"
   ```
3. Rode o instalador. Demora alguns minutos; use tempo limite longo ou segundo plano:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Projetos Claude\Youtube - Ecos da Historia\instalador\instalar.ps1"
   ```
   Se faltar Node ou Python, ele mostra os comandos `winget`. Passe ao usuário e rode de novo depois.
4. Só diga que deu certo se ele terminar com `TUDO PRONTO`.
5. YouTube: o login não vem junto. O usuário precisa colocar o `client_secret.json` em `%USERPROFILE%\.youtube-publisher` (baixado do Google Cloud ou levado do PC antigo; nunca pelo chat). Depois use a skill `youtube-publisher`: `--conta ecos login`.
6. Peça ao usuário para abrir a pasta do projeto no Claude e começar um chat novo lá.

## Trabalhar (a pasta já existe)

Leia o `CLAUDE.md` da pasta do projeto: estrutura, comandos, regras do usuário e situação do canal. Para criar vídeos, use também a skill `ecos-shorts-2d`.

## Sincronizar dois PCs

Antes de trabalhar, `git pull --ff-only` na pasta. Se houver mudanças locais ou conflito, pare e avise; nunca descarte nada sem perguntar. Commit e push só quando o usuário pedir.

## O que não está no GitHub

Vídeos prontos (estão no Google Drive do canal), narrações em WAV dos vídeos já feitos e renderizações. Sem o WAV, um vídeo antigo renderiza sem voz: para refazê-lo, traga o `narracao.wav` do PC antigo.
