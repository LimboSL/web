/* =====================================================================
   LUNES 25 · la web como un videojuego
   - Pantalla de inicio "Pulsa para fichar"
   - Marcador fijo: reloj que avanza con el scroll (nunca llega a las 14:00), nivel y pistas
   - Carteles de nivel al entrar en cada sección, capas con profundidad
   - 5 pistas escondidas, logros y expediente secreto
   Sin sonido, sin cookies: el progreso se guarda solo en este navegador.
   ===================================================================== */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const leer = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const sesion = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- Niveles ---------- */
  const NIVELES = [
    ["inicio", "La calle"], ["capitulos", "Sala de descanso"], ["plantilla", "Administración"], ["visitanos", "Villacándida"],
    ["tienda", "Atención al cliente"], ["boletin", "Recursos Inhumanos"], ["colaboraciones", "Sala de juntas"],
    ["direccion", "El despacho"], ["contacto", "El más acá"]
  ].map(([id, nombre], i) => ({ id, nombre, n: i + 1, el: document.getElementById(id) })).filter((v) => v.el);
  const dos = (n) => String(n).padStart(2, "0");

  NIVELES.forEach((v) => {
    v.el.dataset.nivel = v.n;
    if (v.id === "inicio" || true) return; // el rótulo de cada nivel ahora está en su pasillo (recorrido.js)
    const wrap = v.el.querySelector(".wrap");
    const c = document.createElement("p");
    c.className = "cartel-nivel";
    c.innerHTML = `<span>NIVEL ${dos(v.n)}</span> ${v.nombre}`;
    wrap.prepend(c);
  });

  /* ---------- Capas de fondo con profundidad ---------- */
  const CAPAS = {}; // las salas del recorrido sustituyen a las capas de fondo
  Object.entries(CAPAS).forEach(([id, img]) => {
    const s = document.getElementById(id); if (!s) return;
    const marco = document.createElement("div");
    marco.className = "capa-marco"; marco.setAttribute("aria-hidden", "true");
    const c = document.createElement("div");
    c.className = "capa-fondo";
    c.style.backgroundImage = `url("${img}")`;
    marco.append(c); s.prepend(marco); s.classList.add("con-capa");
  });

  /* ---------- Marcador (HUD) ---------- */
  const hud = document.createElement("div");
  hud.className = "hud"; hud.setAttribute("aria-label", "Marcador");
  hud.innerHTML = `<span class="hud-reloj" id="hud-reloj" aria-label="Hora en la oficina">08:00</span>
    <span class="hud-nivel" id="hud-nivel">NIVEL 01 · La calle</span>
    <button class="hud-pistas" id="hud-pistas" type="button" aria-label="Ver las pistas encontradas">PISTAS <b id="hud-n">0/5</b></button>
    <button class="hud-fichar" id="hud-fichar" type="button" aria-label="Volver a la pantalla de fichar" title="Volver a fichar">⏏</button>`;
  document.body.append(hud);
  const avisos = document.createElement("div");
  avisos.className = "avisos"; avisos.setAttribute("role", "status"); avisos.setAttribute("aria-live", "polite");
  document.body.append(avisos);

  function aviso(html, clase = "", ms = 3800) {
    const a = document.createElement("div");
    a.className = "aviso " + clase; a.innerHTML = html;
    avisos.append(a);
    requestAnimationFrame(() => a.classList.add("ver"));
    setTimeout(() => { a.classList.remove("ver"); setTimeout(() => a.remove(), 400); }, ms);
  }

  let nivelActual = 1, encarnaDicho = false;
  const reloj = $("#hud-reloj"), nivelTxt = $("#hud-nivel");
  function alScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    // De 8:00 a 13:59. Las 14:00 solo llegan al final del todo... y Encarna se va.
    if (p >= 0.995) {
      reloj.textContent = "14:00"; reloj.classList.add("dos");
      if (!encarnaDicho) {
        encarnaDicho = true;
        aviso(`<img src="img/plantilla/encarna.webp" alt=""><span><b>Encarna:</b> «Son las dos.» <small>Y se ha ido. Mañana es lunes 25 otra vez.</small></span>`, "encarna", 5200);
      }
    } else {
      const min = Math.floor(p * 359);
      reloj.textContent = dos(8 + Math.floor(min / 60)) + ":" + dos(min % 60);
      reloj.classList.remove("dos");
    }
    // Nivel: la sección que ocupa el centro de la pantalla
    const medio = innerHeight * 0.45;
    let v = NIVELES[0];
    for (const x of NIVELES) if (x.el.getBoundingClientRect().top <= medio) v = x;
    if (v.n !== nivelActual) {
      nivelActual = v.n;
      nivelTxt.textContent = `NIVEL ${dos(v.n)} · ${v.nombre}`;
      hud.classList.remove("salto"); void hud.offsetWidth; hud.classList.add("salto");
    }
    // Profundidad
    if (!reducido) {
      document.querySelectorAll(".capa-fondo").forEach((c) => {
        const r = c.parentElement.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        c.style.transform = `translate3d(0, ${(r.top * -0.25).toFixed(1)}px, 0) scale(1.15)`;
      });
      const portada = $("#inicio");
      if (portada) {
        const y = Math.min(scrollY, innerHeight);
        portada.style.setProperty("--sy", y.toFixed(1));
      }
    }
  }
  let pend = false;
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; alScroll(); }); } }, { passive: true });
  addEventListener("resize", alScroll);

  // El cartel de nivel entra cuando la sección aparece
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("entra"); io.unobserve(e.target); } }), { threshold: 0.2 });
  document.querySelectorAll(".cartel-nivel").forEach((c) => io.observe(c));

  // La portada se mueve un poco con el ratón (sol, nube, calendario a distinta velocidad)
  if (!reducido) addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const p = $("#inicio"); if (!p) return;
    p.style.setProperty("--mx", ((e.clientX / innerWidth) - 0.5).toFixed(3));
    p.style.setProperty("--my", ((e.clientY / innerHeight) - 0.5).toFixed(3));
  }, { passive: true });

  /* ---------- Pistas ---------- */
  const PISTAS = [
    { id: "nube", nombre: "La nube", texto: "Fuera hace sol. Encima del local, siempre llueve.", donde: "Mira al cielo. Bueno, al de la portada.", sel: ".nube-propia" },
    { id: "postit", nombre: "El post-it de Eladio", texto: "«Me llamo Eladio. Hoy es mi primer día.» Lo escribió hace veinte años.", donde: "En Administración hay alguien que lo apunta todo.", sitio: "#plantilla" },
    { id: "miguel", nombre: "Miguel ha pasado por aquí", texto: "Nadie le ha visto entrar. Nadie le ha visto salir.", donde: "Busca en la foto de la sede central.", sel: ".postit" },
    { id: "reloj", nombre: "El reloj del almacén", texto: "Marca las 13:59. Lleva marcándolas desde que se fundó la empresa.", donde: "En el almacén hay un reloj que no se mueve.", sitio: "#tienda" },
    { id: "calendario", nombre: "La hoja del calendario", texto: "Lunes 25. Alguien la arrancó. Volvió a salir la misma.", donde: "En el tablón del Diario hay una hoja que no es un anuncio.", sitio: "#boletin" }
  ];
  const DIBUJOS = {
    postit: `<svg viewBox="0 0 60 60"><path d="M4 6h52v40L42 56H4Z" fill="#fbe68a" stroke="#1c2640" stroke-width="2.5"/><path d="M42 56V44h14" fill="#e8cf5e" stroke="#1c2640" stroke-width="2.5"/><path d="M12 18h30M12 26h34M12 34h22" stroke="#1c2640" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    reloj: `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="#f8f3e6" stroke="#1c2640" stroke-width="4"/><path d="M30 30V14M30 30l-2-14" stroke="#1c2640" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="30" r="3" fill="#ff3d4f"/></svg>`,
    calendario: `<svg viewBox="0 0 60 60"><rect x="8" y="6" width="44" height="12" rx="3" fill="#ff3d4f" stroke="#1c2640" stroke-width="2.5"/><path d="M8 18h44v34l-6-3-6 3-6-3-6 3-6-3-6 3-8-3Z" fill="#f8f3e6" stroke="#1c2640" stroke-width="2.5"/><text x="30" y="43" text-anchor="middle" font-family="Archivo Black, Arial Black" font-size="20" fill="#1c2640">25</text></svg>`
  };
  let halladas = leer("limbo-pistas", []).filter((id) => PISTAS.some((p) => p.id === id));
  const contador = $("#hud-n");
  function pintarContador() {
    contador.textContent = halladas.length + "/" + PISTAS.length;
    hud.classList.toggle("completo", halladas.length === PISTAS.length);
    document.querySelectorAll("[data-pista]").forEach((el) => el.classList.toggle("hallada", halladas.includes(el.dataset.pista)));
  }
  function encontrar(p, el) {
    if (halladas.includes(p.id)) { aviso(`<b>Ya la tenías:</b> ${p.nombre}.`, "logro mini", 2200); return; }
    halladas.push(p.id); guardar("limbo-pistas", halladas); pintarContador();
    document.dispatchEvent(new CustomEvent("limbo:puntos", { detail: { n: 1000, el, txt: "PISTA" } }));
    if (el && !reducido) { el.classList.remove("chispa"); void el.offsetWidth; el.classList.add("chispa"); }
    aviso(`<span class="logro-tit">¡Logro desbloqueado!</span><b>Pista ${halladas.length}/${PISTAS.length}: ${p.nombre}</b><small>${p.texto}</small>`, "logro", 4600);
    if (halladas.length === PISTAS.length) setTimeout(abrirExpediente, 1600);
  }
  function marcar(el, p) {
    el.dataset.pista = p.id;
    el.classList.add("pista");
    if (!el.matches("button")) { el.setAttribute("role", "button"); el.tabIndex = 0; }
    el.setAttribute("aria-label", "Algo no cuadra aquí");
    el.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); encontrar(p, el); });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); encontrar(p, el); } });
  }
  function colocarPistas() {
    PISTAS.forEach((p) => {
      if (document.querySelector(`[data-pista="${p.id}"]`)) return;
      let el = null;
      if (p.sel) el = document.querySelector(p.sel);
      else if (p.sitio && document.querySelector(p.sitio)) {
        el = document.createElement("button");
        el.type = "button"; el.className = "pista-suelta pista-" + p.id; el.innerHTML = DIBUJOS[p.id];
        document.querySelector(p.sitio).append(el);
      }
      if (el) marcar(el, p);
    });
    pintarContador();
  }

  // Lista de pistas y expediente secreto
  const dlgP = document.createElement("dialog");
  dlgP.id = "dlg-pistas"; dlgP.setAttribute("aria-labelledby", "pistas-tit");
  dlgP.innerHTML = `<div class="panel pistas-panel">
      <button class="cerrar" type="button" data-cerrar>Cerrar</button>
      <span class="sello">Uso interno</span>
      <h3 id="pistas-tit">Cosas que no cuadran</h3>
      <p>Hay cinco cosas raras en esta oficina. Encuéntralas y pulsa sobre ellas.</p>
      <ol class="lista-pistas" id="lista-pistas"></ol>
      <button class="btn hueco" type="button" id="pistas-reset">Empezar de cero</button>
    </div>`;
  const dlgE = document.createElement("dialog");
  dlgE.id = "dlg-expediente"; dlgE.setAttribute("aria-labelledby", "exp-tit");
  dlgE.innerHTML = `<div class="panel expediente">
      <button class="cerrar" type="button" data-cerrar>Cerrar</button>
      <span class="sello sello-grande">Clasificado</span>
      <h3 id="exp-tit">Expediente nº 25</h3>
      <p><b>Empleado en prácticas:</b> has encontrado las cinco cosas que no cuadran en Suministros Limbo S.L.</p>
      <p>La nube que solo llueve aquí. El reloj que no llega a las dos. El calendario que siempre vuelve al 25. El post-it de alguien que no recuerda. Y un nombre que nadie sabe de dónde ha salido.</p>
      <p>Nadie en la oficina se ha dado cuenta. Tú sí. ¿Qué crees que está pasando?</p>
      <div class="botones">
        <a class="btn" href="miguel.html">Abrir el expediente de Miguel</a>
        <a class="btn hueco" href="#contacto" data-motivo="Mi teoría sobre Limbo S.L." data-cerrar>Contar mi teoría</a>
      </div>
    </div>`;
  document.body.append(dlgP, dlgE);
  const abrir = (d) => (d.showModal ? d.showModal() : d.setAttribute("open", ""));
  const cerrar = (d) => (d.close ? d.close() : d.removeAttribute("open"));
  [dlgP, dlgE].forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-cerrar]")) cerrar(d); });
  });
  function abrirExpediente() { cerrar(dlgP); abrir(dlgE); }
  $("#hud-pistas").addEventListener("click", () => {
    $("#lista-pistas").innerHTML = PISTAS.map((p) => halladas.includes(p.id)
      ? `<li class="si"><b>${p.nombre}</b><span>${p.texto}</span></li>`
      : `<li><b>???</b><span>Pista: ${p.donde}</span></li>`).join("");
    if (halladas.length === PISTAS.length) $("#lista-pistas").insertAdjacentHTML("afterend", "");
    abrir(dlgP);
  });
  $("#pistas-reset").addEventListener("click", () => { halladas = []; guardar("limbo-pistas", halladas); pintarContador(); cerrar(dlgP); aviso("Pistas borradas. Vuelve a buscar.", "mini", 2200); });

  // Kiko da pistas cuando se asoma
  window.LIMBO_AVISO = aviso;
  window.LIMBO_PISTA = () => { const f = PISTAS.find((p) => !halladas.includes(p.id)); return f ? "Psst… " + f.donde : null; };

  /* ---------- Pantalla de inicio: pulsa para fichar ---------- */
  function intro(forzar) {
    // Sale en cada visita. Solo se la salta un enlace directo a una sección (limbosl.com/#tienda).
    if (!forzar && location.hash && document.querySelector(location.hash)) return;
    if (!forzar && sesion.get("limbo-fichado")) return; // una vez por visita: no obligamos a fichar cada vez
    if (document.querySelector(".fichar")) return;
    if (forzar) { document.querySelectorAll("dialog[open]").forEach((d) => d.close && d.close()); setTimeout(() => scrollTo({ top: 0, behavior: "instant" }), 450); }
    const o = document.createElement("div");
    o.className = "fichar"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Bienvenida");
    o.innerHTML = `<div class="fichar-fondo" aria-hidden="true"><img src="img/sedes/paramo-exterior.webp" alt="" fetchpriority="high"></div>
      <div class="fichar-lluvia" aria-hidden="true"></div>
      <div class="fichar-rayo" aria-hidden="true"></div>
      <div class="fichar-dentro" aria-hidden="true"><img src="img/sedes/paramo-mostrador.webp" alt=""><p class="fichar-hora"><b>08:00</b><span id="fichar-frase"></span></p></div>
      <div class="fichar-caja">
        <p class="fichar-sub">Suministros Limbo S.L. · Lunes 25 · 07:59</p>
        <p class="fichar-aviso">Llegas un minuto antes. Encima de la oficina, como siempre, llueve.</p>
        <div class="fichar-maquina" aria-hidden="true">
          <div class="fichar-pantalla" id="fichar-pantalla">07:59</div>
          <div class="fichar-ranura"></div>
          <div class="fichar-tarjeta" id="fichar-tarjeta"><b>EMPLEADO EN PRÁCTICAS</b><span>Suministros Limbo S.L.</span><i id="fichar-sello"></i></div>
        </div>
        <button class="btn fichar-btn" type="button" id="fichar-btn">Fichar y entrar</button>
        <p class="fichar-pista">o desliza hacia arriba</p>
        <button class="fichar-saltar" type="button" id="fichar-saltar">Saltar y ver la web</button>
        <p class="fichar-nota">Serie de animación para mayores de 14 años · 0 cookies</p>
      </div>`;
    document.body.append(o);
    document.documentElement.classList.add("con-intro");
    // El zoom entra por la persiana del local: calcula dónde cae en pantalla según el recorte de la foto
    function apuntarPuerta() {
      const W = innerWidth, H = innerHeight, k = Math.max(W / 900, H / 900);
      const x = (W - 900 * k) / 2 + 441 * k, y = (H - 900 * k) / 2 + 528 * k;
      o.style.setProperty("--px", (x / W * 100).toFixed(1) + "%");
      o.style.setProperty("--py", (y / H * 100).toFixed(1) + "%");
    }
    apuntarPuerta(); addEventListener("resize", apuntarPuerta);
    let acabado = false;
    const fin = () => {
      if (acabado) return; acabado = true;
      removeEventListener("resize", apuntarPuerta);
      o.classList.add("fuera");
      document.documentElement.classList.remove("con-intro");
      setTimeout(() => { o.remove(); alScroll(); aviso(`<span class="logro-tit">Nivel 01 · La calle</span><b>Objetivo:</b> encuentra las 5 cosas que no cuadran.<small>Pulsa PISTAS abajo para ver cómo vas.</small>`, "logro", 5200); }, reducido ? 0 : 700);
    };
    const FRASES_ENTRADA = ["Lunes 25. Otra vez.", "Buenos días. Es lunes.", "Encarna ya mira el reloj."];
    let entrando = false;
    function entrar() {
      if (entrando || acabado) return; entrando = true;
      sesion.set("limbo-fichado", "1");
      $("#fichar-btn", o).disabled = true;
      o.classList.add("fichando");
      $("#fichar-pantalla", o).textContent = "08:00";
      if (reducido) { $("#fichar-sello", o).textContent = "LUNES 25 · 08:00 · ENTRADA"; setTimeout(fin, 250); return; }
      setTimeout(() => { $("#fichar-sello", o).textContent = "LUNES 25 · 08:00 · ENTRADA"; o.classList.add("sellado"); }, 300);
      setTimeout(() => o.classList.add("cruzando"), 650);    // rayo y zoom hacia la persiana
      setTimeout(() => {                                     // dentro: los fluorescentes parpadean
        o.classList.add("dentro");
        const frase = FRASES_ENTRADA[Math.floor(Math.random() * FRASES_ENTRADA.length)], el = $("#fichar-frase", o);
        let i = 0; const t = setInterval(() => { el.textContent = frase.slice(0, ++i); if (i >= frase.length) clearInterval(t); }, 30);
      }, 1350);
      setTimeout(fin, 2500);
    }
    // Se entra con el botón, tocando la foto o deslizando / con la rueda: lo que le salga natural a cada uno
    $("#fichar-btn", o).addEventListener("click", entrar);
    o.addEventListener("click", (e) => { if (!e.target.closest("button, a")) entrar(); });
    o.addEventListener("wheel", (e) => { if (e.deltaY > 8) entrar(); }, { passive: true });
    let y0 = null;
    o.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; }, { passive: true });
    o.addEventListener("touchmove", (e) => { if (y0 !== null && y0 - e.touches[0].clientY > 30) entrar(); }, { passive: true });
    o.addEventListener("keydown", (e) => { if (["ArrowDown", "PageDown", " "].includes(e.key) && e.target === o) entrar(); });
    $("#fichar-saltar", o).addEventListener("click", () => { sesion.set("limbo-fichado", "1"); fin(); });
    o.addEventListener("keydown", (e) => { if (e.key === "Escape") fin(); });
    setTimeout(() => $("#fichar-btn", o).focus(), 50);
  }

  document.getElementById("hud-fichar").addEventListener("click", () => intro(true));
  document.querySelectorAll("[data-volver-fichar]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); intro(true); }));
  colocarPistas();
  setTimeout(colocarPistas, 1200); // por si alguna sección se pinta tarde
  alScroll();
  intro();
})();
