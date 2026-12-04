import React from 'react';
const TONES = { laranja: 'var(--exp-laranja)', rosa: 'var(--exp-rosa)', verde: 'var(--exp-verde)', marinho: 'var(--exp-marinho)', azul: 'var(--exp-azul)' };
/** Etiqueta de destaque ("NOVIDADE!", "NOVO MODELO!", "MUDANÇA!"). */
export function Tag({ children = 'NOVIDADE!', tone = 'laranja', size = 28, style }) {
  return <span style={{ display: 'inline-block', background: TONES[tone] || tone, color: '#fff', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: size, lineHeight: 1.1, padding: '0.14em 0.5em', borderRadius: 'var(--radius-tag)', textTransform: 'uppercase', whiteSpace: 'nowrap', ...style }}>{children}</span>;
}
