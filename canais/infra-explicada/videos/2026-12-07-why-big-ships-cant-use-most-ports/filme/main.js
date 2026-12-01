const Q = new URLSearchParams(location.search);
const cv = document.getElementById('c'), g = cv.getContext('2d');
for (const w of [300, 400, 500, 600, 700]) await document.fonts.load(`${w} 40px Jost`);
const film = await import('./film.js');
window.DUR = film.DUR; window.EV = [];
window.TEXTS = t => film.texts(t);
window.IMGC = new Map(); window.IMG = u => window.IMGC.get(u);
const loadImg = u => new Promise(r => { if (window.IMGC.has(u)) return r(); const im = new Image(); im.onload = () => { window.IMGC.set(u, im); r(); }; im.onerror = r; im.src = u; });
window.render = async t => {
  await Promise.all((film.needed?.(t) || []).map(loadImg));
  if (window.IMGC.size > 60) for (const k of [...window.IMGC.keys()].slice(0, 30)) window.IMGC.delete(k);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, 1280, 720);
  g.setTransform(2 / 3, 0, 0, 2 / 3, 0, 0);   // logical 1920x1080, raster 1280x720
  film.render(g, t, Q);
};
window.READY = true;
