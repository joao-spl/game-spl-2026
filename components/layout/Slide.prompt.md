Quadro base 1920×1080 de todo slide — escolha o fundo e o selo; posicione o conteúdo dentro (absoluto ou flex).
```jsx
<Slide background="ondas" badge="expedicao">
  <SlideTitle lines={["Uma **lojinha**", "ainda **maior**"]} size="title-sm" />
</Slide>
<Slide background="liso" badge="spl"><SlideTitle lines={["**Indicadores**", "estratégicos"]} /></Slide>
<Slide background="desfocado" phase={2} badge="none">…</Slide>
```
- Game → badge="expedicao"; resultados corporativos → badge="spl". Ilustrações e conteúdo ficam acima das ondas.
- Para escalar na tela, envolva com transform: scale() (ou use o deck-stage).
