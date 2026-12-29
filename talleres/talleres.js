(function () {
  "use strict";
  var quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  // ── La demo ── Tres chats con respuestas escritas de antemano. Sin IA en vivo:
  // nada se envía ni sale de la página. Cada chat guarda su avance en su propio panel.
  var chats = {
    conoce: { docs: ["procesos", "equipo", "finanzas", "objetivos"], pide: "Quiero que entiendas cómo funciona mi negocio.", lee: "Consultó procesos, equipo, finanzas y objetivos",
      dice: "Revisé los documentos de ejemplo. Me faltan datos sobre tareas, responsables y dificultades que se repiten.", si: "Hazme las preguntas necesarias",
      titulo: "Ficha de contexto: 5 preguntas", lista: ["¿Quién asigna las tareas y dónde queda escrito?", "¿Qué problema se repite cada semana?", "¿Qué decisiones solo puedes tomar tú?", "¿Qué herramientas pagan y casi no usan?", "¿Qué quieres lograr en tres meses?"], nota: "Lista para completar y guardar." },
    analiza: { docs: ["procesos", "equipo", "indicadores"], pide: "Trabajamos muchas horas, pero no avanzamos. ¿Por qué?", lee: "Consultó procesos, equipo e indicadores",
      dice: "Detecté tres posibles cuellos de botella: tareas duplicadas, herramientas poco utilizadas y decisiones concentradas en una persona.", si: "Profundiza y dame prioridades",
      titulo: "Diagnóstico inicial", lista: ["Contar qué herramientas se usaron esta semana.", "Documentar y delegar una tarea repetida.", "Medir cada proyecto antes de iniciar otro."], nota: "Pendiente de tu revisión." },
    organiza: { docs: ["procesos", "equipo", "objetivos"], pide: "Con base en el diagnóstico, organiza mi próxima semana.", lee: "Consultó el diagnóstico, equipo y objetivos",
      dice: "Puedo proponer prioridades y responsables, y actualizar el plan de trabajo cuando lo apruebes.", si: "Sí, prepara el plan",
      titulo: "Plan semanal, borrador", dias: true, lista: ["Lunes: revisar qué herramientas sí se usan.", "Martes: documentar las tareas repetidas.", "Miércoles: asignar responsables.", "Viernes: revisar indicadores."], nota: "El documento no cambia hasta que lo apruebes.", aprueba: "Aprobar y actualizar el documento", hecho: "Plan semanal actualizado. Es una simulación: no se tocó ningún archivo." }
  };
  function anota(d) { if (window.bdTrack) window.bdTrack("clic", d); }
  var tabs = $$(".demo__tabs button"), activo = "analiza";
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
      anota("demo:si:" + k); responde(c.si); var l = lectura(p, "Preparando"); espera(c, 1000, function () {
        l.remove(); var r = crea("div", "sale"); r.appendChild(crea("b", "", c.titulo)); if (c.texto) r.appendChild(crea("p", "", c.texto));
        if (c.lista) { var u = crea(c.dias ? "ul" : "ol"); c.lista.forEach(function (x) { u.appendChild(crea("li", "", x)); }); r.appendChild(u); }
        var n = crea("strong", "", c.nota); r.appendChild(n); p.appendChild(r);
        if (!c.aprueba) return sigue(k, p);
        var b = crea("button", "aprueba", c.aprueba); b.type = "button"; r.appendChild(b);
        b.addEventListener("click", function () { anota("demo:aprueba:" + k); b.remove(); r.classList.add("ok"); r.firstChild.textContent = "Plan semanal"; n.textContent = c.hecho; n.tabIndex = -1; n.focus({ preventScroll: true }); sigue(k, p); });
      });
    });
    if (!solo) { var n = crea("button", "", "Todavía no"); n.type = "button"; q.appendChild(n); n.addEventListener("click", function () { anota("demo:todavia-no:" + k); responde("Todavía no"); espera(c, 400, function () { espera(c, habla(p, "De acuerdo. No preparo nada hasta que me lo pidas."), function () { pregunta(k, true); }); }); }); }
    p.appendChild(q);
  }
  function sigue(k, p) { // al terminar un chat, invita a uno que no se haya abierto
    var i = tabs.findIndex(function (t) { return t.id === "t-" + k; }), t = [tabs[(i + 1) % 3], tabs[(i + 2) % 3]].filter(function (t) { return !chats[t.id.slice(2)].vuelta; })[0]; if (!t) return;
    var b = crea("button", "otro", "Ahora prueba el chat «" + t.textContent.trim() + "»"); b.type = "button"; p.appendChild(b);
    b.addEventListener("click", function () { anota("demo:chat:" + t.id.slice(2)); b.remove(); abre(t.id.slice(2), true); });
  }
  function abre(k, foco) {
    activo = k; tabs.forEach(function (t) { var si = t.id === "t-" + k; t.setAttribute("aria-selected", si); t.tabIndex = si ? 0 : -1; if (si && foco) t.focus({ preventScroll: true }); $("#c-" + t.id.slice(2)).hidden = !si; });
    if (!chats[k].vuelta) inicia(k); else documentos();
    tabs.forEach(function (t) { t.classList.toggle("nuevo", !chats[t.id.slice(2)].vuelta); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { anota("demo:chat:" + t.id.slice(2)); abre(t.id.slice(2)); });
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

  // Qué ejemplos y qué dudas abre la gente.
  $$(".tarjeta,.dudas details").forEach(function (d) {
    d.addEventListener("toggle", function () { if (d.open && !d.dataset.vista) { d.dataset.vista = 1; anota((d.classList.contains("tarjeta") ? "ejemplo:" : "duda:") + $("h3,summary", d).textContent.trim().slice(0, 60)); } });
  });

  // Las palomitas se dibujan al llegar.
  if (!quieto && "IntersectionObserver" in window) $$(".lista").forEach(function (l) { new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { l.classList.add("visto"); o.disconnect(); } }, { threshold: .3 }).observe(l); });

  // ── Registro ── un solo formulario. Vive en #casa; los botones [data-cta] lo
  // mudan al panel, así que lo contestado no se pierde. Sin JS, los botones bajan a #registro.
  var EDICION = "sábado 23 de enero de 2027", CIERRA = Date.parse("2027-01-23T13:00:00-06:00");
  var forma = $("#forma"), panel = $("#panel"), origen = "formulario";
  function mide(e) { if (window.bdTrack) window.bdTrack("clic", "registro:" + e + ":" + origen); }
  if (panel.showModal) {
    $$("[data-cta]").forEach(function (b) {
      b.setAttribute("aria-haspopup", "dialog");
      b.addEventListener("click", function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
        ev.preventDefault(); origen = b.dataset.cta; $("#visita").appendChild(forma); panel.showModal(); panel.scrollTop = 0; document.documentElement.style.overflow = "hidden"; mide("abre");
      });
    });
    panel.addEventListener("close", function () { $("#casa").appendChild(forma); document.documentElement.style.overflow = ""; origen = "formulario"; }); // el navegador devuelve el foco al botón
    $(".panel__x").addEventListener("click", function () { panel.close(); });
    panel.addEventListener("click", function (e) { if (e.target === panel) panel.close(); });
  }
  // Quien llega del formulario de Meta (?de=meta) ya contestó: solo se le pide el nombre.
  if (new URLSearchParams(location.search).get("de") === "meta") $$(".pre").forEach(function (f) { f.hidden = true; });
  // Las respuestas quedan solo en esta pestaña, por si el celular la recarga al volver de WhatsApp.
  try {
    var antes = JSON.parse(sessionStorage.getItem("taller") || "{}");
    if (antes.nombre) forma.nombre.value = antes.nombre;
    ["ocupacion", "uso", "objetivo"].forEach(function (k) { $$("input[name=" + k + "]", forma).forEach(function (r) { if (r.value === antes[k]) r.checked = true; }); });
    forma.addEventListener("input", function () { var o = {}; new FormData(forma).forEach(function (v, k) { o[k] = v; }); sessionStorage.setItem("taller", JSON.stringify(o)); });
  } catch (e) {}
  forma.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var n = forma.nombre.value.trim(); $("#error").hidden = !!n; if (!n) { forma.nombre.focus(); return; }
    var d = new FormData(forma), l = ["Hola Bodgar, soy " + n + ".", Date.now() < CIERRA ? "Quiero reservar mi lugar en el taller de IA del " + EDICION + "." : "Quiero que me avises de la próxima fecha del taller de IA."];
    if (d.get("ocupacion")) l.push("A qué me dedico: " + d.get("ocupacion"));
    if (d.get("uso")) l.push("Uso de IA: " + d.get("uso"));
    if (d.get("objetivo")) l.push("Mi objetivo: " + d.get("objetivo"));
    var a = $("#ligawa"); a.href = "https://wa.me/525527149106?text=" + encodeURIComponent(l.join("\n")); $("#listo").hidden = false; mide("whatsapp"); a.click();
  });
})();
