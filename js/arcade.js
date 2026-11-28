/* =====================================================================
   LIMBO S.L. · MODO ARCADE
   - Marcador de puntos (SCORE y récord) guardado en este navegador
   - Chispas de píxeles al pulsar
   - Tarjetas que se inclinan con el ratón, botones que se aplastan
   - Titulares con letras que saltan y se desmontan al pulsarlos
   - Kiko aparece asomado en cualquier parte de la web
   - Tienda como máquina expendedora
   ===================================================================== */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fino = matchMedia("(pointer: fine)").matches;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const leer = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const COLORES = ["#ff3d4f", "#ffd23f", "#2de2e6", "#7dff8a", "#f8f3e6"];

  /* ---------- Puntos ---------- */
  let score = 0, record = leer("limbo-record", 0);
  const hud = $(".hud");
  if (hud) {
    const s = document.createElement("span");
    s.className = "hud-score"; s.setAttribute("aria-label", "Puntuación");
    s.innerHTML = `<small>1UP</small><b id="hud-score">000000</b><small class="hi">HI <i id="hud-hi">${String(record).padStart(6, "0")}</i></small>`;
    hud.prepend(s);
  }
  const cifras = (n) => String(n).padStart(6, "0");
  function sumar(n, x, y, txt) {
    score += n;
    const el = $("#hud-score"); if (el) el.textContent = cifras(score);
    if (score > record) { record = score; guardar("limbo-record", record); const h = $("#hud-hi"); if (h) h.textContent = cifras(record); }
    if (hud) { hud.classList.remove("punto"); void hud.offsetWidth; hud.classList.add("punto"); }
    if (x != null) flotante("+" + n + (txt ? " " + txt : ""), x, y);
  }
  function flotante(texto, x, y) {
    if (reducido) return;
    const f = document.createElement("span");
    f.className = "flotante"; f.textContent = texto;
    f.style.left = x + "px"; f.style.top = y + "px";
    document.body.append(f);
    setTimeout(() => f.remove(), 1000);
  }
  function chispas(x, y, n = 10) {
    if (reducido) return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "pixel";
      const a = (Math.PI * 2 * i) / n + Math.random() * 0.5, d = 30 + Math.random() * 50;
      p.style.left = x + "px"; p.style.top = y + "px";
      p.style.background = COLORES[i % COLORES.length];
      p.style.setProperty("--dx", Math.cos(a) * d + "px");
      p.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.append(p);
      setTimeout(() => p.remove(), 650);
    }
  }
  const centro = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  document.addEventListener("limbo:puntos", (e) => {
    const { n, el, txt } = e.detail; const [x, y] = el ? centro(el) : [innerWidth / 2, innerHeight / 2];
    sumar(n, x, y, txt); chispas(x, y, 16);
  });

  // Qué da puntos (una vez por cosa y visita, para que no se haga trampa)
  const yaPuntuado = new Set();
  const PREMIOS = [
    ["#fichar-btn", 100, "FICHAR"], ["#arrancar", 25, "HOJA"], ["[data-cromo]", 50, "FICHA"], ["[data-entrada]", 50, "LEÍDO"],
    ["[data-quiero]", 100, "¡LO QUIERO!"], ["#kiko, #kiko-asoma, .kiko-local", 250, "KIKO"], [".producto-slot", 10, ""], [".tecla", 5, ""],
    ["[data-motivo]", 50, ""], [".filtros button", 10, ""], [".pantalla button", 200, "PLAY"]
  ];
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest("button, a, [role=button]");
    if (!t) return;
    chispas(e.clientX, e.clientY, 8);
    for (const [sel, n, txt] of PREMIOS) {
      if (!t.matches(sel)) continue;
      const clave = sel + "|" + (t.dataset.cromo || t.dataset.entrada || t.dataset.quiero || t.dataset.slot || t.id || t.textContent.trim().slice(0, 20));
      if (sel === "#arrancar" || !yaPuntuado.has(clave)) { yaPuntuado.add(clave); sumar(n, e.clientX, e.clientY - 10, txt); }
      break;
    }
  }, { passive: true });

  /* ---------- Titulares que se mueven ---------- */
  function partir(h) {
    if (h.dataset.partido) return;
    h.dataset.partido = "1";
    const texto = h.textContent;
    h.setAttribute("aria-label", texto);
    let i = 0;
    h.innerHTML = texto.split(" ").map((pal) => `<span class="palabra" aria-hidden="true">${Array.from(pal).map((c) => `<span class="letra" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`).join(" ");
    h.classList.add("vivo");
    h.addEventListener("click", () => {
      if (reducido) return;
      $$(".letra", h).forEach((l) => {
        l.style.setProperty("--tx", (Math.random() * 160 - 80).toFixed(0) + "px");
        l.style.setProperty("--ty", (Math.random() * -120 - 20).toFixed(0) + "px");
        l.style.setProperty("--tr", (Math.random() * 120 - 60).toFixed(0) + "deg");
      });
      h.classList.remove("explota"); void h.offsetWidth; h.classList.add("explota");
      setTimeout(() => h.classList.remove("explota"), 900);
    });
  }
  $$(".cabeza h2, .texto h2").forEach(partir);

  /* ---------- Tarjetas que se inclinan ---------- */
  const INCLINABLES = ".cromo button, .producto-slot, .episodio, .entrada, .sede, .flecha";
  if (fino && !reducido) {
    document.addEventListener("pointermove", (e) => {
      const t = e.target.closest(INCLINABLES);
      $$(".inclinada").forEach((x) => { if (x !== t) { x.classList.remove("inclinada"); x.style.removeProperty("--rx"); x.style.removeProperty("--ry"); } });
      if (!t) return;
      const r = t.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      t.classList.add("inclinada");
      t.style.setProperty("--rx", (-py * 12).toFixed(2) + "deg");
      t.style.setProperty("--ry", (px * 14).toFixed(2) + "deg");
      t.style.setProperty("--gx", ((px + 0.5) * 100).toFixed(0) + "%");
      t.style.setProperty("--gy", ((py + 0.5) * 100).toFixed(0) + "%");
    }, { passive: true });
    // Botones con imán
    document.addEventListener("pointermove", (e) => {
      const b = e.target.closest(".btn");
      $$(".btn.iman").forEach((x) => { if (x !== b) { x.classList.remove("iman"); x.style.removeProperty("--mx"); x.style.removeProperty("--my"); } });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.classList.add("iman");
      b.style.setProperty("--mx", ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px");
      b.style.setProperty("--my", ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px");
    }, { passive: true });
  }

  /* ---------- Tienda: máquina expendedora ---------- */
  function maquina() {
    const cont = $("#productos");
    if (!cont || typeof PRODUCTOS === "undefined") return;
    const filas = "ABCDEFGH";
    // Los artículos del catálogo de suministros entran en la máquina detrás de los productos
    const SUM = (typeof SUMINISTROS !== "undefined" ? SUMINISTROS : []).map((s) => ({ ref: s.ref, nombre: s.nombre, texto: s.nota, precio: "Sin fabricar", img: "", broma: true }));
    const ITEMS = PRODUCTOS.concat(SUM).filter((p) => p.img); // sin imagen no entra en la máquina
    const cod = (i) => filas[Math.floor(i / 5)] + ((i % 5) + 1);
    cont.className = "expendedora";
    cont.innerHTML = `
      <div class="exp-cristal">
        <div class="exp-rotulo" aria-hidden="true">SUMINISTROS LIMBO · MÁQUINA Nº 25</div>
        <ul class="exp-baldas">${ITEMS.map((p, i) => `<li>
          <button class="producto-slot" type="button" data-slot="${i}" aria-label="${esc(cod(i))}: ${esc(p.nombre)}, ${esc(p.precio)}">
            <span class="slot-img${p.broma ? " slot-broma" : ""}">${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : `<span class="slot-caja" aria-hidden="true"><b>?</b><i>${esc(p.ref)}</i></span>`}</span>
            <span class="slot-cod">${cod(i)}</span>
            <span class="slot-precio">${esc(p.precio)}</span>
          </button></li>`).join("")}</ul>
        <div class="exp-bandeja" aria-hidden="true"><span>RECOGIDA</span><div class="exp-caido" id="exp-caido"></div></div>
      </div>
      <div class="exp-panel">
        <div class="exp-lcd" id="exp-lcd" aria-live="polite"><span class="parpadea">ELIGE UN PRODUCTO</span></div>
        <div class="exp-detalle" id="exp-detalle">
          <p class="exp-ayuda">Pulsa un producto del cristal o escribe su código en el teclado.</p>
        </div>
        <div class="exp-teclado" role="group" aria-label="Teclado de la máquina">
          ${filas.slice(0, Math.ceil(ITEMS.length / 5)).split("").concat(["1", "2", "3", "4", "5", "←"]).map((k) => `<button type="button" class="tecla" data-tecla="${k}" aria-label="${k === "←" ? "Borrar" : k}">${k}</button>`).join("")}
        </div>
        <p class="exp-nota">Por ahora no se vende nada: «¡Lo quiero!» no cobra ni reserva, solo nos dice qué te gustaría tener.</p>
      </div>`;
    let codigo = "";
    const lcd = $("#exp-lcd"), det = $("#exp-detalle"), caido = $("#exp-caido");
    function elegir(i, desde) {
      const p = ITEMS[i]; if (!p) return;
      $$(".producto-slot", cont).forEach((s) => s.classList.toggle("elegido", +s.dataset.slot === i));
      lcd.innerHTML = `<span>${cod(i)}</span><span>${esc(p.precio)}</span>`;
      det.innerHTML = `<span class="ref">Ref. ${esc(p.ref)}</span>
        <h3>${esc(p.nombre)}</h3>
        <p>${esc(p.texto)}</p>
        ${p.broma ? `<p class="exp-broma">Artículo del catálogo de suministros, todavía sin fabricar. Si lo quieres, dilo y lo ponemos en la línea de producción.</p>` : ""}
        <div class="exp-acciones">
          ${p.shopify ? `<div class="shopify" data-shopify="${esc(p.shopify)}"></div>` : `<button class="btn" type="button" data-quiero="${esc(p.nombre)}">¡Lo quiero!</button>`}
          <span class="exp-precio">${esc(p.precio)}<small>${p.broma ? "Catálogo de suministros" : "Precio orientativo"}</small></span>
        </div>`;
      // El producto cae a la bandeja
      const slot = desde || $(`.producto-slot[data-slot="${i}"]`, cont);
      caido.innerHTML = p.img ? `<img src="${esc(p.img)}" alt="">` : `<span class="slot-caja caida" aria-hidden="true"><b>?</b><i>${esc(p.ref)}</i></span>`;
      if (!reducido && slot) {
        slot.classList.remove("gira"); void slot.offsetWidth; slot.classList.add("gira");
        caido.classList.remove("cae"); void caido.offsetWidth; caido.classList.add("cae");
      }
    }
    cont.addEventListener("click", (e) => {
      const s = e.target.closest(".producto-slot");
      if (s) { elegir(+s.dataset.slot, s); return; }
      const k = e.target.closest("[data-tecla]");
      if (k) {
        const t = k.dataset.tecla;
        if (t === "←") { codigo = ""; lcd.innerHTML = `<span class="parpadea">ELIGE UN PRODUCTO</span>`; return; }
        codigo = /[A-Z]/.test(t) ? t : (codigo.length === 1 ? codigo + t : "");
        if (codigo.length === 1) lcd.innerHTML = `<span>${codigo}_</span><span>—</span>`;
        if (codigo.length === 2) {
          const i = (filas.indexOf(codigo[0])) * 5 + (+codigo[1] - 1);
          if (ITEMS[i]) elegir(i); else lcd.innerHTML = `<span>${codigo}</span><span>AGOTADO</span>`;
          codigo = "";
        }
      }
    });
  }
  maquina();

  /* ---------- Kiko en cualquier parte ---------- */
  const DICHOS = {
    capitulos: ["Yo salgo en el episodio 1. Espiando, claro.", "¿Has visto la cinta del perro? Yo sí."],
    plantilla: ["Jefe, jefe: hay uno que no ha fichado.", "Tengo una ficha de cada uno. Y de ti."],
    visitanos: ["En la sede central llueve. Trae paraguas.", "En Villacándida hay aperitivo. Siempre."],
    empleo: ["Si entras en la empresa, yo te vigilo.", "Rellena la ficha. Yo la leo primero."],
    tienda: ["Lo que pidas, Josemi te lo fía.", "La B5 está buenísima. Bueno, se ve."],
    boletin: ["Yo leo el boletín antes que nadie.", "En el Diario se cuentan los secretos. Me encanta.", "Ese post-it del tablón no lo he puesto yo."],
    colaboraciones: ["¿Una marca? Yo la investigo.", "Psst… cuéntanos tu idea."],
    direccion: ["Shhh, que está Dirección.", "La nube de Dirección no se cansa nunca."],
    contacto: ["Lo que escribas lo leo yo primero.", "¿Tienes una teoría sobre Miguel?"]
  };
  const K = window.LIMBO_KIKO;
  if (K) {
    window.LIMBO_KIKO_CTRL = true; // a partir de aquí, un solo Kiko y lo decide este director
    const local = document.createElement("button");
    local.type = "button"; local.className = "kiko-local";
    local.setAttribute("aria-label", "Kiko te espía. Pulsa para leer su informe secreto");
    local.innerHTML = `<span class="kiko-local-boc" aria-hidden="true"></span><span class="kiko-local-marco"><span class="kiko-cara">${`<img src="${esc(K.img)}" alt="">` + K.ojos()}</span></span>`;
    local.addEventListener("click", () => { esconder(); K.abrir(); });
    let tKl, visible = false;
    const escondites = ".cromo, .producto-slot, .episodio, .entrada, .sede, .panel, .dos img, .cabeza, .exp-panel";
    function seccionVisible() {
      let mejor = null, area = 0;
      $$("main > section").forEach((s) => {
        const r = s.getBoundingClientRect();
        const a = Math.max(0, Math.min(innerHeight, r.bottom) - Math.max(0, r.top));
        if (a > area) { area = a; mejor = s; }
      });
      return mejor;
    }
    function esconder() { local.classList.remove("fuera"); visible = false; }
    function mueble() {
      const sec = seccionVisible();
      if (!sec || !DICHOS[sec.id]) return false;
      const huecos = $$(escondites, sec).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.top > 120 && r.top < innerHeight - 60 && r.width > 140;
      });
      if (!huecos.length) return false;
      const el = huecos[Math.floor(Math.random() * huecos.length)];
      const r = el.getBoundingClientRect(), rs = sec.getBoundingClientRect();
      const ancho = innerWidth < 600 ? 96 : 120;
      const x = r.left - rs.left + 16 + Math.random() * Math.max(0, r.width - ancho - 32);
      sec.append(local);
      local.style.left = x + "px";
      local.style.top = (r.top - rs.top) + "px";
      local.style.setProperty("--ancho", ancho + "px");
      local.classList.toggle("izq", Math.random() < 0.5);
      const frases = DICHOS[sec.id];
      const pista = window.LIMBO_PISTA && Math.random() < 0.35 ? window.LIMBO_PISTA() : null;
      $(".kiko-local-boc", local).textContent = pista || frases[Math.floor(Math.random() * frases.length)];
      requestAnimationFrame(() => { local.classList.add("fuera"); visible = true; if (K.mirar) K.mirar(); });
      return true;
    }
    // Detrás del calendario de la portada
    const asoma = $("#kiko-asoma");
    function calendario() {
      if (!asoma) return false;
      const r = asoma.parentElement.getBoundingClientRect();
      if (r.bottom < 80 || r.top > innerHeight - 40) return false;
      asoma.classList.add("fuera"); if (K.mirar) K.mirar();
      return true;
    }
    function lado() { if (!K.lado) return false; K.lado(); return true; }
    let quietoK = false;
    [local, asoma, $("#kiko")].forEach((el) => {
      if (!el) return;
      el.addEventListener("mouseenter", () => { quietoK = true; });
      el.addEventListener("mouseleave", () => { quietoK = false; });
    });
    function recoger() {
      if (quietoK) { tKl = setTimeout(recoger, 1200); return; }
      esconder();
      if (asoma) asoma.classList.remove("fuera");
      programar();
    }
    function asomarse() {
      clearTimeout(tKl);
      if (document.hidden || $("dialog[open]") || document.documentElement.classList.contains("con-intro")) return programar();
      // Un solo Kiko: elige un escondite al azar entre los que se pueden usar ahora mismo
      const sitios = [calendario, mueble, mueble, lado].sort(() => Math.random() - 0.5);
      let salio = null;
      for (const f of sitios) { if (f()) { salio = f; break; } }
      if (!salio) return programar();
      tKl = setTimeout(recoger, salio === lado ? 5200 : 4800);
    }
    function programar() { clearTimeout(tKl); tKl = setTimeout(asomarse, 5000 + Math.random() * 6000); }
    addEventListener("scroll", () => { if (visible) { const r = local.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) { esconder(); } } }, { passive: true });
    if (asoma) asoma.addEventListener("click", () => asoma.classList.remove("fuera"));
    setTimeout(asomarse, 2500);
  }

  /* ---------- Al hacer scroll: tamaños, texturas, colores y cosas escondidas ---------- */
  const SALAS = {
    capitulos: { eco: "LUNES", textura: "puntos", escondido: "avion" },
    plantilla: { eco: "FICHAS", textura: "rayas", escondido: "taza" },
    visitanos: { eco: "LLUEVE", textura: "olas", escondido: "furgoneta" },
    empleo: { eco: "PRÁCTICAS", textura: "cuadricula", escondido: "grapadora" },
    tienda: { eco: "SUMINISTROS", textura: "puntos", escondido: "tornillo" },
    boletin: { eco: "SECRETO", textura: "rayas", escondido: "sobre" },
    colaboraciones: { eco: "PROPUESTAS", textura: "cuadricula", escondido: "avion" },
    direccion: { eco: "DIRECCIÓN", textura: "olas", escondido: "nube" },
    contacto: { eco: "SON LAS DOS", textura: "puntos", escondido: "miguel" }
  };
  const DIBUJO = {
    avion: `<svg viewBox="0 0 80 50"><path d="M2 26 78 2 52 48 38 32Z" fill="#f8f3e6" stroke="#1c2640" stroke-width="3" stroke-linejoin="round"/><path d="M78 2 38 32 34 46 30 30" fill="#e8dcc0" stroke="#1c2640" stroke-width="3" stroke-linejoin="round"/></svg>`,
    taza: `<svg viewBox="0 0 70 60"><path d="M8 14h44v28a12 12 0 0 1-12 12H20A12 12 0 0 1 8 42Z" fill="#f8f3e6" stroke="#1c2640" stroke-width="3"/><path d="M52 20h6a8 8 0 0 1 0 16h-6" fill="none" stroke="#1c2640" stroke-width="3"/><path d="M20 2c-4 4 4 6 0 10M32 2c-4 4 4 6 0 10" fill="none" stroke="#7d8799" stroke-width="2.5" stroke-linecap="round"/><text x="30" y="40" text-anchor="middle" font-family="Archivo Black,Arial Black" font-size="11" fill="#ff3d4f">MANOLO</text></svg>`,
    furgoneta: `<svg viewBox="0 0 150 80"><path d="M6 20h86l20 4 22 18 10 4v20H6Z" fill="#f8f3e6" stroke="#1c2640" stroke-width="3" stroke-linejoin="round"/><path d="M94 26h12l18 16H94Z" fill="#8fd3e8" stroke="#1c2640" stroke-width="3"/><rect x="16" y="30" width="56" height="16" rx="2" fill="#e8c88a" stroke="#1c2640" stroke-width="2"/><text x="44" y="42" text-anchor="middle" font-family="Archivo Black,Arial Black" font-size="8" fill="#1c2640">ARREGLADA MAÑANA</text><circle cx="34" cy="66" r="10" fill="#1c2640"/><circle cx="116" cy="66" r="10" fill="#1c2640"/><circle cx="34" cy="66" r="4" fill="#9aa0a8"/><circle cx="116" cy="66" r="4" fill="#9aa0a8"/></svg>`,
    grapadora: `<svg viewBox="0 0 90 50"><path d="M6 40h78v6H6Z" fill="#1c2640"/><path d="M10 38 70 18q12-4 14 6v14Z" fill="#ff3d4f" stroke="#1c2640" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="36" r="3" fill="#f8f3e6"/></svg>`,
    tornillo: `<svg viewBox="0 0 60 90"><g fill="none" stroke="#1c2640" stroke-width="2.5" stroke-dasharray="4 4"><path d="M8 8h44v12H8Z"/><path d="M18 20h24v50l-12 16-12-16Z"/><path d="M18 32l24 6M18 44l24 6M18 56l24 6"/></g></svg>`,
    sobre: `<svg viewBox="0 0 80 56"><rect x="3" y="3" width="74" height="50" rx="4" fill="#f8f3e6" stroke="#1c2640" stroke-width="3"/><path d="M3 6l37 26L77 6" fill="none" stroke="#1c2640" stroke-width="3"/><circle cx="62" cy="40" r="7" fill="#ff3d4f"/></svg>`,
    nube: `<svg viewBox="0 0 110 70"><path d="M24 62c-12 0-20-8-20-18 0-9 7-16 16-17 2-12 13-21 26-21 9 0 17 4 21 11 3-1 6-2 9-2 13 0 24 10 25 23 4 2 6 7 6 11 0 8-6 13-14 13Z" fill="#fff" stroke="#1c2640" stroke-width="3"/><circle cx="44" cy="40" r="3.5" fill="#1c2640"/><circle cx="64" cy="40" r="3.5" fill="#1c2640"/><path d="M48 50q6 5 12 0" fill="none" stroke="#1c2640" stroke-width="3" stroke-linecap="round"/></svg>`,
    miguel: `<svg viewBox="0 0 70 150"><circle cx="35" cy="24" r="18" fill="#1c2640"/><path d="M8 150V76c0-20 12-32 27-32s27 12 27 32v74Z" fill="#1c2640"/><text x="35" y="104" text-anchor="middle" font-family="Archivo Black,Arial Black" font-size="26" fill="#f8f3e6">?</text></svg>`
  };
  const salas = [];
  Object.entries(SALAS).forEach(([id, cfg]) => {
    const s = document.getElementById(id); if (!s) return;
    s.classList.add("sala-viva", "textura-" + cfg.textura);
    const capa = document.createElement("div");
    capa.className = "sala-fondo"; capa.setAttribute("aria-hidden", "true");
    capa.innerHTML = `<span class="sala-textura"></span><span class="sala-eco">${esc(cfg.eco)}</span>`;
    s.prepend(capa);
    const e = document.createElement(cfg.escondido === "miguel" ? "button" : "span");
    e.className = "escondido esc-" + cfg.escondido;
    e.innerHTML = DIBUJO[cfg.escondido];
    if (cfg.escondido === "miguel") {
      e.type = "button"; e.setAttribute("aria-label", "Una sombra. ¿Quién es?");
      e.addEventListener("click", () => {
        const r = e.getBoundingClientRect();
        if (!e.dataset.visto) { e.dataset.visto = "1"; sumar(500, r.left + r.width / 2, r.top, "¡MIGUEL!"); chispas(r.left + r.width / 2, r.top + r.height / 2, 18); }
        if (window.LIMBO_AVISO) window.LIMBO_AVISO(`<span class="logro-tit">Avistamiento</span><b>¿Era Miguel?</b><small>Ha estado aquí un segundo. Ya no está.</small>`, "logro", 3600);
        e.classList.add("visto");
      });
    } else e.setAttribute("aria-hidden", "true");
    s.append(e);
    salas.push(s);
  });
  function scrollSalas() {
    const H = innerHeight;
    for (const s of salas) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -200 || r.top > H + 200) continue;
      const p = Math.min(1, Math.max(0, (H - r.top) / (H + r.height)));
      const entra = Math.min(1, Math.max(0, (H - r.top) / (H * 0.7)));
      const cerca = Math.max(0, 1 - Math.abs(p - 0.5) * 5);
      s.style.setProperty("--p", p.toFixed(3));
      s.style.setProperty("--entra", entra.toFixed(3));
      s.style.setProperty("--cerca", cerca.toFixed(3));
    }
  }
  if (!reducido) {
    let pend = false;
    addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; scrollSalas(); }); } }, { passive: true });
    addEventListener("resize", scrollSalas);
    scrollSalas();
  } else document.documentElement.classList.add("sin-movimiento");

  /* ---------- Insert coin: parpadeo de los botones principales ---------- */
  $$(".portada .botones .btn").forEach((b, i) => b.style.setProperty("--retraso", i * 0.4 + "s"));
})();
