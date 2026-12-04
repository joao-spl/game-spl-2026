import React from 'react';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
const FASES = { 1: 'bume-1-primeira-travessia', 2: 'bume-2-zona-de-descobertas', 3: 'bume-3-ponto-de-virada', 4: 'bume-4-topo-da-jornada' };
/** Moeda "bume" de uma fase. */
export function BumeToken({ phase = 1, size = 160, style }) {
  return <img src={assetBase() + 'bumes/' + (FASES[phase] || FASES[1]) + '.png'} alt="bume" style={{ width: size, height: size, display: 'block', ...style }} />;
}
