/* El tablón: Diario de producción + Archivo de Suministros Limbo. Datos en diario-datos.js. */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fecha = (f) => /^\d{4}-\d\d-\d\d$/.test(f || "") ? new Date(f + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : (f || "");
  const orden = [...DIARIO].sort((a, b) => (b.publicada - a.publicada) || String(b.fecha || "").localeCompare(String(a.fecha || "")));
  let filtro = "todo";

  /* ---------- Pestañas ---------- */
  const tabs = { diario: $("#tab-diario"), archivo: $("#tab-archivo") };
  const paneles = { diario: $("#panel-diario"), archivo: $("#panel-archivo") };
  function pestana(cual) {
    for (const k in tabs) { tabs[k].setAttribute("aria-selected", k === cual); paneles[k].hidden = k !== cual; }
  }
  tabs.diario.addEventListener("click", () => { location.hash = ""; pestana("diario"); cierra(); });
  tabs.archivo.addEventListener("click", () => { location.hash = "archivo"; });

  /* ---------- Diario ---------- */
  function pintaChips() {
    const usadas = ["todo", ...Object.keys(SECCIONES).filter((s) => DIARIO.some((d) => d.seccion === s))];
    $("#chips").innerHTML = usadas.map((s) => `<button type="button" class="chip${s === filtro ? " on" : ""}" data-s="${s}">${s === "todo" ? "Todo" : esc(SECCIONES[s])}</button>`).join("");
  }
  $("#chips").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; filtro = b.dataset.s; pintaChips(); pintaDiario(); });

  function tarjeta(d) {
    const sec = `<span class="entrada-tag">${esc(SECCIONES[d.seccion] || "")}</span>`;
    if (!d.publicada) return `<article class="nota-corcho tintero">${sec}<h3>${esc(d.titulo)}</h3><p>${esc(d.entradilla)}</p><span class="sello">En el tintero</span></article>`;
    const img = d.portada ? `<img src="${d.portada}" alt="" loading="lazy">` : "";
    return `<article class="nota-corcho">${img}${sec}<h3>${esc(d.titulo)}</h3><p class="entrada-fecha">${esc(fecha(d.fecha))} · ${esc(d.autoria)}</p><p>${esc(d.entradilla)}</p><a class="btn" href="#${d.id}">Leer</a></article>`;
  }
  function pintaDiario() {
    const lista = orden.filter((d) => filtro === "todo" || d.seccion === filtro);
    $("#lista-diario").innerHTML = lista.map(tarjeta).join("");
  }

  /* ---------- Archivo ---------- */
  function documento(a, entero) {
    if (!a.publicada) return `<article class="carpeta tintero"><span class="etiqueta-doc">${esc(a.tipo)}</span><h3>${esc(a.titulo)}</h3><p>${esc(a.entradilla)}</p><span class="sello">En trámite</span></article>`;
    return `<article class="memo${entero ? " entero" : ""}" id="doc-${a.id}">
      <div class="memo-cab">
        <span class="memo-tipo">${esc(a.tipo)}</span>
        <span class="memo-empresa">SUMINISTROS LIMBO S.L.</span>
      </div>
      <dl class="memo-datos">
        <div><dt>De</dt><dd>${esc(a.de)}</dd></div>
        <div><dt>Para</dt><dd>${esc(a.para)}</dd></div>
        <div><dt>Fecha</dt><dd>${esc(a.fecha)}</dd></div>
        <div><dt>Asunto</dt><dd>${esc(a.asunto)}</dd></div>
      </dl>
      <ol class="memo-puntos">${a.puntos.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
      <p class="memo-firma">${esc(a.firma)}</p>
      <span class="sello memo-sello">Recursos Inhumanos</span>
      ${a.postit ? `<p class="postit" aria-label="Pósit pegado en la circular">${esc(a.postit)}</p>` : ""}
    </article>`;
  }
  function pintaArchivo() {
    $("#lista-archivo").innerHTML = ARCHIVO.map((a) => documento(a, true)).join("");
  }

  /* ---------- Lectura de una entrada ---------- */
  function bloque(b) {
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.h) return `<h2>${esc(b.h)}</h2>`;
    if (b.pregunta) return `<p class="pregunta">${esc(b.pregunta)}</p>`;
    if (b.par) {
      const fig = (x, cls, rot) => `<figure class="${cls}"><img src="${x.img}" alt="${esc(x.pie)}" loading="lazy"><figcaption><b>${rot}</b>${esc(x.pie)}</figcaption></figure>`;
      return `<div class="antes-ahora">${b.par.antes.map((x) => fig(x, "antes", "Antes")).join("")}<span class="flecha-aa" aria-hidden="true">→</span>${fig(b.par.ahora, "ahora", "Ahora")}</div>`;
    }
    if (b.video) return `<figure class="video-diario"><video src="${b.video.src}" poster="${b.video.poster}" controls playsinline preload="none" controlslist="nodownload"></video><figcaption>${esc(b.video.pie || "")}</figcaption></figure>`;
    if (b.datos) return `<div class="datos-reales"><table><tbody>${b.datos.map((f) => `<tr><th scope="row">${esc(f[0])}</th><td class="num">${esc(f[1])}</td><td>${esc(f[2] || "")}</td></tr>`).join("")}</tbody></table><p class="fuente">${esc(b.fuente || "")}</p></div>`;
    return "";
  }
  /* "Con qué lo hicimos": enlaces de afiliado (solo los que tienen url) */
  function herramientas(d) {
    const lista = (d.herramientas || []).map((k) => AFILIADOS[k]).filter(Boolean);
    if (!lista.length) return "";
    const hayEnlace = lista.some((h) => h.url);
    return `<aside class="con-que"><p class="con-que-tit">Con qué lo hicimos</p><ul>${lista.map((h) => `<li>${h.url ? `<a href="${h.url}" target="_blank" rel="sponsored noopener">${esc(h.nombre)} ↗</a>` : `<b>${esc(h.nombre)}</b>`}<span>${esc(h.para)}</span></li>`).join("")}</ul>${hayEnlace ? `<p class="aviso-afiliado">Enlaces de afiliado: si te das de alta desde aquí, nos llevamos una pequeña comisión y a ti no te cuesta más. Así el blog sigue siendo gratis y sin anuncios.</p>` : ""}</aside>`;
  }
  function abre(d) {
    paneles.diario.hidden = true; paneles.archivo.hidden = true;
    for (const k in tabs) tabs[k].setAttribute("aria-selected", k === "diario");
    const l = $("#lectura");
    l.innerHTML = `<a class="volver-lista" href="#">← Todas las entradas</a>
      <span class="entrada-tag">${esc(SECCIONES[d.seccion] || "")}</span>
      <h1>${esc(d.titulo)}</h1>
      <p class="entrada-fecha">${esc(fecha(d.fecha))} · ${esc(d.autoria)}</p>
      <p class="entradilla">${esc(d.entradilla)}</p>
      <div class="cuerpo">${d.cuerpo.map(bloque).join("")}</div>
      ${herramientas(d)}
      <a class="volver-lista abajo" href="#">← Todas las entradas</a>`;
    l.hidden = false;
    document.title = d.titulo + " · El tablón de Limbo S.L.";
    window.scrollTo({ top: $(".tablon-cuerpo").offsetTop - 70, behavior: "instant" in window ? "instant" : "auto" });
  }
  function cierra() { $("#lectura").hidden = true; document.title = "El tablón · Diario de producción y Archivo de Limbo S.L."; }

  function ruta() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === "archivo" || h.startsWith("doc-")) { cierra(); pestana("archivo"); if (h.startsWith("doc-")) document.getElementById(h)?.scrollIntoView(); return; }
    const d = DIARIO.find((x) => x.id === h && x.publicada && x.cuerpo);
    if (d) { abre(d); return; }
    cierra(); pestana("diario");
  }
  window.addEventListener("hashchange", ruta);

  pintaChips(); pintaDiario(); pintaArchivo(); ruta();
})();
