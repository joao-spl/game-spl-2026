import React from 'react';
/** Espaço reservado tracejado para imagem a ser inserida depois (logo SPL, fotos). */
export function ImageSlot({ width = 240, height = 120, shape = 'rect', label = 'Logo SPL', tone = 'dark', fontSize, style }) {
  const line = tone === 'light' ? 'var(--exp-branco)' : 'var(--exp-marinho)';
  const radius = shape === 'circle' ? '50%' : shape === 'rounded' ? 24 : 8;
  const fs = fontSize || (typeof width === 'number' && typeof height === 'number' ? Math.max(14, Math.min(28, Math.round(Math.min(width, height) * 0.16))) : 20);
  return (
    <div style={{ width, height, borderRadius: radius, border: '3px dashed ' + line, background: tone === 'light' ? 'rgba(255,255,255,.08)' : 'rgba(35,40,100,.06)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 8, color: line, fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: fs, lineHeight: 1.15, letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase', flex: 'none', ...style }}>{label}</div>
  );
}
