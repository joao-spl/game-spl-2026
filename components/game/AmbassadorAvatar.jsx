import React from 'react';
import { ImageSlot } from '../brand/ImageSlot';
const assetBase = () => (typeof window !== 'undefined' && window.EXPEDICAO_ASSET_BASE) || 'assets/';
/** Foto circular dentro da boia, com nome no topo e praça embaixo. */
export function AmbassadorAvatar({ photo, name, city, size = 300, style }) {
  const p = Math.round(size * 0.69);
  const label = { position: 'absolute', left: 0, right: 0, textAlign: 'center', color: '#fff', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: Math.max(14, Math.round(size * 0.066)), lineHeight: 1, whiteSpace: 'nowrap' };
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none', ...style }}>
      <img src={assetBase() + 'ilustracoes/boia.png'} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', left: (size - p) / 2, top: (size - p) / 2, width: p, height: p, borderRadius: '50%', overflow: 'hidden', background: 'var(--exp-marinho)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: Math.round(p * 0.3) }}>
        {photo ? <img src={photo} alt={name || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ImageSlot width={p - 18} height={p - 18} shape="circle" tone="light" label="Foto" fontSize={Math.round(p * 0.13)} />}
      </div>
      {name ? <div style={{ ...label, top: Math.round(size * 0.045) }}>{name}</div> : null}
      {city ? <div style={{ ...label, bottom: Math.round(size * 0.05) }}>{city}</div> : null}
    </div>
  );
}
