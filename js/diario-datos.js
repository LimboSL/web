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
       {ficha: {img, nombre, inspira, frase, texto}}  (tarjeta de personaje)
     fijada: true = sale siempre la primera, anclada arriba.
     El orden del blog es el de esta lista (la fijada siempre arriba).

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
    observaciones: "Requisada por Encarna. Letra desconocida. Huele a perfume caro. Que conste que no es mía. Y si fuera mía, que no lo es, tampoco lo diría. Encarna."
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
  "portada": "../img/oficina.webp"
 },
 {
  "id": "conoceme",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "nimbo",
  "titulo": "Conóceme: debajo de la nube gris",
  "autoria": "Nimbo",
  "portada": "../img/direccion.webp",
  "entradilla": "Hago una serie sobre una oficina de la que nadie se atreve a salir. Yo hay días que no puedo salir de casa. Esto es lo que no cuento en los vídeos.",
  "cuerpo": [
   {
    "p": "Firmo como Nimbo. No es mi nombre: es la nube gris que llueve siempre sobre El Páramo. La elegí porque durante mucho tiempo he vivido debajo de una."
   },
   {
    "h": "Lo que no se ve en los vídeos"
   },
   {
    "p": "Tengo depresión. También agorafobia: hay días en los que salir a la calle es una montaña, y otros en los que no llego ni a la puerta. Y convivo con dolor crónico por una lesión cervical. Ese dolor no se apaga cuando apagas el ordenador. Se queda en el cuello, en la cabeza y en el humor."
   },
   {
    "p": "No lo cuento para dar pena. Lo cuento porque cuando estás ahí dentro crees que eres la única. Y no lo eres."
   },
   {
    "h": "Una oficina de la que nadie sale"
   },
   {
    "p": "Un día me di cuenta de que había escrito mi propia vida. En Limbo S.L. siempre es lunes. Los días se repiten, el sol de fuera nunca entra y nadie se atreve a cruzar la puerta. Pero siempre hay alguien que empieza a sospechar que hay algo más allá."
   },
   {
    "cita": "Yo quiero ser ese alguien."
   },
   {
    "h": "Lo que me ha dado crear"
   },
   {
    "p": "Una razón para levantarme. Cuando no puedo salir, la oficina viene a mí: más de treinta personajes esperándome en el ordenador, que no me piden que esté bien para trabajar con ellos."
   },
   {
    "p": "Rutina, que es lo primero que te quita la depresión. Algo que terminar. Y orgullo, una palabra que hacía mucho que no usaba conmigo."
   },
   {
    "p": "Con el dolor he aprendido a trabajar a ratos, con pausas, sin castigarme por lo que no me da tiempo a hacer. La serie va a mi ritmo. Eso también es cuidarme."
   },
   {
    "h": "Yo también me caigo"
   },
   {
    "p": "Esto no es una historia de superación con final feliz. A mitad de la serie tuve una caída fuerte. Hubo días en los que no abrí ni un archivo. Hubo noches en las que llamé al 024. Llamé, y al día siguiente seguía aquí."
   },
   {
    "p": "Compaginarlo con el trabajo cuesta. Y no todo el mundo a mi alrededor entiende por qué le dedico tantas horas a una serie que todavía no ve casi nadie. Pero caerse forma parte. Lo importante es que, cuando volví, la oficina seguía ahí, esperándome. Siempre es lunes, ¿recordáis?"
   },
   {
    "h": "Gracias"
   },
   {
    "p": "A mi marido, que es un negado de las redes y no ha subido un vídeo en su vida, pero no ha dejado de apoyarme ni un solo día."
   },
   {
    "p": "Y a ti, que estás leyendo esto. Cada vista y cada comentario, incluso los malos, es una persona al otro lado. Para alguien que hay días que no puede salir de casa, eso es muchísimo."
   },
   {
    "h": "Si tú también estás debajo de una nube"
   },
   {
    "p": "Pide ayuda. No hace falta estar al límite para llamar. En España, el 024 atiende gratis, las 24 horas, todos los días. Si vives en otro país, busca la línea de ayuda del tuyo o llama a emergencias. Y habla con tu médico: la depresión y la agorafobia se tratan."
   },
   {
    "pregunta": "¿Qué os ayuda a vosotros a levantaros los días malos?"
   }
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
     "texto": "Nunca responde a lo que le preguntan y tiene el bolso en el regazo desde las nueve. Se va a las dos en punto. El problema es que aquí nunca dan las dos.",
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
     "texto": "Muñeca de porcelana por fuera, alta sociedad por dentro. Llama «la boutique» a la ferretería. De la primera Noelia solo queda una cosa, y no es el peinado.",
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
      "Nunca pide ayuda. Si alguien se acerca a echarle una mano con una caja, se la aparta: «Quita, que yo puedo sola». Puede. Pero hay que preguntarse por qué nadie la ha visto nunca dejarse ayudar.",
      "Dicen que la broma más cruel que se ha gastado en esta oficina salió de ella. Yolanda jura que no fue idea suya: que alguien se la susurró. Y que en esta oficina no sabe quién susurra."
     ]
    }
   },
   {
    "ficha": {
     "img": "../img/plantilla/inma.webp",
     "nombre": "Inma",
     "frase": "El día que me toque, ni preaviso.",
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
     "texto": "La más guapa de la oficina y la más amargada. Le tiembla un ojo cuando algo se le escapa. Y desde que llegó el nuevo del almacén, se arregla un poco más. Dice que es casualidad.",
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
      "Fundó la empresa. Nadie recuerda cuándo, ni siquiera su hijo, que es el jefe. Ella tampoco lo cuenta.",
      "Lleva una cinta métrica al cuello, un manojo de llaves antiguas en el cinturón (nadie sabe qué abren) y una libreta abrazada al pecho que no suelta nunca. Lo apunta todo. Nadie ha conseguido leer una sola línea.",
      "Con la plantilla es de hierro: «En mis tiempos primero trabajabas un año». Con su nieto, de mantequilla: «Dejad al niño, que trabaja demasiado». Cayetano no ha trabajado demasiado en su vida.",
      "¿Cuántos años tiene? Nadie se atreve a preguntárselo. Y por cómo da dos golpecitos en la libreta cuando dice que de aquí se irá con los pies por delante, mejor no saber qué tiene apuntado."
     ]
    }
   },
   {
    "pregunta": "¿Con cuál os quedáis? ¿Y a quién os recuerda de vuestro trabajo?"
   }
  ]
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
  ]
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
  ]
 },
 {
  "id": "hate-en-redes",
  "publicada": true,
  "fecha": "2026-12-10",
  "seccion": "nimbo",
  "titulo": "Nuestros dos únicos comentarios son de odio",
  "autoria": "Nimbo",
  "entradilla": "Una serie nueva sueña con su primer comentario. Los nuestros fueron para insultarnos. Esto es lo que hemos decidido hacer con ellos.",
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
    "p": "Si es solo un insulto, no se contesta. El odio vive de la respuesta."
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
  ]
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
  ]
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
