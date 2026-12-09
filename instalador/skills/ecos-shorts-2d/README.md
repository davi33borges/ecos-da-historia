# ecos-shorts-2d

Skill do Claude Code para criar os vídeos do canal **Ecos da História** no estilo de documentário ilustrado **2D vetorial**: **Shorts** (9:16, 60 a 70 s) e **vídeos longos** do YouTube (16:9, cerca de 8 min, com mapas antigos).

Novidades da versão 2: `references/longo-16x9.md` e `assets/longo/`, com o kit 16:9, o personagem romano configurável, o mapa-base do Mediterrâneo, os efeitos e o exemplo completo "A história de Roma em 8 minutos". Também `scripts/gerar-mapa.mjs`.

## O que ela faz
Do tema ao MP4: gancho → roteiro de 1 minuto com lista de planos → storyboard para aprovar → narração no Google AI Studio (voz Charon) → legendas palavra a palavra → cenas animadas no Remotion → conferência por imagens → render.

## Conteúdo
```
ecos-shorts-2d/
├── SKILL.md                     fluxo completo (o Claude lê primeiro)
├── references/
│   ├── estilo.md                análise visual das referências (câmera, animação, texto, ritmo)
│   ├── roteiro.md               estrutura do roteiro, regras e configuração da narração
│   ├── personagens.md           como montar personagens em marionete de recorte (SVG)
│   └── problemas.md             erros conhecidos e como evitar
├── assets/
│   ├── kit/kit.tsx              câmera, céu, nuvem, ondas, gaivota, legenda, HUD, textura, card CTA
│   ├── exemplo-cabral/          teste aprovado de 10 s com Pedro Álvares Cabral
│   └── storyboard-modelo.html   modelo de storyboard
└── scripts/
    ├── juntar-audios.mjs        junta os blocos de áudio e gera as legendas com tempo por palavra
    ├── gerar-sfx.mjs            gera efeitos sonoros por síntese (livres de direitos)
    ├── stills.mjs               renderiza quadros de conferência
    └── prancha.ps1              junta os quadros numa prancha
```

## Instalação
1. Descompacte em `%USERPROFILE%\.claude\skills\ecos-shorts-2d` (pessoal) ou em `<projeto>\.claude\skills\ecos-shorts-2d` (só no projeto).
2. Projeto Remotion 4 com `@remotion/google-fonts`, `@remotion/captions` e `undici` (este último para o `juntar-audios.mjs`).
3. VoiceStudio aberto (`127.0.0.1:3900`) para a transcrição das legendas.

## Uso
No Claude Code: *"Faz um Short sobre a chegada de Cabral ao Brasil"* ou *"Quero um vídeo curto 2D sobre Pompeia, gancho de contagem regressiva"*.
