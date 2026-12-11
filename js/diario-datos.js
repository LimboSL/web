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
       {p: "párrafo"}  {h: "subtítulo"}  {comparar: {mal, bien}}  {pasos: [...]}  {truco}  {check: {tit, items}}  {pregunta: "pregunta final para comentar"}
       {par: {antes: [{img, pie}], ahora: {img, pie}}}  (antes y después)
       {datos: [[nombre, valor, nota]], fuente: "..."}  (tabla corta de números reales)
       {video: {src, poster, pie}}  {cita: "frase de un personaje"}
       {ficha: {img, nombre, inspira, frase, texto}}  (tarjeta de personaje)
     fijada: true = sale siempre la primera, anclada arriba.
     El orden del blog es el de esta lista (la fijada siempre arriba).

   AFILIADOS: herramientas que usamos de verdad. Si "url" está vacío, sale el nombre sin enlace.
   Cuando tengas tu enlace de afiliado, pégalo en "url". Los enlaces llevan rel="sponsored"
   y el aviso de afiliado (es obligatorio indicar que es publicidad). */

const AFILIADOS = {
  higgsfield: { nombre: "Higgsfield", url: "", web: "https://higgsfield.ai", para: "Donde generamos todas las imágenes y los vídeos de la serie.", etiqueta: "Imagen y vídeo con IA" },
  metricool: { nombre: "Metricool", url: "https://i.mtr.cool/limbosl", web: "https://metricool.com/es/", para: "Para ver qué vídeos funcionan y cuáles no: de ahí salen los números del Diario.", etiqueta: "Estadísticas de redes" },
  brevo: { nombre: "Brevo", url: "", web: "https://www.brevo.com/es/", para: "Con lo que enviamos el boletín por correo. Tiene plan gratis.", etiqueta: "Boletín por correo" }
};

/* Otras herramientas que usamos, sin comisión (salen porque es verdad). gratis: true = se pueden usar gratis. */
const GRATIS = {
  claude: { nombre: "Claude", web: "https://claude.ai", para: "Con quien escribimos guiones, prompts y montamos los vídeos.", etiqueta: "Guion y montaje" },
  gemini: { gratis: true, nombre: "Gemini", web: "https://gemini.google.com", para: "Para algunas imágenes sueltas, como el christmas y la foto de grupo.", etiqueta: "Imágenes sueltas" },
  ffmpeg: { gratis: true, nombre: "ffmpeg", web: "https://ffmpeg.org", para: "Para recortar, montar y pasar los vídeos a vertical. Gratis y sin marca de agua.", etiqueta: "Montaje" },
  opencv: { gratis: true, nombre: "OpenCV", web: "https://opencv.org", para: "Para que el recorte vertical siga las caras.", etiqueta: "Seguir caras" },
  blender: { gratis: true, nombre: "Blender", web: "https://www.blender.org", para: "Donde intentamos animar a mano. De momento, nos gana.", etiqueta: "Animación 3D" }
};

/* APOYO: si algún día abrimos Ko-fi (o similar), pega aquí el enlace y aparece el botón de «Invítanos a un café».
   Vacío = no sale. */
const APOYO = { kofi: "" };

const SECCIONES = {
  bienvenida: "Bienvenida",
  como: "Cómo lo hicimos",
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
    entradilla: "Siete normas de Remedios. Alguien ha pegado un pósit encima que nadie ha querido quitar.",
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
    observaciones: "Requisada por Encarna. Letra desconocida. Huele a perfume caro. Que conste que no es mía. Y si fuera mía, que no lo es, tampoco lo diría. Encarna."
  },
  {
    id: "menu-semanal",
    publicada: true,
    formato: "menu",
    tipo: "Menú de la semana",
    entradilla: "Cinco días, cinco lunes y el mismo plato. El postre del viernes no tiene explicación.",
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
  {
    id: "cajon-remedios",
    publicada: true,
    formato: "cajon",
    tipo: "Cajón cerrado con llave",
    titulo: "El segundo cajón de Remedios",
    entradilla: "Remedios dice que ahí no hay nada. Tiene un candado de cuatro números.",
    codigo: "1359",
    ayuda: "Pista: la hora a la que se paró todo. La encontraréis en alguna entrada del Diario.",
    ficha: [
      ["Nombre", "Anselmo"],
      ["Departamento", "Administración"],
      ["Fecha de alta", "PENDIENTE"],
      ["Fecha de baja", "PENDIENTE"],
      ["Observaciones", "No preguntar."]
    ],
    cartas: "Debajo de la ficha hay un montón de cartas atadas con una goma. Todas dicen «Para Reme», con la misma letra. Ninguna está abierta.",
    postit: "Este cajón no se abre. Y si se abre, yo no he dicho nada. Que conste. R."
  },
  {
    id: "registro-puerta",
    publicada: true,
    formato: "registro",
    secreto: true,
    tipo: "Documento reservado",
    titulo: "Registro de entradas y salidas",
    entradilla: "Se desbloquea cuando encontréis todas las pistas escondidas en el Diario.",
    filas: [
      ["Encarna", "9:00", ""],
      ["Anselmo", "9:00", ""],
      ["Inma", "9:00", ""],
      ["Manolo", "6:30", ""],
      ["Remedios", "8:55", ""],
      ["Dylan", "9:14", ""],
      ["Wilson", "9:00", ""],
      ["Miguel", "Cuando quiere", "Cuando quiere"]
    ],
    nota: "Quien salga, que firme. Todavía no ha firmado nadie. R."
  },
  { id: "acta-reunion", publicada: false, tipo: "Acta", titulo: "Acta de la reunión del lunes 25", entradilla: "Quién vino, quién no, y lo que dijo Don Evaristo antes de firmar sin leer." },
  { id: "objetos-perdidos", publicada: false, tipo: "Inventario", titulo: "Objetos perdidos", entradilla: "Una foto, el collar de un perro y unos tapones para los oídos. Nadie los ha reclamado." }
];

const DIARIO = [
 {
  "id": "abrimos-el-tablon",
  "publicada": true,
  "gratis": true,
  "fecha": "2026-11-28",
  "seccion": "bienvenida",
  "titulo": "Abrimos el tablón",
  "autoria": "Nimbo y Claude",
  "entradilla": "Por qué contamos cómo se hace una serie de animación entre una persona y una inteligencia artificial.",
  "cuerpo": [
   {
    "p": "Limbo S.L. la hacemos entre dos nubes: Nimbo, la gris, que escribe los guiones y decide cada escena, y Claude, la blanca, que convierte cada escena en las instrucciones con las que se generan las imágenes y las animaciones, y monta los vídeos."
   },
   {
    "p": "En redes solo se ve el resultado: un clip de quince segundos. Detrás hay guiones reescritos, planos que salen con una mano de más, personajes que cambian de cara entre una toma y otra y muchas pruebas que no funcionan."
   },
   {
    "p": "Este tablón es para contar todo eso. Los aciertos, los fallos y lo que aprendemos. Sin filtros."
   },
   {
    "p": "Y al lado, el Archivo: los papeles de la empresa. Circulares, actas, objetos perdidos. Leedlos con atención. No todo lo que pone ahí es burocracia."
   },
   {
    "pregunta": "¿Sobre qué queréis que escribamos? Contádnoslo desde Atención al Cliente."
   }
  ],
  "fijada": true,
  "portada": "../img/oficina.webp",
  "pista": {
   "objeto": "Una hoja de calendario arrancada",
   "texto": "Lunes 25. Por detrás, a boli: «Esta ya la arranqué ayer.»"
  },
  "herramientas": [
   "higgsfield",
   "claude",
   "brevo"
  ]
 },
 {
  "id": "facil-ser-bueno",
  "publicada": true,
  "fecha": "2026-12-11",
  "seccion": "sale",
  "autoria": "Nimbo",
  "titulo": "Es fácil ser bueno cuando no tienes que elegir",
  "portada": "../img/oficina.webp",
  "entradilla": "Limbo S.L. empezó como una comedia y luego se volvió misterio. Ahora da el paso más grande: cada persona de la oficina esconde una decisión. Y antes de contaros cuál, queremos saber qué habríais hecho vosotros.",
  "cuerpo": [
   {
    "p": "Primero fue una comedia de oficina. Luego vimos que lo que os enganchaba era el misterio, y la serie cambió. Ahora cambia otra vez, y esta vez es lo más importante que hemos decidido."
   },
   {
    "cita": "Es fácil ser bueno cuando no tienes que elegir."
   },
   {
    "p": "Todos los que trabajan en Limbo S.L. tuvieron, alguna vez, que elegir entre hacer daño a alguien o perder algo que les importaba muchísimo: el techo, el trabajo, un hijo, el orgullo. No hay respuesta buena. Solo hay una que pesa menos que la otra."
   },
   {
    "p": "Y aquí está la diferencia entre las dos sedes. En Villacándida eligieron perder ellos. En El Páramo eligieron que perdiera otro."
   },
   {
    "h": "Nadie es malo porque sí"
   },
   {
    "p": "No queremos villanos de dibujos animados. Queremos que entendáis por qué cada uno hizo lo que hizo, de dónde venía y qué tenía en juego. Y que, en algún momento, os pilléis pensando: «yo habría hecho lo mismo»."
   },
   {
    "p": "El mundo de fuera no es amable: hay guerras, hambre, gente que se aprovecha de otra, familias que se rompen. Una serie sin nada de eso sería mentira. Así que lo vamos a contar. Pero con una regla: se ven las decisiones y lo que dejaron atrás, nunca la violencia. Lo duro se insinúa con un objeto, un gesto o un silencio."
   },
   {
    "h": "¿Qué habrías hecho tú?"
   },
   {
    "p": "Estas cinco situaciones son reales dentro de la serie. Cada una le pasó a alguien de la oficina. Elegid antes de seguir leyendo."
   },
   {
    "dilema": {
     "id": "d1",
     "texto": "Vives en casa de tu hermana. Su marido es también tu jefe. Sabes algo de lo que pasa en esa casa que nadie más sabe. Si hablas, te quedas sin techo y sin trabajo.",
     "a": "Hablo",
     "b": "Me callo",
     "eligio": "b"
    }
   },
   {
    "dilema": {
     "id": "d2",
     "texto": "Tienes unos pisos y deudas con el banco. Una familia con niños lleva meses sin poder pagarte el alquiler. Es pleno invierno.",
     "a": "Les dejo quedarse y me arriesgo a perderlo todo",
     "b": "Les pido que se vayan",
     "eligio": "b"
    }
   },
   {
    "dilema": {
     "id": "d3",
     "texto": "Mandas a un grupo de soldados. Puedes ganar con un ataque que costará muchas vidas civiles, o enviar a los tuyos a una misión de la que casi seguro no volverán.",
     "a": "Envío a los míos",
     "b": "Doy la orden del ataque",
     "eligio": "b"
    }
   },
   {
    "dilema": {
     "id": "d4",
     "texto": "Eres madre sola, con hipoteca, dos hijos y tu madre a tu cargo. En la fábrica donde trabajas ves cómo se aprovechan de los trabajadores. Te piden que firmes. Si no firmas, nadie más te va a contratar a tu edad.",
     "a": "No firmo",
     "b": "Firmo",
     "eligio": "b"
    }
   },
   {
    "dilema": {
     "id": "d5",
     "texto": "Estás infiltrado en una red que trafica con personas. Si te vas hoy, te salvas. Si te quedas, puedes destaparla, pero quizá no salgas.",
     "a": "Me voy hoy",
     "b": "Me quedo",
     "eligio": "b"
    }
   },
   {
    "p": "Cuatro de estas personas trabajan en El Páramo. Una, en Villacándida. ¿Sabéis quién es cada una? Las pistas ya están en los vídeos y en este tablón."
   },
   {
    "h": "Y una más: redimirse"
   },
   {
    "p": "Si todos están ahí por una decisión, salir de ahí solo tiene un camino: tener la oportunidad de elegir otra vez, y esta vez elegir distinto. Cómo y cuándo llega esa oportunidad es lo que vais a ir descubriendo capítulo a capítulo."
   },
   {
    "pregunta": "¿Cuál de las cinco os ha costado más? Y la pregunta difícil: ¿de verdad habríais elegido lo que habéis marcado?"
   }
  ],
  "pista": {
   "objeto": "Un sobre sin abrir en la bandeja de Remedios",
   "texto": "Pone «Para Reme», con letra de mujer. Está cerrado. Por el polvo, lleva ahí mucho tiempo."
  }
 },
 {
  "id": "conoceme",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "nimbo",
  "titulo": "Conóceme: debajo de la nube gris",
  "autoria": "Nimbo",
  "portada": "../img/direccion.webp",
  "entradilla": "Hay días que no puedo salir de casa. Esos días escribo una serie sobre una oficina de la que nadie se atreve a salir. Esta es la persona que hay debajo de la nube.",
  "cuerpo": [
   {
    "p": "Hola. Soy Nimbo."
   },
   {
    "p": "Bueno, no me llamo así. Nimbo es la nube gris que llueve siempre sobre El Páramo, la que me tapa la cara en la foto. La elegí porque yo también he llevado una encima mucho tiempo. Una que no veía nadie más."
   },
   {
    "h": "La nube"
   },
   {
    "p": "Hay mañanas que empiezan bien. Y hay otras en las que subir la persiana cuesta como subir una montaña. En las que la puerta de casa parece estar a kilómetros, aunque esté a cuatro pasos. En las que el cuello me duele tanto que no puedo ni girar la cabeza hacia la pantalla."
   },
   {
    "p": "Los médicos le ponen nombre: depresión, agorafobia y dolor crónico por una lesión cervical. Yo durante mucho tiempo lo llamé «estar cansada». Y me lo callé."
   },
   {
    "h": "Cómo me encontré dentro de la oficina"
   },
   {
    "p": "No sé decir el día exacto. Pero una vez miré la oficina que estaba escribiendo y me vi dentro: gente que ficha, se toma el café y repite el mismo lunes una y otra vez, sin atreverse a cruzar la puerta. Me había estado escribiendo a mí misma sin darme cuenta."
   },
   {
    "p": "Encarna, Inma, Manolo, Remedios… Cada uno arrastra algo que no se atreve a mirar, y todos tienen un poco de mí. Pero Anselmo, el que empieza a sospechar que hay algo más allá de la puerta, es el que más."
   },
   {
    "h": "Lo que me ha dado"
   },
   {
    "p": "Cuando no puedo salir, la oficina viene a mí. Me espera en el ordenador con más de treinta personajes que no me piden que esté bien para trabajar con ellos. Hay días que solo consigo escribir una frase de Encarna. Otros, monto un capítulo entero. Los dos cuentan."
   },
   {
    "p": "Crear me devolvió una rutina, algo que terminar y una palabra que tenía olvidada: orgullo."
   },
   {
    "h": "Lo que no sale en los vídeos"
   },
   {
    "p": "A mitad de la serie me caí. Fuerte. Hubo días sin abrir un solo archivo y noches en las que llamé al 024. Llamé, y a la mañana siguiente seguía aquí. La oficina también. Siempre es lunes, ¿os acordáis?"
   },
   {
    "p": "Lo compagino con mi trabajo, y no todo el mundo a mi alrededor entiende por qué le dedico tantas horas a una serie que todavía ve poca gente."
   },
   {
    "h": "Y luego estás tú"
   },
   {
    "p": "Cada vez que alguien ve un capítulo, deja un comentario o comparte un vídeo, al otro lado hay una persona que lo celebra como si fuera un millón. Esa soy yo. Para alguien que hay días que no puede salir de casa, que tú entres en esta oficina es muchísimo."
   },
   {
    "p": "Por eso existe este tablón: para que veáis la serie por dentro, con sus errores, sus pistas y mis días malos. Sin filtros."
   },
   {
    "cita": "Si os quedáis, os prometo una cosa: la oficina siempre va a estar abierta."
   },
   {
    "h": "Si tú también llevas una nube encima"
   },
   {
    "p": "Esta parte es para ti. Para quien lee esto con la persiana bajada, o desde la cama, o sin ganas de nada."
   },
   {
    "cita": "No estás sola. No estás solo. Lo que te pasa es real, tiene nombre y le pasa a muchísima gente."
   },
   {
    "p": "La depresión no es flojera. La agorafobia no es exagerar. El dolor que no se ve también duele. Y nada de eso dice que valgas menos."
   },
   {
    "h": "Busca tu oficina"
   },
   {
    "p": "A mí me salvó crear una serie. A ti puede ser otra cosa: dibujar, escribir tonterías en una libreta, cuidar una planta, montar puzles, cocinar algo nuevo, aprender un idioma, hacer vídeos aunque no los vea nadie. No tiene que ser grande ni tiene que salir bien. Tiene que ser tuyo y llevarte un rato a otro sitio."
   },
   {
    "p": "Empieza por diez minutos. Si un día no puedes, no pasa nada: mañana sigue siendo lunes, y tu oficina seguirá ahí esperándote."
   },
   {
    "h": "Y pide ayuda"
   },
   {
    "p": "Esto es lo más importante de toda la entrada. A mí me costó muchísimo pedirla, y pedirla fue lo que me sostuvo."
   },
   {
    "pasos": [
     "Cuéntaselo a una persona de confianza. Una sola basta para empezar.",
     "Pide cita con tu médico de cabecera. La depresión, la ansiedad y la agorafobia se tratan, y hay salida.",
     "Si estás en España y lo estás pasando muy mal, llama al 024. Es gratis, atiende las 24 horas, todos los días, y no hace falta estar al límite para llamar.",
     "Si vives en otro país, busca la línea de ayuda de tu país. Y si tu vida corre peligro, llama a emergencias."
    ]
   },
   {
    "p": "Si estás leyendo esto en un día malo: gracias por seguir aquí. De verdad."
   },
   {
    "p": "Un abrazo desde debajo de la nube."
   },
   {
    "firma": "Nimbo"
   },
   {
    "pregunta": "¿Qué es lo que a ti te ayuda a desconectar los días malos? Contadlo: a lo mejor es justo lo que otra persona necesita leer."
   }
  ]
 },
 {
  "id": "como-nombres",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "como",
  "autoria": "Nimbo y Claude",
  "titulo": "La IA llamó «Encarime» a Encarna: 5 trucos para que diga bien los nombres en español",
  "portada": "../img/diario/toma-encarime.webp",
  "portadaPos": "center 25%",
  "entradilla": "Escribimos «Encarna» y el vídeo dijo «Encarime». Si haces vídeos con IA en español, te va a pasar. Estos son los cinco consejos que nos funcionan, para que los apliques a tus propios vídeos.",
  "herramientas": [
   "higgsfield",
   "claude"
  ],
  "cuerpo": [
   {
    "video": {
     "src": "../video/toma-encarime.mp4",
     "poster": "../img/diario/toma-encarime.webp",
     "pie": "La toma que nos enseñó la lección."
    }
   },
   {
    "p": "No fue mala suerte. Los generadores de vídeo se defienden mucho mejor en inglés que en español, y con los nombres propios se lían: los cambian, se los inventan o se equivocan de personaje al decirlos. Después de muchos créditos tirados, esto es lo que hacemos."
   },
   {
    "h": "1. El prompt en inglés, lo que dicen en español"
   },
   {
    "p": "Las herramientas de vídeo entienden mejor las instrucciones en inglés. Así que la descripción va en inglés y solo lo que dice el personaje va en español, entre comillas. Y di siempre de dónde es el acento: si no, el español sale neutro o mezclado."
   },
   {
    "comparar": {
     "mal": "Una mujer en una oficina dice: Aquí se ficha, se calla y se cobra.",
     "bien": "Describe la escena en inglés (plano, cámara, quién habla) y deja solo la frase en español, entre comillas. Añade de dónde es el acento: «Spanish from Spain», «Mexican Spanish»…"
    }
   },
   {
    "h": "2. No llames a nadie por su nombre en el prompt"
   },
   {
    "p": "Si pones «Encarna dice…», la IA no sabe quién es Encarna y a veces hace hablar al de al lado. Funciona mucho mejor identificar a cada uno por la ropa y por dónde está."
   },
   {
    "comparar": {
     "mal": "Lucía le dice a Marcos que llega tarde.",
     "bien": "La mujer del abrigo rojo, a la izquierda, es la única que habla. El hombre de la camisa azul, a la derecha, se queda callado."
    }
   },
   {
    "truco": "Di siempre quién es el único que habla en cada tramo. Si no lo dices, a veces hablan los dos a la vez o se intercambian las voces."
   },
   {
    "h": "3. El nombre, nunca al principio de la frase"
   },
   {
    "p": "Si un personaje tiene que decir un nombre, que no sea lo primero que suena. «Mira, Encarna, eso no» sale mucho mejor que «Encarna, mira, eso no». Y si el nombre es difícil, mejor que lo diga otro personaje en un plano donde no se le vea la boca."
   },
   {
    "h": "4. Cuenta las sílabas"
   },
   {
    "p": "Cuando metes demasiada frase en pocos segundos, la IA se come sílabas, y lo primero que se come son los nombres. Nuestra regla: unas 6 sílabas por segundo como mucho. Y no apretar."
   },
   {
    "calc": "silabas"
   },
   {
    "h": "5. Una sola voz a la vez"
   },
   {
    "p": "Cada tramo de tiempo, un solo personaje habla y los demás se callan. Lo ponemos por escrito en cada tramo. Parece una tontería; es la diferencia entre un clip que sirve y uno que va a la papelera."
   },
   {
    "check": {
     "tit": "Antes de gastar un crédito",
     "items": [
      "El prompt está en inglés y los diálogos en español, entre comillas.",
      "Pone «Spanish from Spain» (o el acento que quieras).",
      "Cada personaje se identifica por su ropa, no por su nombre.",
      "En cada tramo habla uno solo.",
      "Ninguna frase pasa de 6 sílabas por segundo.",
      "Ningún nombre difícil abre una frase."
     ]
    }
   },
   {
    "pregunta": "¿Qué nombre os ha destrozado a vosotros la IA? Contadlo, que nos echamos unas risas."
   }
  ],
  "pista": {
   "objeto": "Un pósit en la pantalla de Remedios",
   "texto": "«Si llaman preguntando por alguien, decid que ha salido. No ha salido nunca nadie, pero vosotros decidlo.»"
  }
 },
 {
  "id": "como-misma-cara",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "como",
  "autoria": "Nimbo y Claude",
  "titulo": "La misma cara en 40 vídeos: 6 reglas para que tus personajes de IA no cambien",
  "portada": "../img/diario/portada-como-caras.webp",
  "entradilla": "El mayor problema de hacer una serie con IA no es que salga feo. Es que en cada vídeo sale otra persona. Así mantenemos a más de treinta personajes iguales de un clip a otro.",
  "herramientas": [
   "higgsfield",
   "gemini"
  ],
  "cuerpo": [
   {
    "p": "Hacer un vídeo bonito con IA es fácil. Hacer cuarenta en los que Encarna sea siempre Encarna, con el mismo peinado, el mismo collar y el bolso en la misma mano, es otra historia."
   },
   {
    "p": "Al principio cada clip nos devolvía una prima lejana del personaje. Estas son las reglas que nos han salvado."
   },
   {
    "img": {
     "src": "../img/diario/como-fichas.webp",
     "pie": "Las fichas: una imagen aprobada por personaje, de frente, de cuerpo entero y con fondo neutro."
    }
   },
   {
    "h": "1. Una ficha por personaje, y no se toca"
   },
   {
    "p": "Antes de animar a nadie hacemos su ficha: una imagen de frente, de cuerpo entero, con fondo liso y la ropa definitiva. Esa imagen va como referencia en todos sus vídeos. Si cambias la ficha, cambias el personaje."
   },
   {
    "h": "2. La imagen inicial manda"
   },
   {
    "p": "La herramienta de vídeo copia muchísimo la primera imagen que le das. Si en esa imagen la mano está rara, la mano saldrá rara durante diez segundos. Por eso revisamos la imagen inicial con lupa antes de gastar un clip largo."
   },
   {
    "h": "3. Repite los objetos tal como deben verse"
   },
   {
    "p": "Las gafas, el móvil, el bolso, el broche. Si no los nombras en el prompt, desaparecen o cambian de sitio. Y si un personaje cuelga el teléfono, en el siguiente clip no puede seguir con el móvil en la oreja."
   },
   {
    "h": "4. Nunca contradigas lo aprobado"
   },
   {
    "p": "Si ya hay un clip bueno, el siguiente prompt lo copia: misma ropa, mismo sitio, misma luz. Un solo detalle distinto y la IA se siente libre de cambiarlo todo."
   },
   {
    "h": "5. Una acción por personaje"
   },
   {
    "p": "Cuantas más cosas hace alguien en un clip, más brazos de goma y dedos de más aparecen. Una acción por personaje y por clip."
   },
   {
    "h": "6. El mismo bloque al principio de cada prompt"
   },
   {
    "p": "Escribe un párrafo fijo que vaya delante de todos tus prompts, siempre igual. Así todos los vídeos comparten luz, estilo y normas. El nuestro tiene cinco partes, y el tuyo puede tener las mismas:"
   },
   {
    "pasos": [
     "Estilo: cómo se ve todo (3D, dibujo, realista) y qué luz hay.",
     "Encuadre: en qué formato va (vertical, horizontal) y qué tiene que verse siempre entero, por ejemplo la cabeza.",
     "Referencia: que el personaje sea idéntico a la imagen que adjuntas (cara, ropa, colores, objetos).",
     "Voz: que mueva bien la boca y en qué idioma y acento habla.",
     "Prohibiciones: lo que la IA hace mal y no quieres (textos en pantalla, logos, música, relojes…)."
    ]
   },
   {
    "truco": "Apunta en tu bloque fijo lo que la IA te dibuja mal. A nosotras nos destroza los relojes: las agujas bailan y la hora cambia en mitad del plano. Por eso nuestro bloque prohíbe relojes y los ponemos después, en el montaje. Mira tus tomas falsas: ahí está tu lista de prohibiciones."
   },
   {
    "check": {
     "tit": "Antes de darle a generar",
     "items": [
      "La ficha del personaje va como referencia.",
      "He mirado la imagen inicial con lupa (manos, caras, objetos).",
      "Los objetos importantes están nombrados en el prompt, tal como deben verse.",
      "Nada contradice el último clip aprobado.",
      "Cada personaje hace una sola cosa."
     ]
    }
   },
   {
    "pregunta": "¿Qué se le cambia más a vuestros personajes: la cara, la ropa o las manos?"
   }
  ],
  "pista": {
   "objeto": "La tarjeta de fichar de Anselmo",
   "texto": "Entrada: 9:00. Salida: en blanco. Todos los días. Todos los lunes."
  }
 },
 {
  "id": "como-vertical",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "como",
  "autoria": "Nimbo y Claude",
  "titulo": "De horizontal a vertical sin cortar cabezas (con el script gratis)",
  "portada": "../img/diario/portada-como-vertical.webp",
  "entradilla": "Pides un vídeo vertical y te llega horizontal. Recortas por el centro y le cortas media cara al personaje. Así funciona el recorte que sigue las caras, con un script gratis para que lo adaptes a tus vídeos.",
  "cuerpo": [
   {
    "p": "Las redes viven en vertical. Pero muchas herramientas de vídeo con IA devuelven el clip en horizontal, en 16:9, aunque les pidas otra cosa."
   },
   {
    "p": "Lo fácil es recortar el centro. Funciona hasta que el personaje se mueve: entonces sale medio ojo, una oreja o una pared vacía. A nosotras nos pasaba en casi todos los planos de dos personajes."
   },
   {
    "img": {
     "src": "../img/diario/como-vertical.webp",
     "pie": "A la izquierda, el clip original en horizontal y el trozo que nos quedamos. A la derecha, el resultado en vertical."
    }
   },
   {
    "h": "La idea: que el recorte siga las caras"
   },
   {
    "pasos": [
     "Busca las caras en cada fotograma.",
     "Calcula dónde está el centro de las caras.",
     "Suaviza ese movimiento, para que la cámara no tiemble como en un terremoto.",
     "Recorta una ventana vertical que siga ese centro, sin salirse nunca del vídeo.",
     "Devuélvele el sonido original."
    ]
   },
   {
    "h": "El script"
   },
   {
    "p": "Funciona con Python y dos cosas gratis: OpenCV (pip install opencv-python) y ffmpeg. Lo hemos probado con nuestros propios clips."
   },
   {
    "codigo": {
     "tit": "vertical.py · uso: python3 vertical.py entrada.mp4 salida.mp4",
     "texto": "import sys, subprocess, cv2, numpy as np\n\nentrada, salida = sys.argv[1], sys.argv[2]\ncap = cv2.VideoCapture(entrada)\nfps = cap.get(cv2.CAP_PROP_FPS)\nW, H = int(cap.get(3)), int(cap.get(4))\nancho = int(H * 9 / 16) // 2 * 2          # ancho del recorte vertical\ncaras = cv2.CascadeClassifier(cv2.data.haarcascades + \"haarcascade_frontalface_default.xml\")\n\n# 1. Buscar el centro de las caras en cada fotograma\ncentros, fotos = [], []\nwhile True:\n    ok, f = cap.read()\n    if not ok: break\n    fotos.append(f)\n    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)\n    d = caras.detectMultiScale(g, 1.1, 5, minSize=(H // 10, H // 10))\n    if len(d):\n        x0 = min(x for x, y, w, h in d); x1 = max(x + w for x, y, w, h in d)\n        centros.append((x0 + x1) / 2)\n    else:\n        centros.append(centros[-1] if centros else W / 2)\n\n# 2. Suavizar el movimiento (media de un segundo) para que la cámara no tiemble\nk = max(1, int(fps))\nsuave = np.convolve(np.pad(centros, k, mode=\"edge\"), np.ones(2 * k + 1) / (2 * k + 1), mode=\"same\")[k:-k]\n\n# 3. Recortar y guardar, y después devolverle el sonido\ntmp = salida + \".sin-audio.mp4\"\nout = cv2.VideoWriter(tmp, cv2.VideoWriter_fourcc(*\"mp4v\"), fps, (ancho, H))\nfor f, c in zip(fotos, suave):\n    x = int(np.clip(c - ancho / 2, 0, W - ancho))\n    out.write(f[:, x:x + ancho])\nout.release()\nsubprocess.run([\"ffmpeg\", \"-y\", \"-v\", \"error\", \"-i\", tmp, \"-i\", entrada, \"-map\", \"0:v\", \"-map\", \"1:a?\",\n                \"-vf\", \"scale=1080:1920\", \"-c:v\", \"libx264\", \"-crf\", \"20\", \"-c:a\", \"aac\", salida], check=True)"
    }
   },
   {
    "truco": "Si en el plano hay dos personajes muy separados, no caben los dos en vertical. Ahí no hay script que valga: o se rehace el plano con los personajes más juntos, o se monta un corte de uno a otro."
   },
   {
    "h": "Y si no quieres programar"
   },
   {
    "p": "Para un recorte fijo, sin seguimiento, basta una línea de ffmpeg. Cambia el 436 por la posición en píxeles desde la izquierda donde quieres empezar a recortar:"
   },
   {
    "codigo": {
     "tit": "Recorte fijo",
     "texto": "ffmpeg -i entrada.mp4 -vf \"crop=ih*9/16:ih:436:0,scale=1080:1920\" -c:a copy salida.mp4"
    }
   },
   {
    "pregunta": "¿Queréis más scripts como este? Decidnos qué os da más guerra y lo contamos."
   }
  ],
  "pista": {
   "objeto": "Kiko, asomado al borde del encuadre",
   "texto": "Estaba fuera del recorte, escuchando. Dice que desde la estantería se oye todo."
  },
  "herramientas": [
   "ffmpeg",
   "opencv"
  ]
 },
 {
  "id": "hate-en-redes",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "como",
  "titulo": "Nuestros dos únicos comentarios son de odio (y cómo los contestamos)",
  "autoria": "Nimbo",
  "entradilla": "Una serie nueva sueña con su primer comentario. Los nuestros fueron para insultarnos. Los contestamos, pero sin devolver el golpe. Así lo hacemos.",
  "cuerpo": [
   {
    "p": "Tenemos dos comentarios. Los dos son de odio."
   },
   {
    "p": "Duele más de lo que parece. No por lo que dicen, sino porque son los únicos. Cuando nadie más habla, el que insulta parece que habla por todos."
   },
   {
    "h": "Por qué pasa"
   },
   {
    "p": "Hacer una serie con inteligencia artificial tiene un precio: hay gente que la odia antes de verla. Le pasó a Fruit Love Island, una serie hecha con IA que llegó a millones de personas. Su creador contó que recibía tanto odio que pensó en dejarlo."
   },
   {
    "h": "Lo que hacemos (y lo que no)"
   },
   {
    "p": "No borramos por enfado. Un comentario, aunque sea malo, demuestra que el vídeo ha movido algo."
   },
   {
    "p": "Si dentro del insulto hay una crítica de verdad, la escuchamos. Si alguien dice que a un personaje le sale una mano de más, tiene razón, y lo arreglamos."
   },
   {
    "p": "Y contestamos. A los dos. Pero sin devolver el golpe: con educación, sin insultos y sin ponernos a la defensiva. Quien lee los comentarios no es solo quien insulta; es todo el que pasa por allí. Y ese ve cómo respondes."
   },
   {
    "h": "Cómo contestar al odio sin más odio"
   },
   {
    "pasos": [
     "Espera un rato antes de contestar. Lo que escribes en caliente se queda ahí para siempre.",
     "Da las gracias por pasarse. Desarma más que cualquier respuesta ingeniosa.",
     "Si hay una crítica dentro del insulto, quédate con ella y contesta a eso, no al insulto.",
     "Una sola respuesta, corta. Si vuelve a la carga, ya no sigas: la conversación ya la ha visto todo el mundo.",
     "Nunca contestes a la persona: contesta al comentario. Ni su foto, ni su perfil, ni su vida."
    ]
   },
   {
    "p": "Si cruza la línea (amenazas, insultos personales, racismo), se bloquea y se denuncia. Sin pensarlo."
   },
   {
    "p": "Y si nos apetece, contesta un personaje. Encarna lo tiene clarísimo:"
   },
   {
    "cita": "No voy a responder a si creo que ustedes son tontos."
   },
   {
    "p": "Detrás de Limbo hay una persona que escribe cada guion, repite cada plano y cuenta cada vista. La IA es la herramienta. Las ganas son nuestras."
   },
   {
    "pregunta": "¿Cómo lo lleváis vosotros cuando os escriben algo feo?"
   }
  ],
  "herramientas": [
   "metricool"
  ]
 },
 {
  "id": "mujeres-de-limbo",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "sale",
  "titulo": "Las mujeres de Limbo",
  "autoria": "Nimbo y Claude",
  "portada": "../img/diario/portada-mujeres.webp",
  "entradilla": "Una contesta como Rajoy, otra se cree Carmen Lomana y otra no deja títere con cabeza. Estas son las mujeres de la oficina y de dónde salen.",
  "cuerpo": [
   {
    "p": "En Suministros Limbo mandan ellas. Aunque ninguna lo diga en voz alta. Aquí tenéis a cada una: de dónde sale, cómo era en las primeras pruebas y cómo es ahora."
   },
   {
    "ficha": {
     "img": "../img/plantilla/encarna.webp",
     "nombre": "Encarna",
     "inspira": "La manera de hablar de Mariano Rajoy",
     "frase": "Yo no digo lo que pienso. Porque si digo lo que pienso... pienso que lo he dicho. Y no lo digo.",
     "texto": [
      "Nunca responde a lo que le preguntan y tiene el bolso en el regazo desde las nueve. Se va a las dos en punto. El problema es que aquí nunca dan las dos.",
      "Firma cualquier papel que le pongan delante sin leerlo. Dice que es costumbre. Y no se separa del bolso: dentro lleva una llave que no abre ninguna puerta de la oficina."
     ],
     "antes": [
      {
       "img": "../img/diario/encarna-antes.webp",
       "pie": "Primera prueba"
      }
     ]
    }
   },
   {
    "ficha": {
     "img": "../img/plantilla/noelia.webp",
     "nombre": "Noelia",
     "inspira": "Metrika y Carmen Lomana",
     "frase": "¿Cómo voy a bajar yo la basura?",
     "texto": [
      "Muñeca de porcelana por fuera, alta sociedad por dentro. Llama «la boutique» a la ferretería. De la primera Noelia solo queda una cosa, y no es el peinado.",
      "Le importa muchísimo cómo la ven. Más de lo normal. Como si supiera algo de sí misma que no quiere que veáis."
     ],
     "antes": [
      {
       "img": "../img/diario/noelia-antes-1.webp",
       "pie": "Prueba uno: la dulce"
      },
      {
       "img": "../img/diario/noelia-antes-2.webp",
       "pie": "Prueba dos: la gótica"
      }
     ]
    }
   },
   {
    "ficha": {
     "img": "../img/plantilla/yolanda.webp",
     "nombre": "Yolanda",
     "inspira": "Yolanda Ramos",
     "frase": "Inmaculado estás tú desde que naciste.",
     "texto": [
      "No necesita levantar la voz: le basta una frase, dicha sin mirarte. El que se cruza con ella sale retratado. Jonay presume de que tiene una lista. Ella le pregunta si es la de la compra.",
      "Nunca pide ayuda. Si alguien se acerca a echarle una mano con una caja, se la aparta: «Quita, que yo puedo sola». Tampoco se sienta nunca. Ni para comer.",
      "Antes de la oficina conducía un camión. Era la única mujer de la empresa y llegaba siempre a tiempo. Siempre. Cuando le preguntas cómo lo hacía, cambia de tema."
     ]
    }
   },
   {
    "ficha": {
     "img": "../img/plantilla/inma.webp",
     "nombre": "Inma",
     "frase": "Yo he llegado sola. Bueno. Casi sola.",
     "texto": "Vino del campo, estudió a base de esfuerzo y lleva una caña de azúcar en la solapa para que nadie lo olvide. Empezó con sombrero; se lo quitamos y el broche dice más de ella que cualquier frase. Siempre dice que se va a ir. Nunca se va.",
     "antes": [
      {
       "img": "../img/diario/inma-antes-1.webp",
       "pie": "Prueba uno, con sombrero"
      },
      {
       "img": "../img/diario/inma-antes-2.webp",
       "pie": "Prueba dos"
      }
     ]
    }
   },
   {
    "ficha": {
     "img": "../img/plantilla/remedios.webp",
     "nombre": "Remedios",
     "frase": "¿Estáis hablando de mí?",
     "texto": [
      "La más guapa de la oficina y la más amargada. Le tiembla un ojo cuando algo se le escapa. Y desde que llegó el nuevo del almacén, se arregla un poco más. Dice que es casualidad.",
      "Tiene un cajón que no abre nunca delante de nadie. «Yo ya lo dije», repite. Nadie recuerda haberla oído decirlo."
     ],
     "antes": [
      {
       "img": "../img/diario/remedios-antes.webp",
       "pie": "Primera prueba"
      }
     ]
    }
   },
   {
    "ficha": {
     "img": "../img/plantilla/herminia.webp",
     "nombre": "Doña Herminia",
     "frase": "De aquí me voy con los pies por delante.",
     "texto": [
      "Fundó la empresa. Nadie recuerda cuándo, ni siquiera su hijo, que es el jefe. Empezó con un taller de costura, en unos años en los que no había para comer.",
      "Lleva una cinta métrica al cuello, un manojo de llaves antiguas en el cinturón y un libro de cuentas abrazado al pecho que no suelta nunca. Dice que ahí está apuntado lo que cada uno le debe. Nadie ha conseguido leer una sola línea.",
      "Con la plantilla es de hierro: «En mis tiempos primero trabajabas un año». Con su nieto, de mantequilla: «Dejad al niño, que trabaja demasiado». Cayetano no ha trabajado demasiado en su vida.",
      "¿Cuántos años tiene? Nadie se atreve a preguntárselo. Y por cómo da dos golpecitos en el libro cuando dice que de aquí se irá con los pies por delante, mejor no saber qué tiene apuntado."
     ]
    }
   },
   {
    "pregunta": "¿Con cuál os quedáis? ¿Y a quién os recuerda de vuestro trabajo?"
   }
  ],
  "pista": {
   "objeto": "Una página de la libreta de Doña Herminia",
   "texto": "Casi todo está tachado. Solo se lee una palabra, subrayada dos veces: «Pendiente.»"
  }
 },
 {
  "id": "wilson",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "sale",
  "titulo": "Wilson, el hombre que no sabe decir que no",
  "autoria": "Nimbo y Claude",
  "portada": "../img/diario/portada-wilson.webp",
  "entradilla": "Dice que sí a todo. Cada «sí» le alarga la nariz. Y nadie en la oficina se atreve a preguntarle por qué.",
  "cuerpo": [
   {
    "p": "Si en Limbo hay un personaje con película propia, es Wilson."
   },
   {
    "h": "Primer acto: el hombre perfecto"
   },
   {
    "p": "Es el conductor más educado del mundo. Se quita la gorra para saludar, nunca levanta la voz y a todo contesta lo mismo: «Sí, señor». Jamás ha dicho que no. El problema es que tampoco hace nada de lo que promete."
   },
   {
    "h": "Segundo acto: los detalles"
   },
   {
    "p": "Si le miras de golpe, se queda congelado, con la sonrisa fija, como un muñeco en un escaparate. Cuando anda, suena un «toc» seco. Con según qué luz, en sus manos se ven vetas. Y siempre lleva un termo plateado con una calavera. Dice que es café."
   },
   {
    "cita": "Sí, señor. Café muy rico, señor."
   },
   {
    "p": "Y la nariz, un poco más larga. Todos lo ven. Nadie lo comenta."
   },
   {
    "h": "Tercer acto: lo que espera"
   },
   {
    "p": "Wilson siempre está esperando a que arreglen la furgoneta. Espera un reparto desde una Nochebuena que no recuerda. Más no os podemos contar."
   },
   {
    "p": "Su historia nace del Pinocho original de Carlo Collodi, el libro de 1883. Como aquel muñeco, Wilson quiere algo que no se atreve a decir. Y para conseguirlo tendrá que hacer lo único que no ha hecho nunca: decir que no."
   },
   {
    "pregunta": "¿Qué creéis que hay en el termo?"
   }
  ],
  "pista": {
   "objeto": "Una viruta de madera en su silla",
   "texto": "Es de pino. La silla de Wilson es de plástico."
  }
 },
 {
  "id": "subidones-bajones-y-algun-baneo",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "nimbo",
  "titulo": "Subidones, bajones y algún baneo",
  "autoria": "Nimbo",
  "entradilla": "601 personas vieron mi primer avance. Después, TikTok me retiró un vídeo y nadie compartía nada. Así son los primeros días de una serie que no conoce nadie.",
  "cuerpo": [
   {
    "p": "Nadie te avisa de esto. Subes un vídeo que te ha costado días y te quedas mirando el contador. 2 vistas. Refrescas. 2 vistas. Refrescas otra vez."
   },
   {
    "h": "El día que 601 personas vieron Limbo"
   },
   {
    "p": "El primer avance de misterio lo vieron 601 personas. Para una cuenta recién abierta, sin seguidores, aquello fue una fiesta. Lo celebré como si fuera un millón. Pensé: ya está, esto arranca."
   },
   {
    "h": "Y entonces, nada"
   },
   {
    "p": "Instagram enseña cada vídeo a unas cien personas y, si nadie lo comparte, ahí se acaba. Nadie lo compartía. Cero veces. En ningún vídeo."
   },
   {
    "p": "En TikTok, la mitad de los vídeos no pasaban de 14 vistas. Algunos se quedaban en 2. Hay noches en las que te preguntas si todo esto tiene sentido."
   },
   {
    "h": "El baneo"
   },
   {
    "p": "El vídeo de Inma y la lotería era de los que más me gustaban. TikTok lo retiró: sus normas no permiten nada que suene a juegos de azar, aunque sea un décimo de Navidad de broma. Recurrí. Me dijeron que no."
   },
   {
    "p": "Desde ese día, en Limbo no hay lotería, ni apuestas, ni nada que se le parezca."
   },
   {
    "h": "El subidón que no esperaba"
   },
   {
    "p": "Cuando la serie cambió a misterio, pasó algo. El episodio 1 solo lo pasaba de largo el 35 % y la gente se quedaba casi 13 segundos de media. El mejor dato que hemos tenido nunca. No es mucho. Pero fue la primera vez que sentí que alguien se quedaba."
   },
   {
    "cita": "Los números de las primeras semanas no dicen si tu serie vale la pena. Solo dicen por dónde no es."
   },
   {
    "p": "Y nosotros seguimos buscando por dónde sí."
   },
   {
    "pregunta": "Si algún vídeo nuestro os ha gustado, mandádselo a alguien. Para una serie pequeña, eso lo cambia todo."
   }
  ],
  "herramientas": [
   "metricool"
  ]
 },
 {
  "id": "villancico-de-encarna",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "toma",
  "titulo": "El villancico de Encarna (que nunca vio la luz)",
  "autoria": "Nimbo y Claude",
  "portada": "../img/diario/portada-encarna.webp",
  "entradilla": "Queríamos a Encarna cantando un villancico a gritos en mitad de la calle. La IA tenía otros planes.",
  "cuerpo": [
   {
    "p": "La idea era buenísima. Hay un vídeo viral de una señora a la que paran por la calle con micrófonos de la tele y se arranca a cantar un villancico a gritos, enfadadísima. Queríamos a Encarna haciendo lo mismo: gritar el villancico entero y, de golpe, con toda la calma del mundo, mirar el reloj y soltar: «Son las dos»."
   },
   {
    "h": "Lo que pedimos"
   },
   {
    "p": "Encarna en la calle, rodeada de micrófonos, con su rebeca beige, sus perlas, su reloj dorado y el bolso bien agarrado. Gritos durante casi veinte segundos y un segundo de paz."
   },
   {
    "h": "Lo que salió"
   },
   {
    "p": "Un clip de 6 segundos en lugar de 10, cortado a mitad del grito. Y la voz era horrible: ni villancico, ni grito, ni Encarna."
   },
   {
    "p": "Pensamos en usar el sonido del vídeo original y que Encarna moviera la boca encima. Pero esa voz no es nuestra: es la de una señora de verdad que no nos ha dado permiso. Así que paramos."
   },
   {
    "p": "El villancico de Encarna se quedó en el cajón. De momento."
   },
   {
    "pregunta": "¿Qué villancico le haríais cantar a Encarna?"
   }
  ],
  "pista": {
   "objeto": "Una partitura con una nota a lápiz",
   "texto": "«Ensayo general: el martes.» Nadie en la oficina recuerda ningún martes."
  },
  "herramientas": [
   "higgsfield"
  ]
 },
 {
  "id": "lunes-25-original",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "antes",
  "titulo": "Lunes 25: el primer capítulo que hicimos",
  "autoria": "Nimbo y Claude",
  "portada": "../img/diario/portada-lunes25.webp",
  "entradilla": "Antes del misterio hubo una comedia. Aquí está el primer capítulo de Limbo, tal cual lo montamos, con sus 24 versiones a cuestas.",
  "cuerpo": [
   {
    "video": {
     "src": "../video/lunes25-original.mp4",
     "poster": "../img/diario/lunes25-poster.webp",
     "pie": "«Lunes 25», el capítulo original. Un minuto y 38 segundos."
    }
   },
   {
    "p": "Este fue el primer capítulo de Limbo. Lo montamos en noviembre: decenas de planos generados uno a uno y 24 versiones de montaje hasta que nos gustó."
   },
   {
    "p": "Era una comedia de oficina: Manolo y su café, Encarna mirando el reloj, Kiko escuchando detrás de las estanterías, Dylan con la transpaleta, Cayetano aparcando donde le da la gana. Pero las pistas ya estaban ahí: la nube que solo llueve sobre el edificio, el calendario que siempre marca 25, el reloj."
   },
   {
    "p": "Cuando lo subimos a redes por partes, vimos que la gente no se quedaba por los chistes, sino por el misterio. Por eso la serie cambió. Y por eso este capítulo ya no es el episodio 1: ahora es la precuela."
   },
   {
    "p": "Miradlo con calma. Hay cosas que todavía no hemos explicado."
   },
   {
    "pregunta": "¿Qué detalle raro habéis visto? Contádnoslo en los comentarios de redes."
   }
  ],
  "pista": {
   "objeto": "El reloj de la entrada",
   "texto": "Marca las 13:59. Lleva así desde que alguien recuerda. Apúntate la hora: hay un cajón en el Archivo que la está esperando."
  },
  "herramientas": [
   "higgsfield",
   "ffmpeg"
  ]
 },
 {
  "id": "asi-eran-antes",
  "publicada": true,
  "gratis": true,
  "fecha": "2026-12-10",
  "seccion": "antes",
  "titulo": "Así eran antes",
  "autoria": "Nimbo y Claude",
  "portada": "../img/diario/portada-asi-eran-antes.webp",
  "herramientas": [
   "higgsfield",
   "metricool"
  ],
  "entradilla": "Las primeras versiones de Don Evaristo y Cayetano, y por qué estamos rehaciendo los primeros capítulos.",
  "cuerpo": [
   {
    "p": "Ningún personaje de Limbo salió bien a la primera. Cada uno lo describimos con palabras, la inteligencia artificial nos devuelve una imagen y casi nunca es la que teníamos en la cabeza. Repetimos, cambiamos una cosa, volvemos a repetir. Estas son algunas de las que se quedaron por el camino."
   },
   {
    "h": "Don Evaristo"
   },
   {
    "par": {
     "antes": [
      {
       "img": "../img/diario/evaristo-antes.webp",
       "pie": "La primera prueba"
      }
     ],
     "ahora": {
      "img": "../img/plantilla/evaristo.webp",
      "pie": "El de ahora"
     }
    }
   },
   {
    "p": "Le hemos quitado unos cuantos años de encima. Dentro de la oficina nadie lo ha comentado. Ahí nadie comenta nada."
   },
   {
    "h": "Cayetano y su peluquín"
   },
   {
    "par": {
     "antes": [
      {
       "img": "../img/diario/cayetano-antes.webp",
       "pie": "Antes del peluquín"
      }
     ],
     "ahora": {
      "img": "../img/plantilla/cayetano.webp",
      "pie": "Con Pelucifer"
     }
    }
   },
   {
    "p": "Cayetano llegó sin peluquín. Cuando decidimos que el tupé tendría cara y opiniones propias, empezó lo difícil: la IA se empeñaba en dibujar una cabeza aparte en vez de un pelo con ojos. Hicimos pruebas de expresión hasta dar con él. Todas salían igual de sospechosas."
   },
   {
    "p": "Las mujeres de la oficina tienen su propia entrada, con sus antes y después: «Las mujeres de Limbo»."
   },
   {
    "h": "Y por qué rehacemos los primeros capítulos"
   },
   {
    "p": "Limbo nació como una comedia de oficina. Montamos el primer capítulo, «Lunes 25», y empezamos a subir trozos a redes. Los números fueron claros:"
   },
   {
    "datos": [
     [
      "Avance de misterio",
      "601 vistas",
      "el más visto y el que menos gente saltó"
     ],
     [
      "Inma y la lotería (chiste)",
      "127 vistas",
      "el 70 % se fue antes de 3 segundos"
     ]
    ],
    "fuente": "Instagram, del 20 al 27 de noviembre, con la cuenta recién abierta."
   },
   {
    "p": "Lo que enganchaba no eran los chistes, era la pregunta: ¿qué pasa en esta oficina? Así que la serie cambia. Ahora el misterio manda y el humor es el respiro. Estamos reescribiendo los primeros capítulos desde cero. El «Lunes 25» original no se tira: se queda como contenido extra."
   },
   {
    "p": "Llamadlo crónica de un fracaso, si queréis. Nosotros lo llamamos el primer lunes."
   },
   {
    "pregunta": "¿Qué versión de Don Evaristo os quedabais? Contádnoslo en los comentarios de redes."
   }
  ],
  "pista": {
   "objeto": "Una foto del instituto, escondida en el cajón de Don Evaristo",
   "texto": "Hay una cara tachada con rotulador. Don Evaristo dice que no se acuerda de quién era."
  }
 },
 {
  "id": "toma-encarime",
  "publicada": true,
  "gratis": true,
  "fecha": "2026-12-10",
  "seccion": "toma",
  "titulo": "Encarna se olvida de su nombre",
  "autoria": "Nimbo y Claude",
  "portada": "../img/diario/toma-encarime.webp",
  "portadaPos": "center 42%",
  "entradilla": "Se presenta como «Encarime». Y, ya puestos, no mueve los labios. Qué le pedimos, qué salió y qué cambiamos desde entonces.",
  "herramientas": [
   "higgsfield"
  ],
  "cuerpo": [
   {
    "video": {
     "src": "../video/toma-encarime.mp4",
     "poster": "../img/diario/toma-encarime.webp",
     "pie": "La toma, tal cual salió."
    }
   },
   {
    "p": "Encarna tenía que presentarse. Una frase, su nombre y poco más. La inteligencia artificial decidió que se llamaba «Encarime» y, ya puestos, que no hacía falta mover los labios para decirlo."
   },
   {
    "p": "No es mala suerte. Uno de los grandes retos para la IA son los nombres en español: a Inma la llamaba «Ineta». Y cuanto más corto el nombre, peor."
   },
   {
    "h": "Lo que cambiamos"
   },
   {
    "p": "Desde esta toma, en los guiones nadie dice su propio nombre si no hace falta. Os habréis fijado: en Suministros Limbo casi nadie se presenta. Ahora ya sabéis por qué."
   },
   {
    "p": "La repetimos, claro. La buena salió en redes. Esta se queda aquí."
   },
   {
    "pregunta": "¿Cuál es el nombre más raro que os han puesto en el trabajo? Contádnoslo en los comentarios de redes."
   }
  ],
  "pista": {
   "objeto": "La placa de la mesa de Encarna",
   "texto": "Pone «Encarna». Debajo, a boli y con otra letra: «Encarime». Nadie admite haberlo escrito."
  }
 },
 {
  "id": "aprendiendo-a-animar",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "nimbo",
  "titulo": "Aprendiendo a animar",
  "autoria": "Nimbo",
  "portada": "../img/diario/portada-karim.webp",
  "entradilla": "Quisimos animar a Karim gratis. Salió una botella, dos errores y un muñeco de videojuego de hace quince años.",
  "cuerpo": [
   {
    "p": "Cada vídeo con IA cuesta dinero. Así que pensé: ¿y si aprendo a animar gratis? Esto fue lo que pasó."
   },
   {
    "h": "Intento 1: Karim es una botella"
   },
   {
    "p": "Construimos su cuerpo solo con código. El esqueleto, perfecto: más de 700 huesos. El cuerpo tenía forma de botella."
   },
   {
    "h": "Intento 2: Karim pesa demasiado"
   },
   {
    "p": "Convertimos una imagen suya en 3D con una herramienta gratis. Medio millón de caras. La web que le pone el esqueleto nos devolvió «error desconocido». Dos veces. Lo adelgazamos hasta 35.000 caras y entonces sí."
   },
   {
    "h": "Intento 3: Karim se mueve"
   },
   {
    "p": "Le pusimos animaciones (quieto, hablando, cortado) y le cruzamos los brazos a mano. Karim se movía. ¡Y gratis!"
   },
   {
    "h": "Y entonces le dimos al play"
   },
   {
    "p": "No parecía Pixar. Parecía un videojuego de hace quince años."
   },
   {
    "cita": "Blender es gratis, pero no hace nada solo. Lo que no pagas en dinero lo pagas en tiempo."
   },
   {
    "p": "De momento seguimos con la IA. El Karim en 3D se queda guardado, esperando su momento."
   },
   {
    "pregunta": "¿Sabéis animar en 3D? Os leemos en Atención al Cliente."
   }
  ],
  "herramientas": [
   "blender",
   "higgsfield"
  ]
 },
 {
  "id": "teorias",
  "publicada": false,
  "seccion": "teorias",
  "titulo": "Vuestras teorías",
  "entradilla": "Las mejores teorías que dejáis en los comentarios. No vamos a confirmar ninguna. Ni a desmentirla."
 },
 {
  "id": "lo-decidis-vosotros",
  "publicada": false,
  "seccion": "votad",
  "titulo": "Lo decidís vosotros",
  "entradilla": "Una votación que cambia algo de verdad en la serie."
 }
];
