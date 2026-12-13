/* Survey configuration.
   Questions, settings and branding are NOT stored here. They are loaded
   live from the Google Sheet, and only for a valid survey link (?c=CODE). */
const API_URL = 'https://script.google.com/macros/s/AKfycbwsRXnMtfzYFc3TmRZuFpnDROI3C9AwgkYhxCNNfaRJmgLtBHvCYmQBT4JNNoNhMavY/exec';

function splitList(s) { return String(s || '').split(',').map(x => x.trim()).filter(Boolean); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function maturityFor(score, cfg) {
  if (score == null || isNaN(score) || !cfg || !cfg.maturity) return null;
  const s = Math.round(score * 100) / 100, bands = cfg.maturity;
  for (const b of bands) if (s >= Number(b.min) && s <= Number(b.max)) return b;
  return s < Number(bands[0].max) ? bands[0] : bands[bands.length - 1];
}
