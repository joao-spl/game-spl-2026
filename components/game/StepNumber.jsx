import React from 'react';
/** Círculo marinho numerado ("1.") com texto opcional. */
export function StepNumber({ n = 1, size = 104, children, layout = 'stack', style }) {
  const circle = <div style={{ width: size, height: size, flex: 'none', borderRadius: '50%', background: 'var(--accent-step)', color: 'var(--text-on-dark)', fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: Math.round(size * 0.38), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}.</div>;
  if (!children) return <div style={style}>{circle}</div>;
  return (
    <div style={{ display: 'flex', flexDirection: layout === 'row' ? 'row' : 'column', gap: layout === 'row' ? 32 : 20, alignItems: 'flex-start', ...style }}>
      {circle}
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--size-body)', lineHeight: 'var(--leading-body)', color: 'var(--text-body)', textWrap: 'pretty', minWidth: 0, overflowWrap: 'break-word' }}>{children}</div>
    </div>
  );
}
