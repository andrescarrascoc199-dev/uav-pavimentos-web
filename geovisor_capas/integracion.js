// Capa propia sobre la exportación de qgis2web. No depende de los nombres de archivo
// que genera QGIS: reconoce los tramos por el título de la capa ("Tramo 1", "Tramo 2"...).
(function () {
  var QUIETO = matchMedia("(prefers-reduced-motion:reduce)").matches, D = window.DANOS || [], O = window.DANOS_OTROS || [];
  var BASE = (document.currentScript ? document.currentScript.src : "../geovisor_capas/").replace(/[^/]*$/, "");
  var num = function (v, n) { return Number(v).toFixed(n).replace(".", ","); };
  function el(t, a, h) { var e = document.createElement(t); for (var k in a || {}) { if (k === "texto") e.textContent = a[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), a[k]); else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k]); } (h || []).forEach(function (x) { if (x) e.append(x); }); return e; }
  var V = map.getView(), capas = [];
  (function rec(g) { g.getLayers().forEach(function (l) { if (l.getLayers) rec(l); else capas.push(l); }); })(map);
  var tit = function (l) { return String(l.get("title") || "").replace(/<[^>]*>/g, ""); };

  // Tramos: extensión, capas y etiqueta
  var T = ["1", "2", "3"].map(function (n) {
    var ls = capas.filter(function (l) { return tit(l).indexOf("Tramo " + n) === 0 && !/fragmentos/i.test(tit(l)); }), e = ol.extent.createEmpty();
    ls.forEach(function (l) { var s = l.getSource(), x = s && (s.getImageExtent ? s.getImageExtent() : s.getFeatures && s.getFeatures().length ? s.getExtent() : null); if (x) ol.extent.extend(e, x); });
    return { n: n, capas: ls, e: e };
  }).filter(function (t) { return t.capas.length && !ol.extent.isEmpty(t.e); });
  capas.forEach(function (l) { if (/fragmentos/i.test(tit(l))) l.setVisible(false); });
  var fondo = capas.filter(function (l) { return l instanceof ol.layer.Tile; });
  fondo.forEach(function (l) { var s = l.getSource(), u = s.getUrls && s.getUrls(); if (u && s.getTileGrid().getMaxZoom() > 21) l.setSource(new ol.source.XYZ({ url: u[0], maxZoom: 20, attributions: s.getAttributions() })); });

  // Viaje entre lugares: se aleja lo necesario, se desplaza y se acerca
  function margen() { var w = map.getSize()[0], f = !gvF.hidden; return w > 760 ? [40, f ? 410 : 40, 50, 350] : [70, 24, f ? map.getSize()[1] * .64 : 40, 24]; }
  function volar(e, minRes) {
    var s = map.getSize(), m = margen(), r1 = Math.max(minRes || 0, V.getResolutionForExtent(e, [Math.max(80, s[0] - m[1] - m[3]), Math.max(80, s[1] - m[0] - m[2])])), c = ol.extent.getCenter(e);
    var c1 = [c[0] + (m[1] - m[3]) / 2 * r1, c[1] + (m[0] - m[2]) / 2 * r1]; V.cancelAnimations();
    if (QUIETO) { V.setCenter(c1); V.setResolution(r1); return; }
    var c0 = V.getCenter(), r0 = V.getResolution(), d = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), rm = Math.max(r0, r1, d / (Math.min(s[0], s[1]) * .8)), t = Math.min(3200, 900 + 380 * (Math.log2(rm / r0) + Math.log2(rm / r1)));
    if (rm > Math.max(r0, r1) * 1.15) { var k = Math.log2(rm / r0) + .6, q = Math.log2(rm / r1) + .6, a = t * k / (k + q); V.animate({ center: c1, duration: t, easing: ol.easing.inAndOut }); V.animate({ resolution: rm, duration: a, easing: ol.easing.easeOut }, { resolution: r1, duration: t - a, easing: ol.easing.inAndOut }); }
    else V.animate({ center: c1, resolution: r1, duration: t, easing: ol.easing.inAndOut });
  }
  var todo = function () { var e = ol.extent.createEmpty(); T.forEach(function (t) { ol.extent.extend(e, t.e); }); return e; };
  var ir = function (n) { var t = T.filter(function (x) { return x.n === String(n); })[0]; if (t) { t.capas.forEach(function (l) { l.setVisible(true); }); if (t.ck) t.ck.checked = true; } volar(t ? t.e : todo()); };

  // Daños del tramo 1: ejes y contornos corregidos. Los repetidos y descartados van en una capa de auditoría, apagada al inicio
  var EST = { aceptado: ["Daño aceptado en la revisión", "#1c7a3f"], pendiente: ["Pendiente de confirmar", "#f2b705"], repetido: ["Ficha repetida, no se cuenta", "#a3162c"], descartado: ["Ficha descartada, no se cuenta", "#a3162c"] }, SIN = "#6f7a80";
  var vale = function (d) { return d.grupo === "aceptado" || d.grupo === "pendiente"; }, DV = D.filter(vale), auditoria = false, elegida = null;
  var ve = function (f) { return f.o || vale(f.d) || auditoria || f.d === elegida; };
  var F = ol.Feature, Pt = ol.geom.Point, st = ol.style, pulso = 0;
  var pts = D.map(function (d) { var f = new F(new Pt(d.p)); f.d = d; return f; }).concat(O.map(function (o) { var f = new F(new Pt([o[3], o[4]])); f.o = o; return f; })), tra = [];
  DV.forEach(function (d) { if (d.mzona) { var z = new F(new ol.geom.Polygon([d.mzona])); z.d = d; z.z = true; tra.push(z); } if (d.mejes.length) { var l = new F(new ol.geom.MultiLineString(d.mejes)); l.d = d; tra.push(l); } });
  (window.DETALLE || []).forEach(function (q) { var l = new ol.layer.Image({ source: new ol.source.ImageStatic({ url: BASE + "detalle/" + q[0] + ".webp", imageExtent: q.slice(1), projection: "EPSG:3857" }), maxResolution: .016 }); l.setZIndex(40); map.addLayer(l); });
  var lc = new ol.layer.Vector({ source: new ol.source.Vector({ features: tra }), interactive: false, maxResolution: .09, style: function (f, r) {
    var s = f.d === elegida, fino = f.d.mzona && !f.z, w = fino ? 1.6 : s ? 3.4 : 2.4; if (fino && r > .02) return null;
    return f.z ? new st.Style({ fill: new st.Fill({ color: "rgba(0,200,255,.07)" }), stroke: new st.Stroke({ color: "#00c8ff", width: s ? 3.4 : 2.4 }) }) : [new st.Style({ stroke: new st.Stroke({ color: "rgba(21,24,26,.55)", width: w + 2 }) }), new st.Style({ stroke: new st.Stroke({ color: "#ffd21f", width: w }) })]; } });
  var lp = new ol.layer.Vector({ source: new ol.source.Vector({ features: pts }), interactive: false, style: function (f, r) {
    if (!ve(f)) return null; var cerca = f.d && r < .02, R = r > .6 ? 4 : r > .12 ? 6 : 8, s = f.d && f.d === elegida, dx = cerca ? [24, 0] : [0, 0], c = f.o ? SIN : EST[f.d.grupo][1], a = [];
    // De cerca el punto se aparta a un lado para no tapar la falla
    a.push(new st.Style({ zIndex: s ? 9 : 1, image: new st.Circle({ radius: cerca ? 13 : s ? R + 2 : f.o ? R - 1.5 : R, displacement: dx, fill: new st.Fill({ color: c }), stroke: new st.Stroke({ color: "#fff", width: 2 }) }), text: f.d && r < .03 ? new st.Text({ text: String(f.d.n), offsetX: dx[0], offsetY: cerca ? 1.5 : -18, font: "800 14px Overpass,Arial", fill: new st.Fill({ color: f.d.grupo === "pendiente" && cerca ? "#1d2022" : "#fff" }), stroke: cerca ? undefined : new st.Stroke({ color: "#15181a", width: 4 }) }) : undefined }));
    if (s) a.push(new st.Style({ zIndex: 8, image: new st.Circle({ radius: (cerca ? 15 : R + 5) + 11 * pulso, displacement: dx, stroke: new st.Stroke({ color: "rgba(242,183,5," + (1 - .8 * pulso) + ")", width: 4 }) }) })); return a; } });
  lc.setZIndex(50); lp.setZIndex(51); map.addLayer(lc); map.addLayer(lp);
  if (!QUIETO) setInterval(function () { if (!elegida) return; pulso = (pulso + .05) % 1; lp.changed(); }, 50);

  // Panel de tramos
  var gvT = el("div", { class: "gv", id: "gvT" }), gvTc = el("div", { id: "gvTc" });
  gvT.append(el("button", { id: "gvTa", texto: "Tramos", onclick: function () { gvT.classList.toggle("abre"); } }), gvTc);
  gvTc.append(el("h2", { texto: "Tramos" }));
  T.forEach(function (t) { t.ck = el("input", { type: "checkbox", id: "gvt" + t.n, onchange: function () { t.capas.forEach(function (l) { l.setVisible(t.ck.checked); }); } }); t.ck.checked = t.capas.some(function (l) { return l.getVisible(); }); gvTc.append(el("div", { class: "f" }, [t.ck, el("label", { for: "gvt" + t.n, texto: "Tramo " + t.n }), el("button", { texto: "Acercar", "aria-label": "Acercar al tramo " + t.n, onclick: function () { gvT.classList.remove("abre"); ir(t.n); } })])); });
  var pie = el("div", { class: "pie" }, [el("button", { class: "p", texto: "Ver todo", onclick: function () { gvT.classList.remove("abre"); volar(todo()); } })]);
  if (fondo.length) { var bf = el("button", { texto: "Satélite", "aria-pressed": "true", onclick: function () { var v = !fondo[0].getVisible(); fondo[0].setVisible(v); bf.setAttribute("aria-pressed", v); bf.textContent = v ? "Quitar satélite" : "Satélite"; } }); bf.textContent = fondo[0].getVisible() ? "Quitar satélite" : "Satélite"; pie.append(bf); }
  gvTc.append(pie);
  var gvZ = el("div", { class: "gv", id: "gvZ" }, [["+", .5, "Acercar"], ["−", 2, "Alejar"]].map(function (z) { return el("button", { texto: z[0], "aria-label": z[2], onclick: function () { V.animate({ resolution: V.getConstrainedResolution(V.getResolution() * z[1]), duration: QUIETO ? 0 : 250 }); } }); }));

  // Ficha del daño
  var gvF = el("div", { class: "gv", id: "gvF", hidden: true, role: "dialog", "aria-label": "Datos de la detección" });
  function cabecera(t, s) { return el("div", { class: "c" }, [el("div", {}, [el("h2", { texto: t }), s]), el("button", { texto: "×", "aria-label": "Cerrar ficha", onclick: cerrar })]); }
  function cerrar() { gvF.hidden = true; elegida = null; lp.changed(); lc.changed(); }
  var NS = "http://www.w3.org/2000/svg", S = function (t, a, x) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (x != null) e.textContent = x; return e; };
  function dibujo(d) {
    var k = 600 / d.s, q = function (p) { return [(p[0] - d.o[0]) * k, (p[1] - d.o[1]) * k]; }, s = S("svg", { viewBox: "0 0 600 600" }), ca = function (c) { return "M" + c.map(function (p) { return q(p).map(function (v) { return v.toFixed(1); }); }).join("L"); };
    if (!vale(d)) { d.pol.forEach(function (c) { s.append(S("path", { d: ca(c) + "Z", fill: "none", stroke: "#ff5a70", "stroke-width": 4, "stroke-dasharray": "14 9" })); }); return s; }
    if (d.zona) s.append(S("path", { d: ca(d.zona) + "Z", fill: "#00c8ff12", stroke: "#00c8ff", "stroke-width": 5, "stroke-linejoin": "round" }));
    var w = d.zona ? 3 : 5, linea = function (c, col, an) { return S("path", { d: ca(c), fill: "none", stroke: col, "stroke-width": an, "stroke-linejoin": "round", "stroke-linecap": "round", pathLength: 1, class: "traza" }); };
    d.ejes.forEach(function (c) { s.append(linea(c, "#15181a80", w + 3)); }); d.ejes.forEach(function (c) { s.append(linea(c, "#ffd21f", w)); });
    return s;
  }
  function abrir(d, vuela) {
    elegida = d; gvF.className = "gv"; var v = vale(d), c = EST[d.grupo], sv = dibujo(d), L = v ? DV : D.filter(function (x) { return !vale(x); }), i = L.indexOf(d), est = el("span", { class: "r" }, [el("i", { style: "background:" + c[1] }), document.createTextNode(c[0])]);
    var b = el("button", { texto: "Ocultar trazo", onclick: function () { var o = sv.style.display !== "none"; sv.style.display = o ? "none" : ""; b.textContent = o ? "Mostrar trazo" : "Ocultar trazo"; } });
    var fila = function (a, x) { return x ? el("tr", {}, [el("td", { texto: a }), el("td", { texto: x })]) : null; }, dato = function (n, t) { return el("div", {}, [el("b", { texto: n }), el("span", { texto: t })]); };
    var med = !v ? null : d.largo ? [dato(num(d.largo, 2) + " m", d.ejes.length > 1 ? "longitud trazada, con sus ramas" : "longitud del trazo")] : d.area ? [dato(num(d.area, d.area < .1 ? 3 : 2) + " m²", d.ejes.length ? "zona con red de fisuras visible" : "área del contorno"), dato(num(d.lados[0], 2) + " × " + num(d.lados[1], 2) + " m", "largo y ancho del contorno")] : null;
    gvF.replaceChildren(cabecera("Ficha " + d.n + ". " + d.clase, est),
      el("div", { class: "foto" }, [el("img", { src: BASE + "recortes/f" + String(d.n).padStart(2, "0") + ".webp", alt: "Recorte de la foto " + d.foto + " con " + d.clase.toLowerCase() }), sv]),
      med ? el("div", { class: "m" }, med) : "", el("p", { class: "n fu", texto: (v ? "" : "La línea punteada es la propuesta original del detector. ") + d.nota }),
      el("table", {}, [el("tbody", {}, [v && d.detector !== d.clase ? fila("El detector propuso", d.detector) : null, v ? fila("Origen del trazo", d.origen) : null, v && d.otras.length ? fila(d.otras.length > 1 ? "Repetida en las fichas" : "Repetida en la ficha", d.otras.join(", ")) : null, fila("Confianza del detector", num(d.conf, 3)), fila("Foto", "DJI " + d.foto), fila("Latitud, longitud", d.ll[1].toFixed(6) + ", " + d.ll[0].toFixed(6))])]),
      v ? el("p", { class: "n", texto: "Medidas nominales, sin comprobación en campo." }) : "",
      el("div", { class: "b" }, [d.principal ? el("button", { class: "p", texto: "Ver la ficha " + d.principal, onclick: function () { abrir(D.filter(function (x) { return x.n === d.principal; })[0], true); } }) : null, b, el("button", { texto: "Anterior", onclick: function () { abrir(L[(i + L.length - 1) % L.length], true); } }), el("button", { texto: "Siguiente", onclick: function () { abrir(L[(i + 1) % L.length], true); } }), v && parent !== window ? el("button", { class: "p", texto: "Ver cómo se ubicó", onclick: function () { parent.postMessage({ calculo: d.n }, "*"); } }) : null]));
    gvF.hidden = false; gvF.scrollTop = 0; lp.changed(); lc.changed();
    if (vuela || V.getResolution() > .05) { var e = ol.extent.boundingExtent([].concat.apply([], d.mejes || []).concat(d.mzona || [], [d.p])); volar(ol.extent.buffer(e, .7), .0035); }
  }
  function error(o) { elegida = null; gvF.className = "gv error"; gvF.replaceChildren(cabecera("Error"), el("p", { style: "margin-top:8px", texto: "No hay ficha para esta detección del tramo " + o[0].slice(2) + "." }), el("p", { class: "n", texto: "Solo el tramo 1 tiene fotos con trazo, medidas y revisión. Este punto es una propuesta del detector sin confirmar." }), el("div", { class: "b" }, [el("button", { class: "p", texto: "Ir al tramo 1", onclick: function () { cerrar(); ir(1); } })])); gvF.hidden = false; lp.changed(); lc.changed(); }
  function en(px) { var m = null, dm = 1e9; map.forEachFeatureAtPixel(px, function (f) { if (!f.d && !f.o || !ve(f)) return; var g = f.getGeometry(), p = map.getPixelFromCoordinate(g instanceof Pt ? g.getCoordinates() : ol.extent.getCenter(g.getExtent())), q = Math.hypot(p[0] - px[0], p[1] - px[1]) + (g instanceof Pt ? 0 : 6); if (q < dm) { dm = q; m = f; } }, { hitTolerance: 7, layerFilter: function (l) { return l === lp || l === lc; } }); return m; }
  map.on("singleclick", function (e) { var f = en(e.pixel); if (f) f.d ? abrir(f.d) : error(f.o); });
  map.on("pointermove", function (e) { if (!e.dragging) map.getViewport().style.cursor = en(e.pixel) ? "pointer" : ""; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(); });

  // Etiquetas de tramo, visibles en la vista general
  T.forEach(function (t) { var b = el("button", { class: "gvE", texto: "Tramo " + t.n, onclick: function () { ir(t.n); } }); t.ov = new ol.Overlay({ element: b, positioning: "center-left", offset: [16, 0], position: [t.e[2], (t.e[1] + t.e[3]) / 2], stopEvent: true }); map.addOverlay(t.ov); t.b = b; });
  var et = function () { var r = V.getResolution(); T.forEach(function (t) { t.b.style.display = r > .3 ? "" : "none"; }); }; V.on("change:resolution", et);
  var gvS = el("div", { id: "gvS" }, [el("b"), el("i")]), esc = function () { var r = ol.proj.getPointResolution("EPSG:3857", V.getResolution(), V.getCenter()), u = [200, 100, 50, 20, 10, 5, 2, 1, .5, .2, .1].filter(function (x) { return x / r < 130; })[0] || .1; gvS.firstChild.textContent = String(u).replace(".", ",") + " m"; gvS.lastChild.style.width = u / r + "px"; }; V.on("change:resolution", esc);
  document.getElementById("map").append(gvT, gvZ, gvS, gvF);
  addEventListener("message", function (e) { var m = e.data || {}; if (typeof m.tramo === "string") ir(m.tramo.replace(/\D/g, "")); if (typeof m.auditoria === "boolean") { auditoria = m.auditoria; if (!auditoria && elegida && !vale(elegida)) cerrar(); lp.changed(); } if (m.ficha) { var d = D.filter(function (x) { return x.n === +m.ficha; })[0]; if (d) abrir(d, true); } });
  function inicio() { map.updateSize(); var q = QUIETO; QUIETO = true; volar(todo()); QUIETO = q; et(); esc(); } inicio(); setTimeout(inicio, 250);
})();
