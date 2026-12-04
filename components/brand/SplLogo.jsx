import React from 'react';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
/** Assinatura SPL Engenharia (branca). */
export function SplLogo({ width = 220, style, alt = 'SPL Engenharia' }) {
  return <img src={assetBase() + 'logo/spl-engenharia-branco.png'} alt={alt} style={{ width, height: 'auto', display: 'block', ...style }} />;
}
