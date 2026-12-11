/* El tablón de Limbo S.L.: Diario de producción + Archivo (juego). Datos en diario-datos.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fecha = (f) => /^\d{4}-\d\d-\d\d$/.test(f || "") ? new Date(f + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" }) : (f || "");
  const guarda = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

  const orden = [...DIARIO].sort((a, b) => (b.fijada ? 1 : 0) - (a.fijada ? 1 : 0));
  const publicadas = orden.filter((d) => d.publicada && d.cuerpo);
  const conPista = publicadas.filter((d) => d.pista);
  let filtro = "todo";
  let encontradas = new Set(guarda.get("limbo-pistas", []).filter((id) => conPista.some((d) => d.id === id)));
  let cajonAbierto = guarda.get("limbo-cajon", false);

  /* ---------- Utilidades ---------- */
  const palabras = (d) => (d.cuerpo || []).map((b) => [b.p, b.h, b.cita, b.truco, b.pregunta, b.pasos && b.pasos.join(" "), b.ficha && [].concat(b.ficha.texto).join(" ")].filter(Boolean).join(" ")).join(" ").split(/\s+/).length;
  const minutos = (d) => Math.max(1, Math.round(palabras(d) / 200));
  const abrirDlg = (el) => (el.showModal ? el.showModal() : el.setAttribute("open", ""));
  const cerrarDlg = (el) => (el.close ? el.close() : el.removeAttribute("open"));
  function copia(texto, boton) {
    const ok = () => { const t = boton.textContent; boton.textContent = "¡Copiado!"; boton.classList.add("hecho"); setTimeout(() => { boton.textContent = t; boton.classList.remove("hecho"); }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok, () => {});
    else { const a = document.createElement("textarea"); a.value = texto; document.body.append(a); a.select(); try { document.execCommand("copy"); ok(); } catch {} a.remove(); }
  }

  /* ---------- Sílabas (calculadora del Diario) ---------- */
  function silabas(texto) {
    let n = 0;
    for (const w of texto.toLowerCase().match(/[a-záéíóúüñ]+/g) || []) {
      let prev = "", c = 0;
      for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        if (!/[aeiouáéíóúü]/.test(ch)) { prev = ""; continue; }
        if (ch === "u" && /[qg]/.test(w[i - 1] || "") && /[eiéí]/.test(w[i + 1] || "")) continue;
        const fuerte = /[aeoáéóíú]/.test(ch);
        if (!prev || (fuerte && /[aeoáéóíú]/.test(prev))) c++;
        prev = ch;
      }
      n += Math.max(1, c);
    }
    return n;
  }

  /* ---------- Dilemas: ¿qué habrías hecho tú? ---------- */
  function resDilema(x, op) {
    const elegida = op === "a" ? x.a : x.b, suya = x.eligio === "a" ? x.a : x.b;
    return op === x.eligio
      ? `Has elegido «${esc(elegida)}». Alguien de la oficina eligió lo mismo que tú.`
      : `Has elegido «${esc(elegida)}». Alguien de la oficina eligió lo contrario: «${esc(suya)}».`;
  }

  /* ---------- Bloques del texto ---------- */
  function bloque(b) {
    if (b.p) return `<p>${esc(b.p)}</p>`;
    if (b.h) return `<h3>${esc(b.h)}</h3>`;
    if (b.cita) return `<blockquote class="cita">${esc(b.cita)}</blockquote>`;
    if (b.truco) return `<aside class="truco"><b>El truco</b><p>${esc(b.truco)}</p></aside>`;
    if (b.pregunta) return `<div class="pregunta"><span>Os toca</span><p>${esc(b.pregunta)}</p><small>Contestad en los comentarios del último vídeo en TikTok o Instagram. Leemos todos.</small></div>`;
    if (b.img) return `<figure class="foto-diario"><img src="${b.img.src}" alt="${esc(b.img.pie)}" loading="lazy"><figcaption>${esc(b.img.pie)}</figcaption></figure>`;
    if (b.dilema) {
      const x = b.dilema, ya = guarda.get("limbo-dilemas", {})[x.id];
      return `<div class="dilema${ya ? " hecho" : ""}" data-dilema="${x.id}" data-eligio="${x.eligio}">
        <p class="dilema-txt">${esc(x.texto)}</p>
        <div class="dilema-ops"><button type="button" data-op="a"${ya === "a" ? ' class="tuya"' : ""}>${esc(x.a)}</button><button type="button" data-op="b"${ya === "b" ? ' class="tuya"' : ""}>${esc(x.b)}</button></div>
        <p class="dilema-res" aria-live="polite">${ya ? resDilema(x, ya) : ""}</p></div>`;
    }
    if (b.firma) return `<p class="firma-nimbo">${esc(b.firma)}</p>`;
    if (b.comparar) return `<div class="comparar"><div class="cmp-mal"><span>✗ Así no</span><p>${esc(b.comparar.mal)}</p></div><div class="cmp-bien"><span>✓ Así sí</span><p>${esc(b.comparar.bien)}</p></div></div>`;
    if (b.pasos) return `<ol class="pasos">${b.pasos.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`;
    if (b.check) return `<div class="checklist"><p class="checklist-tit">✓ ${esc(b.check.tit)}</p><ul>${b.check.items.map((t) => `<li><label><input type="checkbox"> <span>${esc(t)}</span></label></li>`).join("")}</ul><p class="checklist-pie">Hazle una captura y tenla a mano.</p></div>`;
    if (b.prompt || b.codigo) {
      const x = b.prompt || b.codigo;
      return `<div class="copiable${b.codigo ? " es-codigo" : ""}"><div class="copiable-cab"><span>${esc(x.tit)}</span><button type="button" class="btn-copiar">Copiar</button></div><pre><code>${esc(x.texto)}</code></pre></div>`;
    }
    if (b.calc === "silabas") return `<div class="calc"><p class="calc-tit">Calculadora: ¿cabe tu frase?</p><label for="calc-txt">Escribe el diálogo tal como lo dirá el personaje</label><textarea id="calc-txt" rows="2">Aquí se ficha, se calla y se cobra.</textarea><div class="calc-res" aria-live="polite"></div></div>`;
    if (b.ficha) { const f = b.ficha; return `<div class="ficha-pj"><img src="${f.img}" alt="${esc(f.nombre)}" loading="lazy"><div><h3>${esc(f.nombre)}</h3>${f.inspira ? `<p class="inspira">Inspirada en <b>${esc(f.inspira)}</b></p>` : ""}<p class="frase">«${esc(f.frase)}»</p>${[].concat(f.texto).map((t) => `<p>${esc(t)}</p>`).join("")}${f.antes ? `<div class="ficha-antes"><span>Así era antes</span><div>${f.antes.map((a) => `<figure><img src="${a.img}" alt="${esc(a.pie)}" loading="lazy"><figcaption>${esc(a.pie)}</figcaption></figure>`).join("")}</div></div>` : ""}</div></div>`; }
    if (b.par) {
      const fig = (x, cls, rot) => `<figure class="${cls}"><img src="${x.img}" alt="${esc(x.pie)}" loading="lazy"><figcaption><b>${rot}</b>${esc(x.pie)}</figcaption></figure>`;
      return `<div class="antes-ahora">${b.par.antes.map((x) => fig(x, "antes", "Antes")).join("")}<span class="flecha-aa" aria-hidden="true">→</span>${fig(b.par.ahora, "ahora", "Ahora")}</div>`;
    }
    if (b.video) return `<figure class="video-diario"><video src="${b.video.src}" poster="${b.video.poster}" controls playsinline preload="none" controlslist="nodownload"></video><figcaption>${esc(b.video.pie || "")}</figcaption></figure>`;
    if (b.datos) return `<div class="datos-reales"><table><tbody>${b.datos.map((f) => `<tr><th scope="row">${esc(f[0])}</th><td class="num">${esc(f[1])}</td><td>${esc(f[2] || "")}</td></tr>`).join("")}</tbody></table><p class="fuente">${esc(b.fuente || "")}</p></div>`;
    return "";
  }
  const herr = (k) => (AFILIADOS[k] ? { ...AFILIADOS[k], afi: true } : GRATIS[k] ? { ...GRATIS[k], afi: false } : null);
  const enlace = (h) => h.afi && h.url ? `<a href="${h.url}" target="_blank" rel="sponsored noopener">${esc(h.nombre)} ↗</a>`
    : h.web ? `<a href="${h.web}" target="_blank" rel="noopener">${esc(h.nombre)} ↗</a>` : `<b>${esc(h.nombre)}</b>`;
  const AVISO = "Los enlaces marcados como «Afiliado» nos dan una pequeña comisión si te das de alta desde ellos, sin que a ti te cueste más. Así el blog sigue siendo gratis y sin anuncios. Solo ponemos herramientas que usamos de verdad.";
  function herramientas(d) {
    const lista = (d.herramientas || []).map(herr).filter(Boolean);
    if (!lista.length) return "";
    const hayAfi = lista.some((h) => h.afi && h.url);
    return `<aside class="con-que"><p class="con-que-tit">🧰 Con qué lo hicimos</p><ul>${lista.map((h) => `<li><span class="con-que-nom">${enlace(h)}${h.afi && h.url ? `<i class="marca-afi">Afiliado</i>` : h.gratis ? `<i class="marca-gratis">Gratis</i>` : ""}</span><span>${esc(h.para)}</span></li>`).join("")}</ul>${hayAfi ? `<p class="aviso-afiliado">${AVISO}</p>` : ""}</aside>`;
  }
  function caja() {
    const todas = [...Object.keys(AFILIADOS), ...Object.keys(GRATIS)].map(herr);
    const hayAfi = todas.some((h) => h.afi && h.url);
    return `<section class="caja" aria-labelledby="caja-tit">
      <div class="caja-cab"><h2 id="caja-tit">🧰 La caja de herramientas</h2><p>Todo lo que usamos para hacer Limbo S.L. Sin trampa: si no lo usamos, no sale aquí.</p></div>
      <div class="caja-fila">${todas.map((h) => `<div class="herr${h.afi ? " es-afi" : ""}"><span class="herr-etq">${esc(h.etiqueta)}</span><b>${esc(h.nombre)}</b><p>${esc(h.para)}</p><span class="herr-pie">${h.afi && h.url ? `<a class="btn-herr" href="${h.url}" target="_blank" rel="sponsored noopener">Probarlo ↗</a><i class="marca-afi">Afiliado</i>` : `<a class="btn-herr" href="${h.web}" target="_blank" rel="noopener">Ver ↗</a>${h.gratis ? `<i class="marca-gratis">Gratis</i>` : ""}`}</span></div>`).join("")}</div>
      ${hayAfi ? `<p class="aviso-afiliado">${AVISO}</p>` : ""}
      ${cafe()}
    </section>`;
  }
  const cafe = () => APOYO.kofi ? `<a class="btn-cafe" href="${APOYO.kofi}" target="_blank" rel="noopener">☕ Invita a Nimbo a un café</a>` : "";
  function pista(d) {
    if (!d.pista) return "";
    const ya = encontradas.has(d.id);
    return `<button type="button" class="pista-obj${ya ? " ya" : ""}" data-pista="${d.id}" aria-label="Hay algo raro aquí. Examinar.">
      <span class="pista-lupa" aria-hidden="true">🔍</span><span class="pista-txt">${ya ? "Pista guardada" : "Aquí hay algo raro…"}</span></button>`;
  }
  function cuerpo(d) {
    const bl = (d.cuerpo || []).map(bloque);
    if (d.pista) bl.splice(Math.max(1, Math.floor(bl.length * 0.55)), 0, pista(d));
    const i = publicadas.indexOf(d), sig = publicadas[(i + 1) % publicadas.length];
    return bl.join("") + herramientas(d)
      + `<div class="fin-entrada">
          <button type="button" class="btn-compartir" data-compartir="${d.id}">Compartir esta entrada</button>
          <a class="fin-boletin" href="../index.html#pase"><b>¿Te ha servido?</b> Apúntate al boletín y te llega la siguiente al correo. Gratis.</a>
        </div>${cafe()}
        <button type="button" class="siguiente" data-ir="${sig.id}"><span>Lo siguiente en el tablón →</span><b>${esc(sig.titulo)}</b><small>${esc(sig.entradilla)}</small></button>`;
  }

  /* ---------- Pestañas ---------- */
  const tabs = { diario: $("#tab-diario"), archivo: $("#tab-archivo") };
  const paneles = { diario: $("#panel-diario"), archivo: $("#panel-archivo") };
  function pestana(cual) { for (const k in tabs) { tabs[k].setAttribute("aria-selected", k === cual); paneles[k].hidden = k !== cual; } }
  tabs.diario.addEventListener("click", () => { history.replaceState(null, "", location.pathname); pestana("diario"); if (!$("#lectura").hidden) volver(); });
  tabs.archivo.addEventListener("click", () => { location.hash = "archivo"; });

  /* ---------- Diario ---------- */
  function pintaChips() {
    const usadas = ["todo", ...Object.keys(SECCIONES).filter((s) => publicadas.some((d) => d.seccion === s))];
    $("#chips").innerHTML = usadas.map((s) => `<button type="button" class="chip${s === filtro ? " on" : ""}" data-s="${s}">${s === "todo" ? "Todo" : esc(SECCIONES[s])}</button>`).join("");
  }
  $("#chips").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (!b) return; filtro = b.dataset.s; pintaChips(); pintaDiario(); });

  function post(d) {
    const img = d.portada ? `<div class="post-foto"><img class="post-img" src="${d.portada}" alt="" loading="lazy"${d.portadaPos ? ` style="object-position:${d.portadaPos}"` : ""}></div>` : "";
    const guia = d.seccion === "como" ? `<span class="sello-guia">Guía práctica</span>` : "";
    return `<article class="post s-${d.seccion}${d.fijada ? " fijada" : ""}${img ? "" : " sin-foto"}" id="${d.id}">
      ${img}${guia}
      <div class="post-txt">
        <p class="post-meta">${d.fijada ? `<span class="fijada-sello">📌 Fijada</span>` : ""}<span class="post-tag">${esc(SECCIONES[d.seccion] || "")}</span><span class="post-fecha">${esc(fecha(d.fecha))} · ${minutos(d)} min</span>${d.pista ? `<span class="post-pista${encontradas.has(d.id) ? " ya" : ""}" title="Esta entrada esconde una pista">🔍</span>` : ""}</p>
        <h2>${esc(d.titulo)}</h2>
        <p class="post-entradilla">${esc(d.entradilla)}</p>
        <button class="leer-mas" type="button" data-abrir="${d.id}">Leer entrada</button>
      </div>
    </article>`;
  }
  function tintero(d) { return `<article class="tintero"><span class="post-tag">${esc(SECCIONES[d.seccion] || "")}</span><h3>${esc(d.titulo)}</h3><p>${esc(d.entradilla)}</p><span class="sello">En el tintero</span></article>`; }
  function pintaDiario() {
    const lista = orden.filter((d) => filtro === "todo" || d.seccion === filtro);
    const hechas = lista.filter((d) => d.publicada && d.cuerpo), pronto = lista.filter((d) => !d.publicada);
    const fij = hechas.filter((d) => d.fijada), resto = hechas.filter((d) => !d.fijada);
    $("#fijada").innerHTML = fij.map(post).join("") + (filtro === "todo" || filtro === "como" ? caja() : "");
    $("#lista-diario").innerHTML = resto.map(post).join("");
    $("#tintero").innerHTML = pronto.length ? `<h2 class="tit-tintero">Próximamente en el tablón</h2><div class="tintero-fila">${pronto.map(tintero).join("")}</div>` : "";
  }

  /* Barra de lectura */
  const barra = $("#barra-lectura");
  let leyendo = null;
  function progreso() {
    if (!leyendo) { barra.style.transform = "scaleX(0)"; return; }
    const r = leyendo.getBoundingClientRect(), total = r.height - innerHeight * 0.6;
    barra.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / Math.max(1, total)))})`;
  }
  addEventListener("scroll", progreso, { passive: true });

  let volverA = null;
  function despliega(id) {
    const d = DIARIO.find((x) => x.id === id && x.publicada && x.cuerpo); if (!d) return;
    const img = d.portada ? `<div class="lect-foto"><img src="${d.portada}" alt=""${d.portadaPos ? ` style="object-position:${d.portadaPos}"` : ""}></div>` : "";
    const L = $("#lectura");
    L.className = `lectura s-${d.seccion}`;
    L.innerHTML = `<button type="button" class="volver" data-volver>← Volver al tablón</button>
      <article class="hoja">${img}${d.seccion === "como" ? `<span class="sello-guia">Guía práctica</span>` : ""}
        <div class="hoja-txt">
          <p class="post-meta"><span class="post-tag">${esc(SECCIONES[d.seccion] || "")}</span><span class="post-fecha">${esc(fecha(d.fecha))} · ${esc(d.autoria || "")} · ${minutos(d)} min de lectura</span>${d.pista ? `<span class="post-pista${encontradas.has(d.id) ? " ya" : ""}" title="Esta entrada esconde una pista">🔍 Esconde una pista</span>` : ""}</p>
          <h1>${esc(d.titulo)}</h1>
          <p class="hoja-entradilla">${esc(d.entradilla)}</p>
          <div class="cuerpo">${cuerpo(d)}</div>
        </div>
      </article>`;
    calc(L);
    $("#vista-tablon").hidden = true; L.hidden = false; leyendo = L; volverA = id;
    if (location.hash.slice(1) !== id) history.pushState(null, "", "#" + id);
    document.title = d.titulo + " · El tablón de Limbo S.L.";
    L.scrollIntoView({ block: "start" }); progreso();
  }
  const tituloBase = document.title;
  function volver() {
    $("#lectura").hidden = true; $("#lectura").innerHTML = ""; $("#vista-tablon").hidden = false; leyendo = null; progreso();
    document.title = tituloBase;
    if (location.hash) history.pushState(null, "", location.pathname);
    const c = volverA && document.getElementById(volverA); if (c) c.scrollIntoView({ block: "center" });
  }
  function calc(c) {
    const t = $("#calc-txt", c); if (!t) return;
    const res = $(".calc-res", c);
    const pinta = () => {
      const n = silabas(t.value), min = n / 6, comodo = n / 5;
      res.innerHTML = `<b>${n}</b> sílabas · necesita <b>${min.toFixed(1).replace(".", ",")} s</b> como mínimo · <b>${comodo.toFixed(1).replace(".", ",")} s</b> para que suene natural`;
    };
    t.addEventListener("input", pinta); pinta();
  }
  $("#panel-diario").addEventListener("click", (e) => {
    if (e.target.closest("[data-volver]")) return volver();
    const b = e.target.closest("[data-abrir]"); if (b) return despliega(b.dataset.abrir);
    const ir = e.target.closest("[data-ir]"); if (ir) return despliega(ir.dataset.ir);
    const cp = e.target.closest(".btn-copiar"); if (cp) return copia(cp.closest(".copiable").querySelector("code").textContent, cp);
    const sh = e.target.closest("[data-compartir]");
    if (sh) {
      const d = DIARIO.find((x) => x.id === sh.dataset.compartir), url = location.origin + location.pathname + "#" + d.id;
      if (navigator.share) navigator.share({ title: d.titulo, text: d.entradilla, url }).catch(() => {});
      else copia(url, sh);
      return;
    }
    const p = e.target.closest("[data-pista]"); if (p) return mostrarPista(p.dataset.pista);
    const op = e.target.closest("[data-op]");
    if (op) {
      const caja = op.closest("[data-dilema]"), id = caja.dataset.dilema;
      const b = DIARIO.flatMap((d) => d.cuerpo || []).find((x) => x.dilema && x.dilema.id === id);
      const todos = guarda.get("limbo-dilemas", {}); todos[id] = op.dataset.op; guarda.set("limbo-dilemas", todos);
      caja.classList.add("hecho"); caja.querySelectorAll("[data-op]").forEach((x) => x.classList.toggle("tuya", x === op));
      caja.querySelector(".dilema-res").innerHTML = resDilema(b.dilema, op.dataset.op);
      return;
    }
    const art = e.target.closest(".post");
    if (art && !e.target.closest("a,button")) despliega(art.id);
  });

  /* ---------- Pistas ---------- */
  const dlgPista = $("#dlg-pista"), dlgPistas = $("#dlg-pistas");
  function contador() {
    const n = encontradas.size, t = conPista.length;
    document.querySelectorAll("[data-contador]").forEach((el) => (el.textContent = `${n}/${t}`));
    $("#medidor").innerHTML = conPista.map((d) => `<i class="${encontradas.has(d.id) ? "on" : ""}"></i>`).join("");
    $("#flotante-pistas").classList.toggle("completo", n === t);
  }
  function mostrarPista(id) {
    const d = DIARIO.find((x) => x.id === id), nueva = !encontradas.has(id);
    encontradas.add(id); guarda.set("limbo-pistas", [...encontradas]);
    const num = conPista.findIndex((x) => x.id === id) + 1, n = encontradas.size, t = conPista.length;
    $("#pista-num").textContent = `Prueba nº ${num}`;
    $("#pista-obj").textContent = d.pista.objeto;
    $("#pista-txt").textContent = d.pista.texto;
    $("#pista-estado").innerHTML = n === t
      ? `<b>¡Las tienes todas!</b> Se ha abierto un documento reservado en el Archivo.`
      : `${nueva ? "Guardada en tu expediente." : "Ya la tenías."} Llevas <b>${n} de ${t}</b>. Las demás están escondidas en otras entradas.`;
    $("#pista-ir").hidden = n !== t;
    document.querySelectorAll(`[data-pista="${id}"]`).forEach((b) => { b.classList.add("ya"); b.querySelector(".pista-txt").textContent = "Pista guardada"; });
    document.querySelectorAll(`#${id} .post-pista, #lectura .post-pista`).forEach((x) => x.classList.add("ya"));
    contador(); pintaArchivo(); abrirDlg(dlgPista);
  }
  function listaPistas() {
    $("#lista-pistas").innerHTML = conPista.map((d, i) => encontradas.has(d.id)
      ? `<li class="ya"><b>Prueba nº ${i + 1} · ${esc(d.pista.objeto)}</b><span>${esc(d.pista.texto)}</span></li>`
      : `<li><b>Prueba nº ${i + 1} · ???</b><span>Escondida en «<button type="button" class="link" data-ir-pista="${d.id}">${esc(d.titulo)}</button>»</span></li>`).join("");
    abrirDlg(dlgPistas);
  }
  document.querySelectorAll("[data-ver-pistas]").forEach((b) => b.addEventListener("click", listaPistas));
  $("#lista-pistas").addEventListener("click", (e) => { const b = e.target.closest("[data-ir-pista]"); if (!b) return; cerrarDlg(dlgPistas); filtro = "todo"; pintaChips(); pintaDiario(); pestana("diario"); despliega(b.dataset.irPista); });
  $("#pista-ir").addEventListener("click", () => { cerrarDlg(dlgPista); location.hash = "doc-registro-puerta"; });

  /* ---------- Archivo (juego) ---------- */
  const dlgDoc = $("#dlg-doc");
  function bloqueado(a) { return (a.formato === "cajon" && !cajonAbierto) || (a.secreto && encontradas.size < conPista.length); }
  function carpeta(a, i) {
    if (!a.publicada) return `<article class="carpeta en-tramite" style="--r:${(i % 3) - 1}deg"><span class="pestanita">${esc(a.tipo)}</span><h3>${esc(a.titulo)}</h3><p>${esc(a.entradilla)}</p><span class="sello">En trámite</span></article>`;
    const cerrado = bloqueado(a);
    const pie = a.formato === "cajon" ? (cerrado ? "🔒 Candado de 4 números" : "🔓 Abierto") : a.secreto ? (cerrado ? `🔒 ${encontradas.size}/${conPista.length} pistas` : "🔓 Desbloqueado") : "Abrir expediente";
    return `<button type="button" class="carpeta${cerrado ? " cerrada" : ""}${a.secreto ? " secreta" : ""}" data-doc="${a.id}" style="--r:${(i % 3) - 1}deg">
      <span class="pestanita">${esc(a.tipo)}</span>
      <span class="carpeta-tit">${esc(a.titulo)}</span>
      <span class="carpeta-entr">${esc(a.entradilla || a.destacado || a.asunto || "")}</span>
      <span class="carpeta-pie">${pie}</span>
    </button>`;
  }
  function pintaArchivo() { $("#lista-archivo").innerHTML = ARCHIVO.map(carpeta).join(""); }

  function documento(a) {
    if (a.formato === "nota") return `<article class="nota-secreta"><span class="memo-tipo">${esc(a.tipo)}</span><p class="nota-donde">${esc(a.encontrada)}</p><div class="nota-papel">${a.texto.map((t) => `<p>${esc(t)}</p>`).join("")}<p class="nota-firma">${esc(a.firma)}</p></div><p class="nota-obs">${esc(a.observaciones)}</p></article>`;
    if (a.formato === "menu") return `<article class="menu-pizarra"><span class="memo-tipo">${esc(a.tipo)}</span><p class="menu-casa">${esc(a.titulo)}</p><ul class="menu-dias">${a.dias.map(([d, pl, po]) => `<li><b>${esc(d)}</b><span>${esc(pl)}</span><i>Postre: ${esc(po)}</i></li>`).join("")}</ul><ul class="menu-notas">${a.notas.map((n) => `<li>${esc(n)}</li>`).join("")}</ul><p class="menu-firma">${esc(a.de)}</p></article>`;
    if (a.formato === "cajon") {
      if (!cajonAbierto) return `<article class="cajon"><p class="cajon-tit">${esc(a.titulo)}</p><p>${esc(a.entradilla)}</p>
        <form class="candado" id="candado" autocomplete="off"><div class="ruedas">${[0, 1, 2, 3].map((i) => `<input inputmode="numeric" maxlength="1" pattern="[0-9]" aria-label="Número ${i + 1}" data-i="${i}">`).join("")}</div><button class="btn" type="submit">Probar</button></form>
        <p class="cajon-ayuda">${esc(a.ayuda)}</p><p class="cajon-error" aria-live="polite"></p></article>`;
      return `<article class="ficha-personal"><span class="memo-tipo">Ficha de personal · encontrada en el cajón</span><dl>${a.ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd${v === "PENDIENTE" ? ' class="pendiente"' : ""}>${esc(v)}</dd></div>`).join("")}</dl>${a.cartas ? `<p class="cartas">✉ ${esc(a.cartas)}</p>` : ""}<p class="postit">${esc(a.postit)}</p></article>`;
    }
    if (a.formato === "registro") {
      if (bloqueado(a)) return `<article class="cajon"><p class="cajon-tit">🔒 ${esc(a.titulo)}</p><p>Documento reservado. Para abrirlo necesitáis las ${conPista.length} pruebas escondidas en el Diario. Lleváis <b>${encontradas.size}</b>.</p><button type="button" class="btn" data-ver-pistas2>Ver mis pistas</button></article>`;
      return `<article class="registro"><span class="memo-tipo">${esc(a.tipo)}</span><p class="registro-tit">${esc(a.titulo)} · Puerta principal · Lunes 25</p><table><thead><tr><th>Nombre</th><th>Entrada</th><th>Salida</th></tr></thead><tbody>${a.filas.map(([n, e, s]) => `<tr><td>${esc(n)}</td><td>${esc(e)}</td><td>${s ? esc(s) : '<span class="vacio">—</span>'}</td></tr>`).join("")}</tbody></table><p class="registro-nota">${esc(a.nota)}</p></article>`;
    }
    return `<article class="memo"><div class="memo-cab"><span class="memo-tipo">${esc(a.tipo)}</span><span class="memo-empresa">SUMINISTROS LIMBO S.L.</span></div>
      <dl class="memo-datos"><div><dt>De</dt><dd>${esc(a.de)}</dd></div><div><dt>Para</dt><dd>${esc(a.para)}</dd></div><div><dt>Fecha</dt><dd>${esc(a.fecha)}</dd></div><div><dt>Asunto</dt><dd>${esc(a.asunto)}</dd></div></dl>
      <ol class="memo-puntos">${a.puntos.map((p) => `<li>${esc(p)}</li>`).join("")}</ol><p class="memo-firma">${esc(a.firma)}</p><span class="sello memo-sello">Recursos Inhumanos</span>${a.postit ? `<p class="postit">${esc(a.postit)}</p>` : ""}</article>`;
  }
  function abreDoc(id) {
    const a = ARCHIVO.find((x) => x.id === id); if (!a || !a.publicada) return;
    $("#doc-contenido").innerHTML = documento(a);
    if (!dlgDoc.open) abrirDlg(dlgDoc);
    const form = $("#candado");
    if (form) {
      const ins = [...form.querySelectorAll("input")];
      ins[0].focus();
      ins.forEach((inp, i) => inp.addEventListener("input", () => { inp.value = inp.value.replace(/\D/g, "").slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); }));
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (ins.map((x) => x.value).join("") === a.codigo) { cajonAbierto = true; guarda.set("limbo-cajon", true); pintaArchivo(); abreDoc(id); }
        else { form.classList.remove("mal"); void form.offsetWidth; form.classList.add("mal"); $(".cajon-error").textContent = "No se abre. Remedios ha mirado hacia aquí."; ins.forEach((x) => (x.value = "")); ins[0].focus(); }
      });
    }
    $("[data-ver-pistas2]", dlgDoc)?.addEventListener("click", () => { cerrarDlg(dlgDoc); listaPistas(); });
  }
  $("#lista-archivo").addEventListener("click", (e) => { const b = e.target.closest("[data-doc]"); if (b) abreDoc(b.dataset.doc); });

  /* ---------- Diálogos: cerrar ---------- */
  document.querySelectorAll("dialog").forEach((dl) => dl.addEventListener("click", (e) => { if (e.target === dl || e.target.closest("[data-cerrar]")) cerrarDlg(dl); }));

  /* ---------- Visor de fotos ---------- */
  const visor = $("#visor");
  document.addEventListener("click", (e) => {
    const img = e.target.closest(".cuerpo img"); if (!img) return;
    $("#visor-img").src = img.src; $("#visor-img").alt = img.alt;
    $("#visor-pie").textContent = img.closest("figure")?.querySelector("figcaption")?.textContent || img.alt || "";
    abrirDlg(visor);
  });

  /* ---------- Direcciones: #entrada, #archivo, #doc-... ---------- */
  function ruta() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === "archivo" || h.startsWith("doc-")) { if (!$("#lectura").hidden) volver(); pestana("archivo"); if (h.startsWith("doc-")) { $("#panel-archivo").scrollIntoView(); abreDoc(h.slice(4)); } return; }
    pestana("diario");
    if (h && DIARIO.some((d) => d.id === h && d.publicada)) despliega(h);
    else if (!$("#lectura").hidden) volver();
  }
  addEventListener("popstate", ruta);
  addEventListener("hashchange", ruta);

  /* Empieza por aquí */
  document.querySelectorAll("[data-empieza]").forEach((b) => b.addEventListener("click", () => {
    const v = b.dataset.empieza;
    if (v === "archivo") { location.hash = "archivo"; $("#panel-archivo").scrollIntoView({ behavior: "smooth" }); return; }
    if (v === "como") { if (!$("#lectura").hidden) volver(); filtro = "como"; pintaChips(); pintaDiario(); pestana("diario"); $("#panel-diario").scrollIntoView({ behavior: "smooth" }); return; }
    pestana("diario"); despliega(v);
  }));

  pintaChips(); pintaDiario(); pintaArchivo(); contador(); ruta();
})();
