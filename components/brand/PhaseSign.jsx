import React from 'react';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
const FASES = { 1: '1-primeira-travessia', 2: '2-zona-de-descobertas', 3: '3-ponto-de-virada', 4: '4-topo-da-jornada' };
/** Placa de sinalização de uma fase (universo) do game. */
export function PhaseSign({ phase = 1, height = 320, style }) {
  const f = FASES[phase] || FASES[1];
  return <img src={assetBase() + 'placas/placa-' + f + '.png'} alt="" style={{ height, width: 'auto', display: 'block', ...style }} />;
}
