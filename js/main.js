(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Menú móvil */
  const btn = $("#menu-btn"), nav = $("#nav");
  btn.addEventListener("click", () => {
    const abierto = nav.classList.toggle("abierto");
    btn.setAttribute("aria-expanded", abierto);
    btn.textContent = abierto ? "CERRAR" : "MENÚ";
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A" && nav.classList.contains("abierto")) btn.click(); });

  /* Redes */
  document.querySelectorAll("[data-red]").forEach((a) => {
    const url = CONFIG[a.dataset.red];
    if (url) a.href = url; else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.title = "Próximamente"; a.style.opacity = 0.55; }
  });

  /* Cinta de frases (duplicada para el bucle) */
  const cinta = $("#cinta");
  const items = FRASES.map((f) => `<span${/Miguel/.test(f) ? ' class="miguel"' : ""}>${esc(f)}</span>`).join("");
  cinta.innerHTML = items + items;

  /* Calendario de taco */
  const hoja = $("#hoja"), contador = $("#contador");
  const comentarios = [
    "Vaya. Otra vez lunes 25.",
    "Prueba otra. Por probar...",
    "Encarna dice que son las dos.",
    "El calendario no está roto. Lo hemos comprobado.",
    "Don Evaristo dice que mañana se arregla.",
    "Ya está Venancio rezándole al calendario...",
    "Por tu impaciencia, Karim ha cogido la caja de herramientas.",
    "Yolanda le está dando patadas. Hazme el favor y vuelve otro día.",
    "Noelia dice que arreglar el calendario es muy de chandaleras.",
    "Gianni le ha ofrecido una copa, pero nada.",
    "Chema está hablando con él en este momento, a ver si atiende a razones.",
    "El calendario acaba de hacer llorar a Ramiro...",
    "Ahora también a Rafa... Buena la has liado.",
    "Remedios dice que ella no ha tocado nada, que no la miren.",
    "Cayetano está ahora liado, pero cuando tenga un momento lo mira.",
    "Kiko dice que te ha visto a ti toquetearlo, que igual lo has roto tú.",
    "Inma propone hacer rayas en una pared... ¿Alguien ha dicho raya?",
    "Llevas %n hojas. Siguen siendo lunes 25.",
  ];
  let n = 0;
  $("#arrancar").addEventListener("click", () => {
    if (hoja.classList.contains("arrancando")) return;
    n++;
    hoja.classList.add("arrancando");
    setTimeout(() => {
      hoja.classList.remove("arrancando");
      if (n === 25) {
        contador.innerHTML = '<a class="enlace-miguel" href="miguel.html">¿Quién es Miguel?</a>';
      } else {
        const c = comentarios[Math.min(n - 1, comentarios.length - 1)];
        contador.textContent = c.replace("%n", n);
      }
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 700);
  });

  /* Capítulos */
  const proximos = EPISODIOS.filter((e) => !e.youtube).length;
  $("#episodios").innerHTML = EPISODIOS.map((e) => {
    const listo = Boolean(e.youtube);
    if (!listo) return `<article class="episodio proximo">
      <div class="info">
        <span class="num">Episodio ${String(e.n).padStart(2, "0")} · Próximamente</span>
        <h3>${esc(e.titulo)}</h3>
        <p class="resumen">${esc(e.resumen || "")}</p>
      </div>
    </article>`;
    return `<article class="episodio">
      <div class="pantalla" data-yt="${esc(e.youtube)}">
        <img src="img/oficina.webp" alt="" loading="lazy">
        ${listo
          ? `<button type="button" aria-label="Ver el episodio ${e.n}: ${esc(e.titulo)}"><span>▶</span></button>`
          : `<span class="sello">En producción</span>`}
      </div>
      <div class="info">
        <span class="num">Episodio ${String(e.n).padStart(2, "0")} · ${esc(e.duracion)}</span>
        <h3>${esc(e.titulo)}</h3>
        <p class="resumen">${esc(e.resumen || "")}</p>
        <p class="meta">${listo ? "Ya disponible. Míralo y cuéntanos en los comentarios qué crees que está pasando." : "Pronto, entero en YouTube. Suscríbete para verlo el primero."}</p>
        <div class="acciones">
          ${listo
            ? `<a class="btn" href="https://www.youtube.com/shorts/${esc(e.youtube)}" target="_blank" rel="noopener">Ver en YouTube</a><a class="btn hueco" href="${esc(CONFIG.youtube)}?sub_confirmation=1" target="_blank" rel="noopener">Suscribirme</a>`
            : `<a class="btn" href="${esc(CONFIG.youtube)}?sub_confirmation=1" target="_blank" rel="noopener">Suscribirme en YouTube</a><a class="btn hueco" href="${esc(CONFIG.tiktok)}" target="_blank" rel="noopener">Clips en TikTok</a>`}
        </div>
      </div>
    </article>`;
  }).join("") + `<p class="episodios-sub">Del 3 al 12, en camino. Suscríbete en YouTube para ver cada uno el primero. <a href="${esc(CONFIG.youtube)}?sub_confirmation=1" target="_blank" rel="noopener">Suscribirme</a></p>`;
  // El vídeo solo se carga al pulsar (no instala cookies de YouTube antes)
  document.querySelectorAll(".pantalla button").forEach((b) => b.addEventListener("click", () => {
    const p = b.parentElement, id = p.dataset.yt;
    p.classList.add("vertical"); // los capítulos son verticales (Shorts)
    p.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" title="Episodio de Limbo S.L." allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  }));

  /* Plantilla */
  const iniciales = (n) => n.replace(/^(Doña|Don) /, "").split(" ").map((p) => p[0]).join("").slice(0, 2);
  function fichaHTML(p) {
      const villa = p.sede === "villa", remoto = p.sede === "remoto";
      const foto = p.foto
        ? `<img src="${esc(p.foto)}" alt="Ficha de ${esc(p.nombre)}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'iniciales',textContent:'${esc(iniciales(p.nombre))}'}))">`
        : `<span class="iniciales" aria-hidden="true">${esc(iniciales(p.nombre))}</span>`;
      const video = p.video
        ? `<a class="btn" href="https://www.youtube.com/shorts/${esc(p.video)}" target="_blank" rel="noopener">▶ Ver su vídeo</a>`
        : (p.grabado ? "Vídeo de presentación grabado · pronto en YouTube" : "Vídeo de presentación: próximamente");
      return `<article class="ficha">
        <div class="foto">${foto}</div>
        <div>
          <span class="sede-chip ${villa ? "villa" : remoto ? "remoto" : ""}">${villa ? "Villacándida" : remoto ? "Desde el más acá" : "El Páramo"}</span>
          <p class="nombre">${esc(p.nombre)}</p>
          <dl>
            <dt>Puesto</dt><dd>${esc(p.puesto)}</dd>
            <dt>Edad</dt><dd>${esc(p.edad)}${typeof p.edad === "number" ? " años" : ""}</dd>
            <dt>Antigüedad</dt><dd>${esc(p.antiguedad)}</dd>
          </dl>
        </div>
        <p class="frase">«${esc(p.frase)}»</p>
        <p class="perfil">${esc(p.perfil)}</p>
        <p class="video">${video}</p>
      </article>`;
    }
  /* El equipo en carrusel de cromos: se desliza de lado y cada cromo abre su ficha completa */
  const fotoCromo = (p) => p.foto
    ? `<img src="${esc(p.foto)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'iniciales',textContent:'${esc(iniciales(p.nombre))}'}))">`
    : `<span class="iniciales" aria-hidden="true">${esc(iniciales(p.nombre))}</span>`;
  let visibles = [];
  function pintarPlantilla(filtro) {
    visibles = PLANTILLA.filter((p) => p.sede === filtro);
    const cromos = visibles.map((p, i) => `<li class="cromo">
        <button type="button" data-cromo="${i}" aria-label="Ver la ficha de ${esc(p.nombre)}">
          <span class="cromo-foto">${fotoCromo(p)}</span>
          <span class="cromo-num">Nº ${String(i + 1).padStart(2, "0")}</span>${p.video ? '<span class="cromo-play" aria-label="Tiene vídeo">▶ Vídeo</span>' : ""}
          <span class="cromo-nombre">${esc(p.nombre)}</span>
          <span class="cromo-puesto">${esc(p.puesto)}</span>
          <span class="cromo-frase">«${esc(p.frase)}»</span>
          <span class="cromo-ver">${p.video ? "Ver ficha y vídeo" : "Ver ficha"}</span>
        </button></li>`).join("");
    const miguel = filtro === "villa" ? `<li class="cromo cromo-miguel"><button type="button" data-cromo="miguel" aria-label="Ver la ficha de Miguel">
          <span class="cromo-foto"><span class="silueta" aria-hidden="true">?</span></span>
          <span class="cromo-num">Nº ${T(2)}</span>
          <span class="cromo-nombre">Miguel</span>
          <span class="cromo-puesto">${T(9)}</span>
          <span class="cromo-frase">«${T(14)}»</span>
          <span class="cromo-ver">Ver ficha</span>
        </button></li>` : "";
    $("#fichas").innerHTML = cromos + miguel;
    $("#fichas").scrollTo({ left: 0 });
    $("#cuenta-cromos").textContent = visibles.length + (miguel ? 1 : 0) + " fichas · desliza para ver más";
    actualizarFlechas();
  }
  const T = (n) => `<span class="tachon" style="width:${n}ch" aria-label="tachado"></span>`;
  const FICHA_MIGUEL = `<article class="ficha ficha-miguel">
        <div class="foto"><span class="silueta" aria-hidden="true">?</span></div>
        <div>
          <span class="sede-chip">${T(7)}</span>
          <p class="nombre">Miguel</p>
          <dl>
            <dt>Puesto</dt><dd>${T(9)}</dd>
            <dt>Edad</dt><dd>${T(3)}</dd>
            <dt>Antigüedad</dt><dd>${T(11)}</dd>
          </dl>
        </div>
        <p class="frase">«${T(18)}»</p>
        <p class="perfil">${T(24)} ${T(12)}</p>
        <span class="sello sello-miguel">¿Quién es Miguel?</span>
      </article>`;
  document.querySelectorAll(".filtros button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".filtros button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    pintarPlantilla(b.dataset.f);
  }));
  const pista = $("#fichas"), dlgF = $("#dlg-ficha");
  function actualizarFlechas() {
    const fin = pista.scrollWidth - pista.clientWidth - 4;
    $("#cromo-ant").disabled = pista.scrollLeft <= 4;
    $("#cromo-sig").disabled = pista.scrollLeft >= fin;
  }
  const pasar = (dir) => pista.scrollBy({ left: dir * Math.max(240, pista.clientWidth * 0.8), behavior: "smooth" });
  $("#cromo-ant").addEventListener("click", () => pasar(-1));
  $("#cromo-sig").addEventListener("click", () => pasar(1));
  pista.addEventListener("scroll", () => requestAnimationFrame(actualizarFlechas), { passive: true });
  pista.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); pasar(1); } if (e.key === "ArrowLeft") { e.preventDefault(); pasar(-1); } });
  addEventListener("resize", actualizarFlechas);
  pista.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cromo]"); if (!b) return;
    const i = b.dataset.cromo;
    $("#ficha-completa").innerHTML = i === "miguel" ? FICHA_MIGUEL : fichaHTML(visibles[+i]);
    if (dlgF.showModal) dlgF.showModal(); else dlgF.setAttribute("open", "");
  });
  $("#ficha-cerrar").addEventListener("click", () => { dlgF.close ? dlgF.close() : dlgF.removeAttribute("open"); });
  dlgF.addEventListener("click", (e) => { if (e.target === dlgF) dlgF.close(); });
  pintarPlantilla("paramo");

  $("#total-plantilla").textContent = PLANTILLA.length;

  /* Tienda */
  $("#productos").innerHTML = PRODUCTOS.map((p) => `<article class="producto">
      <div class="img">${p.img
        ? `<img src="${esc(p.img)}" alt="${esc(p.nombre)}" loading="lazy" onerror="this.onerror=null;this.src='img/logo-3d.webp'">`
        : `<div class="sin-foto"><span class="sello">Foto en camino</span></div>`}</div>
      <div class="cuerpo">
        <span class="ref">Ref. ${esc(p.ref)}</span>
        <h3>${esc(p.nombre)}</h3>
        <p>${esc(p.texto)}</p>
        <div class="pie">
          <span class="precio">${esc(p.precio)}<small>Precio orientativo</small></span>
          ${p.shopify
            ? `<div class="shopify" data-shopify="${esc(p.shopify)}"></div>`
            : `<button class="btn tinta" type="button" data-quiero="${esc(p.nombre)}">¡Lo quiero!</button>`}
        </div>
      </div>
    </article>`).join("");
  if ($("#suministros")) $("#suministros").innerHTML = SUMINISTROS.map((s) => `<tr>
      <td>${esc(s.ref)}</td><td><strong>${esc(s.nombre)}</strong><br><small>${esc(s.nota)}</small></td>
      <td><button type="button" data-quiero="${esc(s.nombre)}">¡Lo quiero!</button></td></tr>`).join("");

  /* Formulario único de Atención al Cliente: los botones lo rellenan */
  const fC = $("#form-contacto");
  function irAlFormulario(motivo, boletin) {
    $("#a-motivo").value = motivo;
    if (boletin) $("#a-boletin").checked = true;
    const msg = $("#a-mensaje"), auto = ["", "Avisadme si lo fabricáis.", "Quiero recibir el Boletín Interno."];
    if (auto.includes(msg.value)) msg.value = /Lo quiero/.test(motivo) ? auto[1] : /Boletín/.test(motivo) ? auto[2] : "";
    $("#contacto").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#a-nombre").focus({ preventScroll: true }), 600);
  }
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-quiero]");
    if (q) { e.preventDefault(); irAlFormulario("Lo quiero: " + q.dataset.quiero); return; }
    const m = e.target.closest("[data-motivo]");
    if (m) { e.preventDefault(); irAlFormulario(m.dataset.motivo, m.hasAttribute("data-boletin")); }
  });
  document.querySelectorAll('a[href="#teorias"]').forEach((a) => a.addEventListener("click", () => { if (!$("#a-motivo").value) $("#a-motivo").value = "Mi teoría sobre Miguel"; }));

  /* Envío: abre el correo de la persona con todo escrito (sin servidores intermedios) */
  fC.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = $("#a-nombre").value.trim();
    const motivo = $("#a-motivo").value.trim() || "Consulta";
    const lineas = [$("#a-mensaje").value.trim(), "", "—", "Nombre: " + nombre];
    if ($("#a-boletin").checked) lineas.push("Quiero apuntarme al Boletín Interno.");
    if ($("#a-publicar").checked) lineas.push("Podéis publicar mi teoría citando solo mi nombre de pila.");
    lineas.push("Confirmo que tengo 14 años o más y he leído la política de privacidad.");
    const url = `mailto:${CONFIG.correo}?subject=${encodeURIComponent("[Web] " + motivo)}&body=${encodeURIComponent(lineas.join("\n"))}`;
    window.location.href = url;
    $("#form-contacto .estado").innerHTML = `Se ha abierto tu correo con el mensaje listo. ¿No se ha abierto? Escríbenos a <a href="mailto:${CONFIG.correo}">${CONFIG.correo}</a>.`;
  });

  /* Visítanos: sedes */
  $("#sedes").innerHTML = SEDES.map((d) => {
    const fotos = d.fotos.length
      ? d.fotos.map((f, i) => `<img src="${esc(f)}" alt="${esc(d.nombre)}, foto ${i + 1}" loading="lazy" onerror="this.remove()">`).join("")
      : `<div class="sin-foto"><span class="sello">Fotos en revelado</span></div>`;
    const video = d.video
      ? `<a class="btn hueco" href="https://www.youtube.com/watch?v=${esc(d.video)}" target="_blank" rel="noopener">▶ Ver el recorrido</a>`
      : `<span class="pronto">Recorrido en vídeo: próximamente</span>`;
    return `<article class="sede ${d.id}">
      <div class="galeria">${fotos}${d.postit && d.fotos.length ? `<span class="postit" aria-hidden="true">${esc(d.postit)}</span>` : ""}</div>
      <div class="sede-txt">
        <span class="pestana">${esc(d.tipo)}</span>
        <h3>${esc(d.nombre)}</h3>
        <p>${esc(d.texto)}</p>
        <dl>${d.datos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        ${video}
      </div>
    </article>`;
  }).join("");

  /* Diario de producción (blog) */
  const dlgB = $("#dlg-blog");
  const fechaBonita = (f) => new Date(f + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  $("#entradas").innerHTML = BLOG.map((b, i) => {
    const cerrada = b.publicada && !b.gratis;
    return `<article class="entrada${b.publicada ? "" : " pronto-entrada"}${cerrada ? " cerrada" : ""}">
      <span class="entrada-tag">${esc(b.etiqueta)}</span>
      <h3>${esc(b.titulo)}</h3>
      <p class="entrada-fecha">${b.publicada ? esc(fechaBonita(b.fecha)) + " · " + esc(b.autoria) : "Próximamente"}</p>
      <p>${esc(b.entradilla)}</p>
      ${!b.publicada ? `<span class="sello">En el tintero</span>`
        : cerrada ? `<a class="btn hueco" href="#pase">🔒 Solo suscriptores</a>`
        : `<button class="btn" type="button" data-entrada="${i}">Leer entrada</button>`}
    </article>`;
  }).join("");
  $("#entradas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-entrada]"); if (!b) return;
    const en = BLOG[+b.dataset.entrada];
    $("#blog-tag").textContent = en.etiqueta;
    $("#blog-tit").textContent = en.titulo;
    $("#blog-meta").textContent = fechaBonita(en.fecha) + " · " + en.autoria;
    $("#blog-cuerpo").innerHTML = en.cuerpo.map((p) => `<p>${esc(p)}</p>`).join("");
    if (dlgB.showModal) dlgB.showModal(); else dlgB.setAttribute("open", "");
  });
  $("#blog-cerrar").addEventListener("click", () => { dlgB.close ? dlgB.close() : dlgB.removeAttribute("open"); });
  dlgB.addEventListener("click", (e) => { if (e.target === dlgB) dlgB.close(); });

  /* Kiko espía */
  const kiko = $("#kiko"), boc = $("#kiko-boc"), cuerpo = $("#kiko-cuerpo");
  /* Ojos de Kiko que siguen al cursor (o al dedo).
     Se pintan encima del PNG, en las coordenadas de la imagen (325 x 450). */
  const OJOS = [{ cx: 135.6, cy: 175.6, ix: 140.7, iy: 179 }, { cx: 195.6, cy: 174.4, ix: 191.2, iy: 177 }];
  let nOjos = 0;
  function svgOjos() {
    const k = "o" + (++nOjos);
    return `<svg class="ojos" viewBox="0 0 325 450" aria-hidden="true"><defs>
      <radialGradient id="${k}b" cx="50%" cy="58%" r="60%"><stop offset="0" stop-color="#fbf9f4"/><stop offset=".7" stop-color="#efe9e0"/><stop offset="1" stop-color="#c9bfb2"/></radialGradient>
      <linearGradient id="${k}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a33" stop-opacity=".55"/><stop offset=".35" stop-color="#6b4a33" stop-opacity="0"/></linearGradient>
      <radialGradient id="${k}i"><stop offset=".35" stop-color="#3a220d"/><stop offset=".75" stop-color="#8b5a22"/><stop offset="1" stop-color="#4a2c10"/></radialGradient>
      ${OJOS.map((o, i) => `<clipPath id="${k}c${i}"><ellipse cx="${o.cx}" cy="${o.cy}" rx="17.6" ry="15.4"/></clipPath>`).join("")}
    </defs>${OJOS.map((o, i) => `<g clip-path="url(#${k}c${i})"><ellipse cx="${o.cx}" cy="${o.cy}" rx="18" ry="16" fill="url(#${k}b)"/>
      <g class="iris" data-x="${o.ix}" data-y="${o.iy}" transform="translate(${o.ix} ${o.iy})"><circle r="8.4" fill="url(#${k}i)"/><circle r="4" fill="#100a06"/><circle cx="-2.4" cy="-2.8" r="1.7" fill="#fff"/></g>
      <ellipse cx="${o.cx}" cy="${o.cy}" rx="18" ry="16" fill="url(#${k}l)"/></g>`).join("")}</svg>`;
  }
  const kikoImg = CONFIG.kikoImg || "img/kiko-espia.webp";
  cuerpo.innerHTML = `<img src="${esc(kikoImg)}" alt="">` + svgOjos();
  document.querySelectorAll("[data-ojos]").forEach((el) => { el.innerHTML = `<img src="${esc(kikoImg)}" alt="">` + svgOjos(); });
  let mx = innerWidth / 2, my = innerHeight / 2, ultimo = 0, pendiente = false;
  function mirar() {
    pendiente = false;
    document.querySelectorAll("svg.ojos .iris").forEach((g) => {
      const svg = g.ownerSVGElement, r = svg.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const esc_ = r.width / 325, bx = +g.dataset.x, by = +g.dataset.y;
      const espejo = svg.closest(".izq") ? -1 : 1;
      const cx = r.left + (espejo > 0 ? bx : 325 - bx) * esc_, cy = r.top + by * esc_;
      let dx = (mx - cx) * espejo, dy = my - cy;
      const d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 260);
      g.setAttribute("transform", `translate(${(bx - 5 + (dx / d) * 9 * f).toFixed(2)} ${(by - 3 + (dy / d) * 5 * f).toFixed(2)})`);
    });
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(mirar); } };
  const seguir = (x, y) => { mx = x; my = y; ultimo = Date.now(); pedir(); };
  addEventListener("pointermove", (e) => seguir(e.clientX, e.clientY), { passive: true });
  addEventListener("pointerdown", (e) => seguir(e.clientX, e.clientY), { passive: true });
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  // Sin ratón (móvil): de vez en cuando echa un vistazo a otro sitio
  setInterval(() => {
    if (Date.now() - ultimo < 4000) return;
    mx = Math.random() * innerWidth; my = Math.random() * innerHeight; pedir();
  }, 2200);
  pedir();
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tKiko, quieto = false, nInf = 0;
  function asomar() {
    if (quieto || document.hidden) return programar();
    const izq = Math.random() < 0.45;
    kiko.classList.toggle("izq", izq);
    kiko.style.top = (22 + Math.random() * 56) + "%";
    requestAnimationFrame(() => kiko.classList.add("fuera"));
    if (Math.random() < 0.7) {
      setTimeout(() => { const pista = window.LIMBO_PISTA && Math.random() < 0.5 ? window.LIMBO_PISTA() : null; boc.textContent = pista || KIKO.frases[Math.floor(Math.random() * KIKO.frases.length)]; boc.classList.add("ver"); }, 600);
      setTimeout(() => boc.classList.remove("ver"), 3200);
    }
    tKiko = setTimeout(() => { if (!quieto) kiko.classList.remove("fuera"); programar(); }, 4200);
  }
  window.LIMBO_KIKO_ASOMA = () => { if (!kiko.classList.contains("fuera")) asomar(); };
  // Si hay un director de escena (arcade.js), él decide dónde sale Kiko: nunca dos a la vez
  function programar() { clearTimeout(tKiko); if (window.LIMBO_KIKO_CTRL) return; tKiko = setTimeout(asomar, 7000 + Math.random() * 9000); }
  kiko.addEventListener("mouseenter", () => { quieto = true; });
  kiko.addEventListener("mouseleave", () => { quieto = false; setTimeout(() => { if (!quieto) kiko.classList.remove("fuera"); }, 900); programar(); });
  const dlgK = $("#dlg-kiko");
  function siguienteDato() { $("#kiko-dato").textContent = KIKO.informe[nInf % KIKO.informe.length]; $("#kiko-num").textContent = "Informe nº " + String(++nInf).padStart(3, "0"); }
  function abrirInforme() { siguienteDato(); kiko.classList.remove("fuera"); boc.classList.remove("ver"); if (dlgK.showModal) dlgK.showModal(); else dlgK.setAttribute("open", ""); }
  kiko.addEventListener("click", abrirInforme);
  const asoma = $("#kiko-asoma");
  if (asoma) asoma.addEventListener("click", abrirInforme);
  window.LIMBO_KIKO = { ojos: svgOjos, img: kikoImg, abrir: abrirInforme, mirar: pedir, lado: () => { quieto = false; asomar(); }, ladoFuera: () => kiko.classList.contains("fuera") };
  $("#kiko-otra").addEventListener("click", siguienteDato);
  $("#kiko-cerrar").addEventListener("click", () => { dlgK.close ? dlgK.close() : dlgK.removeAttribute("open"); quieto = false; programar(); });
  setTimeout(() => { if (!window.LIMBO_KIKO_CTRL) asomar(); }, reducido ? 6000 : 3500);

  /* Año del pie */
  $("#anio").textContent = new Date().getFullYear();
})();
