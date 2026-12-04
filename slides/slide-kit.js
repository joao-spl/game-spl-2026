/* Escala o palco 1920×1080 para caber na janela. */
window.EXPEDICAO_ASSET_BASE = '../assets/';
window.DS_ROOT = '../';
window.fitStage = function () {
  const st = document.getElementById('stage'); if (!st) return;
  const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  st.style.transform = 'scale(' + s + ')';
};
window.addEventListener('resize', window.fitStage);
