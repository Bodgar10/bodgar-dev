/* Común al hub y a /talleres/: color de la barra, fechas que caducan y mosaicos. */
(function () {
  "use strict";
  var quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // data-hasta: se oculta al pasar la fecha. data-desde: aparece desde esa fecha.
  document.querySelectorAll("[data-hasta]").forEach(function (e) { if (Date.now() > Date.parse(e.dataset.hasta)) e.hidden = true; });
  document.querySelectorAll("[data-desde]").forEach(function (e) { e.hidden = Date.now() <= Date.parse(e.dataset.desde); });

  // La barra toma el color de la sección que tiene debajo.
  var barra = document.querySelector(".barra"), zonas = [].slice.call(document.querySelectorAll("[data-barra]"));
  function pinta() {
    var c = "azul";
    zonas.forEach(function (z) { if (z.getBoundingClientRect().top <= 40) c = z.dataset.barra; });
    ["azul", "claro", "sol", "noche", "salvia"].forEach(function (k) { barra.classList.toggle(k, k === c); });
  }
  addEventListener("scroll", pinta, { passive: true }); pinta();

  // Las imágenes se destapan por celdas, desde una esquina, al entrar en pantalla.
  if (quieto || !("IntersectionObserver" in window)) return;
  document.querySelectorAll(".obra figure,.quien figure,.maestro figure,.sistemas figure").forEach(function (f) {
    var c = document.createElement("canvas"), g = c.getContext("2d"), n = 16, m;
    c.className = "mosaico"; f.appendChild(c);
    var color = f.dataset.color || "#ffffff", W, H;
    function mide() { W = c.width = f.clientWidth; H = c.height = f.clientHeight; g.fillStyle = color; g.fillRect(0, 0, W, H); }
    mide();
    new IntersectionObserver(function (es, io) {
      if (!es[0].isIntersecting) return;
      io.disconnect(); mide();
      var lado = W / n; m = Math.ceil(H / lado);
      var orden = []; for (var i = 0; i < n * m; i++) orden.push(((i % n) / n + (1 - Math.floor(i / n) / m)) * .32 + Math.random() * .3);
      var t0 = performance.now();
      (function paso(t) {
        var p = (t - t0) / 1300; g.clearRect(0, 0, W, H); g.fillStyle = color;
        for (var i = 0; i < orden.length; i++) {
          var k = 1 - Math.min(1, Math.max(0, (p - orden[i]) / .16)); if (!k) continue;
          var s = lado * k + (k === 1 ? 1 : 0); g.fillRect((i % n) * lado + (lado - s) / 2, Math.floor(i / n) * lado + (lado - s) / 2, s, s);
        }
        if (p < 1.15) requestAnimationFrame(paso); else c.remove();
      })(t0);
    }, { threshold: .25 }).observe(f);
  });
})();
