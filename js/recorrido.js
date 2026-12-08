/* =====================================================================
   RECORRIDO · la web es un paseo por dentro de Suministros Limbo S.L.
   - Entre sección y sección hay un «pasillo»: ves la sala en la que estás
     y, al bajar, la cámara avanza hacia la puerta del fondo.
   - Cada sala tiene objetos que se pueden tocar (aventura gráfica):
     la nube hace llover en tu pantalla, la estufa te congela, los limones
     de Gianni caen... Cada objeto nuevo da puntos.
   - En el móvil se desliza el dedo de lado para mirar alrededor.
   Sin escenas fijas: el scroll va a su velocidad normal.
   ===================================================================== */
(function () {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (t) => t * t * (3 - 2 * t);
  const dos = (n) => String(n).padStart(2, "0");
  const ir = (sel) => () => { const el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: reducido ? "auto" : "smooth" }); };

  /* Objetos: [id, x, y (0–1 sobre la imagen), texto, efecto, botón opcional] */
  const SALAS = [
    { antes: "capitulos", img: "img/salas/descanso.webp", ancho: 1024, alto: 1024, nivel: 2, nombre: "Sala de descanso", frase: "La tele solo pilla un canal. El nuestro.", objetos: [
      ["tele", .14, .45, "Solo pilla un canal: el de Limbo S.L.", "estatica", ["Ver capítulos", ir("#capitulos")]],
      ["maquina", .33, .47, "Café: AGOTADO desde 1987.", "agitar"],
      ["nevera", .67, .47, "Abres la nevera… y se va la luz de toda la oficina.", "apagon"],
      ["calendario", .83, .40, "Arrancas la hoja… y debajo sale otra vez lunes 25.", "hoja"],
      ["nube", .93, .30, "Fuera hace sol. Encima de este edificio, no.", "lluvia"],
      ["estufa", .90, .81, "«Se arregla mañana». Mañana es lunes.", "frio"]] },
    { antes: "plantilla", img: "img/sedes/paramo-administracion.webp", ancho: 900, alto: 900, nivel: 3, nombre: "Administración", frase: "Aquí se ficha, se archiva y se espera a las dos.", datos: true, objetos: [
      ["calendario", .50, .51, "Arrancas la hoja… y debajo sale otra vez lunes 25.", "hoja"],
      ["nube", .23, .17, "Llueve solo sobre este edificio. Los turistas le hacen fotos.", "lluvia"],
      ["telefono", .18, .77, "Lo coges. Alguien respira al otro lado. «¿Miguel?»", "ring"],
      ["ordenador", .20, .62, "Actualizando el sistema. Desde 1994.", "estatica"],
      ["archivador", .83, .56, "Facturas de 1987. Eladio las ordena cada mañana. Por primera vez.", ""]] },
    { antes: "visitanos", img: "img/salas/villa.webp", ancho: 1024, alto: 1024, nivel: 4, nombre: "Villacándida", frase: "Mientras tanto, en la sucursal: aperitivo.", objetos: [
      ["limones", .15, .67, "«Signora, i limoni!»", "limones"],
      ["limoncello", .18, .58, "Dopo lavoro, aperitivo! (Son las 8:15.)", "brillo"],
      ["radio", .77, .57, "Merengue. Todo el día. Nadie se queja.", "baile"],
      ["motos", .54, .62, "Nadie ha llegado nunca a Villacándida. Ni en moto.", ""],
      ["luz", .62, .18, "La luz entra como si el local estuviera bendecido. Será casualidad.", "brillo"]] },
    { antes: "tienda", img: "img/sedes/paramo-mostrador.webp", ancho: 900, alto: 900, nivel: 5, nombre: "Atención al cliente", frase: "Siete dependientes. Con suerte, le atiende uno.", objetos: [
      ["reloj", .43, .42, "Este reloj no llega nunca a las dos. Cuando lo intenta, vuelve a las ocho.", "atras"],
      ["caja", .10, .78, "Ventas de hoy: un tornillo invisible.", "ring", ["Ver la tienda", ir("#productos")]],
      ["nube", .50, .25, "Sí, también se ve desde aquí.", "lluvia"],
      ["cafetera", .27, .67, "Manolo ya ha pasado tres veces. Se le ha caído algo.", "bollo"]] },
    { antes: "boletin", img: "img/salas/recursos.webp", ancho: 1024, alto: 1024, nivel: 6, nombre: "Recursos Inhumanos", frase: "Se buscan empleados. Para siempre.", objetos: [
      ["maquina-escribir", .85, .62, "Escribe tu nombre y te damos de alta en la empresa.", "ficha", ["Hacer mi ficha", () => abrirFicha()]],
      ["tablon", .12, .40, "Se busca empleado del mes. Vacante desde el lunes 25.", "", ["Ver la plantilla", ir("#plantilla")]],
      ["reloj", .665, .38, "Aquí son las doce. En Recursos Inhumanos el tiempo va a su ritmo.", "atras"],
      ["planta", .64, .59, "Lleva aquí desde el primer lunes 25. Igual de mustia.", ""],
      ["sellos", .94, .67, "¡Aprobado! (No se sabe el qué.)", "sello"]] },
    { antes: "colaboraciones", img: "img/salas/juntas.webp", ancho: 1024, alto: 1024, nivel: 7, nombre: "Sala de juntas", frase: "Reunión de los lunes. Todos los días.", objetos: [
      ["tele", .13, .41, "Videollamada con Villacándida. Llevan tres horas de aperitivo.", "brillo"],
      ["nube", .68, .36, "Aquí llueve hasta dentro.", "lluvia"],
      ["pizarra", .92, .44, "Organigrama. Hay un hueco que pone «Miguel». Nadie sabe quién lo escribió.", "", ["¿Quién es Miguel?", ir("#teorias")]]] },
    { antes: "direccion", img: "img/direccion-escritorio.webp", ancho: 1200, alto: 675, nivel: 8, nombre: "El despacho", frase: "Aquí se escribe cada lunes 25.", objetos: [
      ["claude", .83, .64, "Claude está escribiendo los prompts del próximo capítulo. No molestar (sí molestar).", "brillo"],
      ["calendario", .955, .26, "Arrancas la hoja… y debajo sale otra vez lunes 25.", "hoja"],
      ["portatil", .59, .71, "El guion del próximo capítulo. Pantalla bloqueada. Buen intento.", "agitar"],
      ["telefono", .405, .75, "Es Pelucifer. Quiere hablar con la Dirección.", "ring"],
      ["ventana", .47, .34, "Desde aquí se ve la playa. Nadie ha ido nunca.", ""]] },
    { antes: "contacto", img: "img/salas/mas-aca.webp", ancho: 1024, alto: 1024, nivel: 9, nombre: "El más acá", frase: "Tú estás aquí, con los vivos. Aquí ya es martes.", objetos: [
      ["calendario", .075, .36, "Martes 26… ¿verdad?", "glitch"],
      ["portatil", .13, .59, "Desde aquí puedes escribirnos. Contestamos antes del próximo lunes 25.", "", ["Escribirnos", ir("#contacto")]],
      ["ventana", .90, .39, "Aquí fuera no llueve. Disfrútalo.", "brillo"],
      ["sofa", .80, .72, "Aquí se descansa de verdad. Qué raro.", ""]] }
  ].filter((s) => document.getElementById(s.antes));
  if (!SALAS.length) return;
  const TOTAL = SALAS.reduce((n, s) => n + s.objetos.length, 0);

  /* ---------- Estructura ---------- */
  const capa = document.createElement("div");
  capa.className = "rc-salas";
  document.body.prepend(capa);
  const fx = document.createElement("div");
  fx.className = "rc-fx"; fx.setAttribute("aria-hidden", "true");
  document.body.append(fx);
  const bocata = document.createElement("div");
  bocata.className = "rc-bocata"; bocata.setAttribute("role", "status"); bocata.setAttribute("aria-live", "polite");
  document.body.append(bocata);
  document.documentElement.classList.add("con-recorrido");

  SALAS.forEach((s) => {
    s.capa = document.createElement("div");
    s.capa.className = "rc-sala";
    s.capa.innerHTML = `<div class="rc-escena"><img alt="" decoding="async"></div>`;
    s.escena = s.capa.firstChild; s.foto = s.escena.firstChild; s.pan = 0;
    s.botones = s.objetos.map((o) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "rc-obj"; b.tabIndex = -1;
      b.setAttribute("aria-label", "Tocar: " + o[0].replace("-", " "));
      b.dataset.obj = s.nivel + "-" + o[0];
      b.addEventListener("click", (e) => { e.stopPropagation(); tocar(s, o, b); });
      s.escena.append(b);
      return b;
    });
    capa.append(s.capa);

    s.pasillo = document.createElement("div");
    s.pasillo.className = "rc-pasillo";
    s.pasillo.innerHTML = `<div class="rc-cartel">
        <p class="rc-rotulo"><span>NIVEL ${dos(s.nivel)}</span>${s.nombre}</p>
        <p class="rc-frase">${s.frase}</p>
        ${s.datos ? `<ul class="rc-datos" aria-label="La empresa en cifras">
          <li><b data-cuenta="31">0</b><span>empleados</span></li>
          <li><b>0</b><span>despidos</span></li>
          <li><b class="rc-inf">∞</b><span>lunes</span></li>
          <li><b data-reloj>08:00</b><span>la hora</span></li>
        </ul>` : ""}
      </div>`;
    document.getElementById(s.antes).before(s.pasillo);
  });

  /* ---------- Carga de imágenes: solo la sala que ves y la siguiente ---------- */
  const cargar = (s) => { if (s && !s.foto.src) { s.foto.src = s.img; s.foto.onload = () => colocar(s); } };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cargar(SALAS.find((s) => s.pasillo === e.target)); io.unobserve(e.target);
  }), { rootMargin: "150% 0px" });
  SALAS.forEach((s) => io.observe(s.pasillo));

  /* ---------- Colocar los objetos encima de la foto (object-fit: cover) ---------- */
  function medidas(s) {
    const W = innerWidth, H = innerHeight, k = Math.max(W / s.ancho, H / s.alto);
    return { W, H, k, ox: (W - s.ancho * k) / 2, oy: (H - s.alto * k) * 0.52, sobra: Math.max(0, (s.ancho * k - W) / 2) };
  }
  function colocar(s) {
    const m = medidas(s);
    s.sobra = m.sobra;
    // La foto se dibuja entera (más ancha que la pantalla) para poder mirar a los lados
    Object.assign(s.foto.style, { width: (s.ancho * m.k).toFixed(1) + "px", height: (s.alto * m.k).toFixed(1) + "px", left: m.ox.toFixed(1) + "px", top: m.oy.toFixed(1) + "px" });
    s.objetos.forEach((o, i) => {
      s.botones[i].style.left = (m.ox + o[1] * s.ancho * m.k).toFixed(1) + "px";
      s.botones[i].style.top = (m.oy + o[2] * s.alto * m.k).toFixed(1) + "px";
    });
    s.pan = lim(s.pan, -s.sobra, s.sobra);
  }

  /* ---------- Cifras de Administración ---------- */
  const cifras = document.querySelector(".rc-datos");
  if (cifras) {
    const ioC = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return; ioC.disconnect();
      cifras.classList.add("ver");
      const b = cifras.querySelector("[data-cuenta]"), r = cifras.querySelector("[data-reloj]");
      const t0 = performance.now(), D = reducido ? 1 : 1600;
      (function paso(t) {
        const k = lim((t - t0) / D), e = 1 - Math.pow(1 - k, 3);
        b.textContent = Math.round(31 * e);
        const m = Math.round(359 * e);
        r.textContent = dos(8 + Math.floor(m / 60)) + ":" + dos(m % 60);
        if (k < 1) requestAnimationFrame(paso); else r.classList.add("parado");
      })(t0);
    }, { threshold: 0.6 });
    ioC.observe(cifras);
  }

  /* ---------- Cámara ---------- */
  let activa = null;
  function transformar(s) {
    s.escena.style.transform = `translate3d(${s.pan.toFixed(1)}px,0,0) scale(${(s.zoom || 1).toFixed(3)})`;
  }
  function pinta() {
    const H = innerHeight;
    let mejor = null, area = 0;
    SALAS.forEach((s) => {
      const r = s.pasillo.getBoundingClientRect();
      const vis = Math.max(0, Math.min(H, r.bottom) - Math.max(0, r.top));
      if (vis > area) { area = vis; mejor = s; }
      if (r.bottom < -H || r.top > 2 * H) return;
      const q = lim((H - r.top) / (H + r.height));
      if (!reducido) {
        const llega = 1 - suave(lim(q / 0.42)), avanza = suave(lim((q - 0.62) / 0.38));
        s.zoom = 1 + 0.55 * llega + 0.6 * avanza;
        transformar(s);
      }
      s.quieta = q > 0.3 && q < 0.72; // los objetos solo se tocan cuando la cámara está quieta
      s.capa.classList.toggle("quieta", s.quieta);
    });
    if (mejor && area > 0 && mejor !== activa) {
      if (activa) { activa.capa.classList.remove("activa"); activa.botones.forEach((b) => (b.tabIndex = -1)); }
      activa = mejor; cargar(activa); cargar(SALAS[SALAS.indexOf(activa) + 1]);
      activa.capa.classList.add("activa"); activa.botones.forEach((b) => (b.tabIndex = 0));
      colocar(activa);
      if (!activa.barrido && activa.sobra > 30 && !reducido) barrido(activa);
    }
  }
  // Al entrar por primera vez en una sala (móvil), la cámara mira a un lado y al otro
  function barrido(s) {
    s.barrido = true;
    const t0 = performance.now(), D = 2600, A = s.sobra * 0.85;
    (function paso(t) {
      if (s.tocado) return;
      const k = lim((t - t0) / D);
      s.pan = Math.sin(k * Math.PI * 2) * A * (1 - k * 0.15) * (k < 1 ? 1 : 0);
      transformar(s);
      if (k < 1) requestAnimationFrame(paso);
    })(t0);
  }
  let pend = false;
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; pinta(); }); } }, { passive: true });
  addEventListener("resize", () => { SALAS.forEach((s) => s.foto.src && colocar(s)); pinta(); });
  pinta();

  /* ---------- Mirar alrededor deslizando de lado (táctil y ratón) ---------- */
  function dentroDelPasillo(x, y) {
    if (!activa) return false;
    const r = activa.pasillo.getBoundingClientRect();
    return y > r.top && y < r.bottom;
  }
  let tx = null, ty = null, pan0 = 0, lateral = false;
  addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    if (!dentroDelPasillo(t.clientX, t.clientY)) { tx = null; return; }
    tx = t.clientX; ty = t.clientY; pan0 = activa.pan; lateral = false; activa.tocado = true;
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (tx === null || !activa) return;
    const t = e.touches[0], dx = t.clientX - tx, dy = t.clientY - ty;
    if (!lateral && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.3) lateral = true;
    if (lateral) { activa.pan = lim(pan0 + dx, -activa.sobra, activa.sobra); transformar(activa); }
  }, { passive: true });
  addEventListener("touchend", () => { tx = null; }, { passive: true });

  /* ---------- Tocar objetos ---------- */
  let encontrados = new Set();
  try { encontrados = new Set(JSON.parse(localStorage.getItem("limbo-objetos") || "[]")); } catch (e) {}
  let tBoc = 0;
  function tocar(s, o, b) {
    if (!s.quieta && !reducido) return;
    const [id, , , texto, efecto, boton] = o;
    const clave = s.nivel + "-" + id;
    b.classList.add("visto");
    if (!encontrados.has(clave)) {
      encontrados.add(clave);
      try { localStorage.setItem("limbo-objetos", JSON.stringify([...encontrados])); } catch (e) {}
      document.dispatchEvent(new CustomEvent("limbo:puntos", { detail: { n: 100, el: b, txt: "OBJETO" } }));
    }
    // Bocadillo de papel junto al objeto
    bocata.innerHTML = `<p>${texto}</p><small>Objetos ${encontrados.size}/${TOTAL}</small>`;
    const r = b.getBoundingClientRect();
    bocata.classList.add("ver");
    const bw = bocata.offsetWidth, bh = bocata.offsetHeight;
    const x = lim(r.left + r.width / 2 - bw / 2, 10, innerWidth - bw - 10);
    const arriba = r.top - bh - 14 > 70;
    bocata.style.transform = `translate3d(${x.toFixed(0)}px, ${(arriba ? r.top - bh - 14 : r.bottom + 14).toFixed(0)}px, 0)`;
    bocata.classList.toggle("abajo", !arriba);
    clearTimeout(tBoc); tBoc = setTimeout(ocultar, boton ? 6500 : 4200);
    if (!reducido && efecto) EFECTOS[efecto] && EFECTOS[efecto](s, b);
  }
  function ocultar() { bocata.classList.remove("ver"); }
  addEventListener("scroll", () => { if (bocata.classList.contains("ver")) ocultar(); }, { passive: true });
  document.addEventListener("click", (e) => { if (!e.target.closest(".rc-bocata, .rc-obj")) ocultar(); });

  /* ---------- Efectos (todo con CSS: no pesa nada) ---------- */
  function fxClase(c, ms) { fx.classList.remove(c); void fx.offsetWidth; fx.classList.add(c); setTimeout(() => fx.classList.remove(c), ms); }
  function particulas(txt, n, desdeX) {
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "rc-part"; p.textContent = txt;
      const cx = desdeX != null ? lim(desdeX, 80, innerWidth - 80) : innerWidth / 2;
      p.style.left = lim(cx + (Math.random() - .5) * innerWidth * 0.9, 10, innerWidth - 40).toFixed(0) + "px";
      p.style.animationDelay = (Math.random() * 0.6).toFixed(2) + "s";
      p.style.animationDuration = (1.4 + Math.random() * 0.9).toFixed(2) + "s";
      p.style.setProperty("--g", (Math.random() * 720 - 360).toFixed(0) + "deg");
      fx.append(p); setTimeout(() => p.remove(), 2800);
    }
  }
  const EFECTOS = {
    lluvia: () => fxClase("llueve", 2600),
    frio: () => { fxClase("hiela", 2000); document.body.classList.add("rc-tirita"); setTimeout(() => document.body.classList.remove("rc-tirita"), 700); },
    estatica: () => fxClase("estatica", 700),
    brillo: () => fxClase("dorado", 1400),
    limones: (s, b) => { const r = b.getBoundingClientRect(); particulas("🍋", 16, r.left); },
    baile: (s) => { s.capa.classList.remove("baila"); void s.capa.offsetWidth; s.capa.classList.add("baila"); setTimeout(() => s.capa.classList.remove("baila"), 2200); particulas("♪", 8); },
    agitar: (s) => { s.capa.classList.remove("tiembla"); void s.capa.offsetWidth; s.capa.classList.add("tiembla"); },
    ring: (s, b) => { b.classList.remove("suena"); void b.offsetWidth; b.classList.add("suena"); },
    tictac: (s, b) => { b.classList.remove("suena"); void b.offsetWidth; b.classList.add("suena"); },
    hoja: (s, b) => {
      const r = b.getBoundingClientRect(), h = document.createElement("span");
      h.className = "rc-hoja"; h.innerHTML = "<small>LUNES</small>25";
      h.style.left = r.left + r.width / 2 - 30 + "px"; h.style.top = r.top + r.height / 2 - 34 + "px";
      fx.append(h); setTimeout(() => h.remove(), 1600);
    },
    sello: () => { const t = document.createElement("span"); t.className = "rc-sello"; t.textContent = "APROBADO"; fx.append(t); setTimeout(() => t.remove(), 1500); },
    glitch: (s, b) => {
      const r = b.getBoundingClientRect(), h = document.createElement("span");
      h.className = "rc-hoja rc-glitch"; h.innerHTML = "<small>LUNES</small>25";
      h.style.left = r.left + r.width / 2 - 30 + "px"; h.style.top = r.top + r.height / 2 - 34 + "px";
      fx.append(h); setTimeout(() => h.remove(), 1100);
    },
    ficha: () => {},
    apagon: () => apagon(),
    atras: (s, b) => {
      const r = b.getBoundingClientRect(), c = document.createElement("span");
      c.className = "rc-reloj"; c.innerHTML = '<i class="h"></i><i class="m"></i>';
      c.style.left = r.left + r.width / 2 - 45 + "px"; c.style.top = r.top + r.height / 2 - 45 + "px";
      fx.append(c); setTimeout(() => c.remove(), 2300);
    },
    bollo: (s, b) => {
      const r = b.getBoundingClientRect(), o = document.createElement("span");
      o.className = "rc-bollo"; o.textContent = "🥐"; o.style.top = Math.min(innerHeight - 70, r.bottom + 10) + "px";
      fx.append(o); setTimeout(() => o.remove(), 3200);
    }
  };

  /* ---------- Apagón: la luz se va, alguien cruza, la luz vuelve ---------- */
  let enApagon = false;
  function apagon() {
    if (enApagon || reducido) return;
    enApagon = true;
    const n = document.createElement("div"); n.className = "rc-apagon";
    n.innerHTML = '<span class="rc-silueta"></span>';
    if (Math.random() < .5) n.classList.add("izq");
    document.body.append(n);
    setTimeout(() => { n.remove(); enApagon = false; }, 2600);
  }

  /* ---------- Si te quedas quieto, pasa algo ---------- */
  let tQuieto = 0, sustos = 0;
  function quieto() {
    clearTimeout(tQuieto);
    if (sustos >= 3 || reducido) return;
    tQuieto = setTimeout(() => {
      if (document.hidden || !activa || !activa.quieta) return quieto();
      sustos++;
      apagon();
      if (!(sustos % 2) && window.LIMBO_KIKO_ASOMA) setTimeout(window.LIMBO_KIKO_ASOMA, 2700); // vuelve la luz… y Kiko te está mirando
      quieto();
    }, 20000);
  }
  ["scroll", "pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, quieto, { passive: true }));
  quieto();

  /* ---------- Cada visita es otro lunes 25: algo ha cambiado ---------- */
  const NOTAS = ["¿Has vuelto?", "No fue Manolo.", "Ayer estabas aquí. ¿O era hoy?", "Miguel ha preguntado por ti.", "No mires el calendario.", "Alguien ha movido tu silla.", "Te estábamos esperando."];
  let visitas = 0;
  try { visitas = +localStorage.getItem("limbo-visitas") || 0; localStorage.setItem("limbo-visitas", visitas + 1); } catch (e) {}
  if (visitas > 0) {
    const s = SALAS[visitas % SALAS.length], n = document.createElement("span");
    n.className = "rc-nota"; n.textContent = NOTAS[(visitas - 1) % NOTAS.length];
    n.style.left = (18 + (visitas * 37) % 60) + "%"; n.style.top = (22 + (visitas * 23) % 40) + "%";
    s.escena.append(n);
  }

  /* ---------- Agitar el móvil: tiembla la oficina y cae una nota ---------- */
  const SECRETOS = ["Debajo de los post-its había una nota: «No te fíes del calendario.»", "Se ha caído un post-it: «El 26 existe. Lo he visto.» Firmado: A.", "Entre los papeles: «Si lees esto, ya es lunes otra vez.»", "Un post-it arrugado: «Miguel no se fue. Miguel está…» (no se lee el resto)."];
  let ultAgite = 0, nSecreto = 0;
  function agite() {
    const ahora = Date.now(); if (ahora - ultAgite < 4000) return; ultAgite = ahora;
    document.body.classList.remove("rc-tirita"); void document.body.offsetWidth; document.body.classList.add("rc-tirita");
    setTimeout(() => document.body.classList.remove("rc-tirita"), 800);
    for (let i = 0; i < 10; i++) {
      const p = document.createElement("span"); p.className = "rc-part rc-postit";
      p.style.left = (Math.random() * (innerWidth - 50)).toFixed(0) + "px";
      p.style.animationDelay = (Math.random() * .5).toFixed(2) + "s";
      p.style.setProperty("--g", (Math.random() * 400 - 200).toFixed(0) + "deg");
      p.style.background = ["#ffe066", "#ffb3c1", "#a5e8ff"][i % 3];
      fx.append(p); setTimeout(() => p.remove(), 2800);
    }
    setTimeout(() => {
      bocata.innerHTML = `<p>${SECRETOS[nSecreto++ % SECRETOS.length]}</p>`;
      bocata.classList.add("ver"); bocata.classList.remove("abajo");
      const bw = bocata.offsetWidth; bocata.style.transform = `translate3d(${((innerWidth - bw) / 2).toFixed(0)}px, ${(innerHeight * .35).toFixed(0)}px, 0)`;
      clearTimeout(tBoc); tBoc = setTimeout(ocultar, 5000);
      document.dispatchEvent(new CustomEvent("limbo:puntos", { detail: { n: 150, el: bocata, txt: "SECRETO" } }));
    }, 900);
  }
  if ("DeviceMotionEvent" in window && matchMedia("(hover: none)").matches && !reducido) {
    let px = 0, py = 0, pz = 0, golpes = 0, tg = 0;
    const oir = () => addEventListener("devicemotion", (e) => {
      const a = e.accelerationIncludingGravity; if (!a) return;
      const d = Math.abs(a.x - px) + Math.abs(a.y - py) + Math.abs(a.z - pz);
      px = a.x; py = a.y; pz = a.z;
      if (d > 28) { golpes++; clearTimeout(tg); tg = setTimeout(() => (golpes = 0), 600); if (golpes >= 3) { golpes = 0; agite(); } }
    }, { passive: true });
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      addEventListener("touchend", function pide() {
        removeEventListener("touchend", pide);
        DeviceMotionEvent.requestPermission().then((r) => r === "granted" && oir()).catch(() => {});
      });
    } else oir();
  }

  /* ---------- Tu ficha de empleado (se descarga y se comparte) ---------- */
  const DEPARTAMENTOS = ["Recursos Inhumanos", "Atención al Cliente (sin clientes)", "Archivo de facturas de 1987", "Almacén (sin carretilla)", "Aperitivos · Villacándida", "Vigilancia (con Kiko)", "Reuniones de los lunes", "Calefacción (se arregla mañana)", "Contabilidad creativa", "Empleado del mes (vacante)"];
  let dlg = null;
  function abrirFicha() {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "rc-dlg"; dlg.setAttribute("aria-labelledby", "rc-ficha-tit");
      dlg.innerHTML = `<div class="panel rc-ficha">
        <button class="cerrar" type="button" data-cerrar>Cerrar</button>
        <span class="sello">Alta de empleado</span>
        <h3 id="rc-ficha-tit">Bienvenido a Suministros Limbo S.L.</h3>
        <p>Escribe tu nombre y Recursos Inhumanos te asigna departamento. Firmas aquí, aquí y aquí. Para siempre.</p>
        <form class="rc-ficha-form">
          <label for="rc-nombre">Nombre<input id="rc-nombre" maxlength="20" autocomplete="given-name" placeholder="Tu nombre" required></label>
          <button class="btn" type="submit">Darme de alta</button>
        </form>
        <canvas class="rc-lienzo" width="1200" height="655" hidden></canvas>
        <div class="botones rc-ficha-acciones" hidden>
          <a class="btn" download="mi-ficha-limbo-sl.png">Descargar mi ficha</a>
          <button class="btn hueco" type="button" data-compartir>Compartir</button>
          <button class="btn hueco" type="button" data-otra>Otro departamento</button>
        </div>
        <p class="alta-nota">Tu nombre no sale de tu móvil: la ficha se dibuja aquí mismo y no se guarda en ningún sitio.</p>
      </div>`;
      document.body.append(dlg);
      dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-cerrar]")) dlg.close(); });
      const form = dlg.querySelector("form"), lienzo = dlg.querySelector("canvas"), acc = dlg.querySelector(".rc-ficha-acciones");
      form.addEventListener("submit", (e) => { e.preventDefault(); dibujar(); });
      dlg.querySelector("[data-otra]").addEventListener("click", dibujar);
      dlg.querySelector("[data-compartir]").addEventListener("click", () => {
        lienzo.toBlob((blob) => {
          const f = new File([blob], "mi-ficha-limbo-sl.png", { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: "Mi ficha de Limbo S.L.", text: "Ya trabajo en Suministros Limbo S.L. Hoy es lunes. Y mañana, también. limbosl.com" }).catch(() => {});
          else dlg.querySelector("a[download]").click();
        });
      });
      let fondo = null, depto = 0;
      async function dibujar() {
        const nombre = dlg.querySelector("#rc-nombre").value.trim().toUpperCase();
        if (!nombre) return;
        depto = (depto + 1 + Math.floor(Math.random() * (DEPARTAMENTOS.length - 1))) % DEPARTAMENTOS.length;
        if (!fondo) { fondo = new Image(); fondo.src = "img/ficha-grande.webp"; await fondo.decode().catch(() => {}); }
        try { await document.fonts.load('700 34px "Cursor Limbo"'); } catch (e) {}
        const c = lienzo.getContext("2d");
        c.drawImage(fondo, 0, 0, 1200, 655);
        c.fillStyle = "#1c2640"; c.textBaseline = "alphabetic";
        c.font = '700 34px "Cursor Limbo", "Courier New", monospace';
        c.fillText(nombre, 452, 348, 270);
        c.font = '700 22px "Cursor Limbo", "Courier New", monospace';
        c.fillText(DEPARTAMENTOS[depto].toUpperCase(), 540, 400, 210);
        c.font = '700 18px "Cursor Limbo", "Courier New", monospace';
        c.fillStyle = "#6b6a62";
        c.fillText("Nº 25-" + String(1000 + Math.floor(Math.random() * 9000)) + " · CONTRATO: INDEFINIDO (MUY)", 330, 552, 420);
        // Sello rojo encima de la foto
        c.save(); c.translate(822, 262); c.rotate(-0.21); c.globalAlpha = 0.85;
        c.strokeStyle = "#b8432f"; c.lineWidth = 5; c.strokeRect(-118, -34, 236, 68);
        c.fillStyle = "#b8432f"; c.font = '900 22px "Archivo Black", "Arial Black", sans-serif'; c.textAlign = "center";
        c.fillText("EN PRÁCTICAS", 0, -2); c.font = '700 14px "Cursor Limbo", monospace'; c.fillText("DESDE EL LUNES 25", 0, 20);
        c.restore();
        lienzo.hidden = false; acc.hidden = false;
        acc.querySelector("a[download]").href = lienzo.toDataURL("image/png");
        document.dispatchEvent(new CustomEvent("limbo:puntos", { detail: { n: 250, el: lienzo, txt: "ALTA" } }));
      }
    }
    dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "");
    setTimeout(() => dlg.querySelector("#rc-nombre").focus(), 60);
  }
  window.LIMBO_FICHA = abrirFicha;
})();
