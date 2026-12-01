const Q = new URLSearchParams(location.search);
const cv = document.getElementById('c'), g = cv.getContext('2d');
for (const w of [300, 400, 500, 600, 700]) await document.fonts.load(`${w} 40px Jost`);
const film = await import('./film.js');
window.DUR = film.DUR; window.EV = [];
window.TEXTS = t => film.texts(t);
window.render = async t => {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, 1280, 720);
  g.setTransform(2 / 3, 0, 0, 2 / 3, 0, 0);   // logical 1920x1080, raster 1280x720
  film.render(g, t, Q);
};
window.READY = true;
