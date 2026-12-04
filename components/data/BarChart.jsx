import React from 'react';
/** Barras simples: anos anteriores em cinza, último em marinho, meta rosa tracejada. */
export function BarChart({ title, data = [], target, height = 300, barWidth = 64, gap = 18, highlight = 'last', style }) {
  const max = Math.max(...data.map(d => d.value), target ? target.value : 0) || 1;
  const plot = height;
  const font = { fontFamily: 'var(--font-data)', color: 'var(--text-title)' };
  const hiIdx = highlight === 'last' ? data.length - 1 : highlight;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 16, ...font, ...style }}>
      {title ? <div style={{ fontWeight: 700, fontSize: 26, textAlign: 'center', lineHeight: 1.15 }}>{title}</div> : null}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap, height: plot + 40 }}>
        {data.map((d, i) => {
          const h = Math.round((d.value / max) * plot);
          const hi = i === hiIdx;
          const tgt = hi && target;
          return (
            <div key={i} style={{ position: 'relative', width: barWidth, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
              {tgt ? <div style={{ position: 'absolute', bottom: Math.round((target.value / max) * plot), left: -10, right: -10, borderTop: 'var(--rule-meta)' }}><div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', fontSize: 24, fontWeight: 700, color: 'var(--data-meta)' }}>{target.label ?? target.value.toLocaleString('pt-BR')}</div></div> : null}
              {!tgt || Math.abs(target.value - d.value) / max > 0.12 ? <div style={{ fontSize: 24, marginBottom: 6, fontWeight: hi ? 700 : 400 }}>{d.display ?? d.value}</div> : null}
              <div style={{ width: '100%', height: h, background: hi ? 'var(--data-atual)' : 'var(--data-passado)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
                {tgt && Math.abs(target.value - d.value) / max <= 0.12 ? <span style={{ color: '#fff', fontSize: 22, fontWeight: 700, marginTop: 8 }}>{d.display ?? d.value}</span> : null}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap, marginTop: -6 }}>
        {data.map((d, i) => <div key={i} style={{ width: barWidth, textAlign: 'center', fontSize: 24, fontWeight: i === hiIdx ? 700 : 400 }}>{d.label}</div>)}
      </div>
    </div>
  );
}
