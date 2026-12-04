import React from 'react';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
/** Selo oficial "A Grande Expedição SPL". */
export function ExpedicaoLogo({ width = 240, style, alt = 'A Grande Expedição SPL' }) {
  return <img src={assetBase() + 'logo/a-grande-expedicao.png'} alt={alt} style={{ width, height: 'auto', display: 'block', ...style }} />;
}
