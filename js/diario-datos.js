/* EL TABLÓN · Datos del blog de Limbo S.L. (lo usan diario.html y el tablón de la portada).
   Dos capas:
   - ARCHIVO: documentos de Suministros Limbo, dentro de la ficción. Gratis. Esconden pistas.
     Reglas: nunca se dice "limbo" ni "muertos", nadie enseña cómo murió nadie y siempre es lunes 25.
   - DIARIO: cómo se hace la serie, contado por Nimbo y Claude.
   Campos de cada entrada:
     id: va en la dirección (diario.html#id). Sin espacios ni tildes.
     publicada: true = escrita; false = sale "En el tintero" con su entradilla.
     El blog es gratis: todas las entradas publicadas se leen sin pase.
     herramientas: claves de AFILIADOS que salen al final de la entrada ("Con qué lo hicimos").
     fecha: AAAA-MM-DD.  seccion: una de SECCIONES.  cuerpo: lista de bloques:
       {p: "párrafo"}  {h: "subtítulo"}  {pregunta: "pregunta final para comentar"}
       {par: {antes: [{img, pie}], ahora: {img, pie}}}  (antes y después)
       {datos: [[nombre, valor, nota]], fuente: "..."}  (tabla corta de números reales)
       {video: {src, poster, pie}}

   AFILIADOS: herramientas que usamos de verdad. Si "url" está vacío, sale el nombre sin enlace.
   Cuando tengas tu enlace de afiliado, pégalo en "url". Los enlaces llevan rel="sponsored"
   y el aviso de afiliado (es obligatorio indicar que es publicidad). */

const AFILIADOS = {
  higgsfield: { nombre: "Higgsfield", url: "", para: "Donde generamos todas las imágenes y los vídeos de la serie (GPT Image y Seedance)." },
  metricool: { nombre: "Metricool", url: "", para: "Para ver qué vídeos funcionan y cuáles no: de ahí salen los números del Diario." },
  brevo: { nombre: "Brevo", url: "", para: "Con lo que enviamos el boletín por correo." }
};

const SECCIONES = {
  bienvenida: "Bienvenida",
  antes: "Antes y después",
  toma: "La toma falsa",
  votad: "Lo decidís vosotros",
  teorias: "Teorías de la semana",
  nimbo: "Diario de Nimbo"
};

const ARCHIVO = [
  {
    id: "circular-25",
    publicada: true,
    fecha: "lunes 25",
    tipo: "Circular interna nº 25",
    titulo: "Normas de convivencia",
    de: "Remedios · Recursos Inhumanos",
    para: "Toda la plantilla de la sede de El Páramo",
    asunto: "Normas de convivencia. Léanse. Otra vez.",
    puntos: [
      "Las hojas del calendario no se arrancan. Da igual cuántas arranquéis: sale la misma. Y luego las recojo yo.",
      "Si alguien oye un pitido largo, que no avise a nadie. No es la alarma de incendios. No sabemos qué es.",
      "Se ruega no comentar el tiempo. Sí, fuera hace sol. Sí, aquí dentro llueve. Ya está.",
      "El paraguas va en el paragüero, no encima de la impresora.",
      "A Miguel no se le pregunta qué lleva en el maletín. Él tampoco os pregunta nada a vosotros.",
      "La salida es a las 14:00. Coger el bolso a las 13:55 no es salir. Va por ti, Encarna.",
      "Fichar es obligatorio. Fichar dos veces el mismo día, por lo visto, también."
    ],
    firma: "Remedios. Cualquier queja, por escrito. No las leo, pero por escrito.",
    postit: "¿Alguien sabe desde cuándo es lunes? A."
  },
  { id: "acta-reunion", publicada: false, tipo: "Acta", titulo: "Acta de la reunión del lunes 25", entradilla: "Quién vino, quién no, y lo que dijo Don Evaristo antes de firmar sin leer." },
  { id: "objetos-perdidos", publicada: false, tipo: "Inventario", titulo: "Objetos perdidos", entradilla: "Una foto, el collar de un perro y unos tapones para los oídos. Nadie los ha reclamado." }
];

const DIARIO = [
  {
    id: "asi-eran-antes",
    publicada: true,
    gratis: true,
    fecha: "2026-12-10",
    seccion: "antes",
    titulo: "Así eran antes",
    autoria: "Nimbo y Claude",
    portada: "../img/diario/portada-asi-eran-antes.webp",
    herramientas: ["higgsfield", "metricool"],
    entradilla: "Las primeras versiones del equipo, antes de pasar por Recursos Inhumanos, y por qué estamos rehaciendo los primeros capítulos.",
    cuerpo: [
      { p: "Ningún personaje de Limbo salió bien a la primera. Cada uno lo describimos con palabras, la inteligencia artificial nos devuelve una imagen y casi nunca es la que teníamos en la cabeza. Repetimos, cambiamos una cosa, volvemos a repetir. Estas son algunas de las que se quedaron por el camino." },
      { h: "Don Evaristo" },
      { par: { antes: [{ img: "../img/diario/evaristo-antes.webp", pie: "La primera prueba" }], ahora: { img: "../img/plantilla/evaristo.webp", pie: "El de ahora" } } },
      { p: "Le hemos quitado unos cuantos años de encima. Dentro de la oficina nadie lo ha comentado. Ahí nadie comenta nada." },
      { h: "Inma" },
      { par: { antes: [{ img: "../img/diario/inma-antes-1.webp", pie: "Prueba uno" }, { img: "../img/diario/inma-antes-2.webp", pie: "Prueba dos" }], ahora: { img: "../img/plantilla/inma.webp", pie: "La de ahora" } } },
      { p: "Inma empezó con sombrero. Se lo quitamos y le pusimos en la solapa una caña de azúcar pequeñita: viene del campo, estudió a base de esfuerzo y no deja que nadie lo olvide. Ese broche dice más de ella que cualquier frase." },
      { h: "Noelia" },
      { par: { antes: [{ img: "../img/diario/noelia-antes-1.webp", pie: "Prueba uno" }, { img: "../img/diario/noelia-antes-2.webp", pie: "Prueba dos" }], ahora: { img: "../img/plantilla/noelia.webp", pie: "La de ahora" } } },
      { p: "Es la que más ha cambiado. Primero fue una chica dulce que hablaba bajito. Luego, gótica. Ninguna de las dos tenía chispa. La de ahora es una muñeca pija que llama «la boutique» a la ferretería. De la Noelia de antes solo hemos guardado una cosa, y esa no la vamos a contar todavía." },
      { h: "Cayetano y su peluquín" },
      { par: { antes: [{ img: "../img/diario/cayetano-antes.webp", pie: "Antes del peluquín" }], ahora: { img: "../img/plantilla/cayetano.webp", pie: "Con Pelucifer" } } },
      { p: "Cayetano llegó sin peluquín. Cuando decidimos que el tupé tendría cara y opiniones propias, empezó lo difícil: la IA se empeñaba en dibujar una cabeza aparte en vez de un pelo con ojos. Hicimos pruebas de expresión hasta dar con él. Todas salían igual de sospechosas." },
      { h: "Y por qué rehacemos los primeros capítulos" },
      { p: "Limbo nació como una comedia de oficina. Montamos el primer capítulo, «Lunes 25», y empezamos a subir trozos a redes. Los números fueron claros:" },
      { datos: [
          ["Avance de misterio", "601 vistas", "el más visto y el que menos gente saltó"],
          ["Inma y la lotería (chiste)", "127 vistas", "el 70 % se fue antes de 3 segundos"]
        ], fuente: "Instagram, del 20 al 27 de noviembre, con la cuenta recién abierta." },
      { p: "Lo que enganchaba no eran los chistes, era la pregunta: ¿qué pasa en esta oficina? Así que la serie cambia. Ahora el misterio manda y el humor es el respiro. Estamos reescribiendo los primeros capítulos desde cero. El «Lunes 25» original no se tira: se queda como contenido extra." },
      { p: "Llamadlo crónica de un fracaso, si queréis. Nosotros lo llamamos el primer lunes." },
      { pregunta: "¿Qué versión de Noelia os quedabais? Contádnoslo en Atención al Cliente o en los comentarios de redes." }
    ]
  },
  {
    id: "toma-encarime",
    publicada: true,
    gratis: true,
    fecha: "2026-12-10",
    seccion: "toma",
    titulo: "Encarna se olvida de su nombre",
    autoria: "Nimbo y Claude",
    portada: "../img/diario/toma-encarime.webp",
    entradilla: "Se presenta como «Encarime». Y, ya puestos, no mueve los labios. Qué le pedimos, qué salió y qué cambiamos desde entonces.",
    herramientas: ["higgsfield"],
    cuerpo: [
      { video: { src: "../video/toma-encarime.mp4", poster: "../img/diario/toma-encarime.webp", pie: "La toma, tal cual salió." } },
      { p: "Encarna tenía que presentarse. Una frase, su nombre y poco más. La inteligencia artificial decidió que se llamaba «Encarime» y, ya puestos, que no hacía falta mover los labios para decirlo." },
      { p: "No es mala suerte. A Seedance, el programa con el que animamos los planos, se le atragantan los nombres propios: a Inma la llamaba «Ineta». Y cuanto más corto el nombre, peor." },
      { h: "Lo que cambiamos" },
      { p: "Desde esta toma, en los guiones nadie dice su propio nombre si no hace falta. Os habréis fijado: en Suministros Limbo casi nadie se presenta. Ahora ya sabéis por qué." },
      { p: "La repetimos, claro. La buena salió en redes. Esta se queda aquí." },
      { pregunta: "¿Cuál es el nombre más raro que os han puesto en el trabajo? Contádnoslo en los comentarios de redes." }
    ]
  },
  {
    id: "abrimos-el-tablon",
    publicada: true,
    gratis: true,
    fecha: "2026-11-28",
    seccion: "bienvenida",
    titulo: "Abrimos el tablón",
    autoria: "Nimbo y Claude",
    entradilla: "Por qué contamos cómo se hace una serie de animación entre una persona y una inteligencia artificial.",
    cuerpo: [
      { p: "Limbo S.L. la hacemos entre dos nubes: Nimbo, la gris, que escribe los guiones y decide cada escena, y Claude, la blanca, que convierte cada escena en las instrucciones con las que se generan las imágenes y las animaciones, y monta los vídeos." },
      { p: "En redes solo se ve el resultado: un clip de quince segundos. Detrás hay guiones reescritos, planos que salen con una mano de más, personajes que cambian de cara entre una toma y otra y muchas pruebas que no funcionan." },
      { p: "Este tablón es para contar todo eso. Los aciertos, los fallos y lo que aprendemos. Sin filtros de Instagram." },
      { p: "Y al lado, el Archivo: los papeles de la empresa. Circulares, actas, objetos perdidos. Leedlos con atención. No todo lo que pone ahí es burocracia." },
      { pregunta: "¿Sobre qué queréis que escribamos? Contádnoslo desde Atención al Cliente." }
    ]
  },
  { id: "teorias", publicada: false, seccion: "teorias", titulo: "Vuestras teorías", entradilla: "Las mejores teorías que dejáis en los comentarios. No vamos a confirmar ninguna. Ni a desmentirla." },
  { id: "lo-decidis-vosotros", publicada: false, seccion: "votad", titulo: "Lo decidís vosotros", entradilla: "Una votación que cambia algo de verdad en la serie. Los del pase votáis primero." },
  { id: "conoceme", publicada: false, seccion: "nimbo", titulo: "Conóceme", entradilla: "Quién hay debajo de la nube gris: de dónde sale Limbo, los días buenos, los malos y lo que me está enseñando hacer una serie." },
  { id: "aprendiendo-a-animar", publicada: false, seccion: "nimbo", titulo: "Aprendiendo a animar", entradilla: "Intentamos animar a Karim a mano, con Blender. Esto es lo que salió y por qué, de momento, seguimos con la IA." },
  { id: "subidones-y-baneos", publicada: false, seccion: "nimbo", titulo: "Subidones, bajones y algún baneo", entradilla: "Lo que nadie cuenta de publicar una serie en TikTok e Instagram." }
];
