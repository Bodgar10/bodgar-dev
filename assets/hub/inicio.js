/* El campo de celdas de la portada.
 * Cada celda es un registro suelto. Cada [data-forma] es una escena con su
 * acomodo; al bajar, las celdas vuelan de una escena a la siguiente.
 * Los acomodos se dan en coordenadas 0..1 dentro del rectángulo de la escena. */
(function () {
  "use strict";
  var c = document.getElementById("campo"), g = c.getContext("2d");
  var quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var W, H, N, D, formas = {}, escenas = [], bandas = [];
  var tapado = [].slice.call(document.querySelectorAll('.portada h1 span,.portada .texto,.portada .acciones'));
  var raton = { x: -999, y: -999, visto: 0 };
  var giro = "fisio", giroAntes = "fisio", giroT = -1e9;

  var semilla = 7; function az() { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; }
  function suave(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  function mezcla(a, b, t) { return a + (b - a) * t; }

  // Reparte N celdas entre rectángulos [x,y,w,h,acento] según su área y los tapiza.
  function tapiza(rects, n, asp) {
    var area = 0, out = []; rects.forEach(function (r) { area += r[2] * r[3]; });
    rects.forEach(function (r, i) {
      var q = i === rects.length - 1 ? n - out.length : Math.min(n - out.length, Math.max(1, Math.round(n * r[2] * r[3] / area)));
      if (q <= 0) return;
      var col = Math.max(1, Math.round(Math.sqrt(q * r[2] * asp / r[3]))), fil = Math.max(1, Math.floor(q / col)), cw = r[2] / col, ch = r[3] / fil;
      for (var k = 0; k < q; k++) out.push({ x: r[0] + (k % col + .5) * cw, y: r[1] + (Math.floor(k / col) + .5) * ch, w: cw * .8, h: ch * .8, r: 0, a: k < col * fil ? r[5] || 1 : 0, s: r[4] ? 1 : 0 });
    });
    while (out.length < n) out.push(Object.assign({}, out[out.length % 50]));
    return out;
  }
  // Mantiene el dibujo cuadrado dentro de una escena de proporción asp.
  function cuadro(x, y, w, h, asp, s) { var k = asp > 1 ? 1 / asp : 1, j = asp > 1 ? 1 : asp; return [.5 + (x - .5) * k, .5 + (y - .5) * j, w * k, h * j, s]; }

  var hacer = {
    desorden: function (n, asp) {
      var o = []; for (var i = 0; i < n; i++) {
        var x = az(), y = Math.pow(az(), .9), t = 4 + az() * 11, arriba = y < .5;
        o.push({ x: arriba ? x : .3 + .7 * Math.sqrt(x), y: y, pw: t * (1 + az() * 1.8), ph: t * .8, r: (az() - .5) * 2.6, a: arriba || x > .55 ? .3 + az() * .65 : .12 + az() * .16, s: az() < .07 ? 1 : 0, f: az() * 6.28 });
      } return o;
    },
    agentes: function (n, asp) {
      var r = [], lineas = Math.round(n * .2), pts = [];
      r.push(cuadro(.38, .38, .24, .24, asp, 1));
      for (var i = 0; i < 6; i++) { var a = i / 6 * 6.2832 - 1.5708, x = .5 + Math.cos(a) * .4, y = .5 + Math.sin(a) * .4; pts.push([x, y]); r.push(cuadro(x - .075, y - .075, .15, .15, asp, 0)); }
      var o = tapiza(r, n - lineas, asp);
      for (var k = 0; k < lineas; k++) { var p = pts[k % 6], A = cuadro(.5, .5, 0, 0, asp), B = cuadro(p[0], p[1], 0, 0, asp); o.push({ x: A[0], y: A[1], pw: 5, ph: 5, r: 0, a: .9, s: k % 5 === 0 ? 1 : 0, via: [A[0], A[1], B[0], B[1], k / lineas, k % 2] }); }
      return o;
    },
    fisio: function (n, asp) { // agenda de la semana, con los huecos llenos en acento
      var r = []; for (var d = 0; d < 6; d++) for (var h = 0; h < 9; h++) { if ((d * 7 + h * 5) % 11 === 0) continue; r.push([d / 6 + .012, h / 9 + .01, 1 / 6 - .024, 1 / 9 - .02, (d * 5 + h * 3) % 13 === 0, (d + h) % 3 ? 1 : .55]); }
      return tapiza(r, n, asp);
    },
    dientes: function (n, asp) { // dos arcadas de 16 piezas
      var r = []; [0, 1].forEach(function (b) { for (var i = 0; i < 16; i++) { var a = Math.PI * (i + .5) / 16, m = Math.abs(i - 7.5) / 7.5, s = .062 + m * .032, x = .5 - Math.cos(a) * .42, y = b ? .56 + Math.sin(a) * .36 : .44 - Math.sin(a) * .36; r.push(cuadro(x - s / 2, y - s / 2, s, s, asp, b === 1 && (i === 3 || i === 4))); } });
      return tapiza(r, n, asp);
    },
    sesion: function (n, asp) { // reloj: 50 minutos de sesión, 10 de descanso
      var o = [], an = Math.ceil(n / 60); for (var i = 0; i < n; i++) { var m = i % 60, k = Math.floor(i / 60) / an, a = m / 60 * 6.2832 - 1.5708, R = .22 + k * .25, p = cuadro(.5 + Math.cos(a) * R, .5 + Math.sin(a) * R, .8 * .25 / an, .012 + .012 * k, asp); o.push({ x: p[0], y: p[1], w: p[2], h: p[3], r: a, a: m < 50 ? 1 : .8, s: m >= 50 ? 1 : 0 }); } return o;
    },
    grupos: function (n, asp) { // un maestro y ocho alumnos
      var r = []; for (var i = 0; i < 9; i++) r.push(cuadro((i % 3) * .345 + .01, Math.floor(i / 3) * .345 + .01, .29, .29, asp, i === 4)); return tapiza(r, n, asp);
    },
    hola: function (n, asp) {
      var q = document.createElement("canvas"), w = q.width = 900, h = q.height = Math.max(200, Math.round(900 / asp)), z = q.getContext("2d", { willReadFrequently: true });
      var t = Math.min(h * .95, 330); z.font = "800 " + t + "px Archivo,sans-serif"; if ("fontStretch" in z) z.fontStretch = "expanded";
      z.textBaseline = "middle"; var an = z.measureText("Hola.").width; if (an > w * .98) { t *= w * .98 / an; z.font = "800 " + t + "px Archivo,sans-serif"; an = z.measureText("Hola.").width; }
      z.fillText("Hola.", 0, h / 2);
      var px = z.getImageData(0, 0, w, h).data, paso = 6, o; do { o = []; paso += .5; for (var y = paso / 2; y < h; y += paso) for (var x = paso / 2; x < w; x += paso) if (px[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 130) o.push({ x: x / w, y: y / h, w: paso * .84 / w, h: paso * .84 / h, r: 0, a: 1, s: x > an * .87 ? 1 : 0 }); } while (o.length > n);
      var m = o.length; for (var k = 0; o.length < n; k++) o.push(Object.assign({}, o[(k * 37) % m], { a: 0 })); return o;
    }
  };
  // Baraja con el mismo orden siempre, para que el vuelo se cruce y no sea una traslación.
  function baraja(a) { semilla = 99; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(az() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function mide() {
    D = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D;
    N = W < 860 ? 620 : 1250; semilla = 7;
    escenas = [].map.call(document.querySelectorAll("[data-forma]"), function (e) {
      var r = e.getBoundingClientRect(), n = e.dataset.forma; return { el: e, n: n, asp: r.width / r.height };
    });
    formas = {};
    escenas.forEach(function (e) {
      (e.n === "giros" ? ["fisio", "dientes", "sesion", "grupos"] : [e.n]).forEach(function (k) { formas[k] = baraja(hacer[k](N, e.asp)); });
    });
    bandas = [].slice.call(document.querySelectorAll("main>section")).concat(document.querySelector("footer"));
  }

  var P = { x: 0, y: 0, w: 0, h: 0, r: 0, a: 0, s: 0 }, Q = Object.assign({}, P), T = Object.assign({}, P);
  function lugar(o, d, R, t, i) {
    var x = d.x, y = d.y, a = d.a;
    if (d.via) { var v = d.via, u = (v[4] * 6 + t * .00022) % 1; if (v[5]) u = 1 - u; x = mezcla(v[0], v[2], u); y = mezcla(v[1], v[3], u); a *= Math.sin(u * 3.1416); }
    o.x = R.left + x * R.width; o.y = R.top + y * R.height; o.w = d.pw || d.w * R.width; o.h = d.ph || d.h * R.height; o.r = d.r; o.a = a; o.s = d.s;
    if (d.f !== undefined && !quieto) { o.x += Math.sin(t * .0002 + d.f) * 12; o.y += Math.cos(t * .00016 + d.f * 2) * 10; o.r += Math.sin(t * .00013 + d.f) * .35; }
  }
  function entre(o, a, b, k) { o.x = mezcla(a.x, b.x, k); o.y = mezcla(a.y, b.y, k); o.w = mezcla(a.w, b.w, k); o.h = mezcla(a.h, b.h, k); o.r = mezcla(a.r, b.r, k); o.a = mezcla(a.a, b.a, k); o.s = k < .5 ? a.s : b.s; }
  function deEscena(o, e, R, t, i) {
    if (e.n !== "giros") return lugar(o, formas[e.n][i], R, t, i);
    var k = quieto ? 1 : suave((t - giroT) / 900 - (i % 97) / 97 * .45);
    lugar(o, formas[giro][i], R, t, i); if (k < 1) { lugar(T, formas[giroAntes][i], R, t, i); var f = { x: o.x, y: o.y, w: o.w, h: o.h, r: o.r, a: o.a, s: o.s }; entre(o, T, f, k); }
  }

  function dibuja(t) {
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    var rs = escenas.map(function (e) { return e.el.getBoundingClientRect(); }), medio = H / 2, i = 0;
    while (i < rs.length - 2 && medio > rs[i + 1].top + rs[i + 1].height / 2) i++;
    var A = escenas[i], B = escenas[i + 1], ca = rs[i].top + rs[i].height / 2, cb = rs[i + 1].top + rs[i + 1].height / 2;
    var av = (medio - ca) / (cb - ca), lejos = B.n === "hola"; av = av < 0 ? 0 : av > 1 ? 1 : av;
    var fondo = bandas.map(function (b) { var r = b.getBoundingClientRect(); return [r.top, r.bottom, b.classList.contains("claro") || b.classList.contains("quien")]; });
    // El texto de la portada manda: las celdas se apagan detrás de él.
    var textos = A.n === "desorden" ? tapado.map(function (e) { return e.getBoundingClientRect(); }) : [];
    // La lente de orden: sigue al cursor; sin cursor, pasea sola.
    var lx = raton.x, ly = raton.y; if (t - raton.visto > 2500) { lx = W * (.6 + .3 * Math.sin(t * .00035)); ly = H * (.34 + .2 * Math.sin(t * .00052)); }
    var radio = Math.min(230, W * .3);
    for (var k = 0; k < N; k++) {
      var j = (k * 61 % N) / N, u = lejos ? suave((av - .72 - j * .1) / .18) : suave((av - .2 - j * .25) / .38);
      if (u === 0) deEscena(P, A, rs[i], t, k); else if (u === 1) deEscena(P, B, rs[i + 1], t, k);
      else { deEscena(P, A, rs[i], t, k); deEscena(Q, B, rs[i + 1], t, k); entre(P, { x: P.x, y: P.y, w: P.w, h: P.h, r: P.r, a: P.a, s: P.s }, Q, u); P.r += Math.sin(u * 3.1416) * (k % 2 ? 1.6 : -1.6); P.a *= 1 - .55 * Math.sin(u * 3.1416); }
      if (lejos) P.a *= Math.max(1 - av / .22, (av - .74) / .16, 0); if (P.a > 1) P.a = 1;
      if (P.a < .02 || P.y < -40 || P.y > H + 40) continue;
      if (A.n === "desorden" && u < 1 && !quieto) {
        var dx = P.x - lx, dy = P.y - ly, dd = Math.sqrt(dx * dx + dy * dy); if (dd < radio) { var q = suave((1 - dd / radio) * 1.8) * (1 - u); P.x = mezcla(P.x, Math.round(P.x / 26) * 26, q); P.y = mezcla(P.y, Math.round(P.y / 18) * 18, q); P.w = mezcla(P.w, 22, q); P.h = mezcla(P.h, 14, q); P.r *= 1 - q; if (P.a > .2) P.a = mezcla(P.a, 1, q * .75); }
      }
      if (A.n === "desorden") P.a *= mezcla(.58, 1, u);
      for (var z = 0; z < textos.length; z++) { var e = textos[z], fx = Math.max(e.left - P.x, P.x - e.right, 0), fy = Math.max(e.top - P.y, P.y - e.bottom, 0), fd = Math.max(fx, fy); if (fd < 90) P.a *= .04 + .96 * suave((fd - 12) / 78); }
      var claro = false; for (var b = 0; b < fondo.length; b++) if (P.y >= fondo[b][0] && P.y < fondo[b][1]) { claro = fondo[b][2]; break; }
      g.globalAlpha = P.a; g.fillStyle = P.s ? "#ffc933" : claro ? "#1733d1" : "#ffffff";
      if (Math.abs(P.r) > .01) { var co = Math.cos(P.r) * D, se = Math.sin(P.r) * D; g.setTransform(co, se, -se, co, P.x * D, P.y * D); g.fillRect(-P.w / 2, -P.h / 2, P.w, P.h); g.setTransform(D, 0, 0, D, 0, 0); }
      else g.fillRect(P.x - P.w / 2, P.y - P.h / 2, P.w, P.h);
    }
    g.globalAlpha = 1;
  }

  // Giros: el que apuntas manda; si no apuntas ninguno, van rotando.
  var ligas = [].slice.call(document.querySelectorAll("[data-giro]")), tocado = 0;
  function pon(n) { if (n === giro) return; giroAntes = giro; giro = n; giroT = performance.now(); marca(); if (quieto) dibuja(giroT); }
  function marca() { ligas.forEach(function (l) { l.classList.toggle("activo", l.dataset.giro === giro); }); }
  ligas.forEach(function (l) { ["pointerenter", "focus"].forEach(function (ev) { l.addEventListener(ev, function () { tocado = Date.now(); pon(l.dataset.giro); }); }); });
  marca();
  if (!quieto) setInterval(function () { if (Date.now() - tocado < 6000 || document.hidden) return; var k = ligas.findIndex(function (l) { return l.dataset.giro === giro; }); pon(ligas[(k + 1) % ligas.length].dataset.giro); }, 3400);

  addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") { raton.x = e.clientX; raton.y = e.clientY; raton.visto = performance.now(); } }, { passive: true });
  var ancho = 0; addEventListener("resize", function () { if (innerWidth === ancho && Math.abs(innerHeight - H) < 120) return; ancho = innerWidth; mide(); if (quieto) dibuja(0); });
  function arranca() { ancho = innerWidth; mide(); if (quieto) { dibuja(0); addEventListener("scroll", function () { dibuja(0); }, { passive: true }); } else (function paso(t) { dibuja(t || 0); requestAnimationFrame(paso); })(performance.now()); }
  (document.fonts && document.fonts.load ? document.fonts.load("800 100px Archivo", "Hola.") : Promise.resolve()).then(arranca, arranca);
})();
