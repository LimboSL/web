/* ============================================================
   DATOS DE LA WEB DE LIMBO S.L.
   Este es el único archivo que hay que tocar para añadir
   capítulos, vídeos de presentación, fotos o productos.
   ============================================================ */

const CONFIG = {
  correo: "info@limbosl.com",
  // Los formularios se envían a este correo con FormSubmit (gratis, sin cuenta).
  // El primer envío manda un email de activación a info@limbosl.com que hay que confirmar una vez.
  formulario: "https://formsubmit.co/ajax/info@limbosl.com",
  // Boletín Interno: dirección del formulario de Brevo (Contactos > Formularios > Compartir > HTML, el "action" del form).
  // Vacío = las altas llegan por email a info@limbosl.com y hay que pasarlas a Brevo a mano.
  boletin: "",
  tiktok: "https://www.tiktok.com/@limbosl",
  instagram: "https://www.instagram.com/limbo.sl/",
  youtube: "https://www.youtube.com/@Limbo_SL",
  // Imagen de Kiko asomándose (PNG con fondo transparente, cabeza y una mano, mirando hacia el centro).
  // Vacío = sale el dibujo provisional.
  kikoImg: "img/kiko-espia.webp"
};

/* CAPÍTULOS
   Cuando un capítulo esté en YouTube, pon su código en "youtube".
   Ejemplo: para https://www.youtube.com/watch?v=AbC123xyz el código es "AbC123xyz". */
const EPISODIOS = [
  { n: 1, titulo: "Lunes 25", duracion: "41 s", youtube: "NoafTBIUPPM", resumen: "Un pitido. Un lunes 25. Y Anselmo empieza a sospechar que algo no va bien." },
  { n: 2, titulo: "El perro final", duracion: "Próximamente", youtube: "", resumen: "La puerta estaba cerrada con llave. Y aun así, el perro está dentro. Y solo mira a Eladio." },
  { n: 3, titulo: "El viaje a Villacándida", duracion: "Próximamente", youtube: "", resumen: "Hay que llevar un pedido a la sucursal. Nadie ha hecho nunca ese camino a pie. Jonay va solo." },
  { n: 4, titulo: "El sándwich maldito", duracion: "Próximamente", youtube: "", resumen: "En la nevera de Villacándida solo hay un sándwich. Nadie lo toca desde hace años. Por algo será." },
  { n: 5, titulo: "La llamada de la suerte", duracion: "Próximamente", youtube: "", resumen: "Suena el teléfono de Administración. Dicen que llaman de arriba." },
  { n: 6, titulo: "El cliente un millón", duracion: "Próximamente", youtube: "", resumen: "Suena la campanilla de la puerta. No había sonado nunca." },
  { n: 7, titulo: "Los peces también saben volar", duracion: "Próximamente", youtube: "", resumen: "En Villacándida se corta la música por primera vez. Y alguien tiene que decidir solo." },
  { n: 8, titulo: "Nací un miércoles", duracion: "Próximamente", youtube: "", resumen: "Una nota en una taquilla. Una letra que no es de quien la firma. Y alguien que lo está mirando todo." },
  { n: 9, titulo: "La cookie maliciosa", duracion: "Próximamente", youtube: "", resumen: "Alguien ha pulsado «Aceptar todas». Ahora cada pantalla de la oficina sabe algo de alguien." },
  { n: 10, titulo: "El día N", duracion: "Próximamente", youtube: "", resumen: "Se va la luz. Anselmo graba con el móvil. Y en el pasillo hay una puerta que no estaba en el plano." },
  { n: 11, titulo: "Mi primer día de trabajo", duracion: "Próximamente", youtube: "", resumen: "Hay alguien nuevo en la oficina. Todos saben su nombre menos él." }
];

/* PLANTILLA
   foto: ruta de la imagen (img/plantilla/nombre.jpg) o enlace. Vacío = sale la silueta con iniciales.
   video: código de YouTube del vídeo de presentación. "grabado": true si ya está hecho pero aún no subido. */
const PLANTILLA = [
  // Sede central · El Páramo
  { nombre: "Doña Herminia", edad: 81, puesto: "Fundadora", sede: "paramo", antiguedad: "Desde que se fundó. Y no se jubila.", frase: "De aquí me voy con los pies por delante.", perfil: "La abuela que lo montó todo y no piensa jubilarse. Lleva contando tornillos desde 1987.", senas: "Llavero enorme, metro al cuello y libro de cuentas", foto: "img/plantilla/herminia.webp", video: "", grabado: false },
  { nombre: "Don Evaristo", edad: 58, puesto: "Dirección", sede: "paramo", antiguedad: "Lunes 25", frase: "Aquí no se va nadie. Somos una familia.", perfil: "El jefe bueno. Firma todo sin leer, siempre para ayudar a un amigo.", senas: "Estilográfica en la mano y un folleto bajo el brazo", foto: "img/plantilla/evaristo.webp", video: "", grabado: false },
  { nombre: "Cayetano", edad: 24, puesto: "Dirección (hijo del dueño)", sede: "paramo", antiguedad: "Lunes 25, desde las 11", frase: "Perdona, que estoy hasta arriba.", perfil: "Llega a las once de una reunión, se va dos horas a comer y está siempre hasta arriba. Nadie sabe en qué trabaja.", senas: "Gafas de sol en la cabeza y llaves del BMW", foto: "img/plantilla/cayetano.webp", video: "y1ItohNfBhs", grabado: true },
  { nombre: "Pelucifer", edad: "—", puesto: "Dirección (vive en la cabeza de Cayetano)", sede: "paramo", antiguedad: "Lo que tenga Cayetano", frase: "No tengo un pelo de tonto.", perfil: "El peluquín con vida propia que se cree el verdadero jefe. Criptobro de «alto valor»: vende LimboCoin a sus compañeros y no soporta que una mujer se ría de él. Todos saben que está vivo y nadie lo comenta.", senas: "Un rizo grande delante y ojos de pillo", foto: "img/plantilla/pelucifer.webp", video: "", grabado: false },
  { nombre: "Chema", edad: 45, puesto: "Responsable de la sucursal", sede: "paramo", antiguedad: "Lunes 25", frase: "Dile que papá ya va.", perfil: "Macarra reconvertido en padre abnegado. Lleva días envolviendo el mismo regalo.", senas: "Pendientes, rapado y camiseta de grupo de rock", foto: "img/plantilla/chema.webp", video: "", grabado: false },
  { nombre: "Rafa", edad: 44, puesto: "Comercial", sede: "paramo", antiguedad: "Lunes 25", frase: "Tú puedes, jefe... yo no, pero tú sí.", perfil: "Coach de superación que no se aplica nada. Sonrisa de anuncio y ojos tristes.", senas: "Micrófono de diadema y gafas de espejo", foto: "img/plantilla/rafa.webp", video: "", grabado: false },
  { nombre: "Ramiro", edad: 52, puesto: "Director de ventas (jefe de Rafa y Encarna)", sede: "paramo", antiguedad: "Lunes 25", frase: "Hoy me como el mundo... El mundo me ha tirado.", perfil: "Entra en cada reunión como en el final de una telenovela. A los cinco minutos se derrumba con dignidad.", senas: "Sombrero vaquero y espuelas que se oyen antes que él", foto: "img/plantilla/ramiro.webp", video: "", grabado: false },
  { nombre: "Anselmo", edad: 64, puesto: "Administración", sede: "paramo", antiguedad: "Se jubila la semana que viene", frase: "El viernes me jubilo. Se lo he prometido a Rosa.", perfil: "El veterano que cada mes anuncia que se va.", senas: "Mira siempre hacia arriba, como si oyera algo", foto: "img/plantilla/anselmo.webp", video: "L_mlTEvCU0w", grabado: true },
  { nombre: "Inma", edad: 32, puesto: "Jefa de Administración", sede: "paramo", antiguedad: "Lunes 25", frase: "Mientras quede hipoteca, aquí sigo.", perfil: "Elegancia extrema de oficina y el orgullo de quien lo consiguió todo con su esfuerzo. Nunca da las gracias.", senas: "Pin de caña de azúcar en la solapa", foto: "img/plantilla/inma.webp", video: "bAipAzrt1pc", grabado: true },
  { nombre: "Venancio", edad: 57, puesto: "Jefe de compras", sede: "paramo", antiguedad: "40 años en la casa", frase: "Dios te escucha. Yo no hace falta.", perfil: "Lleva tapones en los oídos y siempre lee el mismo libro. Un portazo le deja paralizado.", senas: "Cruz pequeña en la solapa", foto: "img/plantilla/venancio.webp", video: "oBHOxhbCQA0", grabado: true },
  { nombre: "Remedios", edad: 50, puesto: "Recursos Inhumanos", sede: "paramo", antiguedad: "Lunes 25", frase: "¿Estáis hablando de mí?", perfil: "Tiene un pero para todo y siempre ya lo dijo, aunque nunca dijo nada. Tiene un cajón que nadie abre.", senas: "Gafas que baja para mirar mal y un tic en el ojo", foto: "img/plantilla/remedios.webp", video: "", grabado: false },
  { nombre: "Encarna", edad: 60, puesto: "Responsable de ventas (media jornada)", sede: "paramo", antiguedad: "40 años vendiendo. Ni un minuto más", frase: "Yo a las dos me voy.", perfil: "Cobra un plus por no tratar mal. No se separa del bolso y firma cualquier papel sin mirarlo.", senas: "Reloj de pulsera enorme y bolso en el regazo", foto: "img/plantilla/encarna.webp", video: "wK78w3wGW6o", grabado: true },
  { nombre: "Manolo", edad: 48, puesto: "Almacén", sede: "paramo", antiguedad: "Lunes 25", frase: "Tengo uno nuevo. Ya verás.", perfil: "El alma de la oficina. Sabe cómo toma el café cada uno. Y nadie sabe cómo lo sabe.", senas: "Un café siempre en la mano", foto: "img/plantilla/manolo.webp", video: "GPn43QaoZO0", grabado: true },
  { nombre: "Eladio", edad: 55, puesto: "Dependiente", sede: "paramo", antiguedad: "Hoy es su primer día (otra vez)", frase: "Juraría que alguien me está esperando.", perfil: "Se presenta cada mañana como si fuera su primer día.", senas: "Mirada perdida y sonrisa amable", foto: "img/plantilla/eladio.webp", video: "GMKlt7n7Y9U", grabado: true },
  { nombre: "Josemi", edad: 42, puesto: "Dependiente", sede: "paramo", antiguedad: "Lunes 25", frase: "Apúntalo, ya me lo pagas el lunes.", perfil: "Fía a todo el mundo y apunta todas las deudas. Mira la puerta trasera cada cinco minutos.", senas: "Libreta de deudas y boli detrás de la oreja", foto: "img/plantilla/josemi.webp", video: "", grabado: false },
  { nombre: "Noelia", edad: 28, puesto: "Dependienta", sede: "paramo", antiguedad: "Lunes 25", frase: "Ay, qué pereza, por Dios.", perfil: "La muñeca pija que se cree de la alta sociedad. Llama «la boutique» a la ferretería y no sabe quién es ningún famoso.", senas: "Melena platino, perlas y uñas negras con corazones", foto: "img/plantilla/noelia.webp", video: "", grabado: false },
  { nombre: "Kiko", edad: 40, puesto: "Dependiente", sede: "paramo", antiguedad: "Lunes 25", frase: "Jefe, desde la estantería se oye todo.", perfil: "Se esconde tras las estanterías para enterarse de todo. Lo ve todo y nadie le cree.", senas: "Mochila infantil llena de monstruitos", foto: "img/plantilla/kiko.webp", video: "", grabado: false },
  { nombre: "Yolanda", edad: 35, puesto: "Dependienta", sede: "paramo", antiguedad: "Lunes 25", frase: "Quita, que yo puedo sola.", perfil: "La dura en un mundo de hombres. Levanta cajas enormes ella sola, aparta cualquier mano y nunca se sienta.", senas: "Brazos cruzados y barbilla alzada", foto: "img/plantilla/yolanda.webp", video: "", grabado: false },
  { nombre: "Jonay", edad: 21, puesto: "Dependiente", sede: "paramo", antiguedad: "Lunes 25", frase: "Hoy ligo. Me he echado el bote entero.", perfil: "Cada lunes anuncia que esta vez es la definitiva. Actitud de campeón en cualquier situación.", senas: "Pecho fuera y sonrisa de anuncio", foto: "img/plantilla/jonay.webp", video: "", grabado: false },
  { nombre: "Dylan", edad: 25, puesto: "Reparto", sede: "paramo", antiguedad: "Lunes 25", frase: "Tranqui, que lo controlo.", perfil: "Calmadísimo hasta que explota. Vive cada día como una tarde de domingo.", senas: "Llave de carretilla colgada del cuello", foto: "img/plantilla/dylan.webp", video: "", grabado: false },
  { nombre: "Dani", edad: 30, puesto: "Reparto", sede: "paramo", antiguedad: "Vuelve en cinco minutos", frase: "Vuelvo en cinco minutos, que voy en moto.", perfil: "El repartidor que siempre vuelve en cinco minutos. Sale por la puerta y vuelve a entrar igual.", senas: "Casco roto y cigarro apagado", foto: "img/plantilla/dani.webp", video: "", grabado: false },
  { nombre: "Wilson", edad: 52, puesto: "Reparto", sede: "paramo", antiguedad: "Esperando a que arreglen la furgoneta", frase: "Sí, señor. Ya vendrán a buscarme.", perfil: "El conductor educadísimo. Dice que sí a todo, pero nunca hace nada. Si le miras de repente, se queda quieto como un muñeco. Y cada día tiene la nariz un poquito más larga.", senas: "Gorra en la mano al saludar y un termo plateado (dice que es café)", foto: "img/plantilla/wilson.webp", video: "", grabado: false },
  { nombre: "Borja", edad: 23, puesto: "Reparto", sede: "paramo", antiguedad: "Lunes 25", frase: "Me he apuntado a astronomía. No lo vi venir.", perfil: "Cada mes empieza un curso nuevo y lo anuncia como su nueva vida.", senas: "Cara de perdido y mochila", foto: "img/plantilla/borja.webp", video: "", grabado: false },
  { nombre: "Marcelo", edad: 50, puesto: "Pintura", sede: "paramo", antiguedad: "Nadie lo sabe", frase: "Lo mío va a petar. Ya veréis.", perfil: "El amigo del jefe al que nadie sabe qué hace. Vive entre humo y disolventes. Nadie le ha visto pintar nunca.", senas: "Cejas chamuscadas y un mechero", foto: "img/plantilla/marcelo.webp", video: "", grabado: false },
  // Sucursal · Villacándida
  { nombre: "Rubén", edad: 46, puesto: "Responsable", sede: "villa", antiguedad: "Un lunes fluido", frase: "Si viene del campo, es sano.", perfil: "Hippy reconvertido en padre de familia. Plantea reuniones en círculo y no llega a ninguna decisión.", senas: "Sandalias con calcetines y collar de conchas", foto: "img/plantilla/ruben.webp", video: "", grabado: false },
  { nombre: "Karim", edad: 35, puesto: "Dependiente", sede: "villa", antiguedad: "Lunes 25", frase: "Este caso sigue abierto.", perfil: "Expolicía introvertido y preciso. Tacha nombres en su libreta. Hay uno que nunca tacha.", senas: "Libreta de policía y gafas amarillas", foto: "img/plantilla/karim.webp", video: "", grabado: false },
  { nombre: "Gianni", edad: 50, puesto: "Repartidor", sede: "villa", antiguedad: "Lunes 25 (y aperitivo)", frase: "Dopo lavoro, aperitivo!", perfil: "Italiano cincuentón que todo lo quiere celebrar. Siempre prepara dos copas.", senas: "Copa de espumoso permanente", foto: "img/plantilla/gianni.webp", video: "", grabado: false },
  // Teletrabajo · desde el más acá (por videollamada)
  { nombre: "Don Ignacio", edad: 55, puesto: "Asesor financiero", sede: "remoto", antiguedad: "Conectado desde el más acá", frase: "Aquí se cierra cuando lo diga Dios.", perfil: "Asesor financiero muy católico y dueño de una discoteca. Reza el rosario mientras cuadra las cuentas.", senas: "Rosario en la mano y luces de neón de fondo", foto: "img/plantilla/ignacio.webp", video: "", grabado: false },
  { nombre: "Ander", edad: 47, puesto: "Teletrabajo", sede: "remoto", antiguedad: "Conectado desde el más acá", frase: "Explícame el chiste.", perfil: "Vasco serio que no pilla las bromas. Mira a cámara sin parpadear mientras los demás se ríen.", senas: "Camisa planchada y reloj de acero", foto: "img/plantilla/ander.webp", video: "", grabado: false },
  { nombre: "Pablo", edad: 42, puesto: "Teletrabajo", sede: "remoto", antiguedad: "Conectado desde el más acá (desde el sofá)", frase: "Tranqui, tío, todo llega.", perfil: "Siempre flotando y siempre medio recostado. No tiene ninguna prisa.", senas: "Chanclas y camiseta vieja", foto: "img/plantilla/pablo.webp", video: "", grabado: false },
  { nombre: "Luis", edad: 36, puesto: "Teletrabajo", sede: "remoto", antiguedad: "Conectado desde el más acá, a la carrera", frase: "Llego tarde. Empezad sin mí.", perfil: "Estresado, siempre sudando y siempre corriendo a otra reunión. La cámara nunca deja de moverse.", senas: "Móvil en una mano y café en la otra", foto: "img/plantilla/luis.webp", video: "", grabado: false }
];

/* TIENDA
   Por ahora los artículos son de prueba: el botón "¡Lo quiero!" no cobra nada,
   solo te manda un email con quién lo quiere. Cuando tengas Shopify,
   pon el id del producto en "shopify" y aparecerá el botón de compra real. */
const PRODUCTOS = [
  { ref: "LIMBO-CAL-25", nombre: "Calendario perpetuo «Lunes 25»", precio: "14,90 €", img: "img/calendario.webp", texto: "Todas las hojas marcan lo mismo. Arranca una y mañana vuelve a ser lunes 25.", shopify: "" },
  { ref: "LIMBO-TAZA-ENC", nombre: "Taza de Encarna", precio: "14,90 €", img: "img/taza-encarna.webp", texto: "Son las ocho. Faltan seis horas. Encarna lo sabe, y ahora tú también.", shopify: "" },
  { ref: "LIMBO-TAZA-GIA", nombre: "Taza de Gianni", precio: "14,90 €", img: "img/taza-gianni.webp", texto: "Por la mañana es café. Después del trabajo, lo que surja.", shopify: "" },
  { ref: "LIMBO-LIB-JON", nombre: "Libreta «Mis conquistas» de Jonay", precio: "12,90 €", img: "img/libreta-jonay.webp", texto: "Tapa dura, título en dorado y todas las páginas en blanco. Como la lista de Jonay.", shopify: "" },
  { ref: "LIMBO-TEL-CHO", nombre: "Teléfono de Atención al Cliente", precio: "9,90 €", img: "img/telefono-chocolate.webp", texto: "De chocolate. Tranquilo: nunca suena. Y si te cansas de esperar, te lo comes.", shopify: "" },
  { ref: "LIMBO-CAM-LUN", nombre: "Camiseta «Hoy es lunes»", precio: "22,90 €", img: "img/camiseta-lunes.webp", texto: "Azul marino. Hoy es lunes. Y mañana, también.", shopify: "" },
  { ref: "LIMBO-CAM-GIA", nombre: "Camiseta «Dopo lavoro, aperitivo!»", precio: "22,90 €", img: "img/camiseta-dopo.webp", texto: "Blanco roto. La de Gianni, para cuando termina la jornada (o un poco antes).", shopify: "" },
  { ref: "LIMBO-JER-DOS", nombre: "Jersey «Son las dos»", precio: "39,90 €", img: "img/jersey-dos.webp", texto: "Mostaza. El reloj de Encarna marca la única hora que importa.", shopify: "" },
  { ref: "LIMBO-JER-LIM", nombre: "Jersey «Empleado del mes»", precio: "39,90 €", img: "img/jersey-limbo.webp", texto: "Verde pálido, como la luz de los fluorescentes. Con el logo y el halo, para que se sepa dónde trabajas.", shopify: "" },
  { ref: "LIMBO-PEG-01", nombre: "Pegatinas de la empresa", precio: "5,90 €", img: "img/pegatinas.webp", texto: "El logo, las dos nubes y las frases del equipo para el portátil o el móvil.", shopify: "" }
];

/* CATÁLOGO DE SUMINISTROS (artículos de broma, todavía sin foto) */
const SUMINISTROS = [
  { ref: "000-0", nombre: "Tornillo invisible", nota: "Incluye instrucciones de montaje (también invisibles)" },
  { ref: "100-V", nombre: "Caja vacía", nota: "Su pedido. Gracias por confiar en Suministros Limbo" },
  { ref: "INM-08", nombre: "Perfume «Inmaculada»", nota: "Notas de salida: ninguna" },
  { ref: "ASC-01", nombre: "Ascenso enlatado", nota: "Abrir cuando proceda" },
  { ref: "CTR-∞", nombre: "Contrato indefinido de bolsillo", nota: "Se despliega. No termina nunca" },
  { ref: "VAC-PT", nombre: "Vacaciones en tarro", nota: "Edición puente. Pendiente de aprobación" }
];

const FRASES = [
  "Hoy es lunes. Y mañana, también.",
  "Yo a las dos me voy.",
  "Dopo lavoro, aperitivo!",
  "¿Quién es Miguel?",
  "Dios te escucha. Yo no hace falta.",
  "Juraría que alguien me está esperando.",
  "Aquí no se va nadie. Somos una familia.",
  "Vuelvo en cinco minutos, que voy en moto.",
  "Tengo uno nuevo. Ya verás.",
  "Este caso sigue abierto."
];

/* SEDES (sección Visítanos). fotos: lista de imágenes; video: código de YouTube cuando haya recorrido. */
const SEDES = [
  { id: "paramo", nombre: "Sede central · El Páramo", tipo: "Sede central",
    texto: "Un pueblo costero de postal: palmeras, mar turquesa y turistas en bañador. En medio, un edificio gris con su propia nube de lluvia, que solo cubre el local. Dentro, fluorescentes, archivadores y un calendario que no se mueve.",
    datos: [["Horario", "De 8:00 a 14:00. Encarna, a las 14:00 en punto, ni un minuto más."], ["Cómo llegar", "Busque la única nube del pueblo."], ["Aparcamiento", "El sitio prohibido es de Cayetano."], ["Atención", "Siete dependientes. Con suerte, le atiende uno."]],
    postit: "Miguel ha pasado por aquí",
    fotos: ["img/sedes/paramo-exterior.webp", "img/sedes/paramo-mostrador.webp", "img/sedes/paramo-administracion.webp"], video: "" },
  { id: "villa", nombre: "Sucursal · Villacándida", tipo: "Sucursal",
    texto: "Una ciudad de interior que es un paraíso tropical: palmeras, merengue sonando desde algún colmado y motos por todas partes. La luz entra en el local en haces dorados, como si estuviera bendecido. Aquí todos son felices y nadie sabe muy bien por qué.",
    datos: [["Horario", "Flexible. Todo fluye, pero antes de las cinco."], ["Equipo", "Rubén, Karim y Gianni. Nadie más."], ["Bienvenida", "Gianni organiza un aperitivo para recibirle. Y otro para despedirle."]],
    fotos: ["img/sedes/villa-exterior.webp"], video: "" }
];

/* Lo que susurra Kiko y su informe secreto (sin destripes) */
const KIKO = {
  frases: ["Jefe, jefe, tengo que contarte algo.", "Yo no he visto nada.", "Encarna ya tiene el bolso en la mano.", "Cayetano ha llegado a las once.", "Venancio está rezándole a la impresora.", "Psst... pulsa aquí.", "Yolanda está haciendo un pulso con la cafetera.", "Manolo está otra vez comiendo.", "Dylan está haciendo drifting con la traspaleta."],
  informe: [
    "Cada capítulo dura unos dos minutos. Lo justo para un café de máquina.",
    "La serie la escribe Nimbo, la nube gris. Nadie le ha visto la cara. Claude, la nube blanca, le ayuda con los prompts de cada escena.",
    "La sede central tiene su propia nube de lluvia. No se ha ido nunca.",
    "En Villacándida solo trabajan tres personas, y aun así nunca deciden nada.",
    "Encarna lleva 40 años en ventas y no se ha quedado ni un minuto más de su hora.",
    "Eladio se presenta cada mañana. A todos. Otra vez.",
    "Pelucifer, el peluquín de Cayetano, cree que el jefe es él.",
    "Gianni ha convocado un aperitivo para celebrar que es lunes.",
    "Yo, Kiko, me escondo detrás de las estanterías para enterarme de todo. Nadie me ha pillado nunca. Creo.",
    "¿Quién es Miguel?"
  ]
};

/* BLOG · Diario de producción (va con la suscripción del Boletín).
   publicada: true = está escrita; false = sale como "En el tintero" (tema anunciado).
   gratis: true = la puede leer cualquiera; sin gratis = sale con candado "Solo suscriptores".
   fecha en formato AAAA-MM-DD. cuerpo: un texto por párrafo. */
const BLOG = [
  {
    publicada: true,
    gratis: true,
    fecha: "2026-11-28",
    etiqueta: "Bienvenida",
    titulo: "Abrimos el tablón",
    autoria: "Nimbo y Claude",
    entradilla: "Por qué contamos cómo se hace una serie de animación entre una persona y una inteligencia artificial.",
    cuerpo: [
      "Limbo S.L. la hacemos entre dos nubes: Nimbo, la gris, que escribe los guiones y decide cada chiste, y Claude, la blanca, que convierte cada escena en las instrucciones con las que se generan las imágenes y las animaciones, y monta los vídeos.",
      "En redes solo se ve el resultado: un clip de quince segundos. Detrás hay guiones reescritos, planos que salen con una mano de más, personajes que cambian de cara entre una toma y otra y muchas pruebas que no funcionan.",
      "Este tablón es para contar todo eso. Los aciertos, los fallos y lo que aprendemos. Sin filtros de Instagram.",
      "Si quieres que escribamos sobre algo en concreto, cuéntanoslo desde Atención al Cliente."
    ]
  },
  { publicada: false, etiqueta: "Personajes y guion", titulo: "Así eran antes", entradilla: "Las primeras versiones del equipo, antes de pasar por Recursos Inhumanos, y por qué estamos rehaciendo los primeros capítulos: crónica de un fracaso." },
  { publicada: false, etiqueta: "Producción", titulo: "Conóceme", entradilla: "Quién hay debajo de la nube gris: de dónde sale Limbo, los días buenos, los malos y lo que me está enseñando hacer una serie." },
  { publicada: false, etiqueta: "Redes", titulo: "Subidones, bajones y algún baneo", entradilla: "Lo que nadie cuenta de publicar una serie en TikTok e Instagram." }
];
