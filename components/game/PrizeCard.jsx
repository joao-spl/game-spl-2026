import React from 'react';
import { BumesBadge } from './BumesBadge';
import { Tag } from './Tag';
import { ImageSlot } from '../brand/ImageSlot';
/** Card branco de prêmio da lojinha. */
export function PrizeCard({ image, name, bumes, tag, width = 300, style }) {
  const h = Math.round(width * 1.3);
  return (
    <div style={{ width, display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}>
      <div style={{ position: 'relative', width, height: h, background: 'var(--surface-card)', borderRadius: 'var(--radius-card)' }}>
        {image ? <img src={image} alt={name || ''} style={{ position: 'absolute', inset: '12%', width: '76%', height: '76%', objectFit: 'contain' }} /> : <ImageSlot width={Math.round(width * 0.76)} height={Math.round(h * 0.62)} shape="rounded" label="Foto do prêmio" fontSize={Math.round(width * 0.07)} style={{ position: 'absolute', left: '12%', top: '16%' }} />}
        {bumes != null ? <BumesBadge value={bumes} size={Math.round(width * 0.42)} style={{ position: 'absolute', top: -Math.round(width * 0.06), right: -Math.round(width * 0.06) }} /> : null}
        {tag ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: -18, display: 'flex', justifyContent: 'center' }}><Tag size={Math.round(width * 0.085)}>{tag}</Tag></div> : null}
      </div>
      {name ? <div style={{ marginTop: tag ? 34 : 18, fontFamily: 'var(--font-display)', fontSize: Math.round(width * 0.15), lineHeight: 0.95, color: '#fff', textAlign: 'center', textTransform: 'uppercase' }}>{name}</div> : null}
    </div>
  );
}
