import React from 'react';
/** Rótulo curto acima de títulos ("FASE 1", "A expedição começou!"). */
export function Eyebrow({ children, caps = true, bold = false, tone = 'ink', style }) {
  return <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--size-eyebrow)', fontWeight: bold ? 700 : 400, textTransform: caps ? 'uppercase' : 'none', letterSpacing: caps ? 'var(--tracking-caps)' : 0, color: tone === 'white' ? 'var(--text-on-dark)' : 'var(--text-title)', ...style }}>{children}</div>;
}
