import React from 'react';
/** Tabela transparente com fios brancos (slide "Ações"). */
export function DataTable({ columns = [], rows = [], widths, firstColBold = true, style }) {
  const cell = { padding: '18px 20px', fontSize: 'var(--size-body)', lineHeight: 1.25, color: 'var(--text-body)', verticalAlign: 'middle', textAlign: 'left' };
  return (
    <table style={{ borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', width: '100%', ...style }}>
      {widths ? <colgroup>{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup> : null}
      <thead><tr>{columns.map((c, i) => <th key={i} style={{ ...cell, fontWeight: 700, textAlign: 'center', borderBottom: 'var(--rule-on-ceu)', borderLeft: i ? 'var(--rule-on-ceu)' : 'none' }}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, ri) => <tr key={ri}>{r.map((v, ci) => <td key={ci} style={{ ...cell, fontWeight: ci === 0 && firstColBold ? 700 : 400, borderBottom: ri < rows.length - 1 ? 'var(--rule-on-ceu)' : 'none', borderLeft: ci ? 'var(--rule-on-ceu)' : 'none', textAlign: v === '--' ? 'center' : 'left' }}>{v}</td>)}</tr>)}</tbody>
    </table>
  );
}
