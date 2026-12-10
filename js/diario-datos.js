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
       {video: {src, poster, pie}}  {cita: "frase de un personaje"}

   AFILIADOS: herramientas que usamos de verdad. Si "url" está vacío, sale el nombre sin enlace.
   Cuando tengas tu enlace de afiliado, pégalo en "url". Los enlaces llevan rel="sponsored"
   y el aviso de afiliado (es obligatorio indicar que es publicidad). */

const AFILIADOS = {
  higgsfield: { nombre: "Higgsfield", url: "", para: "Donde generamos todas las imágenes y los vídeos de la serie." },
  metricool: { nombre: "Metricool", url: "", para: "Para ver qué vídeos funcionan y cuáles no: de ahí salen los números del Diario." },
  brevo: { nombre: "Brevo", url: "", para: "Con lo que enviamos el boletín por correo." }
};

const SECCIONES = {
  bienvenida: "Bienvenida",
  antes: "Antes y después",
  toma: "La toma falsa",
  sale: "De dónde sale",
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
      "El paraguas va en el paragüero.",
      "A Miguel no se le pregunta qué lleva en el maletín. Él tampoco os pregunta nada a vosotros.",
      "La salida es a las 14:00. Coger el bolso a las 13:55 no es salir.",
      "Fichar es obligatorio. Fichar dos veces el mismo día, por lo visto, también."
    ],
    firma: "Remedios. Cualquier queja, por escrito. No las leo, pero por escrito.",
    postit: "¿Alguien sabe desde cuándo es lunes? A."
  },
  {
    id: "nota-dylan",
    publicada: true,
    destacado: "Alguien ha dejado una nota de amor para Dylan en la transpaleta. No está firmada.",
    formato: "nota",
    fecha: "lunes 25",
    tipo: "Nota requisada",
    titulo: "Para Dylan",
    encontrada: "Doblada en cuatro, en el asiento de la transpaleta.",
    texto: [
      "Dylan:",
      "Llevas aquí una semana y ya sé cómo frenas la transpaleta, a qué hora bajas a por café y qué cara pones cuando no entiendes una broma (casi siempre).",
      "No te lo digo a la cara porque en esta oficina todo se sabe. Y porque aquí nunca pasa nada, y tú eres lo único que ha pasado.",
      "Mañana tendrás un café en tu mesa. Solo, sin azúcar, como lo pides. No preguntes quién lo ha dejado.",
      "Si lo adivinas, haz como que no."
    ],
    firma: "Alguien que llega antes que tú.",
    observaciones: "Requisada por Recursos Inhumanos. Letra desconocida. Huele a perfume caro. Que conste que no es mía. Remedios."
  },
  {
    id: "menu-semanal",
    publicada: true,
    formato: "menu",
    tipo: "Menú de la semana",
    titulo: "Cafetería de Suministros Limbo",
    de: "Manolo · Cafetería",
    dias: [
      ["Lunes", "Lentejas de la casa", "Flan"],
      ["Lunes", "Lentejas de la casa", "Flan"],
      ["Lunes", "Lentejas de la casa (las de ayer)", "Flan"],
      ["Lunes", "Lentejas. Si alguien pide otra cosa, lentejas", "Flan"],
      ["Lunes", "Lentejas de la casa", "Tarta de cumpleaños. No sabemos de quién: aquí nadie cumple años"]
    ],
    notas: [
      "El menú cambia el martes.",
      "El café no hace falta pedirlo: Manolo ya sabe cómo lo quieres.",
      "Se ruega a Wilson que deje de decir que el café de la máquina está rico.",
      "Precio del menú: lo de siempre. Nadie recuerda haber pagado nunca."
    ]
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
    portadaPos: "center 42%",
    entradilla: "Se presenta como «Encarime». Y, ya puestos, no mueve los labios. Qué le pedimos, qué salió y qué cambiamos desde entonces.",
    herramientas: ["higgsfield"],
    cuerpo: [
      { video: { src: "../video/toma-encarime.mp4", poster: "../img/diario/toma-encarime.webp", pie: "La toma, tal cual salió." } },
      { p: "Encarna tenía que presentarse. Una frase, su nombre y poco más. La inteligencia artificial decidió que se llamaba «Encarime» y, ya puestos, que no hacía falta mover los labios para decirlo." },
      { p: "No es mala suerte. Uno de los grandes retos para la IA son los nombres en español: a Inma la llamaba «Ineta». Y cuanto más corto el nombre, peor." },
      { h: "Lo que cambiamos" },
      { p: "Desde esta toma, en los guiones nadie dice su propio nombre si no hace falta. Os habréis fijado: en Suministros Limbo casi nadie se presenta. Ahora ya sabéis por qué." },
      { p: "La repetimos, claro. La buena salió en redes. Esta se queda aquí." },
      { pregunta: "¿Cuál es el nombre más raro que os han puesto en el trabajo? Contádnoslo en los comentarios de redes." }
    ]
  },
  {
    id: "encarna-y-rajoy",
    publicada: true,
    fecha: "2026-12-10",
    seccion: "sale",
    titulo: "Encarna habla como Rajoy",
    autoria: "Nimbo y Claude",
    portada: "../img/diario/portada-encarna.webp",
    entradilla: "Habla como en una comisión y nunca responde a lo que le preguntan. No es casualidad.",
    cuerpo: [
      { p: "Encarna está inspirada en Mariano Rajoy. No en el político, sino en su manera de hablar: frases que dan la vuelta entera y acaban donde empezaron, dichas con toda la seriedad del mundo." },
      { p: "Rajoy nos dejó joyas como «un vaso es un vaso y un plato es un plato». Encarna tiene las suyas:" },
      { cita: "Yo no digo lo que pienso. Porque si digo lo que pienso... pienso que lo he dicho. Y no lo digo." },
      { cita: "Cuanto menos cambio, mejor. Y cuanto mejor, menos cambio." },
      { p: "También le copia la táctica: no hacer nada y esperar a que los problemas se arreglen solos. Parece que no se entera de nada. Puede que sea la que mejor lo ha entendido todo." },
      { pregunta: "¿Hay una Encarna en vuestro trabajo? Contadnos su mejor frase en los comentarios de redes." }
    ]
  },
  {
    id: "noelia-metrika-lomana",
    publicada: true,
    fecha: "2026-12-10",
    seccion: "sale",
    titulo: "Noelia: Metrika y Carmen Lomana",
    autoria: "Nimbo y Claude",
    portada: "../img/diario/portada-noelia.webp",
    entradilla: "Una muñeca pija que llama «la boutique» a la ferretería. Sale de mezclar a dos personas que no tienen nada que ver.",
    cuerpo: [
      { p: "La Noelia de ahora junta a Metrika y a Carmen Lomana. De Metrika, la estética y la carita de muñeca. De Lomana, la indignación de alta sociedad ante cualquier cosa normal." },
      { p: "Su frase en la ficha del equipo es puro Lomana:" },
      { cita: "Pero yo no bajo la basura. ¿Cómo voy a bajar yo la basura?" },
      { p: "Antes fue una chica dulce y después una gótica (lo contamos en «Así eran antes»). Ninguna tenía chispa hasta que mezclamos a estas dos." },
      { pregunta: "¿Con quién más la mezclaríais? Contádnoslo en los comentarios de redes." }
    ]
  },
  {
    id: "yolanda-ramos",
    publicada: true,
    fecha: "2026-12-10",
    seccion: "sale",
    titulo: "Yolanda: sin filtro, como Yolanda Ramos",
    autoria: "Nimbo y Claude",
    portada: "../img/diario/portada-yolanda.webp",
    entradilla: "La que deja retratado a cualquiera con una sola frase. Y sin soltar el muslo de pollo.",
    cuerpo: [
      { p: "Yolanda está inspirada en Yolanda Ramos: el humor sin filtro y esa manera de soltar una frase que te deja seco." },
      { p: "En la oficina es la que pone a cada uno en su sitio. Cuando Jonay presume de que «este puente seguro que cae alguna», ella le contesta sin mirarle:" },
      { cita: "Felicidades a ti también. Inmaculado estás tú desde que naciste." },
      { p: "Y cuando él insiste en que tiene una lista, remata con tres palabras: «La de la compra»." },
      { pregunta: "¿Quién es la Yolanda de vuestro grupo? Etiquetadla en los comentarios de redes." }
    ]
  },
  {
    id: "wilson-pinocho",
    publicada: true,
    fecha: "2026-12-10",
    seccion: "sale",
    titulo: "Wilson y el «sí, señor»",
    autoria: "Nimbo y Claude",
    portada: "../img/diario/portada-wilson.webp",
    entradilla: "Dice que sí a todo. Y cada vez que lo dice, le crece la nariz.",
    cuerpo: [
      { p: "Wilson sale del Pinocho de Carlo Collodi, el cuento original de 1883. Nada de la película: el libro." },
      { p: "Es un adulto con algo de muñeco: postura rígida, sonrisa fija y, si te fijas, vetas de madera. Su mentira de siempre es decir que sí a todo lo que le pidan." },
      { cita: "Sí, señor. Café muy rico, señor." },
      { p: "Y la nariz, un par de centímetros más larga." },
      { pregunta: "¿Cuántas veces al día decís que sí sin pensarlo? Sed sinceros." }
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
      { p: "Este tablón es para contar todo eso. Los aciertos, los fallos y lo que aprendemos. Sin filtros." },
      { p: "Y al lado, el Archivo: los papeles de la empresa. Circulares, actas, objetos perdidos. Leedlos con atención. No todo lo que pone ahí es burocracia." },
      { pregunta: "¿Sobre qué queréis que escribamos? Contádnoslo desde Atención al Cliente." }
    ]
  },
  { id: "teorias", publicada: false, seccion: "teorias", titulo: "Vuestras teorías", entradilla: "Las mejores teorías que dejáis en los comentarios. No vamos a confirmar ninguna. Ni a desmentirla." },
  { id: "lo-decidis-vosotros", publicada: false, seccion: "votad", titulo: "Lo decidís vosotros", entradilla: "Una votación que cambia algo de verdad en la serie. Los del pase votáis primero." },
  { id: "conoceme", publicada: false, seccion: "nimbo", titulo: "Conóceme", entradilla: "Quién hay debajo de la nube gris: de dónde sale Limbo, los días buenos, los malos y lo que me está enseñando hacer una serie." },
  {
    id: "aprendiendo-a-animar",
    publicada: true,
    fecha: "2026-12-10",
    seccion: "nimbo",
    titulo: "Aprendiendo a animar",
    autoria: "Nimbo",
    portada: "../img/diario/portada-karim.webp",
    entradilla: "Intentamos animar a Karim a mano, con Blender. Esto es lo que salió y por qué, de momento, seguimos con la IA.",
    cuerpo: [
      { p: "Generar vídeos con IA cuesta dinero, y cada intento fallido también. Así que me pregunté: ¿y si aprendo a animar gratis? Blender es un programa de animación 3D gratuito. Lo instalé en mi portátil y, con Claude al otro lado, nos pusimos con Karim." },
      { h: "Primer intento: una botella" },
      { p: "Primero probamos a construir el cuerpo de Karim solo con código. El esqueleto salió perfecto: más de 700 huesos. El cuerpo, no. Karim tenía forma de botella." },
      { h: "Segundo intento: de foto a 3D" },
      { p: "Cambiamos de plan. Partimos de una imagen de Karim de cuerpo entero y la convertimos en un modelo 3D con una herramienta gratuita. Para registrarme me pidió un correo de Gmail; el de la empresa no le valía." },
      { p: "Luego había que ponerle esqueleto. Lo subimos a Mixamo, otra web gratuita que lo hace sola si le marcas la barbilla, las muñecas, los codos, las rodillas y la ingle. Dio «error desconocido» dos veces. El modelo tenía medio millón de caras y era demasiado pesado. Lo aligeramos a 35.000 y entonces sí." },
      { h: "Karim se mueve" },
      { p: "Le pusimos animaciones de Mixamo (quieto, hablando, cortado) y, a mano en Blender, le cruzamos los brazos y le inclinamos la cabeza con timidez. Karim se movía. Lo habíamos hecho gratis." },
      { h: "Y entonces lo renderizamos" },
      { p: "Se movía, sí. Pero no parecía Pixar. Parecía un muñeco de videojuego de hace quince años. Para que quede como el resto de la serie harían falta meses de aprendizaje que ahora mismo no tengo." },
      { p: "Así que, de momento, seguimos con la IA. Blender es gratis, pero no hace nada solo: lo que te ahorras en dinero lo pagas en tiempo. El Karim en 3D se queda guardado. Igual algún día vuelve." },
      { pregunta: "¿Alguien de por aquí anima en 3D? Si nos queréis dar un consejo, estamos en Atención al Cliente." }
    ]
  },
  {
    id: "subidones-bajones-y-algun-baneo",
    publicada: true,
    fecha: "2026-12-10",
    seccion: "nimbo",
    titulo: "Subidones, bajones y algún baneo",
    autoria: "Nimbo",
    entradilla: "Lo que nadie cuenta de publicar una serie en TikTok e Instagram. Con números de verdad.",
    cuerpo: [
      { p: "Cuando abrí las cuentas pensé que lo difícil sería hacer los vídeos. Me equivoqué. Lo difícil es que alguien los vea." },
      { h: "Los subidones" },
      { p: "El primer avance de misterio lo vieron 601 personas. Para una cuenta recién abierta, eso es una fiesta. Y el episodio 1 dio el mejor dato de todos: solo el 35 % lo pasó al momento y la gente se quedó casi 13 segundos de media." },
      { p: "En TikTok, el episodio 1 tuvo 8 «me gusta» en 74 vistas. Parece poco. Es el mejor porcentaje que hemos tenido nunca." },
      { h: "Los bajones" },
      { p: "Instagram enseña cada vídeo a unas 100 o 150 personas y, si nadie lo comparte, ahí se queda. Y nadie lo compartía: cero veces en todos los reels. Un comentario en total." },
      { p: "TikTok es todo o nada. La mitad de los vídeos entran en «Para ti» y llegan a un centenar de personas. La otra mitad se queda en dos, cinco, catorce vistas. Ver un vídeo que te ha costado días con 2 vistas duele." },
      { p: "Y los chistes de oficina que más me gustaban eran los que la gente más saltaba. El de Inma y la lotería: el 70 % se fue antes de 3 segundos." },
      { h: "El baneo" },
      { p: "Ese mismo vídeo de la lotería, TikTok lo retiró. Sus normas no dejan nada que suene a juegos de azar, aunque sea una broma con un décimo de Navidad. Recurrí y me lo denegaron." },
      { p: "Desde entonces, en Limbo no hay lotería, ni apuestas, ni nada que se le parezca. Y todos los vídeos llevan la etiqueta de contenido hecho con IA." },
      { h: "Lo que he aprendido" },
      { p: "Que lo que engancha no es el chiste, es la pregunta. Que hay que pedir que te manden el vídeo a alguien, no que te etiqueten. Y que los números de las primeras semanas no dicen si una serie vale la pena. Solo dicen por dónde no es." },
      { pregunta: "¿Qué vídeo nuestro le habéis mandado a alguien? Contádnoslo: es lo que más nos ayuda." }
    ]
  }
];
