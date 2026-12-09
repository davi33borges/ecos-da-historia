# Vídeo longo 16:9 (cerca de 8 minutos)

Mesmo estilo 2D dos Shorts, mas com a linguagem de vídeo longo, vista na gravação de referência e aprovada no vídeo de Roma (`assets/longo/exemplo-roma/`).

## O que muda em relação ao Short
| | Short 9:16 | Longo 16:9 |
|---|---|---|
| Quadro | 1080×1920 | 1920×1080 |
| Legenda | Palavra a palavra, dourada | **Nenhuma.** O texto vem de rótulos, citações e HUD |
| Personagem | Busto central, rosto a ~55% | Busto num terço (x ≈ 520 ou 1400), `scale 1.3`, `y ≈ 640` |
| Planos | 8 a 12 | 30 a 40 (um a cada 6–20 s) |
| Mapas | Raros | Muitos: rotas, expansões, divisões |
| Kit | `assets/kit/kit.tsx` | `assets/longo/kit16.tsx` |

## Arquivos para copiar no projeto (`src/<tema>2d/`)
- **`assets/longo/kit16.tsx`:**
  - `Camera` e `useMov` (zoom, deslocamento e tremor);
  - `Ceu`, `Nuvem`, `onda` e `Colina`;
  - arquitetura: `Coluna`, `Templo` (com queda), `Aqueduto` e `Casario`;
  - efeitos: `Chamas`, `Fumaca` e `Particulas` (neve, poeira, fagulhas, cinzas);
  - figurantes: `Figurante` (civil, soldado ou sombra) e `Elefante`;
  - `Busto`, que respira e pisca sozinho;
  - textos: `Hud`, `Rotulo`, `Citacao` (digitada) e `Contador`;
  - `Textura`;
  - mapas: `MapaFundo`, `Rota` e `CidadeMapa`.
- **`assets/longo/Romano.tsx`:** personagem configurável (pele, penteado, barba, grisalho, toga/armadura/túnica, faixa, capa, louros, elmo, objeto na mão) mais o `ELENCO` romano. Para outra época, copie e acrescente roupas no mesmo padrão (ver `references/personagens.md`).
  - O pescoço é só sugerido: a cabeça fica descida 85 px, com o queixo quase na gola. O usuário reprovou pescoço comprido e "cabeça flutuando".
- **`assets/longo/mapaBase.ts`:** costa real do Mediterrâneo, da Europa e do Oriente Próximo (Natural Earth, domínio público), já projetada para 1920×1080.
  - Para outra região, baixe `ne_110m_land.geojson` (pedindo autorização ao usuário).
  - Ajuste a janela em `scripts/gerar-mapa.mjs` e rode `node scripts/gerar-mapa.mjs`.
- **`assets/longo/Sons.tsx`:** efeitos posicionados por segundo. Gere os sons com `scripts/gerar-sfx.mjs`.

## Fluxo do vídeo longo
1. **Roteiro de 8 minutos.** Estrutura do canal: gancho → contexto → 5 a 7 momentos → virada → encerramento, com 1.100 a 1.300 palavras.
2. **Narração no AI Studio**, em blocos. Depois rode `juntar-audios.mjs` para gerar `narracao.wav` e `captions.json`. As legendas não aparecem na tela, mas os **tempos** delas definem os cortes.
3. **Lista de planos** (`planos.md`): tempo, plano, personagem/cenário, câmera, o que anima e HUD. Tire os tempos de `captions.json` buscando a frase ("segundo a lenda" → 17,8 s).
4. **Prancha do elenco** (`Elenco.tsx`) para o usuário aprovar antes das cenas.
5. **Cenas em 3 lotes** (`cenas1/2/3.tsx`). Depois de cada lote, gere imagens com `stills.mjs`, monte a prancha e corrija antes de seguir.
6. **Linha do tempo** em `<Tema>2D.tsx` (lista `PLANOS` com `de` e `fusao`). Corte seco por padrão, fusão só em salto no tempo e no encerramento.
7. **Render** no terminal do usuário: `npx remotion render src/index.ts <Id> out/<slug>.mp4`. Para 8 minutos, leva **cerca de 35 minutos** neste notebook e gera uns 145 MB.

## Textos na tela (estilo longo)
- **`Hud`** (canto superior esquerdo): ano ou data grande mais uma linha dourada ("218 a.C." / "ANÍBAL ATRAVESSA OS ALPES").
- **`Rotulo`**: nome de personagem ou lugar mais uma linha dourada. Não coloque o rótulo de uma pessoa sobre o busto de outra. Ex.: "ROMA ENVIA CRASSO" com o Espártaco na tela.
- **`Citacao`**: frase digitada em itálico com etiqueta da fonte ("SEGUNDO SUETÔNIO"). É o lugar de desfazer mitos ("SHAKESPEARE, NÃO AS FONTES ANTIGAS").
- **`Contador`** (canto superior direito): números da narração ("6.000 crucificados", "23 facadas", "+20 imperadores").
- **Ritmo (obrigatório):** nada parado por mais de 4 a 6 s. Componentes de ritmo do `kit16`:
  - `Cartao{em, ate, titulo, texto, icone, lado:"esq"|"dir", y}`: cartão escuro com faixa dourada que entra deslizando; padrão no canto inferior direito (`y = 760` a `820`). Use `lado="esq"` quando o busto estiver à direita.
  - `TextoPop{texto, em, ate, x, y, tam, cor, rot, fundo}`: frase carimbada com pop ("É MITO.", "MAS ELE CHEGA.", "UM AVISO.").
  - `Lista{itens:[[t, "TEXTO"], …], ate, x, y, tam}`: itens que entram um a um, no tempo da fala ("NEVE · FRIO · EMBOSCADAS").
  - `Selo{texto, sub, em, ate, x, y, r}`: selo redondo que gira ao entrar ("27 a.C.", "800 ANOS", "LATIM").
  - `Flash{em, cor}`: clarão curto de impacto (vermelho em morte ou facada, branco em desabamento).
  - `useMovK(dur, z0, z1, dx, dy, chaves)`: `useMov` com chaves `[t, z, x, y]` para punch-ins no meio do plano. Para centralizar um ponto px, use `x = 960 - px`.
- Exemplo aprovado de ritmo: os planos longos de `exemplo-roma/cenas1-3.tsx`, como os Idos de Março (35 s, com 9 eventos) e o Legado (câmera descendo pela lista).
- Não sobreponha HUD e rótulo no mesmo canto ao mesmo tempo. Use `ate`/`em` para alternar, ou desça o rótulo (`y = 330`).

## Mapas
- **Foco:** `useMapaFoco(lon, lat, z0, z1, dur)` centraliza um ponto e aproxima devagar. Zoom de 1,0 a 1,1 (Mediterrâneo inteiro), 1,6 (metade oeste) ou 2,5 (Itália).
- **Rotas:** `Rota` com `progresso = entre(t, a, b)` desenha o trajeto pontilhado. Os pontos são [lon, lat] reais.
- **Territórios:** polígono em [lon, lat] recortado pela costa (`clipPath` com `TERRA`) e revelado por um círculo que cresce a partir da capital. Para divisões, use duas metades com `corte` (longitude) e `afasta`.

## Kit da 2ª Guerra (`assets/longo/exemplo-stalingrado/`)
- **`Militar.tsx`**: personagem de 1942 no molde do Romano: penteados reais (`hitler`, `paraTras`, `lisoTras`, `entradas`, `volumoso`, `raspado`), bigode `escovinha`/`grosso`, quepe, Stahlhelm, SSh-40, pilotka, ushanka, capacete romeno; fardas alemã, soviética, de Stálin, de Göring e romena; golas, ombreiras e medalhas por posto. Sem suástica (só a águia), por causa da monetização. `ELENCO_STALINGRADO` traz a ficha de traços de cada um.
- **`kitSt.tsx`**: reexporta o kit16 e acrescenta `BustoM` (com `extra` para trocar o visual no meio da cena), mapa da Frente Leste (`MapaLeste`, rios, `Seta` grossa de ofensiva, `Area`, `CidadeL`, `focoMapa`), `Predio` (inteiro ou ruína), `Escombros`, `Fabrica`, `Aviao`, `Bomba`, `Explosao`, `Tanque` (Panzer/T-34), `Barco`, `Soldado` de corpo inteiro (anda, mira, rende, frio), `Poco`, `Bandeira`, `Estatua` (Pátria-Mãe).
- **Mapa de outra região:** `node scripts/gerar-mapa.mjs LON0 LON1 LAT1 LATREF saida.ts` (ex.: `6 62 61 51` para Berlim–Cáucaso).
- **Mapa com zoom alto:** passe tamanhos divididos pelo zoom (`tam={30 / z}`, `larg={26 / z}`, `traco={5 / z}`), senão legendas e setas ficam gigantes.
- **Conferência:** `node scripts/stills.mjs <Id> s1 s2 …` e depois `python scripts/prancha.py out/stills/lote.jpg 4 out/stills/<Id>-*.jpg` (prancha com o tempo em cada quadro).

## Esticar o vídeo com pausas de ação (aprovado no Dia D)
- **Regra revisada em 26/11/2026:** no Dia D (31 pausas) algumas pausas ficaram "sem sentido" para o usuário. Use **menos e mais curtas**: no máximo 1 a cada 40–60 s, de 2 a 4 s (até 6 s só no clímax). Só pause depois de uma frase com **momento visual forte** (explosão, revelação, rampa abrindo, frota surgindo, rendição) e escreva na lista de planos o que a pausa mostra. Nunca no meio de um raciocínio, depois de frase de transição, antes de um número que vem a seguir ou colada no pedido de like.
- O usuário prefere vídeos de 10 a 11 min **sem encher de fala**: insira silêncios de 2,5 a 6 s depois de frases que pedem cena (explosão, frota zarpando, paraquedas, tropas marchando) e preencha com ação contínua. **Nada parado**: câmera andando e 2 ou mais elementos em movimento.
- Fluxo: liste as frases em `pausas.txt` (`fim da frase|segundos`; `<início da frase|segundos` quando o transcritor esticar a palavra seguinte sobre o silêncio) → `python scripts/pausas-por-frase.py public/captions-sem-pausas.json pausas.txt` → `python scripts/inserir-pausas.py public/narracao.wav public/captions.json <saída>`. O script sempre parte do original (`*-sem-pausas.*`), então pode rodar de novo com outra lista.
- Depois confira: toda pausa tem de vir depois de pontuação. Se aparecer "No [pausa] fim", re-transcreva o trecho do áudio final para ver se o erro é só do tempo da palavra (foi o caso) e corrija o captions.json.
- Junte os blocos sem o VoiceStudio: `python scripts/juntar-wav.py audio-gemini public/narracao.wav` e depois `legendas-whisper.py`.
- **A voz do AI Studio inventou frases nos 2 vídeos** (Stalingrado: 28 s com despedida falsa; Dia D: uma frase com fato errado). Conferir sempre.

## Mapas de qualquer região (kit do Dia D, `assets/longo/exemplo-diad/`)
- Contorno detalhado: `public/geo/ne_10m_land.geojson` (Natural Earth, baixado com autorização). `node scripts/gerar-mapa.mjs LON0 LON1 LAT1 LATREF saida.ts 10m [tolerância px]` recorta a janela e simplifica (Europa inteira: tolerância 3,5; Canal: 1,2; praias: 1,0).
- `criaMapa(TERRA, proj)` em `kitD.tsx` devolve `Fundo`, `Seta` (com `tracejada`), `Area`, `Cidade`, `Marca`, `foco`, `useFoco` para qualquer mapa gerado.
- Kit 1944: `Mar` (com tempestade), `Ourico`, `Aspargo`, `Bunker`, `Penhasco`, `Higgins` (rampa abre), `Navio` (dispara), `C47` (faixas da invasão), `Paraquedista`, `Planador`, `Flak`, `Holofote`, `TanqueInflavel`, `Balao`, `Igreja`, `Ponte`, `Gaiteiro`, `Tropa`; tanques `alemao`, `t34` e `sherman` (estrela branca). **Cuidado com o lado**: tanque aliado nunca com a cruz alemã.
