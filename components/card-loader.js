/* Card helper: usa o bundle do design system se existir; senão transpila os .jsx (preview local). */
window.EXPEDICAO_ASSET_BASE = window.EXPEDICAO_ASSET_BASE || '../../assets/';
window.loadDS = async function (files) {
  const root = window.DS_ROOT || '../../';
  try {
    const r = await fetch(root + '_ds_bundle.js', { method: 'HEAD' });
    if (r.ok) await new Promise((res) => { const s = document.createElement('script'); s.src = root + '_ds_bundle.js'; s.onload = res; s.onerror = res; document.head.appendChild(s); });
  } catch (e) {}
  for (const k of Object.keys(window)) {
    try { const v = window[k]; if (v && typeof v === 'object' && !Array.isArray(v) && v.Slide && v.SlideTitle && v.BumesBadge) return v; } catch (e) {}
  }
  const ns = {};
  for (const f of files) {
    let src = await (await fetch(f)).text();
    src = src.replace(/^import .*$/mg, '').replace(/export function /g, 'function ');
    const name = f.split('/').pop().replace('.jsx', '');
    const code = Babel.transform(src + '\nreturn ' + name + ';', { presets: ['react'], parserOpts: { allowReturnOutsideFunction: true } }).code;
    ns[name] = new Function('React', ...Object.keys(ns), code)(React, ...Object.values(ns));
  }
  return ns;
};
