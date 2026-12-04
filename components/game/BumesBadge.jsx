import React from 'react';
/** Selo circular verde com a quantidade de bumes. */
export function BumesBadge({ value = 25, size = 132, label = 'BUMES', color = 'var(--accent-bumes)', style }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: color, color: '#fff', fontFamily: 'var(--font-display)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 0.86, textAlign: 'center', flex: 'none', ...style }}>
      <span style={{ fontSize: Math.round(size * 0.4) }}>{value}</span>
      <span style={{ fontSize: Math.round(size * 0.18) }}>{label}</span>
    </div>
  );
}
