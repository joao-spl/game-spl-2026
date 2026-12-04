import React from 'react';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
/** Objeto ilustrado da expedição (PNG com transparência). */
export function Illustration({ name = 'bussola', width, height, rotate = 0, style, alt = '' }) {
  return <img src={assetBase() + 'ilustracoes/' + name + '.png'} alt={alt} style={{ width: width ?? 'auto', height: height ?? 'auto', display: 'block', transform: rotate ? 'rotate(' + rotate + 'deg)' : undefined, ...style }} />;
}
