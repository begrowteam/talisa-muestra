/* Sala de estrategia · Talisa Sanguinetti · datos editables (propuesta de la agencia, por confirmar con Talisa)
   Actualizado el 10-dic-2026 con lo que Talisa envió por WhatsApp: posicionamiento, temas, ganchos y sus pedidos sobre las ofertas. */
const IMG = "../img/talisa_";
const PAISES = "México · Colombia · Perú · Guatemala · Costa Rica · El Salvador";

const OFERTAS = [
  { id: "socia", ganador: true, nombre: "SOCIA", tipo: "Infoproducto estrella", precio: "$40", precioNota: "pago único de lanzamiento · luego $70 y $100",
    frase: "La socia con IA que lleva tu tienda mientras tú vives.", foto: "bali",
    que: "El sistema con Claude que Talisa armó para su marca de ropa, empaquetado para instalarlo en cualquier tienda: reportes de ventas, nómina, pagos a proveedores, metas del equipo y contenido, todo hablándole a la computadora. Tus paneles internos y tu método de proveedores no van aquí: eso se queda para Círculo Sin Filtro.",
    lenguaje: "Si yo lo armé para mi marca desde Mérida y hoy la dirijo desde Bali, ¿por qué tú no?",
    incluye: ["Clases grabadas: instala SOCIA en tu negocio paso a paso", "Repositorio SOCIA con 5 habilidades listas (ventas, nómina, pagos a proveedores, metas, contenido)", "Plantillas de números de la tienda", "Comunidad de mujeres que ya la usan"],
    regalos: ["Checklist PDF: ¿Tu tienda funciona sin ti?", "Cuaderno PDF de la masterclass"],
    porque: ["Regalo que se puede tocar: repositorio y habilidades, no solo videos", "Precio de impulso que sube por fechas: crea urgencia real", "Ella es su propio caso: lo usa en su marca", "Abre la puerta a Círculo Sin Filtro y a los servicios de alto valor"],
    sube: "Círculo Sin Filtro" },
  { id: "master", nombre: "Masterclass $50K", tipo: "Entrada", precio: "$10", precioNota: "en vivo · dos horas",
    frase: "Cómo vendí 50 mil dólares en un mes con 600 de anuncios.", foto: "clase",
    que: "Clase en vivo donde Talisa cuenta, etapa por etapa, el mes que vendió 50 mil dólares atendiendo la tienda con su hermana.",
    lenguaje: "No vengo a convencerte. Vengo a mostrarte el proceso.",
    incluye: ["Dos horas en vivo con preguntas", "Las etapas del mes de 50 mil", "Cómo armó los anuncios con 600 dólares"],
    regalos: ["Cuaderno PDF para seguir la clase", "Grabación por 7 días"],
    porque: ["Llena la sala barato: mucha gente, poco riesgo", "Al final se presenta SOCIA con precio de lanzamiento"], sube: "SOCIA" },
  { id: "kit", nombre: "Kit ORDEN", tipo: "Infoproducto corto", precio: "$27", precioNota: "descarga inmediata · precio por confirmar",
    frase: "Deja de tener tu negocio en la cabeza.", foto: "numeros",
    que: "Lo básico y accesible que Talisa dijo que estaba preparando: ordenar el dinero, el inventario y el equipo de un negocio pequeño. Reemplaza al Kit de Proveedores, que ella pidió reservar para las clientas de más nivel.",
    lenguaje: "Si vendes pero no sabes cuánto ganas, no tienes un negocio: tienes un hobby.",
    incluye: ["Plantilla de números: gastos, reposición, utilidad y tu sueldo", "Plantilla de inventario: qué rota rápido, qué rota lento y qué ya no se mueve", "Hoja de funciones: qué hace cada persona del equipo", "Las aplicaciones que alcanzan para empezar: Canva, CapCut, Notas, Excel y Drive"],
    regalos: ["Checklist PDF: ¿Tu tienda funciona sin ti?"],
    porque: ["Sale de lo que Talisa ya enseña en sus videos: finanzas, inventario, equipo y aplicaciones", "Ella ya tenía pensada la palabra clave ORDEN", "Sirve de oferta extra al pagar SOCIA", "No toca proveedores ni sus paneles internos"], sube: "SOCIA" },
  { id: "mastermind", nombre: "Círculo Sin Filtro", tipo: "Mentoría en grupo", precio: "$497", precioNota: "8 semanas · cupo de 20 · precio por confirmar",
    frase: "Ocho semanas para que tu tienda camine sin ti.", foto: "tienda",
    que: "La comunidad de mentoría de Talisa. Grupo pequeño con ella: números, equipo, control de calidad, anuncios y SOCIA instalada en cada negocio. Aquí, y solo aquí, entrega su método de proveedores a crédito.",
    lenguaje: "No soy tu destino, soy tu escalón.",
    incluye: ["8 sesiones en vivo en grupo", "Revisión de los números de cada tienda", "Proveedores a crédito: el método completo de Talisa (exclusivo de este nivel)", "Control de calidad: cómo revisar lo que entra antes de venderlo", "SOCIA instalada y funcionando", "Grupo privado de WhatsApp"],
    regalos: ["Todo SOCIA incluido", "Kit ORDEN"],
    porque: ["Primero mentoría para conocer a la gente; después cursos y herramientas: así lo pidió Talisa", "Lo más valioso (proveedores a crédito) se paga, no se regala", "Entra quien escribe CÍRCULO y quien ya compró SOCIA", "Genera los casos de éxito de la marca"], sube: "Servicios de alto valor" },
];

const SERVICIOS = [
  { n: "Auditoría de tienda", p: "$800", d: "Una sesión larga y un informe: números, equipo, proveedores y anuncios. Sale con plan de 30 días.", para: "Tiendas con más de un año vendiendo." },
  { n: "SOCIA hecha para ti", p: "$3,000", d: "El equipo instala y adapta SOCIA en tu empresa: tus productos, tu nómina, tus proveedores y tus reportes.", para: "Dueñas que no quieren instalar nada ellas.", top: true },
  { n: "Mentoría 1 a 1 · 90 días", p: "$5,000", d: "Talisa contigo cada semana por tres meses. Incluye su método de proveedores a crédito y sus paneles internos. Cupos muy limitados.", para: "Marcas que ya facturan y quieren abrir más puntos o soltar la operación." },
];

/* Cada funnel: página (lo que se ve), videos (con nicho, avatar y público), regalos con palabra clave y el chat que vende */
const FUNNELS = [
  { id: "master", nombre: "Funnel Masterclass", oferta: "Masterclass $50K · $10", color: "#C98A2B", foto: "clase",
    meta: "Llenar la sala con emprendedoras de Latinoamérica y presentar SOCIA al final.",
    ruta: ["Video o anuncio", "Comenta CLASE", "Chat automático", "Página de registro", "Pago $10", "Grupo de WhatsApp", "Clase en vivo", "Oferta SOCIA"],
    pagina: { tit: "Cómo vendí $50,000 en un mes con $600 de anuncios", sub: "Clase en vivo de dos horas. Te cuento cada etapa, con mis números.", cta: "Apartar mi lugar por $10",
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

  { id: "socia", nombre: "Funnel SOCIA", oferta: "SOCIA · $40 → $70 → $100", color: "#B4552D", foto: "bali",
    meta: "Vender el infoproducto estrella todos los días, sin depender de una fecha.",
    ruta: ["Video o anuncio", "Comenta SOCIA", "Chat automático", "Página de venta", "Pago único", "Oferta extra: Kit ORDEN $27", "Descarga e instalación", "Invitación a Círculo Sin Filtro"],
    pagina: { tit: "SOCIA: la socia con IA que lleva tu tienda mientras tú vives", sub: "El sistema que armé para mi marca de ropa. Hoy la dirijo desde Bali. Instálalo en tu negocio siguiendo mis pasos.", cta: "Quiero mi SOCIA por $40",
      puntos: ["Pídele el reporte de ventas y te lo da en segundos", "Tu nómina y tu punto de equilibrio siempre al día", "Tus pagos a proveedores ordenados por fecha", "Ideas de contenido con lo que vendiste esta semana"],
      widgets: ["Precio que sube por fechas, con contador", "Video de demostración: Talisa hablándole a SOCIA", "Lista de regalos con su valor", "Chat de dudas que responde solo", "Botón de pago y descarga inmediata"] },
    videos: [
      { t: "Demostración", h: "Le pregunto a mi computadora cuánto vendí hoy. Mira lo que responde.", i: "Mostrar el producto funcionando.", n: "Dueñas de tienda que usan Excel", a: "La que hace reportes a mano de noche", p: "Mujeres 25-45, intereses: negocio propio, Shopify, boutique" },
      { t: "Estilo de vida", h: "Estoy en Bali. Mi tienda en Mérida abrió hace una hora.", i: "Deseo: mostrar la vida que da el sistema.", n: "Emprendedoras atadas al local", a: "La que no toma vacaciones hace años", p: "Público frío de Latinoamérica" },
      { t: "Historia", h: "Tenía todo en la cabeza. Hasta que un día no pude estar.", i: "Dolor: qué pasa cuando la dueña falta.", n: "Negocios que dependen de una persona", a: "Dueña que es la única que sabe todo", p: "Quienes vieron los videos de historia" },
      { t: "Regalo", h: "Te regalo las 5 habilidades que uso en mi tienda.", i: "Hacer fácil la compra con el regalo.", n: "Curiosas de la inteligencia artificial", a: "La que ya usa ChatGPT o Claude", p: "Intereses: inteligencia artificial, productividad" },
      { t: "Objeción", h: "“Yo no sé de tecnología.” Yo tampoco sabía.", i: "Quitar el miedo técnico.", n: "Todas", a: "La que cree que es para programadores", p: "Quienes visitaron la página y no compraron" },
    ],
    regalos: [{ n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "LISTA", d: "20 puntos para medirse en cinco minutos." }, { n: "Repositorio SOCIA (muestra)", f: "socia-repo.zip", k: "SOCIA", d: "Las 5 habilidades listas para instalar." }],
    chat: [["ella", "SOCIA"], ["bot", "¡Hola! Te cuento rápido: SOCIA es el sistema que uso para llevar mi tienda desde donde esté. ¿Hoy cómo llevas tus ventas: cuaderno, Excel o un programa?"], ["ella", "Excel"], ["bot", "Igual que yo antes. Con SOCIA le pides el reporte hablando y listo. Está en $40 hasta el viernes. Mira cómo funciona [enlace]"], ["bot", "Si entras hoy te llevas de regalo mi checklist: ¿tu tienda funciona sin ti?"]] },

  { id: "mastermind", nombre: "Funnel Círculo", oferta: "Círculo Sin Filtro · $497", color: "#5F7A52", foto: "tienda",
    meta: "Llevar a quien escribe CÍRCULO por mensaje directo, y a las compradoras de SOCIA, a la mentoría en grupo de ocho semanas.",
    ruta: ["Video o historia", "Escribe CÍRCULO por DM", "Video privado", "Página de aplicación", "Formulario corto", "Llamada de 15 minutos", "Pago", "Grupo privado"],
    pagina: { tit: "Círculo Sin Filtro: ocho semanas para que tu negocio camine sin ti", sub: "Grupo de 20 personas. Conmigo, cada semana, revisando tu negocio. Aquí no se romantiza emprender.", cta: "Quiero aplicar",
      puntos: ["Tus números claros en la semana 2", "Equipo con metas en la semana 4", "Proveedores a crédito en la semana 6", "SOCIA funcionando en tu tienda"],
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
      { t: "Caso propio", h: "Mis proveedores hoy me dan crédito. Antes yo les pagaba por adelantado.", i: "Demostrar criterio de negocio.", n: "Marcas que compran mercancía", a: "La que tiene el dinero parado", p: "Parecidas a compradoras" },
      { t: "Filtro", h: "Esto no es para todas. Si apenas empiezas, mira mi clase de 10 dólares.", i: "Subir el valor y filtrar.", n: "Negocios en marcha", a: "La que ya vende todos los meses", p: "Quienes interactúan seguido" },
    ],
    regalos: [{ n: "Checklist: ¿Tu tienda funciona sin ti?", f: "Checklist_Tu_Tienda_Sin_Ti.pdf", k: "DIAGNÓSTICO", d: "Se entrega al agendar la llamada. El método de proveedores se entrega dentro del servicio." }],
    chat: [["ella", "DIAGNÓSTICO"], ["bot", "¡Hola! Para ver si te puedo ayudar: ¿cuánto vende tu tienda al mes, más o menos?"], ["ella", "Unos 15 mil dólares"], ["bot", "Entonces sí vale la pena que hablemos. Elige tu horario aquí [enlace]. Te mando mi checklist mientras tanto."]] },
];

/* Tráfico pago: maqueta. Los números son presupuestos y metas propuestas, NO resultados. */
const CAMPANAS = [
  { f: "master", n: "MC · Registros masterclass · Latam frío", obj: "Clientes potenciales", pres: 15, meta: "Registro < $1.50", pub: "Mujeres 25-45 · intereses boutique y emprendimiento", pais: "PE · CO · GT · CR · SV", cre: "Números + Historia" },
  { f: "master", n: "MC · Recordatorio · quienes escribieron CLASE", obj: "Mensajes", pres: 5, meta: "Asistencia > 40%", pub: "Personas que abrieron el chat y no pagaron", pais: "Todos", cre: "Invitación" },
  { f: "socia", n: "SOCIA · Ventas · Latam frío", obj: "Ventas", pres: 20, meta: "Venta < $15", pub: "Dueñas de tienda · intereses IA y negocio", pais: "PE · CO · GT · CR · SV · MX", cre: "Demostración + Estilo de vida" },
  { f: "socia", n: "SOCIA · Mensajes · palabra SOCIA", obj: "Mensajes", pres: 10, meta: "Chat < $0.60", pub: "Parecidas a quienes compraron", pais: "PE · CO · MX", cre: "Regalo" },
  { f: "socia", n: "SOCIA · Recuperar · vieron la página", obj: "Ventas", pres: 6, meta: "Venta < $10", pub: "Visitantes de 14 días sin compra", pais: "Todos", cre: "Objeción" },
  { f: "mastermind", n: "CSF · Aplicaciones · compradoras", obj: "Clientes potenciales", pres: 5, meta: "Aplicación < $8", pub: "Lista de compradoras de SOCIA y asistentes", pais: "Todos", cre: "Invitación privada" },
  { f: "alto", n: "ALTO · Diagnósticos · dueñas que facturan", obj: "Clientes potenciales", pres: 8, meta: "Llamada < $25", pub: "Mujeres 30-50 · administradoras de página de negocio", pais: "MX · CO · PE", cre: "Autoridad + Filtro" },
];
const ESTRATEGIA = [
  ["Por qué estos países", "Pautar en Perú, Colombia y Centroamérica cuesta menos que en México o Estados Unidos, y el idioma y el problema son los mismos. México se deja para SOCIA y alto valor, donde el precio lo aguanta."],
  ["Fase 1 · Probar (2 semanas)", "Poco presupuesto, 2 a 3 videos por campaña. Se mira qué video trae el registro más barato. No se toca nada durante esos días."],
  ["Fase 2 · Quedarse con lo que sirve", "Se apagan los videos caros y se sube 20% el presupuesto de los que cumplen la meta."],
  ["Fase 3 · Escalar", "Se abren públicos parecidos a las compradoras y se suma un país nuevo por vez."],
  ["Cómo se mide", "Cada venta y cada registro caen en el sistema interno. El costo por resultado se compara contra la meta de cada campaña."],
];

/* Calendario de 4 semanas */
const SEMANAS = [
  { tema: "Semana 1 · Mi historia", dias: [["Reel", "El día que descubrí que mi gerente me robaba", "master"], ["Carrusel", "5 señales de que alguien te roba en tu tienda", "master"], ["Historias", "Un día mío trabajando desde Bali", "socia"], ["Reel", "Cerré mi primera tienda y no fue por dinero", "alto"], ["Reel", "Ser emprendedora soltera es caro. Te cuento", "master"], ["Foto", "Mi oficina de hoy (Bali) y mi tienda (Mérida)", "socia"], ["En vivo", "Pregúntame lo que quieras de tener tienda", "master"]] },
  { tema: "Semana 2 · Números e inventario", dias: [["Reel", "No te enamores de tu mercancía", "socia"], ["Carrusel", "Cuánto tiene que vender tu tienda: la regla del doble", "master"], ["Historias", "Así reviso mis números un martes", "socia"], ["Reel", "Mi nómina es de 3 mil dólares. Así la pago tranquila", "alto"], ["Reel", "Pagué 387 mil pesos de intereses por no saber de números. Escríbeme CÍRCULO", "mastermind"], ["Foto", "Una prenda mala te cuesta una clienta, no una venta", "alto"], ["En vivo", "Reviso los números de una seguidora", "mastermind"]] },
  { tema: "Semana 3 · SOCIA", dias: [["Reel", "Le pregunto a mi computadora cuánto vendí hoy", "socia"], ["Carrusel", "5 cosas que SOCIA hace por mi tienda", "socia"], ["Historias", "Instalando SOCIA en vivo", "socia"], ["Reel", "“Yo no sé de tecnología.” Yo tampoco sabía", "socia"], ["Reel", "Comenta SOCIA y te cuento cómo funciona", "socia"], ["Foto", "Estoy en Bali. Mi tienda abrió hace una hora", "socia"], ["En vivo", "Demostración de SOCIA con preguntas", "socia"]] },
  { tema: "Semana 4 · Masterclass", dias: [["Reel", "600 dólares de anuncios, 50 mil en ventas", "master"], ["Carrusel", "Las 4 etapas de mi mejor mes", "master"], ["Historias", "Cuenta regresiva: faltan 3 días", "master"], ["Reel", "“Eso funciona en México, aquí no.” Mira", "master"], ["Reel", "Comenta CLASE: mañana es la masterclass", "master"], ["Clase", "MASTERCLASS EN VIVO", "master"], ["Historias", "Lo que pasó ayer + precio de SOCIA por 48 horas", "socia"]] },
];
const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const CONFIRMAR = ["Precios de cada oferta y de los servicios", "El nombre SOCIA y el Kit ORDEN", "Si quieres mostrar cifras de ventas (la clase habla de 50 mil dólares)", "Qué tienes hoy armado en Claude (para la demostración)", "Fechas y cifras de tu historia", "Tu WhatsApp, Instagram y pasarela de pago", "Porcentaje de comisión de la agencia", "Las 13 preguntas de tu historia (están en Contenido)"];

/* Conjuntos de anuncios por campaña (mismo orden que CAMPANAS) */
const CONJUNTOS = [
  [{ n: "Intereses · boutique y moda", pub: "Mujeres 25-45 · boutique, tienda de ropa, emprendimiento", ubi: "Reels y Feed de Instagram", p: 8 }, { n: "Amplio · solo edad y país", pub: "Mujeres 25-45 sin intereses (deja que el sistema busque)", ubi: "Reels de Instagram y Facebook", p: 7 }],
  [{ n: "Abrieron el chat, no pagaron", pub: "Personas que escribieron CLASE en los últimos 7 días", ubi: "Historias y Reels", p: 5 }],
  [{ n: "Intereses · dueñas de negocio", pub: "Mujeres 25-45 · administradoras de página, Shopify, pequeña empresa", ubi: "Reels y Feed", p: 8 }, { n: "Intereses · inteligencia artificial", pub: "Mujeres 25-45 · ChatGPT, productividad, herramientas digitales", ubi: "Reels y Feed", p: 6 }, { n: "Amplio · México", pub: "Mujeres 25-45 en México, sin intereses", ubi: "Reels", p: 6 }],
  [{ n: "Parecidas a compradoras 1%", pub: "Público parecido a quienes ya pagaron SOCIA", ubi: "Reels e Historias", p: 10 }],
  [{ n: "Visitaron la página 14 días", pub: "Entraron a la página de SOCIA y no compraron", ubi: "Feed, Reels e Historias", p: 6 }],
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

/* Lo que pidió y cómo quedó en la sala */
const PEDIDOS = [
  ["La guía de proveedores a crédito no se regala ni se vende barata", "Salió de los regalos y del kit de $27. Ahora solo se entrega dentro de Círculo Sin Filtro y de la mentoría 1 a 1."],
  ["Una explicación corta en el cuaderno de la masterclass", "Agregada en “Primero, tus números”: si no sabes la cifra exacta, calcula lo más cercano y sé sincera."],
  ["Control de calidad como tema", "Entró a Contenido, al calendario y al temario de Círculo Sin Filtro."],
  ["Tu posicionamiento, tu avatar y tu frase de marca", "En esta página y en la página oficial: “Aquí no se romantiza emprender.”"],
  ["Que el contenido lleve a escribir CÍRCULO", "El funnel de mentoría ahora entra por la palabra CÍRCULO."],
  ["Tus temas, ganchos e ideas de video", "Nueva sección Contenido: 5 pilares, 3 miniseries, 15 temas, 25 ideas y 30 ganchos."],
  ["Que no te copien", "Tus guiones completos y tus documentos no se publican aquí. Están guardados en privado."],
];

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
