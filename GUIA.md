# Vídeos 3D com Remotion + Three.js + VoiceStudio

## Fluxo de trabalho

```
roteiro.txt ──► VoiceStudio (API local) ──► public/narracao.wav
                        └─ transcrição ──► public/captions.json (tempo de cada palavra)
src/Video3D.tsx (cena 3D) + áudio + legendas ──► Remotion ──► out/video.mp4
```

| Comando | O que faz |
|---|---|
| `npm run narrar` | Gera a voz a partir do `roteiro.txt` e cria as legendas |
| `npm run dev` | Abre o Remotion Studio (prévia no navegador, com linha do tempo) |
| `npm run render` | Gera `out/video.mp4` (1920×1080, YouTube) |
| `npm run render:vertical` | Gera `out/video-vertical.mp4` (1080×1920, Reels/TikTok/Shorts) |
| `npm run video` | Narra e renderiza, tudo de uma vez |

Escolher a voz: `$env:VOZ="Minha Voz"; npm run narrar`
Ajustar a velocidade: `$env:VELOCIDADE="1.1"`. Trocar a semente (variação de entonação): `$env:SEED="7"`.

O VoiceStudio precisa estar **aberto** para a API funcionar.

---

## VoiceStudio: como usar

O VoiceStudio roda 100% no seu notebook. O motor padrão é o **OmniVoice** (k2-fsa), que fala português.
Ele **não tem vozes prontas**. A voz vem de uma destas três formas:

### 1. Clonar uma voz (recomendado para um canal)
1. Aba **Voice cloning** → grave ou envie de **10 a 20 segundos** de áudio limpo
   (sem música, sem eco, uma pessoa só, falando em português com a entonação que você quer no vídeo).
2. Gere um teste e salve como **perfil** (ex.: `Narrador`).
3. Use esse perfil no script: `$env:VOZ="Narrador"; npm run narrar`.
   *Clone apenas a sua própria voz ou a de alguém que autorizou.*

### 2. Criar uma voz por descrição (Voice design)
Aba **Voice design**: descreva a voz (ex.: "homem adulto, voz grave, calma, sotaque brasileiro"),
gere algumas versões, escolha a melhor e **salve como perfil**. Use o nome do perfil igual ao item 1.

### 3. Voz `default`
Funciona sem configurar nada (foi a usada no teste), mas a voz pode variar de um vídeo para outro.
Serve para rascunho.

### Qual escolher?
- **Canal / marca:** crie **um perfil fixo** (clonado ou criado por descrição) e use sempre ele.
  Consistência de voz é o que faz o público reconhecer o canal.
- **Explicações / tutoriais:** voz média ou grave, ritmo calmo (`VELOCIDADE` 1.0).
- **Shorts / Reels:** voz mais enérgica, `VELOCIDADE` entre 1.1 e 1.15.
- Mantenha o `SEED` fixo para a entonação ficar parecida entre os vídeos.
- Tags de expressão aceitas no texto: `[laughter]`, `[sigh]`, `[surprise-ah]`, `[question-ah]` etc.

### Dicas de roteiro
- Escreva números e siglas por extenso ("três dimensões", "I A").
- Use pontuação para criar pausas: vírgula = pausa curta, ponto = pausa maior.
- Cada chamada aceita até 4.096 caracteres. Para roteiros longos, divida em partes.

### Desempenho
No seu notebook o VoiceStudio está rodando na **CPU**: cerca de 100 s para uma frase curta.
Se tiver placa de vídeo NVIDIA, ative a GPU em **Model Manager / Settings**. Isso acelera muito.

---

## API do VoiceStudio (automação)

Endereço local: `http://127.0.0.1:3900`. Não precisa de chave quando acessada do próprio PC.
Documentação interativa: **http://127.0.0.1:3900/docs**

A API é **compatível com a da OpenAI**, então qualquer biblioteca da OpenAI funciona
apontando o `base_url` para `http://127.0.0.1:3900/v1`.

| Endpoint | Uso |
|---|---|
| `POST /v1/audio/speech` | Texto → áudio (`input`, `voice`, `language`, `speed`, `seed`, `response_format`) |
| `POST /v1/audio/transcriptions` | Áudio → texto/legendas (`verbose_json` com tempo por palavra, `srt`, `vtt`) |
| `GET /v1/audio/voices` | Lista as vozes/perfis |
| `POST /batch/enqueue` | Fila de vários textos |
| `/mcp` | Servidor MCP: dá para conectar ao Claude e pedir "narre este roteiro" |

Exemplo direto no PowerShell:
```powershell
$body = @{ model="omnivoice"; input="Olá, mundo!"; voice="default"; language="pt"; response_format="wav" } | ConvertTo-Json
Invoke-WebRequest http://127.0.0.1:3900/v1/audio/speech -Method Post -ContentType "application/json" -Body $body -OutFile teste.wav
```

O script `scripts/narrar.mjs` já faz isso e também gera as legendas.

### Licença
O VoiceStudio é gratuito para uso próprio (AGPL-3.0). Para **trabalho pago para clientes**, o projeto oferece
uma licença comercial (VoiceStudio Pro). Verifique em voicestudio.sh/pro se for o seu caso.
O áudio gerado recebe uma marca d'água inaudível (AudioSeal).

---

## Editando a animação 3D
- A cena fica em `src/Video3D.tsx`. Use componentes do `@react-three/fiber` (`<mesh>`, luzes, câmera).
- **Regra de ouro:** toda animação deve depender de `useCurrentFrame()`. Nada de `useFrame`,
  `Date.now()` ou `requestAnimationFrame`. Senão o vídeo renderizado sai diferente da prévia.
- Modelos 3D (.glb) vão na pasta `public/` e são carregados com `useGLTF` do `@react-three/drei`
  (`npm i @react-three/drei`).
- Legendas: `src/Legendas.tsx` (cor de destaque, tamanho, posição).

## Problema conhecido: caminho longo no Windows
Se o render falhar com `chrome-headless-shell.exe ENOENT`, a pasta do projeto está com um caminho
longo demais (limite de 260 caracteres do Windows). Coloque o projeto num caminho curto (ex.: `C:\videos-3d`)
ou mapeie uma letra de unidade temporária:
```powershell
subst V: "C:\caminho\longo\videos-3d"; cd V:\; npm run render
```
