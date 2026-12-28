(function () {
  "use strict";
  var quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // ── La demo ── Tres chats con respuestas escritas de antemano. Sin IA en vivo:
  // nada se envía ni sale de la página. Cada chat guarda su avance en su propio panel.
  var chats = {
    ventas: { docs: ["ventas", "reglas"], pide: "Revisa mis ventas de este mes.", lee: "Consultó ventas y reglas",
      dice: "Las ventas aumentaron 12%, pero los miércoles hay menor ocupación. ¿Quieres que analice las causas?", si: "Sí, analízalas",
      titulo: "Análisis preparado", texto: "Los miércoles de 4 a 7 de la tarde quedan 6 horarios libres.", lista: ["Ofrecerlos primero a los 8 clientes pendientes.", "Revisar en dos semanas si subió la ocupación."], nota: "Es una propuesta. No se ha cambiado nada en tu agenda." },
    clientes: { docs: ["perfil", "reglas"], pide: "¿Hay clientes interesados a los que no les he respondido?", lee: "Consultó perfil y reglas",
      dice: "Encontré 8 clientes pendientes. Tres pidieron una cotización hace más de cinco días. ¿Quieres que prepare mensajes personalizados?", si: "Sí, prepara los mensajes",
      titulo: "Borrador preparado", texto: "Hola, Mariana. Quería retomar la cotización que te compartí el lunes. ¿Hay alguna duda en la que pueda ayudarte?", nota: "8 borradores listos. No se ha enviado ninguno." },
    contenido: { docs: ["perfil", "reglas"], pide: "Prepara mis publicaciones de la semana.", lee: "Consultó perfil y reglas",
      dice: "Según tus reglas, propongo dos reels y dos publicaciones. ¿Quieres que prepare los borradores?", si: "Sí, crea los borradores",
      titulo: "Agenda para tu revisión", lista: ["Lunes, reel: qué revisar antes de cotizar.", "Miércoles, publicación: tres dudas frecuentes.", "Jueves, reel: así trabajamos.", "Viernes, publicación: horarios disponibles."], nota: "4 borradores listos. No se ha publicado ninguno." }
  };
  var tabs = $$(".demo__tabs button"), activo = "clientes";
  function crea(tag, cl, t) { var e = document.createElement(tag); if (cl) e.className = cl; if (t) e.textContent = t; return e; }
  function habla(p, t) { // el texto entra completo (lector de pantalla) y aparece palabra por palabra
    var e = crea("p", "ia"); t.split(" ").forEach(function (w, i) { var s = crea("span", "", w + " "); s.style.animationDelay = i * 45 + "ms"; e.appendChild(s); }); p.appendChild(e); return quieto ? 0 : t.split(" ").length * 45 + 250;
  }
  function documentos() { var c = chats[activo]; $$("[data-doc]").forEach(function (d) { d.classList.toggle("leido", !!c.leyo && c.docs.indexOf(d.dataset.doc) >= 0); }); }
  function espera(c, ms, f) { var v = c.vuelta; setTimeout(function () { if (v === c.vuelta) f(); }, quieto ? 0 : ms); }
  function lectura(p, t) { var l = crea("p", "lee"), i = crea("i"); i.setAttribute("aria-hidden", "true"); for (var k = 0; k < 4; k++) i.appendChild(crea("u")); l.appendChild(i); l.appendChild(crea("span", "", t)); p.appendChild(l); return l; }
  function inicia(k) {
    var c = chats[k], p = $("#c-" + k); c.vuelta = (c.vuelta || 0) + 1; c.leyo = false; p.textContent = ""; documentos();
    p.appendChild(crea("p", "yo", c.pide));
    espera(c, 500, function () {
      var l = lectura(p, "Consultando el contexto del proyecto");
      espera(c, 1100, function () { l.classList.add("ya"); l.lastChild.textContent = c.lee; c.leyo = true; documentos(); espera(c, habla(p, c.dice), function () { pregunta(k); }); });
    });
  }
  function pregunta(k, solo) {
    var c = chats[k], p = $("#c-" + k), q = crea("div", "pregunta"), s = crea("button", "si", c.si); s.type = "button"; q.appendChild(s);
    function responde(t) { var foco = q.contains(document.activeElement); q.remove(); var y = crea("p", "yo", t); p.appendChild(y); if (foco) { y.tabIndex = -1; y.focus({ preventScroll: true }); } }
    s.addEventListener("click", function () {
      responde(c.si); var l = lectura(p, "Preparando"); espera(c, 1000, function () {
        l.remove(); var r = crea("div", "sale"); r.appendChild(crea("b", "", c.titulo)); if (c.texto) r.appendChild(crea("p", "", c.texto));
        if (c.lista) { var u = crea("ul"); c.lista.forEach(function (x) { u.appendChild(crea("li", "", x)); }); r.appendChild(u); }
        r.appendChild(crea("strong", "", c.nota)); p.appendChild(r); sigue(k, p);
      });
    });
    if (!solo) { var n = crea("button", "", "Todavía no"); n.type = "button"; q.appendChild(n); n.addEventListener("click", function () { responde("Todavía no"); espera(c, 400, function () { espera(c, habla(p, "De acuerdo. No preparo nada hasta que me lo pidas."), function () { pregunta(k, true); }); }); }); }
    p.appendChild(q);
  }
  function sigue(k, p) { // al terminar un chat, invita a uno que no se haya abierto
    var t = tabs.filter(function (t) { return !chats[t.id.slice(2)].vuelta; })[0]; if (!t) return;
    var b = crea("button", "otro", "Ahora prueba el chat «" + t.textContent.trim() + "»"); b.type = "button"; p.appendChild(b);
    b.addEventListener("click", function () { b.remove(); abre(t.id.slice(2), true); });
  }
  function abre(k, foco) {
    activo = k; tabs.forEach(function (t) { var si = t.id === "t-" + k; t.setAttribute("aria-selected", si); t.tabIndex = si ? 0 : -1; if (si && foco) t.focus({ preventScroll: true }); $("#c-" + t.id.slice(2)).hidden = !si; });
    if (!chats[k].vuelta) inicia(k); else documentos();
    tabs.forEach(function (t) { t.classList.toggle("nuevo", !chats[t.id.slice(2)].vuelta); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { abre(t.id.slice(2)); });
    t.addEventListener("keydown", function (e) { var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); abre(tabs[(i + d + 3) % 3].id.slice(2), true); });
  });
  $$(".demo__chats>div").forEach(function (p) { p.setAttribute("aria-live", "polite"); });
  $(".demo__otra").addEventListener("click", function () { inicia(activo); });
  abre(activo);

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
