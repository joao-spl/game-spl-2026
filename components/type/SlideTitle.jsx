import React from 'react';
const SIZES = {
  mega: { fontSize: 'var(--size-mega)', lineHeight: 0.95, letterSpacing: '-0.02em' },
  section: { fontSize: 'var(--size-section)', lineHeight: 1.0, letterSpacing: 'var(--tracking-title)' },
  title: { fontSize: 'var(--size-title)', lineHeight: 'var(--leading-title)', letterSpacing: 'var(--tracking-title)' },
  'title-sm': { fontSize: 'var(--size-title-sm)', lineHeight: 1.1, letterSpacing: 'var(--tracking-title)' },
};
function rich(str) {
  return String(str).split('**').map((seg, i) => (i % 2 ? <b key={i} style={{ fontWeight: 700 }}>{seg}</b> : <React.Fragment key={i}>{seg}</React.Fragment>));
}
/** Título de slide em 2+ linhas mesclando Regular e **Bold**. */
export function SlideTitle({ lines = [], size = 'title', tone = 'ink', eyebrow, subtitle, align = 'left', style }) {
  const color = tone === 'white' ? 'var(--text-on-dark)' : 'var(--text-title)';
  return (
    <div style={{ fontFamily: 'var(--font-sans)', color, textAlign: align, display: 'flex', flexDirection: 'column', alignItems: align === 'right' ? 'flex-end' : align === 'center' ? 'center' : 'flex-start', ...style }}>
      {eyebrow ? <div style={{ fontSize: 'var(--size-eyebrow)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', marginBottom: 6 }}>{eyebrow}</div> : null}
      <div style={{ fontWeight: 400, margin: 0, textWrap: 'balance', ...SIZES[size] }}>
        {lines.map((l, i) => <div key={i}>{rich(l)}</div>)}
      </div>
      {subtitle ? <div style={{ fontSize: 'var(--size-body)', lineHeight: 'var(--leading-snug)', marginTop: 12 }}>{subtitle}</div> : null}
    </div>
  );
}
