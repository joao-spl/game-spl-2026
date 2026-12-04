# Working notes (source analysis) — internal

Deck: source/checkin-deck.pdf ("Apresentação - Check-in SPL", 39 pages, 960x540pt). Rendered pages: source/pages/page-NN.jpg (1280x720). Render trick: pdf.js page.render({intent:'print'}) (rAF hangs otherwise).

## Fonts (from embedded PDF fonts)
- Montserrat Regular/Bold/Italic — ALL live slide text (titles, body, tables).
- Host Grotesk Regular/Bold — chart labels/values + "Check-in 2026" cover wordmark.
- Display lettering (signs, logo, BUMES badges, NOVIDADE! tags, product names) is ARTWORK only (raster). Substitute: Lilita One (flag to user).

## Colors
Illustration palette (exact, sampled from PNGs): navy #232864, blue #0F9BD8, green #00B05B, orange #F15D36, pink #F05070, white.
Deck fills: sky bg #71B3E0 (rgb 113,179,224); title ink #00185C; text navy #232B57; deep navy #021236; chart grays #7F7F7F (past-year bars) #6C6C6C #B0B0B0 #D9D9D9; target/meta pink #E93F64.
Strategic-map perspective colors (corporate pages 15/16): Financeiro #46257A, Mercado #F18818 (#EF7D00), Imagem e Reputação #E93F64, Processos e Tecnologia #007C5F, Patrimônio Humano #254295. Box fill #F2F2F2-ish white cards.
Corporate cover: cyan bg (~#00AEEF, sample) + navy checker pattern + giant SPL symbol; white "SPL ENGENHARIA" wordmark.

## Type scale (deck pt → px at 1920x1080 = ×2)
Title 30pt→60px (2 lines, mixed Regular/Bold: "Uma **lojinha** / ainda **maior**", "**Indicadores** / estratégicos").
Section divider 60pt→120px ("Um olhar / **em ‘25**", "O game / **‘26**").
Mega word "Ações" ~90pt→180px bold + "janeiro/26" regular below right.
Body 12pt→24px; caption 10pt→20px; eyebrow "FASE 1" regular caps ~10pt.
Margins ~40pt → 80px. Title at top-left. Game badge top-right (~120pt wide); corporate slides: white SPL wordmark top-right.

## Slide patterns seen
1 corporate cover (cyan + checker + SPL symbol, "Check-in 2026" Host Grotesk). 3 game collage cover (4 blurred scenario strips + logo center).
Section divider: giant cropped illustration bleeding left (binoculars/corda/lamparina/boia) + 2-line title right (Regular line + Bold line, 120px).
Content: sky bg + white grain waves (bands + curls) bottom; fish/compass/binoculars accents; badge top-right.
Numbered steps: navy circles (~70px) with white bold "1." + body text.
Prize cards (lojinha): white rounded cards r≈30px, product photo, green circle "XX BUMES" (white display) + navy checkmark, orange tag "NOVIDADE!"/"NOVO MODELO!" (white italic display), product name white display caps below.
Ambassadors: photo inside Boia (life ring) with name on top + city bottom (white bold small).
Table (Ações): transparent bg, white 1px rules, header bold centered, Montserrat 12pt navy.
Charts: gray bars past years, navy current year bar, pink dashed target line + pink value; Host Grotesk labels.
Pipeline: big green/navy grain blob, white circles with project names, text white.
Phase intro: full scenario + "FASE 1" eyebrow + title. Teasers 2º/3º/4º trimestre: blurred scenario + white bold centered label.
Closing: "A expedição começou!" eyebrow + white bold question + big logo + fish.

## Extracted textures (decoded w/ SMask, Matte un-premultiplied)
source/pdf-images/flate-262 (wave bands 1186x1498), flate-265 (bands 1046x1497), flate-426 (bands 1021x927), flate-436 (crest 1242x539), flate-439 (curl 595x949), flate-552 (curl 593x950).
Masked JPEGs (need SMask decode): img08 binoculars crop (obj 66/67), img09 corda crop (255/256), img15 lamparina crop (394/395), img17 boia crop (419/420), img10 green-navy blob 2665x1138 (268/269), img12 white snow blob 3330x1320 (307/308).

## Game facts
A Grande Expedição SPL (2026). 4 universes (1 per quarter): 1 A Primeira Travessia (mar/barco), 2 Zona de Descobertas (floresta/acampamento), 3 Ponto de Virada (neve/iglu), 4 No Topo da Jornada (montanha). Currency: bumes. Lojinha (shop). Cartela (card) per quarter. Missões: Escritório, em grupo, Indiretos de obra, Operacional de obra. Prêmios semestrais top 3 (R$5 mil / 3 mil / 2 mil). Embaixadores per praça. Rituals: Check-in (jan), Check-point, Check-out (dez = year-end).
Copy tone: 2nd person "você", warm, adventurous metaphors (mochilas prontas, bússolas calibradas), questions ("Você está pronto para descobrir?"), sentence case titles, ‘26 apostrophe year, no emoji.
