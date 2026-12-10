/* El blog de Limbo S.L.: Diario de producción + Archivo de Suministros Limbo. Datos en diario-datos.js. */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fecha = (f) => /^\d{4}-\d\d-\d\d$/.test(f || "") ? new Date(f + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : (f || "");
  /* Orden: la fijada arriba y después el orden de la lista */
  const orden = [...DIARIO].sort((a, b) => (b.fijada ? 1 : 0) - (a.fijada ? 1 : 0));
  let filtro = "todo";

  /* ---------- Pestañas ---------- */
  const tabs = { diario: $("#tab-diario"), archivo: $("#tab-archivo") };
  const paneles = { diario: $("#panel-diario"), archivo: $("#panel-archivo") };
  function pestana(cual) {
    for (const k in tabs) { tabs[k].setAttribute("aria-selected", k === cual); paneles[k].hidden = k !== cual; }
  }
  tabs.diario.addEventListener("click", () => { history.replaceState(null, "", location.pathname); pestana("diario"); });
  tabs.archivo.addEventListener("click", () => { location.hash = "archivo"; });

  /* ---------- Bloques del texto ---------- */
  function bloque(b) {
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.h) return `<h3>${esc(b.h)}</h3>`;
    if (b.cita) return `<blockquote class="cita">${esc(b.cita)}</blockquote>`;
    if (b.pregunta) return `<p class="pregunta">${esc(b.pregunta)}</p>`;
    if (b.ficha) { const f = b.ficha; return `<div class="ficha-pj"><img src="${f.img}" alt="${esc(f.nombre)}" loading="lazy"><div><h3>${esc(f.nombre)}</h3>${f.inspira ? `<p class="inspira">Inspirada en: <b>${esc(f.inspira)}</b></p>` : ""}<p class="frase">«${esc(f.frase)}»</p>${[].concat(f.texto).map((t) => `<p>${esc(t)}</p>`).join("")}${f.antes ? `<div class="ficha-antes"><span>Así era antes</span><div>${f.antes.map((a) => `<figure><img src="${a.img}" alt="${esc(a.pie)}" loading="lazy"><figcaption>${esc(a.pie)}</figcaption></figure>`).join("")}</div></div>` : ""}</div></div>`; }
    if (b.par) {
      const fig = (x, cls, rot) => `<figure class="${cls}"><img src="${x.img}" alt="${esc(x.pie)}" loading="lazy"><figcaption><b>${rot}</b>${esc(x.pie)}</figcaption></figure>`;
      return `<div class="antes-ahora">${b.par.antes.map((x) => fig(x, "antes", "Antes")).join("")}<span class="flecha-aa" aria-hidden="true">→</span>${fig(b.par.ahora, "ahora", "Ahora")}</div>`;
    }
    if (b.video) return `<figure class="video-diario"><video src="${b.video.src}" poster="${b.video.poster}" controls playsinline preload="none" controlslist="nodownload"></video><figcaption>${esc(b.video.pie || "")}</figcaption></figure>`;
    if (b.datos) return `<div class="datos-reales"><table><tbody>${b.datos.map((f) => `<tr><th scope="row">${esc(f[0])}</th><td class="num">${esc(f[1])}</td><td>${esc(f[2] || "")}</td></tr>`).join("")}</tbody></table><p class="fuente">${esc(b.fuente || "")}</p></div>`;
    return "";
  }
  function herramientas(d) {
    const lista = (d.herramientas || []).map((k) => AFILIADOS[k]).filter(Boolean);
    if (!lista.length) return "";
    const hayEnlace = lista.some((h) => h.url);
    return `<aside class="con-que"><p class="con-que-tit">Con qué lo hicimos</p><ul>${lista.map((h) => `<li>${h.url ? `<a href="${h.url}" target="_blank" rel="sponsored noopener">${esc(h.nombre)} ↗</a>` : `<b>${esc(h.nombre)}</b>`}<span>${esc(h.para)}</span></li>`).join("")}</ul>${hayEnlace ? `<p class="aviso-afiliado">Enlaces de afiliado: si te das de alta desde aquí, nos llevamos una pequeña comisión y a ti no te cuesta más. Así el blog sigue siendo gratis y sin anuncios.</p>` : ""}</aside>`;
  }
  /* ---------- Diario ---------- */
  function pintaChips() {
    const usadas = ["todo", ...Object.keys(SECCIONES).filter((s) => DIARIO.some((d) => d.seccion === s && d.publicada))];
    $("#chips").innerHTML = usadas.map((s) => `<button type="button" class="chip${s === filtro ? " on" : ""}" data-s="${s}">${s === "todo" ? "Todo" : esc(SECCIONES[s])}</button>`).join("");
  }
  $("#chips").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; filtro = b.dataset.s; pintaChips(); pintaDiario(); });

  /* Cada entrada sale breve (portada + entradilla) y se despliega con "Leer más" sin cambiar de página */
  function post(d) {
    const img = d.portada ? `<img class="post-img" src="${d.portada}" alt="" loading="lazy"${d.portadaPos ? ` style="object-position:${d.portadaPos}"` : ""}>` : `<div class="post-sin-img"></div>`;
    return `<article class="post${d.fijada ? " fijada" : ""}" id="${d.id}" data-s="${d.seccion}">
      ${img}
      <div class="post-txt">
        <div class="post-meta">${d.fijada ? `<span class="fijada-sello">Fijada</span>` : ""}<span class="post-tag">${esc(SECCIONES[d.seccion] || "")}</span><span class="post-fecha">${esc(fecha(d.fecha))} · ${esc(d.autoria)}</span></div>
        <h2>${esc(d.titulo)}</h2>
        <p class="post-entradilla">${esc(d.entradilla)}</p>
        <div class="cuerpo" id="cuerpo-${d.id}" hidden>${(d.cuerpo || []).map(bloque).join("")}${herramientas(d)}</div>
        <button class="btn leer-mas" type="button" aria-expanded="false" aria-controls="cuerpo-${d.id}" data-abrir="${d.id}">Leer más ↓</button>
      </div>
    </article>`;
  }
  function tintero(d) {
    return `<article class="tintero"><span class="post-tag">${esc(SECCIONES[d.seccion] || "")}</span><h3>${esc(d.titulo)}</h3><p>${esc(d.entradilla)}</p><span class="sello">En el tintero</span></article>`;
  }
  function pintaDiario() {
    const lista = orden.filter((d) => filtro === "todo" || d.seccion === filtro);
    const hechas = lista.filter((d) => d.publicada && d.cuerpo), pronto = lista.filter((d) => !d.publicada);
    $("#lista-diario").innerHTML = hechas.map(post).join("")
      + (pronto.length ? `<h2 class="tit-tintero">Próximamente</h2><div class="tintero-fila">${pronto.map(tintero).join("")}</div>` : "");
  }
  function despliega(id, abrir) {
    const c = document.getElementById("cuerpo-" + id), b = document.querySelector(`[data-abrir="${id}"]`), art = document.getElementById(id);
    if (!c || !b) return;
    const abierto = abrir ?? c.hidden;
    c.hidden = !abierto; art.classList.toggle("abierta", abierto);
    b.setAttribute("aria-expanded", abierto); b.textContent = abierto ? "Leer menos ↑" : "Leer más ↓";
    art.scrollIntoView({ block: "start", behavior: abrir === undefined ? "smooth" : "auto" });
  }
  $("#lista-diario").addEventListener("click", (e) => { const b = e.target.closest("[data-abrir]"); if (b) despliega(b.dataset.abrir); });

  /* ---------- Archivo ---------- */
  function documento(a, entero) {
    if (a.publicada && a.formato === "nota") return `<article class="nota-secreta" id="doc-${a.id}">
      <span class="memo-tipo">${esc(a.tipo)}</span>
      <p class="nota-donde">${esc(a.encontrada)}</p>
      <div class="nota-papel">${a.texto.map((t) => `<p>${esc(t)}</p>`).join("")}<p class="nota-firma">${esc(a.firma)}</p></div>
      <p class="nota-obs">${esc(a.observaciones)}</p>
    </article>`;
    if (a.publicada && a.formato === "menu") return `<article class="menu-pizarra" id="doc-${a.id}">
      <span class="memo-tipo">${esc(a.tipo)}</span>
      <p class="menu-casa">${esc(a.titulo)}</p>
      <ul class="menu-dias">${a.dias.map(([d, pl, po]) => `<li><b>${esc(d)}</b><span>${esc(pl)}</span><i>Postre: ${esc(po)}</i></li>`).join("")}</ul>
      <ul class="menu-notas">${a.notas.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
      <p class="menu-firma">${esc(a.de)}</p>
    </article>`;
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

  /* ---------- Visor: al pulsar una foto del texto, se amplía ---------- */
  const visor = $("#visor");
  document.addEventListener("click", (e) => {
    const img = e.target.closest(".cuerpo img");
    if (!img) return;
    $("#visor-img").src = img.src; $("#visor-img").alt = img.alt;
    $("#visor-pie").textContent = img.closest("figure")?.querySelector("figcaption")?.textContent || img.alt || "";
    visor.showModal ? visor.showModal() : visor.setAttribute("open", "");
  });
  visor.addEventListener("click", () => visor.close ? visor.close() : visor.removeAttribute("open"));

  /* ---------- Direcciones: #entrada, #archivo, #doc-... ---------- */
  function ruta() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === "archivo" || h.startsWith("doc-")) { pestana("archivo"); if (h.startsWith("doc-")) document.getElementById(h)?.scrollIntoView(); return; }
    pestana("diario");
    if (h && filtro !== "todo") { filtro = "todo"; pintaChips(); pintaDiario(); }
    if (h && document.getElementById(h)) requestAnimationFrame(() => despliega(h, true));
  }
  window.addEventListener("hashchange", ruta);

  pintaChips(); pintaDiario(); pintaArchivo(); ruta();
})();
