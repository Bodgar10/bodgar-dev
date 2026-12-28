(function () {
  "use strict";
  var quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // ── La mesa ── Todo es ejemplo; nada sale de la página.
  var encargos = [
    { a: [["Datos", "Ordena la tabla", "214 renglones"], ["Análisis", "Compara contra el mes pasado", "2 cambios"], ["Revisión", "Vuelve a hacer las cuentas", "1 duda"]],
      r: "Las ventas bajaron 8%, casi todo por un solo producto.", d: "Hay un renglón duplicado. ¿Lo quito y rehago el reporte?", b: "Sí, quítalo y rehazlo", f: "Reporte corregido. La baja real es de 6%." },
    { a: [["Memoria", "Lee lo que ya platicaron", "18 personas"], ["Seguimiento", "Busca a quién le falta respuesta", "5 personas"], ["Redacción", "Prepara cada mensaje a tu estilo", "5 mensajes"]],
      r: "5 personas esperan respuesta desde hace tres días.", d: "Los mensajes están listos. Ninguno se envía sin ti.", b: "Aprobar los mensajes", f: "Aprobados. Tú los envías cuando quieras." },
    { a: [["Notas", "Lee las notas de la junta", "7 acuerdos"], ["Responsables", "Asigna cada pendiente", "4 personas"], ["Agenda", "Detecta fechas encimadas", "1 choque"]],
      r: "7 acuerdos, cada uno con responsable y fecha.", d: "Dos entregas caen el mismo jueves. Propongo mover una al viernes.", b: "Mover al viernes", f: "Semana organizada. El resumen está listo para tu equipo." }
  ];
  var lineas = $(".lineas"), entrega = $(".entrega"), botones = $$(".pides button"), turno = 0;
  function texto(tag, t) { var e = document.createElement(tag); e.textContent = t; return e; }
  function corre(n) {
    var yo = ++turno, e = encargos[n];
    botones.forEach(function (b, i) { b.setAttribute("aria-pressed", i === n); });
    lineas.textContent = ""; entrega.textContent = ""; entrega.classList.remove("lista", "ok"); entrega.appendChild(texto("b", "Trabajando en tu encargo"));
    var filas = e.a.map(function (x) {
      var li = document.createElement("li"), c = document.createElement("div"); c.className = "celdas"; for (var i = 0; i < 24; i++) c.appendChild(document.createElement("i"));
      li.appendChild(texto("b", x[0])); var s = texto("span", "En espera"); li.appendChild(s); li.appendChild(texto("span", x[1])); li.appendChild(c); lineas.appendChild(li); return { li: li, s: s, c: c.children, fin: x[2] };
    });
    function acaba() {
      entrega.textContent = ""; entrega.classList.add("lista"); entrega.appendChild(texto("b", e.r)); entrega.appendChild(texto("p", e.d));
      var b = texto("button", e.b); b.type = "button"; b.className = "boton"; entrega.appendChild(b);
      b.addEventListener("click", function () { entrega.classList.remove("lista"); entrega.classList.add("ok"); entrega.textContent = ""; entrega.appendChild(texto("b", e.f)); entrega.appendChild(texto("p", "La IA preparó. Tú decidiste.")); });
    }
    function avanza(t) { // t en ms desde el inicio
      var todos = true;
      filas.forEach(function (f, k) { var p = Math.max(0, Math.min(1, (t - 300 - k * 750) / 1500)), q = Math.floor(p * 24); for (var i = 0; i < 24; i++) f.c[i].classList.toggle("si", i < q); f.s.textContent = p === 0 ? "En espera" : p < 1 ? "Trabajando" : f.fin; f.li.classList.toggle("hecho", p === 1); if (p < 1) todos = false; });
      return todos;
    }
    if (quieto) { avanza(1e6); acaba(); return; }
    var t0 = performance.now();
    (function paso() { if (yo !== turno) return; if (avanza(performance.now() - t0)) acaba(); else setTimeout(paso, 60); })();
  }
  botones.forEach(function (b, i) { b.addEventListener("click", function () { corre(i); }); });
  corre(0);

  // ── El reloj ── avanza de 10:00 a 13:00 con la lectura.
  var hora = $(".hora"), pasos = $$(".pasos li"), barra = $(".barra36"); for (var i = 0; i < 36; i++) barra.appendChild(document.createElement("i"));
  function reloj() {
    var y = innerHeight * .5, m = 0;
    pasos.forEach(function (p, k) { var r = p.getBoundingClientRect(), a = +p.dataset.min, b = k + 1 < pasos.length ? +pasos[k + 1].dataset.min : 180; if (y >= r.top) m = a + (b - a) * Math.min(1, (y - r.top) / r.height); p.classList.toggle("ahora", y >= r.top && y < r.bottom || (k === 0 && y < r.top) || (k === pasos.length - 1 && y >= r.bottom)); });
    m = Math.round(m); hora.textContent = (10 + Math.floor(m / 60)) + ":" + String(m % 60).padStart(2, "0");
    for (var i = 0; i < 36; i++) barra.children[i].classList.toggle("si", i * 5 < m);
  }
  addEventListener("scroll", reloj, { passive: true }); reloj();

  // ── Registro ── arma el mensaje y abre WhatsApp. No guarda ni manda nada más.
  var EDICION = "sábado 23 de enero de 2027", CIERRA = Date.parse("2027-01-23T13:00:00-06:00");
  $("#forma").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = ev.target, n = f.nombre.value.trim(); $("#error").hidden = !!n; if (!n) { f.nombre.focus(); return; }
    var v = function (k) { var e = $("input[name=" + k + "]:checked", f); return e && e.value; };
    var l = ["Hola Bodgar, soy " + n + ".", Date.now() < CIERRA ? "Quiero apartar mi lugar en el taller de IA del " + EDICION + "." : "Quiero que me avises de la próxima fecha del taller de IA."];
    if (v("ocupacion")) l.push("A qué me dedico: " + v("ocupacion"));
    if (v("uso")) l.push("Uso de IA: " + v("uso"));
    if (v("interes")) l.push("Me interesa: " + v("interes"));
    var a = $("#ligawa"); a.href = "https://wa.me/525527149106?text=" + encodeURIComponent(l.join("\n")); $("#listo").hidden = false; a.click();
  });
})();
