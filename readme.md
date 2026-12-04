# A Grande Expedição SPL — Design System

Sistema visual do game interno **A Grande Expedição SPL** (SPL Engenharia, 2026), preparado para montar a **apresentação de fechamento de ano** (ritual *Check-out*, dezembro): resultados corporativos + resultados do game.

## Contexto
- **SPL Engenharia** — incorporadora e construtora (desde 1981), com praças em SP (capital, Campinas, Hortolândia, Indaiatuba, Jaguariúna, Limeira, Paulínia, Piracicaba, Santa Bárbara d’Oeste, Valinhos), MT (Sinop, Sorriso) e GO (Rio Verde).
- **O game ‘26** — uma expedição em 4 universos, um por trimestre:
  1. **A Primeira Travessia** (jan–mar) — mar, barco, bússola, boia
  2. **Zona de Descobertas** (abr–jun) — floresta, acampamento, fogueira
  3. **Ponto de Virada** (jul–set) — neve, iglu, pesca no gelo
  4. **No Topo da Jornada** (out–dez) — montanhas, bandeira SPL no cume
- Moeda: **bumes** (selo por fase). Prêmios: **lojinha** (trocas por bumes) + 2 grandes prêmios semestrais (top 3). Missões: Escritório, em grupo, Indiretos de obra, Operacional de obra. **Embaixadores** por praça. Cartela por trimestre.
- Rituais do ano: Check-in (jan) → Check-point (trimestral) → **Check-out (dez)**.

### Fontes recebidas (em `uploads/`)
Selo do game (PNG + PDF vetorial), 4 bumes, 4 placas, 4 cenários panorâmicos (JPG 9064×4277), 28 ilustrações PNG e o deck **“Apresentação - Check-in SPL.pdf”** (39 páginas, 960×540pt). Análise do deck: `source/NOTES.md`, páginas renderizadas em `source/pages/`.

## Índice
| Caminho | Conteúdo |
|---|---|
| `styles.css` | ponto de entrada — só `@import` dos tokens |
| `tokens/` | `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css` |
| `fonts/` | Montserrat, Host Grotesk, Lilita One (woff2, latin + latin-ext) |
| `assets/logo/` | `a-grande-expedicao.png/.pdf` (selo), `spl-engenharia-branco.png` |
| `assets/bumes/` | `bume-1…4-*.png` (moeda de cada fase) |
| `assets/placas/` | `placa-1…4-*.png` (sinalização das fases) |
| `assets/cenarios/` | `cenario-1…4-*.jpg` (2560px; originais em `uploads/`) + `*-desfocado.jpg` (1920px, já desfocadas — use estas no lugar de blur CSS, que não exporta para PPT) |
| `assets/ilustracoes/` | 28 objetos (`peixe`, `bussola`, `binoculo`, `boia`, `mochila`…) |
| `assets/texturas/` | ondas granuladas (`ondas-faixas-1/2/3`, `onda-crista`, `onda-curva-1/2`) e manchas (`mancha-floresta`, `mancha-neve`) |
| `guidelines/` | cards de fundamentos (cores, tipo, espaço, marca) |
| `components/` | `brand/`, `type/`, `game/`, `data/`, `layout/` (JSX + d.ts + prompt.md + card) |
| `slides/` | 13 modelos 1920×1080 derivados do deck |
| `SKILL.md` | instruções para uso como Agent Skill |

### Componentes
- **brand/** `ImageSlot` (espaço reservado p/ logo SPL e fotos), `ExpedicaoLogo`, `SplLogo`, `PhaseSign` (placa), `BumeToken` (moeda), `Illustration`
- **type/** `SlideTitle` (Regular + **Bold**), `Eyebrow`
- **game/** `StepNumber`, `BumesBadge`, `Tag`, `PrizeCard`, `AmbassadorAvatar`
- **data/** `KpiStat`, `BarChart`, `DataTable`
- **layout/** `Slide` (quadro 1920×1080 com fundos e selo)

Assets dos componentes resolvem por `window.EXPEDICAO_ASSET_BASE` (padrão `assets/`) — copie a pasta `assets/` para o projeto consumidor.

### Slides (`slides/`)
01 capa do game · 02 capa institucional · 03 divisor de seção · 04 título + texto · 05 passos numerados · 06 indicadores (gráficos) · 07 resultados em destaque · 08 tabela “Ações” · 09 lojinha · 10 embaixadores · 11 abertura de fase · 12 recap de trimestre · 13 encerramento. Números de 07 são placeholders; 06 usa a série real 2021–2025 do deck.

---

## Content fundamentals
- **Idioma:** português do Brasil. **Pessoa:** fala direto com o colaborador em **“você”** (“Você irá receber uma cartela intransferível”, “Você está pronto para descobrir?”); a empresa fala como **“nós”** (“iremos disponibilizar”, “Os nossos embaixadores”).
- **Tom:** caloroso, entusiasmado, de aventura. Metáforas de expedição em todo lugar: *mochilas prontas, bússolas calibradas, mapas em mãos, travessia, desbravar, universo, destino, topo*. Regras são explicadas com clareza e sem jargão, mas com destaques em **bold**.
- **Caixa:** títulos em *sentence case*, curtos, quebrados em 2–3 linhas (“Uma dinâmica / ainda mais / eletrizante”). Caixa alta só no letreiro (placas, selos “25 BUMES”, etiquetas “NOVIDADE!”, nomes de prêmios) e em rótulos (“FASE 1”, “CORPORATIVO”).
- **Pontuação:** títulos sem ponto final; perguntas e exclamações para engajar (“Vamos explorar os desafios de ‘26 juntos?”, “A expedição começou!”). Etiquetas sempre com “!”.
- **Ano:** sempre abreviado com aspa curva — **‘25, ‘26** (U+2018). Datas: “31/jan”, “janeiro/26”, “1º trimestre”.
- **Números:** padrão pt-BR — 1.201 · 15,65% · R$5 mil · R$ 752.470.
- **Vocabulário do game:** bumes, cartela, missão, lojinha, embaixadores, universo, trimestre, prêmio semestral, ranking, check-point.
- **Emoji:** nunca.

## Visual foundations
- **Cor:** paleta chapada e saturada tirada das ilustrações — marinho `#232864`, azul `#0F9BD8`, verde `#00B05B`, laranja `#F15D36`, rosa `#F05070` + branco. O **céu `#71B3E0`** é o fundo de praticamente todo slide. Texto em marinho de tinta (`#00185C` títulos, `#232B57` corpo) ou branco. Corporativo: ciano `#00B0F0` com xadrez marinho `#232B57` (só na capa institucional). Mapa estratégico usa 5 cores de perspectiva (`--persp-*`) — restritas a estratégia/OKRs.
- **Tipografia:** Montserrat em todo texto vivo; títulos mesclam Regular e **Bold** na mesma frase (“Uma **lojinha** ainda **maior**”). Host Grotesk para rótulos/valores de gráficos. O letreiro arredondado das placas/selo é arte (não fonte) — aproximado por Lilita One.
- **Fundos:** céu chapado + **ondas brancas granuladas** (faixas onduladas e curvas de onda quebrando) na metade inferior; ilustrações por cima. Cenários panorâmicos em tela cheia abrem cada fase; cenário **desfocado** anuncia trimestres futuros/recaps. Divisores de seção usam um objeto **gigante recortado** sangrando pela borda esquerda.
- **Textura / imagem:** estética de ilustração plana com **granulado (stipple/riso)** que escurece as formas em direção ao marinho; gradientes só dentro das ilustrações e placas (ex.: verde→marinho), nunca como fundo de UI. Paleta fria (azuis) com acentos quentes (laranja/rosa). Sem fotos, exceto pessoas (embaixadores) e produtos (lojinha).
- **Formas:** círculos (passos, selos de bumes, avatares na boia), cards brancos com cantos bem arredondados (r=40px), etiquetas retangulares (r=6px), manchas orgânicas (pipeline). Objetos levemente inclinados (−10° a 15°).
- **Cards:** brancos, sem borda, **sem sombra**; selo verde de bumes sobrepondo o canto superior direito; etiqueta laranja sobre a borda inferior; nome em letreiro branco abaixo do card.
- **Linhas:** tabelas transparentes com fios brancos de 2px; metas em gráficos como linha rosa tracejada.
- **Sombras / transparência / blur:** UI chapada, sem sombras nem vidro. Transparência só nas texturas de onda. Blur só no cenário desfocado (teaser).
- **Layout:** quadro 16:9 (1920×1080), margens ~80px; título no canto superior esquerdo; selo do game (240px) no superior direito em slides do game, assinatura SPL branca em slides corporativos. Composição assimétrica: título/texto à esquerda, ilustração ou dados à direita; ondas ancoradas embaixo.
- **Gráficos:** barras chapadas sem eixos/grade, anos anteriores cinza `#7F7F7F`, ano atual marinho, valor sobre a barra, meta rosa `#E93F64` tracejada.
- **Animação:** o material de origem é estático (PDF). Se animar, use entradas suaves (fade + subida curta, `--ease-out`, ~400ms), ondas com leve deriva horizontal; nada de bounce exagerado.
- **Hover / press:** não há UI interativa na fonte. Para links em HTML: marinho → azul `#0F9BD8` no hover; pressão = leve escurecimento. Evite opacidade em texto.

## Iconography
- **Não há fonte de ícones** no material: a “iconografia” são as **28 ilustrações PNG** granuladas (`assets/ilustracoes/`), as **placas** e os **bumes**. Use-as como ícones grandes/acentos; nunca redesenhe nem recolora.
- Itens recorrentes por papel: bússola/rosa dos ventos (direção, regras), binóculo/luneta (visão, “um olhar”), mapa (prêmios, caminho), boia (moldura de pessoas), mochila/bota (preparação), barco (fase 1), fogueira/cabana (fase 2), iglu/floco/pesca (fase 3), montanhas/bandeira (fase 4).
- Páginas corporativas do deck usam pequenos pictogramas de linha (mapa estratégico) e o símbolo SPL — não fornecidos como arquivo; não reproduzidos.
- Emoji e caracteres unicode como ícone: **não usar**. O ✓ marinho dos selos de bumes é arte e não foi reproduzido.

## Substituições e pendências
- **Fonte do letreiro** (placas, selo, “25 BUMES”, “NOVIDADE!”): arte rasterizada, fonte original desconhecida → **Lilita One** (Google Fonts) como substituta em `--font-display`.
- **Logo SPL e fotos:** nos modelos ficam apenas **espaços reservados** tracejados (`ImageSlot`: “LOGO SPL”, “FOTO”, “FOTO DO PRÊMIO”) para inserir as imagens oficiais depois, no PowerPoint. A assinatura extraída do deck (`assets/logo/spl-engenharia-branco.png`, só branca) segue em `SplLogo`, mas não é usada nos modelos. **Texturas de onda e manchas** extraídas do deck (PNG com transparência).
- `--surface-box` (#F2F2F2) das caixas do mapa estratégico é aproximado.

## Intentional additions
- `card-loader.js` / `slides/slide-kit.js` — utilitários de preview (carregam o bundle ou transpilam os JSX localmente; escalam o palco 1920×1080).
- `KpiStat` e o slide 07 (resultados em destaque) — composição nova a partir do estilo “VGV total” do deck, para o fechamento do ano.
