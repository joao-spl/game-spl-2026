import React from 'react';
import { ImageSlot } from '../brand/ImageSlot';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
const CEN = { 1: '1-primeira-travessia', 2: '2-zona-de-descobertas', 3: '3-ponto-de-virada', 4: '4-topo-da-jornada' };
const T = (f) => assetBase() + 'texturas/' + f + '.png';
const LAYERS = {
  ondas: [
    { f: 'ondas-faixas-1', s: { left: '-3%', top: '50%', width: '52%' } },
    { f: 'ondas-faixas-2', s: { left: '47%', top: '42%', width: '56%' } },
    { f: 'onda-curva-1', s: { left: '-4%', top: '54%', width: '30%' } },
    { f: 'onda-crista', s: { right: '-6%', top: '64%', width: '50%' } },
  ],
  calmo: [
    { f: 'ondas-faixas-3', s: { left: '-2%', top: '62%', width: '54%' } },
    { f: 'ondas-faixas-3', s: { left: '50%', top: '58%', width: '54%' } },
  ],
};
const BG = { ondas: 'var(--surface-slide)', calmo: 'var(--surface-slide)', liso: 'var(--surface-slide)', corporativo: 'var(--surface-corporativo)', marinho: 'var(--surface-escuro)', cenario: 'var(--surface-slide)', desfocado: 'var(--surface-slide)' };
/** Quadro de slide 1920×1080 com fundo da expedição, selo no canto e área de conteúdo. */
export function Slide({ background = 'ondas', phase = 1, badge = 'expedicao', padding = '72px 80px', width = 1920, height = 1080, children, style }) {
  const layers = LAYERS[background] || [];
  const cen = assetBase() + 'cenarios/cenario-' + (CEN[phase] || CEN[1]) + '.jpg';
  const cenBlur = assetBase() + 'cenarios/cenario-' + (CEN[phase] || CEN[1]) + '-desfocado.jpg';
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', background: BG[background] || BG.ondas, fontFamily: 'var(--font-sans)', color: 'var(--text-body)', flex: 'none', ...style }}>
      {background === 'cenario' ? <img src={cen} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : null}
      {background === 'desfocado' ? <img src={cenBlur} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : null}
      {layers.map((l, i) => <img key={i} src={T(l.f)} alt="" style={{ position: 'absolute', height: 'auto', pointerEvents: 'none', ...l.s }} />)}
      {badge === 'expedicao' ? <img src={assetBase() + 'logo/a-grande-expedicao.png'} alt="A Grande Expedição SPL" style={{ position: 'absolute', top: 44, right: 64, width: 'var(--slide-badge-w)', zIndex: 2 }} /> : null}
      {badge === 'spl' ? <ImageSlot width={220} height={96} label="Logo SPL" style={{ position: 'absolute', top: 56, right: 72, zIndex: 2 }} /> : null}
      <div style={{ position: 'absolute', inset: 0, padding, boxSizing: 'border-box', zIndex: 1 }}>{children}</div>
    </div>
  );
}
