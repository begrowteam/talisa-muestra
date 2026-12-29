/* Sala de estrategia · Talisa Sanguinetti · datos editables (propuesta de la agencia, por confirmar con Talisa)
   Actualizado el 10-dic-2026 con lo que Talisa envió por WhatsApp: posicionamiento, temas, ganchos y sus pedidos sobre las ofertas. */
const IMG = "../img/talisa_";
const PAISES = "México · Colombia · Perú · Guatemala · Costa Rica · El Salvador";

const OFERTAS = [
  { id: "master", nombre: "Masterclass $50K", tipo: "Entrada", precio: "$10", precioNota: "pago único · en vivo · dos horas",
    frase: "Cómo vendí 50 mil dólares en un mes con 600 de anuncios.", foto: "clase",
    que: "Clase en vivo donde Talisa cuenta, etapa por etapa, el mes que vendió 50 mil dólares atendiendo la tienda con su hermana.",
    lenguaje: "No te voy a enseñar nada que no sepas. Te voy a mostrar lo que hice día y noche para que hoy mi tienda funcione sin mí.",
    incluye: ["Dos horas en vivo con preguntas", "Las etapas del mes de 50 mil", "Cómo armó los anuncios con 600 dólares"],
    regalos: ["Cuaderno PDF para seguir la clase", "Grabación por 7 días"],
    porque: ["Llena la sala barato: mucha gente, poco riesgo", "Al final se presenta Espejo por $19: el siguiente paso más fácil de dar"], sube: "Espejo",
    cl: {"promesa": "Ver que es posible para ti.", "de": "Esto es para otras", "a": "Esto podría ser para mí", "quien": "Emprendedora en Latinoamérica con 1 a 4 años vendiendo: desde casa, por Instagram, en expos o con un local chico. Te sigue hace tiempo, guarda tus videos y no compra nada. Muchas veces es su segundo ingreso o vive con su familia.", "dolor": "Dice “quiero vender más”. Lo que le duele es no saber si lo suyo es un negocio de verdad o un pasatiempo que le come la vida, y le da vergüenza no saberlo después de tanto tiempo.", "aspira": "Dueña de una marca seria, no “la que vende por catálogo”. Quiere que su familia deje de verlo como “lo de la niña”.", "si": ["Llevas tiempo vendiendo y no sabes si es un negocio o un pasatiempo", "Ves historias de éxito y piensas “a ella le fue bien por suerte”", "Quieres ver el proceso real, con lo que costó"], "no": ["Buscas una fórmula para vender mucho sin trabajar el negocio", "Todavía no vendes nada"], "excusas": [["Cuando tenga dinero, invierto en anuncios.", "La pregunta no es cuánto inviertes, es si sabes dónde estás parada."], ["Los anuncios no me funcionan, ya probé.", "Antes de los anuncios hubo orden. Los anuncios solo amplifican lo que ya hay."], ["Eso le sirve a quien ya tiene tienda grande.", "Los 50 mil no fueron un golpe de suerte: fueron decisiones que cualquiera puede tomar en su escala."]], "creencias": [["Para vender mucho hay que invertir mucho.", "Antes de los anuncios hubo orden."], ["A Talisa le fue bien por suerte o porque ya tenía todo armado.", "No hubo atajo: fueron 8 años de tienda, día y noche."], ["Si invierto y pierdo, confirmo que no sirvo para esto.", "Lo primero es saber dónde estás parada."]], "nota": "En la clase: cuenta lo que hiciste antes de ese mes. Estuviste día y noche, retaste a tus proveedores, hiciste procesos y, sobre todo, entendiste tus números. Cierra hacia Espejo: “Lo primero que cambió todo fue entender mis números. ¿Tú ya entiendes los tuyos?”", "sub": "Después de 8 años de tienda, no de 8 semanas. Aquí no se romantiza emprender."} },
  { id: "espejo", nombre: "Espejo", tipo: "Paso 1 · Diagnóstico", precio: "$19", precioNota: "pago único · no necesita Claude",
    frase: "En 15 minutos vas a saber si tu negocio te paga a ti o tú le pagas a él.", foto: "numeros",
    que: "Tu idea, tal como la contaste en la llamada: antes de que alguien entre a tu comunidad, tienes que saber quién es. Paga $19, responde preguntas muy específicas de su negocio y recibe su reflejo: en qué punto está, a dónde se va su dinero y qué le toca trabajar primero. A ti te deja los datos de cada persona para afinar tus avatares y ofrecerle solo lo que le sirve.",
    lenguaje: "¿De verdad ganas eso con tu negocio, o vives con tus papás y no estás contando la renta?",
    incluye: ["Formulario de preguntas muy específicas: tú, tu negocio, tu dinero, tus gastos y lo que buscas", "Tu reflejo: un informe que te dice en qué etapa estás y por qué", "Tus 3 áreas a trabajar primero, en orden", "El nivel que te toca: Básico, Medio o Premium", "Una vista de lo que lograrías con SOCIA en tu negocio"],
    regalos: ["Checklist PDF: ¿Tu tienda funciona sin ti?"],
    porque: ["Nadie se va con mal sabor: quien ya sabe de números no paga por lo que ya tiene", "Tú sabes quién es cada persona antes de venderle algo más grande", "Cuesta poco y no pide tecnología: solo responder", "Los datos de todas juntas te dicen quién te sigue y a cuántos avatares les hablas"],
    sube: "Su nivel de Espejo y después SOCIA",
    cl: {"promesa": "Saber si tu negocio te paga.", "de": "La que vende", "a": "La que sabe cuánto gana", "quien": "Ya vende, a veces bien. Mezcla cuentas, no se paga sueldo fijo, no cuenta la renta ni la luz si vive con sus papás, y paga ChatGPT y Canva de su bolsillo. Sus ventas son una montaña rusa.", "dolor": "Ansiedad con el dinero: trabaja sin parar, a fin de mes no sabe dónde se fue y siente que algo no cuadra, pero no quiere mirar. Mirar obliga a decidir.", "aspira": "Dueña que sabe sus números de memoria y contesta sin dudar “¿cuánto ganas?”.", "si": ["Vendes, pero no sabes cuánto te queda", "No te pagas un sueldo fijo", "Tu dinero y el del negocio salen de la misma cuenta"], "no": ["Ya llevas tus números al día y te pagas tu sueldo: tu paso es SOCIA"], "excusas": [["No tengo tiempo para números.", "Son 15 minutos. Y mirar tus números no es juzgarte: es tomar el mando."], ["Más o menos sé cuánto me queda.", "Vender no es ganar."], ["Cuando venda más, ordeno.", "El orden se pone cuando es chico; después cuesta el triple."], ["Para eso tengo a mi contador.", "Lo que no se cuenta igual se paga. Solo que lo pagas tú."]], "creencias": [["Si vendo bien, gano bien.", "Vender no es ganar."], ["Los números no son lo mío, lo mío es el producto.", "Mirar tus números no es juzgarte: es tomar el mando."], ["Todo es mío, da igual de qué cuenta sale.", "Lo que no se cuenta igual se paga. Solo que lo pagas tú."], ["Mi problema es de ventas, no de dinero.", "Tu sueldo es un costo del negocio, no un premio que te das si sobra."]], "nota": "Para que no suene a regaño: “Nadie te enseñó a contar esto. Por eso nadie lo cuenta. El Espejo sí.” Y para bajar la vergüenza: “No hay respuestas malas. Hay números que todavía no habías visto.”"} },
  { id: "socia", ganador: true, nombre: "SOCIA", tipo: "Infoproducto estrella", precio: "$99", precioNota: "pago único de fundadoras · después $150",
    frase: "No es un curso. Se instala y le preguntas.", foto: "bali",
    que: "El sistema de cinco agentes con Claude que Talisa armó para su marca de ropa, empaquetado para instalarlo en cualquier negocio: reportes de ventas, nómina, pagos a proveedores, metas del equipo y contenido, todo hablándole a la computadora. Ya no cuesta $40 ni se le ofrece a cualquiera: llega después del Espejo, con el caso de cada persona estudiado. Tus paneles internos y tu método de proveedores no van aquí: eso se queda para Círculo Sin Filtro.",
    lenguaje: "Antes de irme estuve en mi tienda día y noche: números, procesos, proveedores. SOCIA son esos sistemas ya armados, para que tú no empieces de cero.",
    incluye: ["Un archivo que arrastras a tu Claude y queda instalado", "Cinco agentes listos: ventas, nómina, pagos a proveedores, metas del equipo y contenido", "Una guía corta para instalarla. No vas a estudiar: vas a preguntar", "Plantillas de números de la tienda", "Comunidad de quienes ya la usan"],
    regalos: ["Checklist PDF: ¿Tu tienda funciona sin ti?", "Cuaderno PDF de la masterclass"],
    porque: ["La gente todavía no sabe que esto existe: el precio respeta lo que entrega", "Solo se ofrece a quien ya hizo su Espejo: llega con su caso estudiado", "Pago único: recibe el archivo y es suyo", "Tú eres tu propio caso: lo usas en tu marca", "Abre la puerta a Círculo Sin Filtro y a los servicios de alto valor"],
    sube: "Círculo Sin Filtro",
    cl: {"promesa": "Dejar de cargar la operación diaria.", "de": "Operadora de su tienda", "a": "Directora de su marca", "quien": "Dueña con ventas constantes, con local o venta fuerte en línea, y de 1 a 5 personas trabajando con ella, muchas veces familia. Hizo su Espejo y salió Medio alto o Premium. WhatsApp sin parar y cierres de mes a mano.", "dolor": "Está agotada y atrapada: el negocio crece solo hasta donde le alcanzan sus horas. No puede enfermarse, irse de vacaciones ni apagar el teléfono. Y soltar le asusta: “si no hago esto, ¿qué hago yo aquí?”", "aspira": "“Dirijo mi marca desde donde quiera.” No quiere ser técnica: quiere ser la jefa que pregunta y recibe respuestas.", "si": ["Ya vendes todos los meses", "Tienes al menos una persona contigo", "Respondes el WhatsApp del negocio en tus vacaciones"], "no": ["Todavía no sabes tus números: para eso está Espejo"], "excusas": [["No soy de tecnología.", "No necesitas saber tecnología: necesitas saber preguntar. Si puedes mandar un audio, puedes usar SOCIA."], ["Ya compré cursos y no los terminé.", "No es un curso: se instala. No vas a estudiar, vas a preguntar."], ["$100 al mes de Claude es mucho.", "Compáralo con lo que vale una hora tuya o un día de una ayudante, no con otros programas."], ["Nadie lo hace como yo.", "Tu toque está en las decisiones, no en hacer el cierre de mes a mano."]], "creencias": [["La IA es para gente joven o técnica.", "Si puedes mandar un audio, puedes usar SOCIA."], ["Si lo automatizo, pierdo el toque personal.", "Tu toque está en las decisiones."], ["Tengo que estar para que funcione.", "Estar en todo no es compromiso: es el techo de tu negocio."], ["Irme es abandonar.", "Irte con todo funcionando es la prueba de que construiste algo."]], "nota": "Bali como meta y no como distancia: cuenta primero el costo (los 8 años, las noches en la tienda) y después el viaje."} },
  { id: "mastermind", nombre: "Círculo Sin Filtro", tipo: "Mentoría en grupo", precio: "$497", precioNota: "un solo pago por las 8 semanas · cupo de 20 · por confirmar",
    frase: "Ocho semanas para dejar de ser indispensable. Con otras 19 que están en lo mismo.", foto: "tienda",
    que: "La comunidad de mentoría de Talisa. Grupo pequeño con ella: números, equipo, control de calidad, anuncios y SOCIA instalada en cada negocio. Aquí, y solo aquí, entrega su método de negociación con proveedores.",
    lenguaje: "Tu familia ve una tienda. Tus amigas ven libertad. Aquí vemos los números, el equipo y lo que no le cuentas a nadie.",
    incluye: ["8 sesiones en vivo en grupo", "Revisión de los números de cada tienda", "Negociación con proveedores: el método completo de Talisa (exclusivo de este nivel)", "Control de calidad: cómo revisar lo que entra antes de venderlo", "SOCIA instalada y funcionando", "Grupo privado de WhatsApp"],
    regalos: ["Todo SOCIA incluido", "Tu Espejo y tu nivel incluidos"],
    porque: ["Primero mentoría para conocer a la gente; después cursos y herramientas: así lo pidió Talisa", "Lo más valioso (negociación con proveedores) se paga, no se regala", "Entra quien escribe CÍRCULO y quien ya compró SOCIA", "Genera los casos de éxito de la marca"], sube: "Servicios de alto valor",
    cl: {"promesa": "Crecer sin hacerlo sola.", "de": "Emprendedora que aguanta sola", "a": "Empresaria acompañada", "quien": "Dueña de tienda establecida, con más de 2 años y equipo; quizá ya usa SOCIA. Factura lo suficiente para que $497 no la quiebre, pero le duele. Su problema ya no es el orden: es la gente, la calidad de lo que entra y el capital para crecer.", "dolor": "Soledad. La familia lo ve como “la tienda” y las amigas como “qué suerte, eres tu propia jefa”. No tiene con quién pensar en voz alta y está trabada en un tamaño que ya no la satisface.", "aspira": "Empresaria con libertad y estructura: aventurera con los pies en la tierra. Y, en secreto, ser referente para otras.", "si": ["Tu tienda tiene más de 2 años y equipo", "Tomas todas las decisiones sola", "Quieres crecer y la palabra deuda te da miedo"], "no": ["Todavía estás ordenando tus números: empieza por Espejo", "Buscas un curso para ver a tu ritmo"], "excusas": [["Ahora no puedo, el negocio necesita mercancía.", "Invertir en ti es invertir en la persona que toma todas las decisiones del negocio."], ["Las mentorías son para las que no saben.", "Las que llegan lejos no llegan solas: llegan acompañadas de quien ya pasó por ahí."], ["Ya tengo SOCIA, con eso me alcanza.", "SOCIA ordena la operación. Aquí se trabaja lo que sigue: la gente, la calidad y el capital."], ["Ocho semanas es mucho tiempo, no tengo.", "Tu tamaño actual es una decisión, no un destino."]], "creencias": [["Tengo que poder sola.", "Las que llegan lejos llegan acompañadas."], ["Crecer es más problemas.", "Tu tamaño actual es una decisión, no un destino."], ["La deuda es mala; a mí no me negociarían nada.", "La negociación con proveedores bien usada es una herramienta, no una trampa."], ["Invertir en mí es quitarle al negocio.", "Invertir en ti es invertir en quien decide todo."]], "nota": "“Sin Filtro” es la ventaja: promete honestidad incómoda, con revisión real de números delante del grupo. Eso lo diferencia de un curso.", "cierre": "No soy tu destino, soy tu escalón."} },
];

/* ---------- Espejo: el diagnóstico (llamada del 11-dic-2026) ---------- */
const ESPEJO = {
  bloques: [
    ["Sobre ti", "user", ["¿En qué país estás y dónde está tu negocio?", "¿Qué vendes?", "¿Cuántas horas a la semana le dedicas?", "¿Tu negocio es tu único ingreso?", "¿Qué parte disfrutas más y cuál te pesa más?"]],
    ["Tu negocio", "store", ["¿Cuánto tiempo tiene tu negocio?", "¿Dónde vendes: tienda física, en línea, expos, mayoreo?", "¿Cuántas personas trabajan contigo?", "¿Trabajas con tu familia?"]],
    ["Tu dinero", "wallet", ["¿Cuánto vendes al mes, más o menos?", "¿Tus ventas son parejas o tienes meses altos y bajos?", "¿Sabes cuánto te queda de ganancia al mes?", "¿Te pagas un sueldo fijo?", "¿Tienes una cuenta para ti y otra para el negocio?", "¿Inviertes en publicidad?"]],
    ["Tus gastos", "receipt", ["¿Pagas renta del local?", "¿Pagas sueldos?", "¿Vives con tus papás o pagas tu casa?", "¿Quién paga la luz, el agua y el internet?", "Tus aplicaciones (ChatGPT, Canva): ¿las cuentas como gasto tuyo o del negocio?"]],
    ["Lo que buscas", "target", ["¿Qué estás buscando de verdad?", "¿Qué te gustaría que funcionara sin ti?"]],
  ],
  informe: [["Quién eres", "Tu negocio contado con tus propias respuestas."], ["Dónde estás", "La etapa en la que estás hoy, sin adornos."], ["A dónde se va tu dinero", "Lo que estás pagando sin contarlo como gasto del negocio."], ["Tus 3 áreas", "Qué trabajar primero, en orden."], ["Lo que sigue", "El nivel que te toca y lo que lograrías con SOCIA."]],
  niveles: [
    { n: "Espejo Básico", p: "$39", perfil: "La que todavía no se la cree", cree: "Es muy chico para ordenarlo.", nueva: "El orden se pone cuando es chico; después cuesta el triple.", para: "Menos de un año, desde casa, ingreso secundario. No conoce sus números.", t: ["Poner los pies en la tierra: cuánto entra y cuánto sale", "Finanzas desde cero, con tus cifras", "Separar tu dinero del dinero del negocio", "Plantilla de números: gastos, reposición, utilidad y tu sueldo"] },
    { n: "Espejo Medio", p: "$59", perfil: "La que vende y no sabe si gana", cree: "Vendo bien, entonces gano bien.", nueva: "Vender no es ganar.", para: "Ya vende, desde casa o con local, con desorden en los números. El perfil más grande y el mejor puente a SOCIA.", t: ["Gastos hormiga: lo que pagas “como personal” y es del negocio", "Cuánto ganas de verdad después de todo", "Tu sueldo fijo", "Plantilla de inventario: qué rota rápido, qué rota lento y qué ya no se mueve"] },
    { n: "Espejo Premium", p: "$79", perfil: "La indispensable", cree: "Si no estoy yo, se cae.", nueva: "Si se cae sin ti, tienes un trabajo con empleados.", para: "Equipo o local, y todo pasa por ella. Es tu clienta de SOCIA y de Círculo.", t: ["Nómina y punto de equilibrio", "Funciones de cada persona del equipo", "Reportes para dirigir a distancia", "Queda lista para instalar SOCIA"] },
  ],
  nota: "Precios separados como pide tu documento: $39, $59 y $79 (el de Premium falta que lo confirmes). Lo que trae cada nivel es tentativo: lo defines tú. Aquí entraron las plantillas del antiguo Kit ORDEN, para no tener dos productos parecidos.",
  recomienda: [
    ["Que los $19 cuenten", "Quien sube de nivel en las primeras 72 horas paga solo la diferencia. Sube mucho el paso al siguiente escalón."],
    ["SOCIA con cupo de fundadoras", "$99 para las primeras 30 personas y después $150. Es una urgencia real y tú decides cuándo se acaba."],
    ["La mensualidad, después", "Vender SOCIA primero como pago único. Con las primeras compradoras se ve si quieren acompañamiento de $20 a $40 al mes."],
  ],
};

/* Qué necesita la clienta para usar SOCIA (lo paga ella a Claude, no a Talisa) */
const CLAUDE_PLANES = [
  ["Claude Pro", "$20 al mes", "Sirve para probar. Con cinco agentes trabajando el cupo se acaba rápido."],
  ["Claude Max", "$100 al mes", "El recomendado: los agentes trabajan sin cortarse.", true],
];

/* Qué se paga una vez y qué se paga cada mes */
const PAGOS = [
  ["Masterclass $50K", "$10", "Una vez"],
  ["Espejo", "$19", "Una vez"],
  ["Tu nivel de Espejo", "$39 · $59 · $79 (Premium por confirmar)", "Una vez"],
  ["SOCIA", "$99 fundadoras · $150 después", "Una vez"],
  ["Cuenta de Claude (la paga la clienta a Claude, no a ti)", "$20 o $100", "Cada mes"],
  ["Acompañamiento SOCIA (opcional, por decidir)", "$20 a $40", "Cada mes"],
  ["Círculo Sin Filtro", "$497", "Una vez por las 8 semanas"],
  ["Servicios uno a uno", "$800 a $5,000", "Una vez por servicio"],
];

const SERVICIOS = [
  { n: "Auditoría de tienda", p: "$800", d: "Una sesión larga y un informe: números, equipo, proveedores y anuncios. Sale con plan de 30 días.", para: "Tiendas con más de un año vendiendo." },
  { n: "SOCIA hecha para ti", p: "$3,000", d: "El equipo instala y adapta SOCIA en tu empresa: tus productos, tu nómina, tus proveedores y tus reportes.", para: "Dueñas que no quieren instalar nada ellas.", top: true },
  { n: "Mentoría 1 a 1 · 90 días", p: "$5,000", d: "Talisa contigo cada semana por tres meses. Incluye su método de negociación con proveedores y sus paneles internos. Cupos muy limitados.", para: "Marcas que ya facturan y quieren abrir más puntos o soltar la operación." },
];

/* Cada funnel: página (lo que se ve), videos (con nicho, avatar y público), regalos con palabra clave y el chat que vende */
const FUNNELS = [
  { id: "master", nombre: "Funnel Masterclass", oferta: "Masterclass $50K · $10", color: "#C98A2B", foto: "clase",
    meta: "Llenar la sala con emprendedoras de Latinoamérica y presentar Espejo al final.",
    ruta: ["Video o anuncio", "Comenta CLASE", "Chat automático", "Página de registro", "Pago $10", "Grupo de WhatsApp", "Clase en vivo", "Oferta Espejo $19"],
    pagina: { tit: "Cómo vendí $50,000 en un mes con $600 de anuncios", sub: "Después de 8 años de tienda, no de 8 semanas. Te muestro lo que hice día y noche antes de ese mes.", cta: "Apartar mi lugar por $10",
      puntos: ["Las 4 etapas del mes de 50 mil", "Qué anuncios puse y cuánto gasté", "Lo que haría distinto hoy"],
      widgets: ["Contador regresivo a la fecha de la clase", "Lugares disponibles en vivo", "Botón de pago con Mercado Pago o Stripe", "Aviso: “Ana de Lima acaba de apartar su lugar”"] },
    videos: [
      { t: "Historia", h: "Mi gerente me robó 16 mil dólares. Así me di cuenta.", i: "Detener el dedo y ganar confianza con una derrota real.", n: "Tiendas de ropa y accesorios", a: "Dueña con empleados que no revisa su inventario", p: "Mujeres 25-45, intereses: boutique, emprendimiento" },
      { t: "Números", h: "600 dólares de anuncios, 50 mil en ventas. Te enseño la cuenta.", i: "Prueba: mostrar el resultado con números.", n: "Negocios físicos que pautan poco", a: "Emprendedora que cree que pautar es caro", p: "Público frío en Perú, Colombia y Centroamérica" },
      { t: "Tutorial", h: "El video que le grabo a cada clienta que entra a mi tienda.", i: "Dar un consejo que se pueda usar hoy.", n: "Tiendas con local", a: "Dueña que no sabe qué publicar", p: "Seguidoras y parecidas a seguidoras" },
      { t: "Objeción", h: "“Eso funciona en México, aquí no.” Mira.", i: "Tumbar la excusa de país.", n: "Emprendedoras de Latinoamérica", a: "La que duda si le aplica", p: "Quienes vieron 50% de otros videos" },
      { t: "Invitación", h: "El jueves te cuento todo en vivo. Cuesta 10 dólares.", i: "Llamar a la acción directa.", n: "Todas las anteriores", a: "La que ya la sigue y no ha comprado", p: "Quienes escribieron CLASE y no pagaron" },
    ],
    regalos: [{ n: "Cuaderno de la masterclass", f: "Cuaderno_Masterclass_50K.pdf", k: "CLASE", d: "Hojas para anotar sus números durante la clase." }, { n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "LISTA", d: "20 puntos para medirse en cinco minutos." }],
    chat: [["ella", "CLASE"], ["bot", "¡Hola! Soy Talisa. Te mando el cuaderno de la clase. ¿Tienes tienda física, en línea o las dos?"], ["ella", "Física"], ["bot", "Perfecto, la clase te va a servir mucho. Es el jueves, en vivo, y cuesta $10. Aquí apartas tu lugar [enlace]"], ["bot", "Mañana te recuerdo. Y te dejo el cuaderno en PDF para que llegues lista."]] },

  { id: "espejo", nombre: "Funnel Espejo", oferta: "Espejo · $19", color: "#7A5C8E", foto: "numeros",
    meta: "Que cada persona se vea con honestidad, y que tú sepas quién es antes de ofrecerle algo más grande.",
    ruta: ["Video o anuncio", "Comenta ESPEJO", "Chat automático", "Página", "Pago $19", "Responde el formulario", "Recibe su reflejo", "Su nivel: Básico, Medio o Premium", "SOCIA"],
    pagina: { tit: "Espejo: mírate antes de comprar nada", sub: "Respondes preguntas muy específicas de tu negocio y te devuelvo tu reflejo: dónde estás, a dónde se va tu dinero y qué te toca primero. Aquí no se romantiza emprender.", cta: "Quiero mi Espejo por $19",
      puntos: ["En qué etapa está tu negocio hoy, sin adornos", "A dónde se va tu dinero sin que lo notes", "Tus 3 áreas a trabajar primero, en orden", "Qué sigue para ti, según tu caso"],
      widgets: ["Tres pasos a la vista: pagas, respondes, recibes tu reflejo", "Formulario por bloques, una pregunta a la vez", "Informe automático apenas termina", "Aviso: no necesitas saber de tecnología", "Botón de pago"] },
    videos: [
      { t: "Números", h: "Dices que tu negocio te deja 20 mil. ¿Ya restaste la renta que no pagas?", i: "Poner el espejo: la cuenta que casi nadie hace.", n: "Negocios pequeños y desde casa", a: "La que vive con sus papás y cree que todo es ganancia", p: "Mujeres y hombres 19-35, intereses: emprendimiento" },
      { t: "Tutorial", h: "El ChatGPT que usas para tu negocio es gasto de tu negocio.", i: "Un consejo que se usa hoy: los gastos hormiga.", n: "Emprendedoras que ya venden", a: "La que paga todo “como personal”", p: "Seguidoras y parecidas a seguidoras" },
      { t: "Historia", h: "Pagué 387 mil pesos de intereses por no mirar mis números a tiempo.", i: "Tu derrota real: por qué mirarse primero.", n: "Negocios con deudas o tarjetas", a: "La que vende pero no sabe cuánto gana", p: "Público frío de Latinoamérica" },
      { t: "Objeción", h: "“Yo ya sé cómo va mi negocio.” Respóndeme estas tres preguntas.", i: "Tumbar el “yo ya sé”.", n: "Negocios con más de un año", a: "La que cree que no lo necesita", p: "Quienes vieron 50% de otros videos" },
      { t: "Invitación", h: "Por 19 dólares te digo en qué punto está tu negocio. Comenta ESPEJO.", i: "Llamar a la acción directa.", n: "Todas las anteriores", a: "La que ya te sigue y no ha comprado", p: "Quienes escribieron ESPEJO y no pagaron" },
    ],
    regalos: [{ n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "ESPEJO", d: "Se entrega al escribir la palabra. Abre la conversación." }],
    chat: [["ella", "ESPEJO"], ["bot", "¡Hola! Soy Talisa. Antes de ofrecerte nada quiero saber quién eres. ¿Tienes tu negocio andando o estás por empezar?"], ["ella", "Ya vendo, pero no sé cuánto gano"], ["bot", "Para eso es Espejo: respondes unas preguntas de tu negocio y te digo en qué punto estás y qué te toca primero. Cuesta $19 [enlace]"], ["bot", "No necesitas saber de tecnología. Solo ser sincera con tus números."]] },

  { id: "socia", nombre: "Funnel SOCIA", oferta: "SOCIA · $99 → $150", color: "#B4552D", foto: "bali",
    meta: "Ofrecer SOCIA a quien ya hizo su Espejo, con su caso estudiado. No se le vende en frío a cualquiera.",
    ruta: ["Hizo su Espejo", "Recibe su reflejo", "Ve lo que lograría con SOCIA", "Página de venta", "Pago único $99", "Recibe el archivo", "Lo arrastra a su Claude", "Invitación a Círculo Sin Filtro"],
    pagina: { tit: "SOCIA: deja de cargar tú sola la operación de tu tienda", sub: "Antes de irme estuve en mi tienda día y noche: números, procesos, proveedores. SOCIA son esos sistemas ya armados. No es un curso: se instala y le preguntas.", cta: "Quiero mi SOCIA por $99",
      puntos: ["Pídele el reporte de ventas y te lo da en segundos", "Tu nómina y tu punto de equilibrio siempre al día", "Tus pagos a proveedores ordenados por fecha", "Ideas de contenido con lo que vendiste esta semana"],
      widgets: ["Precio de fundadoras con cupos, luego $150", "Video de demostración: Talisa hablándole a SOCIA", "Aviso claro: necesitas tu cuenta de Claude", "Chat de dudas que responde solo", "Botón de pago y entrega inmediata"] },
    videos: [
      { t: "Demostración", h: "Le pregunto a mi computadora cuánto vendí hoy. Mira lo que responde.", i: "Mostrar el producto funcionando.", n: "Dueñas de tienda que usan Excel", a: "La que hace reportes a mano de noche", p: "Quienes ya hicieron su Espejo" },
      { t: "Estilo de vida", h: "Estoy en Bali. Mi tienda en Mérida abrió hace una hora.", i: "Deseo: mostrar la vida que da el sistema.", n: "Emprendedoras atadas al local", a: "La que no toma vacaciones hace años", p: "Público frío de Latinoamérica" },
      { t: "Historia", h: "Tenía todo en la cabeza. Hasta que un día no pude estar.", i: "Dolor: qué pasa cuando la dueña falta.", n: "Negocios que dependen de una persona", a: "Dueña que es la única que sabe todo", p: "Quienes vieron los videos de historia" },
      { t: "Regalo", h: "Te regalo mi checklist: ¿tu tienda funciona sin ti?", i: "Abrir la conversación con un regalo que no entrega el sistema.", n: "Curiosas de la inteligencia artificial", a: "La que ya usa ChatGPT o Claude", p: "Intereses: inteligencia artificial, productividad" },
      { t: "Objeción", h: "“Yo no sé de tecnología.” Yo tampoco sabía.", i: "Quitar el miedo técnico.", n: "Todas", a: "La que cree que es para programadores", p: "Quienes visitaron la página y no compraron" },
    ],
    regalos: [{ n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "SOCIA", d: "20 puntos para medirse en cinco minutos. Los agentes no se regalan: se entregan al pagar." }],
    chat: [["ella", "SOCIA"], ["bot", "¡Hola! SOCIA es el sistema de cinco agentes con el que llevo mi tienda desde donde esté. Antes de dártelo necesito conocerte: ¿ya hiciste tu Espejo?"], ["ella", "Todavía no"], ["bot", "Empieza por ahí: cuesta $19 y te digo en qué punto está tu negocio [enlace]. Con eso sé si SOCIA es para ti."], ["bot", "Te dejo mi checklist mientras tanto: ¿tu tienda funciona sin ti?"]] },

  { id: "mastermind", nombre: "Funnel Círculo", oferta: "Círculo Sin Filtro · $497", color: "#5F7A52", foto: "tienda",
    meta: "Llevar a quien escribe CÍRCULO por mensaje directo, y a las compradoras de SOCIA, a la mentoría en grupo de ocho semanas.",
    ruta: ["Video o historia", "Escribe CÍRCULO por DM", "Video privado", "Página de aplicación", "Formulario corto", "Llamada de 15 minutos", "Pago", "Grupo privado"],
    pagina: { tit: "Círculo Sin Filtro: ocho semanas para dejar de ser indispensable", sub: "Grupo de 20 personas. Conmigo, cada semana, revisando tu negocio. Aquí no se romantiza emprender.", cta: "Quiero aplicar",
      puntos: ["Tus números claros en la semana 2", "Equipo con metas en la semana 4", "Negociación con proveedores en la semana 6", "SOCIA funcionando en tu tienda"],
      widgets: ["Formulario de aplicación por pasos", "Agenda para reservar la llamada", "Barra de cupos: 20 lugares", "Testimonios (se llenan con las primeras alumnas)"] },
    videos: [
      { t: "Invitación privada", h: "Esto no lo voy a publicar. Es solo para las que ya están dentro.", i: "Exclusividad.", n: "Compradoras de SOCIA", a: "La que ya instaló y quiere más", p: "Lista de compradoras" },
      { t: "Detrás de cámaras", h: "Así reviso mi tienda cada lunes desde donde esté.", i: "Mostrar el método completo.", n: "Tiendas con equipo", a: "Dueña con 2 o más empleadas", p: "Compradoras y asistentes a la masterclass" },
      { t: "Derrota", h: "Perdí a mi mejor equipo por no cuidarlo. No te pase.", i: "Urgencia por el costo de no actuar.", n: "Negocios con rotación", a: "La que cambia de empleadas cada mes", p: "Quienes abrieron el correo" },
      { t: "Preguntas", h: "Respondo las 5 dudas que más me hacen del grupo.", i: "Resolver dudas antes de la llamada.", n: "Interesadas", a: "La que ya aplicó", p: "Quienes llenaron el formulario" },
    ],
    regalos: [{ n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "CÍRCULO", d: "Su puntaje define si está lista para el grupo." }],
    chat: [["ella", "CÍRCULO"], ["bot", "¡Hola! Qué gusto. El grupo es pequeño, así que primero quiero conocerte. ¿Cuánto tiempo lleva tu negocio?"], ["ella", "3 años"], ["bot", "Perfecto, es justo para ti. Llena esta aplicación (2 minutos) y agendamos una llamada corta [enlace]"]] },

  { id: "alto", nombre: "Funnel Alto Valor", oferta: "Servicios desde $800", color: "#4E5A78", foto: "numeros",
    meta: "Llevar a las dueñas que ya facturan a los servicios uno a uno.",
    ruta: ["Contenido de autoridad", "Mensaje directo", "Aplicación", "Llamada de diagnóstico", "Propuesta en PDF", "Pago", "Servicio"],
    pagina: { tit: "Trabaja conmigo, uno a uno", sub: "Para marcas que ya venden y quieren soltar la operación sin perder el control.", cta: "Agendar diagnóstico",
      puntos: ["Auditoría de tienda", "SOCIA hecha para ti", "Mentoría 1 a 1 por 90 días"],
      widgets: ["Agenda de llamadas", "Formulario que filtra por facturación", "Propuesta en PDF desde el sistema interno", "Enlace de aceptación y pago"] },
    videos: [
      { t: "Autoridad", h: "Once años, tres tiendas, dos cerradas. Lo que aprendí.", i: "Posicionarla como referente.", n: "Marcas de moda establecidas", a: "Dueña que factura y está agotada", p: "Mujeres 30-50 con negocio propio" },
      { t: "Caso propio", h: "Hoy negocio con mis proveedores y salgo beneficiada. Antes pagaba sin negociar.", i: "Demostrar criterio de negocio.", n: "Marcas que compran mercancía", a: "La que tiene el dinero parado", p: "Parecidas a compradoras" },
      { t: "Filtro", h: "Esto no es para todas. Si apenas empiezas, mira mi clase de 10 dólares.", i: "Subir el valor y filtrar.", n: "Negocios en marcha", a: "La que ya vende todos los meses", p: "Quienes interactúan seguido" },
    ],
    regalos: [{ n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "DIAGNÓSTICO", d: "Se entrega al agendar la llamada. El método de proveedores se entrega dentro del servicio." }],
    chat: [["ella", "DIAGNÓSTICO"], ["bot", "¡Hola! Para ver si te puedo ayudar: ¿cuánto vende tu tienda al mes, más o menos?"], ["ella", "Unos 15 mil dólares"], ["bot", "Entonces sí vale la pena que hablemos. Elige tu horario aquí [enlace]. Te mando mi checklist mientras tanto."]] },
];

/* Tráfico pago: maqueta. Los números son presupuestos y metas propuestas, NO resultados. */
const CAMPANAS = [
  { f: "master", n: "MC · Registros masterclass · Latam frío", obj: "Clientes potenciales", pres: 15, meta: "Registro < $1.50", pub: "Mujeres 25-45 · intereses boutique y emprendimiento", pais: "PE · CO · GT · CR · SV", cre: "Números + Historia" },
  { f: "master", n: "MC · Recordatorio · quienes escribieron CLASE", obj: "Mensajes", pres: 5, meta: "Asistencia > 40%", pub: "Personas que abrieron el chat y no pagaron", pais: "Todos", cre: "Invitación" },
  { f: "espejo", n: "ESPEJO · Ventas · Latam frío", obj: "Ventas", pres: 20, meta: "Venta < $8", pub: "Quien tiene un negocio pequeño o quiere empezar", pais: "PE · CO · GT · CR · SV · MX", cre: "Números + Tutorial" },
  { f: "espejo", n: "ESPEJO · Mensajes · palabra ESPEJO", obj: "Mensajes", pres: 10, meta: "Chat < $0.60", pub: "Parecidas a quienes ya hicieron su Espejo", pais: "PE · CO · MX", cre: "Invitación" },
  { f: "socia", n: "SOCIA · Ventas · ya hicieron su Espejo", obj: "Ventas", pres: 6, meta: "Venta < $30", pub: "Quienes hicieron su Espejo y no han comprado SOCIA", pais: "Todos", cre: "Demostración + Objeción" },
  { f: "mastermind", n: "CSF · Aplicaciones · compradoras", obj: "Clientes potenciales", pres: 5, meta: "Aplicación < $8", pub: "Lista de compradoras de SOCIA y asistentes", pais: "Todos", cre: "Invitación privada" },
  { f: "alto", n: "ALTO · Diagnósticos · dueñas que facturan", obj: "Clientes potenciales", pres: 8, meta: "Llamada < $25", pub: "Mujeres 30-50 · administradoras de página de negocio", pais: "MX · CO · PE", cre: "Autoridad + Filtro" },
];
const ESTRATEGIA = [
  ["Por qué estos países", "Pautar en Perú, Colombia y Centroamérica cuesta menos que en México o Estados Unidos, y el idioma y el problema son los mismos. En frío se anuncia Espejo, que es barato; SOCIA solo se anuncia a quien ya hizo su Espejo."],
  ["Fase 1 · Probar (2 semanas)", "Poco presupuesto, 2 a 3 videos por campaña. Se mira qué video trae el registro más barato. No se toca nada durante esos días."],
  ["Fase 2 · Quedarse con lo que sirve", "Se apagan los videos caros y se sube 20% el presupuesto de los que cumplen la meta."],
  ["Fase 3 · Escalar", "Se abren públicos parecidos a las compradoras y se suma un país nuevo por vez."],
  ["Cómo se mide", "Cada venta y cada registro caen en el sistema interno. El costo por resultado se compara contra la meta de cada campaña."],
];

/* Calendario de 4 semanas */
const SEMANAS = [
  { tema: "Semana 1 · Mi historia", dias: [["Reel", "El día que descubrí que mi gerente me robaba", "master"], ["Carrusel", "5 señales de que alguien te roba en tu tienda", "master"], ["Historias", "Un día mío trabajando desde Bali", "socia"], ["Reel", "Cerré mi primera tienda y no fue por dinero", "alto"], ["Reel", "Ser emprendedora soltera es caro. Te cuento", "master"], ["Foto", "Mi oficina de hoy (Bali) y mi tienda (Mérida)", "socia"], ["En vivo", "Pregúntame lo que quieras de tener tienda", "master"]] },
  { tema: "Semana 2 · Números e inventario", dias: [["Reel", "No te enamores de tu mercancía", "socia"], ["Carrusel", "Gastos hormiga: lo que pagas “como personal” y es de tu negocio", "espejo"], ["Historias", "Así reviso mis números un martes", "socia"], ["Reel", "Mi nómina es de 3 mil dólares. Así la pago tranquila", "alto"], ["Reel", "Pagué 387 mil pesos de intereses por no saber de números. Escríbeme CÍRCULO", "mastermind"], ["Foto", "Una prenda mala te cuesta una clienta, no una venta", "alto"], ["En vivo", "Le hago su Espejo a una seguidora, en vivo", "espejo"]] },
  { tema: "Semana 3 · SOCIA", dias: [["Reel", "Le pregunto a mi computadora cuánto vendí hoy", "socia"], ["Carrusel", "5 cosas que SOCIA hace por mi tienda", "socia"], ["Historias", "Instalando SOCIA en vivo", "socia"], ["Reel", "“Yo no sé de tecnología.” Yo tampoco sabía", "socia"], ["Reel", "Comenta SOCIA y te cuento cómo funciona", "socia"], ["Foto", "Estoy en Bali. Mi tienda abrió hace una hora", "socia"], ["En vivo", "Demostración de SOCIA con preguntas", "socia"]] },
  { tema: "Semana 4 · Masterclass", dias: [["Reel", "600 dólares de anuncios, 50 mil en ventas", "master"], ["Carrusel", "Las 4 etapas de mi mejor mes", "master"], ["Historias", "Cuenta regresiva: faltan 3 días", "master"], ["Reel", "“Eso funciona en México, aquí no.” Mira", "master"], ["Reel", "Comenta CLASE: mañana es la masterclass", "master"], ["Clase", "MASTERCLASS EN VIVO", "master"], ["Historias", "Lo que pasó ayer + tu Espejo por $19", "espejo"]] },
];
const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const CONFIRMAR = ["¿Es fiel decir que tú tampoco eras “de tecnología” antes de SOCIA?", "¿Tus seguidoras son más de tienda física o de venta en línea desde casa?", "Precio de Espejo Premium ($79 es propuesta) y qué trae cada nivel de Espejo", "SOCIA: $99 de fundadoras y $150 después, o $150 desde el inicio", "Si SOCIA lleva acompañamiento mensual de $20 a $40, o solo el pago único", "Precio de Círculo Sin Filtro y de los servicios", "Si quieres mostrar cifras de ventas (la clase habla de 50 mil dólares)", "Qué tienes hoy armado en Claude (para la demostración)", "Fechas y cifras de tu historia", "Tu WhatsApp, Instagram y pasarela de pago", "Porcentaje de comisión de la agencia", "Las 13 preguntas de tu historia (están en Contenido)"];

/* Conjuntos de anuncios por campaña (mismo orden que CAMPANAS) */
const CONJUNTOS = [
  [{ n: "Intereses · boutique y moda", pub: "Mujeres 25-45 · boutique, tienda de ropa, emprendimiento", ubi: "Reels y Feed de Instagram", p: 8 }, { n: "Amplio · solo edad y país", pub: "Mujeres 25-45 sin intereses (deja que el sistema busque)", ubi: "Reels de Instagram y Facebook", p: 7 }],
  [{ n: "Abrieron el chat, no pagaron", pub: "Personas que escribieron CLASE en los últimos 7 días", ubi: "Historias y Reels", p: 5 }],
  [{ n: "Intereses · dueñas de negocio", pub: "Mujeres 25-45 · administradoras de página, Shopify, pequeña empresa", ubi: "Reels y Feed", p: 8 }, { n: "Intereses · emprendimiento y finanzas", pub: "Mujeres y hombres 19-35 · emprendimiento, finanzas personales, negocio propio", ubi: "Reels y Feed", p: 6 }, { n: "Amplio · México", pub: "Mujeres 25-45 en México, sin intereses", ubi: "Reels", p: 6 }],
  [{ n: "Parecidas a compradoras 1%", pub: "Público parecido a quienes ya pagaron su Espejo", ubi: "Reels e Historias", p: 10 }],
  [{ n: "Hicieron su Espejo", pub: "Lista de quienes hicieron su Espejo en los últimos 30 días y no han comprado SOCIA", ubi: "Feed, Reels e Historias", p: 6 }],
  [{ n: "Compradoras y asistentes", pub: "Lista de compradoras de SOCIA y asistentes a la masterclass", ubi: "Historias y Feed", p: 5 }],
  [{ n: "Dueñas que facturan", pub: "Mujeres 30-50 · administradoras de página de negocio, viajeras frecuentes", ubi: "Feed y Reels", p: 5 }, { n: "Interactuaron 90 días", pub: "Guardaron o compartieron publicaciones en los últimos 90 días", ubi: "Feed e Historias", p: 3 }],
];
const BOTON = { "Clientes potenciales": "Registrarte", "Mensajes": "Enviar mensaje", "Ventas": "Comprar" };

/* Demostración de SOCIA (datos de ejemplo) */
const DEMO = [
  { q: "¿Cuánto vendí esta semana?", r: "Esta semana vendiste $11,840. Vas 14% arriba de la semana pasada.", f: [["Mejor día", "Sábado · $2,910"], ["Más vendido", "Vestido de lentejuelas dorado"], ["Ticket promedio", "$74"]] },
  { q: "¿Cuánto tengo que vender este mes?", r: "Tus gastos fijos suman $4,800. Tu mínimo del mes es $9,600.", f: [["Llevas vendido", "$7,250"], ["Te falta", "$2,350"], ["Por día", "$196 en 12 días"]] },
  { q: "¿Qué pagos vencen esta semana?", r: "Tienes 2 pagos a proveedores esta semana por $6,400.", f: [["Jueves", "Proveedor de telas · $4,100"], ["Sábado", "Bisutería · $2,300"], ["Sin vencer", "3 pedidos más"]] },
  { q: "¿Cómo va mi equipo?", r: "Dos de tres vendedoras van al ritmo de su meta.", f: [["Ana", "82% de su meta"], ["Luisa", "77% de su meta"], ["Mari", "41% · acompañarla esta semana"]] },
  { q: "Dame ideas de videos", r: "Con lo más vendido de la semana, te propongo tres reels.", f: [["Reel 1", "3 formas de usar el vestido dorado"], ["Reel 2", "Lo que se llevó la clienta de hoy"], ["Reel 3", "Llegó mercancía: abrimos la caja"]] },
];

/* SOCIA por dentro: los cinco agentes y las escenas de la animación (datos de ejemplo) */
const AGENTES = [["Ventas", "trending-up"], ["Nómina", "calculator"], ["Proveedores", "truck"], ["Equipo", "users"], ["Contenido", "clapperboard"]];
/* cada agente: p = lo que va haciendo, r = resultado, o = fila de la respuesta, t = milisegundos, de = [de quién recibe, qué recibe] */
const ESCENAS = [
  { tab: "El lunes", q: "Prepárame el lunes.", fin: "Tu lunes, listo.", a: [
    { p: ["Leyendo ventas.csv", "Comparando con la semana pasada"], r: "$11,840 · 14% arriba", o: ["Ventas de la semana", "$11,840"], t: 2300 },
    { p: ["Sumando gastos fijos", "Calculando el mínimo del mes"], r: "Mínimo del mes: $9,600", o: ["Te falta para el mínimo", "$2,350"], t: 3100 },
    { p: ["Revisando proveedores.csv", "Ordenando pagos por fecha"], r: "2 pagos esta semana", o: ["Pagos a proveedores", "2 · $6,400"], t: 3900 },
    { p: ["Midiendo a cada vendedora"], r: "Mari va al 41% de su meta", o: ["Acompañar a", "Mari · 41%"], t: 1700, de: [1, "Recibe de Nómina: la meta del mes"] },
    { p: ["Escribiendo tres guiones"], r: "3 reels con el vestido dorado", o: ["Videos de la semana", "3 guiones"], t: 2100, de: [0, "Recibe de Ventas: lo más vendido"] } ] },
  { tab: "Llegó mercancía", q: "Llegó mercancía nueva.", fin: "Mercancía recibida.", a: [
    { p: ["Buscando qué se agotó"], r: "Repone 3 de tus 5 más vendidos", o: ["Reposición", "3 de 5 más vendidos"], t: 1800, de: [2, "Recibe de Proveedores: el pedido"] },
    { p: ["Costo por prenda", "Margen con tu precio"], r: "Margen del pedido: 58%", o: ["Margen del pedido", "58%"], t: 2600, de: [2, "Recibe de Proveedores: el costo"] },
    { p: ["Registrando el pedido", "Anotando el pago a 25 días"], r: "$4,100 a pagar en 25 días", o: ["Pago al proveedor", "$4,100 en 25 días"], t: 2200 },
    { p: ["Repartiendo metas por prenda"], r: "Meta: 40 piezas en 10 días", o: ["Meta del equipo", "40 piezas en 10 días"], t: 1700, de: [0, "Recibe de Ventas: qué reponer"] },
    { p: ["Guion: abrimos la caja"], r: "Reel de llegada listo", o: ["Video de llegada", "Abrimos la caja"], t: 3400 } ] },
  { tab: "Cierre de mes", q: "Cierra el mes.", fin: "Mes cerrado.", a: [
    { p: ["Sumando el mes", "Mejor semana y mejor prenda"], r: "$46,300 vendidos en el mes", o: ["Ventas del mes", "$46,300"], t: 2400 },
    { p: ["Cubriendo nómina y fijos"], r: "Gastos fijos cubiertos", o: ["Gastos fijos", "$4,800 cubiertos"], t: 1800, de: [0, "Recibe de Ventas: el total del mes"] },
    { p: ["Cruzando pagos hechos", "Buscando vencidos"], r: "Sin pagos vencidos", o: ["Proveedores", "Al día"], t: 3300 },
    { p: ["Sumando ventas por vendedora"], r: "2 de 3 cumplieron su meta", o: ["Equipo", "2 de 3 en meta"], t: 2000, de: [0, "Recibe de Ventas: ventas por persona"] },
    { p: ["Armando el plan de 28 días"], r: "Calendario del mes listo", o: ["Contenido", "28 días planeados"], t: 4100 } ] },
];

/* ---------- Lo que Talisa envió el 10-dic-2026 (sus palabras, ordenadas) ---------- */
const MARCA = {
  usuario: "@talisanguinetti", firma: "By Talisa",
  frase: "Aquí no se romantiza emprender.",
  posicion: "Aventurera, pero con los pies en la tierra. Libertad con estructura.",
  papel: "No soy tu destino, soy tu escalón.",
  quien: "32 años. 11 años emprendiendo y cerca de 8 con Hindustylee, tu tienda física, que también vende en línea, por mayoreo, en lives y en expos. La tienda funciona sin ti mientras viajas y vives en otros países.",
  bio: ["PORQUE YO LO VIVÍ", "Emprender sin filtros", "Tiendas físicas + online", "Experiencia real | procesos | decisiones", "Aquí no se romantiza emprender."],
  llamado: "CÍRCULO", comunidad: "Círculo Sin Filtro",
  orden: "Primero mentoría para conocer a la gente. Después, cursos y herramientas.",
  reservado: "Tus paneles y herramientas internas no se enseñan gratis. Eso es lo que se cobra.",
  avatares: [
    { n: "Andrea · ya tiene negocio", e: "22 a 35 años · toda Latinoamérica", d: "Mujeres, hombres y comunidad LGBT+. Tiene un negocio pequeño, le gusta arriesgar y no le incomoda no tener rutina. Le falta estructura, números y saber delegar, y cree que viajar es lejano." },
    { n: "La que quiere empezar", e: "19 a 25 años", d: "Quiere independencia y abrir algo propio. Le da miedo equivocarse. La atrae el contenido de inspiración y viajes." },
  ],
  limites: ["Cifras de ventas", "Nombres de personas en historias de robos o copias", "Tu ubicación exacta", "Tus paneles internos"],
};

/* Lo que pidió en la llamada del 11-dic y cómo quedó en la sala */
const PEDIDOS = [
  ["Tu documento “Clientes ideales por paquete”", "Ya está dentro de cada oferta: quién es la clienta, lo que le duele, sus excusas con respuesta y lo que tiene que creer.", "#/ofertas"],
  ["Una promesa distinta por oferta", "Ya no dicen las cuatro “tu tienda sin ti”. Masterclass: ver que es posible. Espejo: saber si tu negocio te paga. SOCIA: soltar la operación. Círculo: no crecer sola.", "#/ofertas"],
  ["SOCIA no es un curso", "Salió “clases grabadas”. Ahora: una guía corta para instalarla. No vas a estudiar: vas a preguntar.", "#/oferta/socia"],
  ["Niveles de Espejo con perfil y precio separado", "$39, $59 y $79, cada uno con su clienta: la que no se la cree, la que vende y no sabe si gana, y la indispensable.", "#/oferta/espejo"],
  ["Espejo: un diagnóstico de $19 antes de todo", "Es el nuevo paso 1. Tiene su página, sus preguntas, su informe y un diagnóstico que ya puedes probar.", "#/oferta/espejo"],
  ["Tres niveles después del Espejo", "Básico $39, Medio $59 y Premium $79, cada uno con su perfil de clienta. Lo que trae cada uno es tentativo: lo defines tú.", "#/oferta/espejo"],
  ["SOCIA estaba muy barata en $40", "Sube a $99 de fundadoras y $150 después, en un solo pago. Solo se ofrece a quien ya hizo su Espejo.", "#/oferta/socia"],
  ["Los cinco agentes no se regalan", "Quitamos la descarga libre del repositorio y el video de “te regalo las 5 habilidades”. Se entregan al pagar.", "#/entregables"],
  ["Qué se paga una vez y qué cada mes", "Tabla nueva en Infoproductos. Lo único mensual es la cuenta de Claude de la clienta y, si lo decides, un acompañamiento.", "#/ofertas"],
  ["Para usar SOCIA hay que tener Claude de pago", "Está explicado en SOCIA con los dos planes. El Espejo no lo necesita.", "#/oferta/socia"],
  ["Te gustaban más las opciones de tipo de contenido de antes", "Volvieron al frente de Contenido: los tipos de video con su intención. Tus temas nuevos entran como ejemplos de cada tipo.", "#/contenido"],
  ["Ir uno por uno", "Primero Espejo. El Kit ORDEN salió de la escalera: sus plantillas quedaron dentro de los niveles de Espejo.", "#/ofertas"],
];
/* Lo aplicado el 10-dic (sigue vigente) */
const ANTES = ["La guía de negociación con proveedores solo se entrega en Círculo Sin Filtro y en la mentoría 1 a 1", "El cuaderno de la masterclass lleva tu explicación corta", "Control de calidad está en Contenido, calendario y Círculo", "Tu frase: “Aquí no se romantiza emprender.”", "El contenido lleva a escribir CÍRCULO", "Tus guiones completos y documentos siguen en privado"];

/* Tipos de video: la propuesta original de la agencia, con tus temas como ejemplo */
const TIPOS = [
  ["Historia", "Una derrota o un momento real tuyo. Es el que más confianza genera.", "La persona en la que más confiaba me robó.", "book-open"],
  ["Números", "Una cuenta hecha frente a cámara. Prueba que sabes de lo que hablas.", "Pagué 387 mil pesos de intereses por no saber de números.", "calculator"],
  ["Tutorial", "Un consejo que se puede usar hoy mismo.", "Nada se queda en mi tienda más de 3 o 4 meses. Así lo logro.", "list-checks"],
  ["Demostración", "Mostrar algo funcionando: tu tienda, tu reporte, SOCIA.", "Mi tienda abre todos los días sin mí. Mira cómo me entero.", "monitor-play"],
  ["Estilo de vida", "La vida que te da tener estructura. Deseo, sin presumir.", "Trabajo desde Bali mientras mi tienda vende.", "plane"],
  ["Objeción", "Tumbar la excusa antes de que la digan.", "“Yo ya sé cómo va mi negocio.” Respóndeme tres preguntas.", "shield-question"],
  ["Autoridad", "Lo que has vivido en 11 años: tiendas abiertas y cerradas.", "Cerrar algo no es fracasar.", "award"],
  ["Detrás de cámaras", "Cómo trabajas por dentro: tu equipo, tu control de calidad.", "Una prenda mala te cuesta una clienta, no una venta.", "camera"],
  ["Invitación", "Un solo llamado, directo, con palabra clave.", "Comenta ESPEJO y te digo en qué punto está tu negocio.", "megaphone"],
];
const FORMATOS = [["Reel", "3 por semana", "20 a 40 segundos a cámara. Gancho en los primeros 2 segundos."], ["Carrusel", "1 por semana", "6 a 8 imágenes, una idea por imagen."], ["Historias", "1 día por semana", "4 a 6 seguidas, sin editar, con encuesta o preguntas."], ["Foto", "1 por semana", "Una foto real con un texto corto."], ["En vivo", "1 por semana", "20 a 30 minutos, avisando el día anterior."]];

const PILARES = [
  ["Organización", "Inventario, cuentas, control de ventas, aplicaciones y procesos.", "layout-list"],
  ["Contenido y marketing", "Ideas de reels, iluminación, grabación, redes, publicidad y segmentación.", "clapperboard"],
  ["Estrategia de ventas", "Mayoreo, membresías, paquetes, nuevos canales y promociones.", "trending-up"],
  ["Lecciones reales", "Errores, decisiones, experiencias y aprendizajes de tiendas físicas.", "book-open"],
  ["Mentalidad empresarial", "Delegación, crecimiento, estructura y decisiones basadas en números.", "brain"],
];
const MINISERIES = [
  ["Serie 1", "Esto nadie te lo explicó cuando empezaste", "Presentación y fundamentos. Ocho videos: contenido, finanzas, inventario, aplicaciones, mayoreo, publicidad, empleados y el anuncio. Cierre fijo: “Te lo digo porque lo viví.”"],
  ["Serie 2", "Tips concretos de 30 a 40 segundos", "Cada video desarrolla un subtema nuevo: qué publicar, cuánto inventario comprar, tu sueldo y costos reales, organización simple, perfil antes de pagar anuncios, ingresos recurrentes, delegar bien."],
  ["Serie 3", "Casos reales", "Ejemplos, demostraciones y producción más elaborada. Aquí entran control de calidad, temporadas y la historia de Hindustylee."],
];
const FORMATO = ["Gancho específico", "Problema reconocible", "Acción concreta", "Cierre o pregunta"];
const TEMAS = [
  ["Contratar empleadas", "Tengo gerente, subgerente y vendedoras. Tuve que aprender a contratar, y me equivoqué antes.", "Nadie me enseñó a contratar. Así aprendí."],
  ["Delegar a distancia", "Recibo reportes, estoy en contacto con el equipo y reviso. Confío, pero reviso.", "Delegar no es desaparecer."],
  ["Robos y confianza", "Me robaron, incluso gente cercana. Cambié mis controles después.", "La persona en la que más confiaba me robó."],
  ["Mayoreo", "Vendo por mayoreo con estructura de precios y mínimos claros.", "Lo que nadie te dice del mayoreo."],
  ["Control de calidad", "Me quedaba con mercancía que llegaba mal por no decirle al proveedor. Un día vi cuánto dinero perdía con esos “no pasa nada”.", "Una prenda mala te cuesta una clienta, no una venta."],
  ["Inventario y rotación", "Nada se queda más de 3 o 4 meses. Cada pieza tiene su código.", "No te enamores de tu mercancía."],
  ["Temporadas", "Mientras vendo en una temporada, ya estoy preparando la siguiente, dos o tres meses antes.", "Los negocios que venden más viven adelantados."],
  ["Comportamiento del consumidor", "Por contar: lo que ves en tienda, qué compran, cuándo y por qué regresan o no.", "Tu clienta no compra ropa, compra cómo se siente."],
  ["Contacto con clientas", "Ventas y seguimiento por WhatsApp, lives y comunidad.", "No le vendas a clientas: construye gente que regresa."],
  ["Vender en varios canales", "Tienda, lives, mayoreo, expos, bazares y página web.", "Un solo canal es un solo riesgo."],
  ["Procesos y automatización", "Cada venta me llega en tiempo real, cada corte de caja sigue un formato.", "Mi tienda abre todos los días sin mí."],
  ["Números y finanzas", "Aprendí de números a la mala: intereses, deudas, no saber cuánto ganaba. Hoy me pago un sueldo.", "Esto me costó no saber de números."],
  ["Cerrar tiendas", "Cerré dos tiendas y me quedé con la que sí funcionaba.", "Cerrar algo no es fracasar."],
  ["Copias y competencia", "Me copiaron y seguí vendiendo.", "Me copiaron todo. Y aun así seguí vendiendo."],
  ["Contenido para tu negocio", "Hago contenido yo misma y no pagué agencia al empezar.", "Si no te ven, no te compran."],
];
const HISTORIAS = [
  ["Dinero y deudas", ["Pagué 387 mil pesos de intereses en 2 años por no saber de números", "Estuve endeudada, vivía para pagar, y salí", "Hoy me pago un sueldo y sé cuánto gana mi negocio", "No pedir prestado para invertir cuando estás empezando"]],
  ["Viajes y libertad", ["He vivido en otros países con mi negocio abierto", "Trabajo desde Bali mientras mi tienda vende", "Viajar no es para ricos: lo más caro es el miedo", "Viajando conocí gente que me abrió más puertas que cualquier curso"]],
  ["Mentalidad y proceso", ["Los procesos no son lineales: hubo sueños, lágrimas y aprender a soltar", "Primero aprendes a hacerlo todo, luego aprendes a soltarlo", "Vivir sola, a mi manera: todo lo construí yo", "Ser emprendedora soltera es caro, y te cuento (este te encantó)"]],
  ["Errores que veo en quien emprende (tu serie)", ["Contar tu idea de negocio a todos", "No hacer contenido y tenerle miedo a la cámara", "Hacerle caso a quien no ha emprendido", "Esperar que todo caiga del cielo", "No diversificar los canales de venta", "No buscar tu producto estrella"]],
  ["Para quien quiere empezar (tu idea nueva)", ["Inspiración para quien quiere emprender y no sabe cómo", "Perder el miedo a empezar", "Cosas que me hubiera gustado saber cuando comencé"]],
];
const IDEAS = ["3 errores que cometí cuando abrí mi primera tienda", "El error que hace que muchas boutiques terminen con bodegas llenas", "El error más caro con inventario", "Errores que cometemos cuando empezamos a emprender", "Lo que nadie te dice de tener una tienda física", "La parte de emprender que nadie sube a Instagram", "Cosas que solo entiendes cuando tienes un negocio", "La diferencia entre vender y tener un negocio", "Cómo saber cuánto inventario comprar", "Cómo evaluar si un producto se va a vender", "Cómo saber si tu negocio realmente deja dinero", "Cómo crear otro canal de ventas", "Cómo evitar que tu bodega se llene", "Una decisión difícil que tuve que tomar", "Una de las lecciones más caras que me dejó emprender", "Algo que haría diferente si empezara hoy", "Un momento donde pensé que mi negocio no iba a funcionar", "La diferencia entre pensar como emprendedora y empresaria", "La habilidad que necesitas para sostener un negocio", "Por qué vender mucho no siempre significa ganar dinero", "Si tienes tienda física, escucha esto", "Si pagas renta por tu negocio, necesitas saber esto", "Si estás pensando en abrir una tienda, mira esto primero", "Señales de que tu negocio necesita cambiar algo", "Lo que nadie te explica antes de abrir un negocio"];
const GANCHOS = ["Si tienes tienda física, escucha esto.", "Si pagas renta por tu negocio, necesitas saber esto.", "Esto casi quiebra mi negocio.", "El error que más dinero me ha costado como empresaria.", "Nadie te explica esto cuando abres una tienda.", "Si tienes inventario en bodega, esto te interesa.", "Si tienes un negocio, probablemente te ha pasado esto.", "Esto fue uno de mis mayores aprendizajes como dueña de negocio.", "Si tienes empleados, escucha esto.", "Si tienes tienda y algunos meses vendes mucho y otros nada…", "Si estás pensando en abrir un negocio, mira esto primero.", "Esto me hubiera gustado saber antes de emprender.", "Si pudiera empezar mi negocio otra vez, haría esto diferente.", "Antes de abrir una tienda, necesitas entender esto.", "La parte de emprender que nadie te cuenta.", "Esto no te lo dicen los videos de emprendimiento.", "Si quieres abrir un negocio, escucha esto.", "Este error lo cometen muchos cuando empiezan.", "La diferencia entre vender y tener un negocio.", "Si quieres que tu negocio dure más de tres años…", "Esto cambió completamente cómo manejo mi negocio.", "Una decisión que cambió mi negocio para siempre.", "Esto es lo que más he aprendido en todos estos años emprendiendo.", "Hay algo que muchos negocios hacen mal…", "Algo de lo que casi nadie habla sobre tener negocio.", "Te voy a decir algo que muchos emprendedores no quieren escuchar.", "Esto separa a un emprendedor de un empresario.", "Una de las lecciones más caras que me dejó emprender.", "Esto puede ayudar a proteger tu negocio.", "Si tu negocio depende solo de esto… tienes un problema."];
const PREGUNTAS = ["¿Cómo empezaste tu negocio y con cuánto?", "¿De dónde vinieron los intereses y cómo saliste paso a paso?", "¿Por qué cerraste cada tienda y qué aprendiste de cada cierre?", "¿Cómo contratas hoy: dónde buscas, qué preguntas, qué te hace descartar a alguien?", "¿Cómo capacitas a una vendedora nueva y qué reglas tiene tu equipo?", "¿Qué controles pusiste después de los robos?", "¿Cómo funciona tu mayoreo: mínimos, precios, quiénes te compran?", "¿Cómo revisas la calidad de lo que entra?", "¿Qué has aprendido del comportamiento de tus clientas?", "¿Cómo eliges proveedores y mercancía?", "¿Cuál es tu producto estrella y cómo lo encontraste?", "¿Qué te preguntan más tus seguidoras y alumnas?", "¿Cómo planeas un viaje barato y qué dejas listo en la tienda antes de irte?"];
const FALTA = ["Una nota de voz de 2 minutos hablando libre, para copiar tu forma de hablar", "Cuál de tus publicaciones tuvo más guardados y mensajes (“Tengo 32”, el tren de frases, “Esto es para ti”)", "3 a 5 creadoras que te gustan y qué te gusta de cada una", "Clips tuyos en la tienda, en expos, viajando y con tu equipo. Fotos de tus inicios", "Las fotos pro que te vas a tomar esta semana"];

/* ---------- Clientes ideales por paquete (documento de Talisa, 12-dic-2026) ---------- */
const CLIENTAS = {"idea": "Tu clienta no necesita aprender a separar su dinero, pagarse un sueldo o delegar: ya lo sabe. No lo hace porque hacerlo la obliga a convertirse en otra persona. Cada oferta trabaja una sola de esas transiciones.", "madre": "Si tu negocio no funciona sin ti, no tienes un negocio: tienes un trabajo que te costó más caro.", "matiz": "Estar día y noche no es el problema. El problema es estar día y noche sin construir lo que después te reemplaza.", "identidad": "No esperes a facturar 50 mil para actuar como alguien que los factura.", "tono": "No es “finge hasta lograrlo”. Es: haz lo que hace una empresaria, aunque todavía no te pague.", "raiz": ["Estar en todo es ser buena dueña.", "Lo mío y lo del negocio es lo mismo.", "Si miro los números, voy a confirmar que esto no es un negocio.", "Pagarme a mí es quitarle al negocio.", "Ella pudo por suerte o contactos. Yo no.", "Crecer es más problemas."], "accion": [["Masterclass", "Una empresaria se inspira en procesos reales, no en suerte."], ["Espejo", "Una empresaria mira sus números, aunque todavía sean chicos."], ["SOCIA", "Una empresaria tiene sistemas, aunque todavía tenga poco equipo."], ["Círculo", "Una empresaria negocia, negocia con sus proveedores y no aguanta sola."]], "precio": "En palabras tuyas: lo mínimo cuesta lo que un trago, y el siguiente nivel lo que una cena. “Hasta lo gastas peor cuando estás perdida.”"};
const HISTORIAS_RAPIDAS = ["¿Alguna vez gente cercana a ti mágicamente crea un negocio igual al tuyo? (sin nombrar a nadie)", "Balance: dar todo por tu negocio sin vivir solo para trabajar."];
const MASTERCLASS_BASICAS = ["Google Maps", "Horarios", "Celular exclusivo del negocio"];
