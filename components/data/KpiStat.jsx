import React from 'react';
/** Número de destaque com rótulo e prefixo pequeno ("VGV total R$ 752.470"). */
export function KpiStat({ label, value, prefix, suffix, size = 96, tone = 'ink', align = 'left', style }) {
  const color = tone === 'white' ? 'var(--text-on-dark)' : 'var(--text-title)';
  return (
    <div style={{ fontFamily: 'var(--font-sans)', color, display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start', ...style }}>
      {label ? <div style={{ fontWeight: 700, fontSize: Math.round(size * 0.42), lineHeight: 1.1 }}>{label}</div> : null}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontWeight: 700, lineHeight: 1 }}>
        {prefix ? <span style={{ fontSize: Math.max(24, Math.round(size * 0.26)), marginTop: Math.round(size * 0.1) }}>{prefix}</span> : null}
        <span style={{ fontSize: size, letterSpacing: '-0.01em' }}>{value}</span>
        {suffix ? <span style={{ fontSize: Math.max(24, Math.round(size * 0.4)), alignSelf: 'flex-end', marginBottom: Math.round(size * 0.08) }}>{suffix}</span> : null}
      </div>
    </div>
  );
}
