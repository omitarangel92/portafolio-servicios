// ─────────────────────────────────────────────────────────────
//  TODO TU CONTENIDO EDITABLE ESTÁ AQUÍ
// ─────────────────────────────────────────────────────────────

// Foto de portada: copia tu foto en public/img/ y cambia el nombre aquí.
// Sirve un PNG/WebP sin fondo (ideal) o una foto normal con fondo.
export const PHOTO = "img/omar.webp";

export const CONTACT = {
  phone: "573106598981",
  phoneLabel: "+57 310 659 8981",
  email: "omitarangel1992@gmail.com",
};

// Empresa: aquí llegan los clientes que quieren contratar un proyecto.
// CONTACT (arriba) es el contacto personal, solo para ofertas laborales y la hoja de vida.
export const NEBU = {
  phone: "573112402215",
  phoneLabel: "+57 311 240 2215",
  email: "contacto@nebuexperiencias.com",
  url: "https://nebuexperiencias.com/",
};

// Escenas a pantalla completa (en este orden)
export const projects = [
  {
    title: "Nebuexperiencias", kind: "Automatización con IA y chats con IA",
    problem: "Los negocios pierden clientes cuando no responden a tiempo por WhatsApp y su web no vende.",
    solution: "Páginas web que venden y asistentes de IA para WhatsApp que responden, agendan y toman pedidos.",
    result: "Una agencia propia de web e IA para negocios digitales: automatización, desarrollo web, optimización y rediseño.",
    tools: ["Automatización con IA", "Chats con IA", "Desarrollo web"],
    url: "https://nebuexperiencias.com/", image: "img/sites/nebu.webp", accent: "#c4eb3a",
  },
  {
    title: "Juego del Impostor", kind: "Web app multijugador",
    problem: "Falta de una plataforma multijugador ligera y dinámica con sincronización en tiempo real para salas privadas.",
    solution: "Desarrollo con HTML, CSS (Neon Dark Mode), JavaScript y Firebase Realtime Database para gestión de roles y votaciones instantáneas.",
    result: "Experiencia de usuario interactiva y fluida con cero latencia en la sincronización de estados.",
    tools: ["HTML y CSS", "JavaScript", "Firebase"],
    url: "https://omitarangel92.github.io/juegodelimpostor/",
    image: "img/sites/impostor.webp",
    bg: "#1b1040", fg: "#f1ecff", accent: "#b28dff",
  },
  {
    title: "Zoni Language Academy", kind: "Sitio web institucional",
    problem: "Necesidad de posicionamiento local con una interfaz atractiva y orientada a la captación de estudiantes.",
    solution: "Maquetación web estructurada con Bootstrap, HTML, CSS y JS optimizada para rendimiento y SEO local.",
    result: "Incremento en el tráfico orgánico y visualización clara de la oferta educativa.",
    tools: ["Bootstrap", "JavaScript", "SEO"],
    url: "https://www.zoniacademy.com/",
    image: "img/sites/1.webp",
    bg: "#c8102e", fg: "#fff6f4", accent: "#ffd5cc",
  },
  {
    title: "Zoni Edu (USA)", kind: "Plataforma educativa",
    problem: "Sitio institucional en WordPress con limitaciones de velocidad y personalización visual para el mercado norteamericano.",
    solution: "Migración y desarrollo en código nativo optimizado, mejorando drásticamente la arquitectura y tiempos de carga.",
    result: "Imagen corporativa robusta, moderna y tiempos de carga reducidos en más del 50%.",
    tools: ["HTML y CSS", "Optimización web"],
    url: "https://zoni.edu/",
    image: "img/sites/2.webp",
    bg: "#0b3a82", fg: "#eef5ff", accent: "#9cc4ff",
  },
  {
    title: "Recarga VoIP", kind: "Plataforma transaccional",
    problem: "Aspecto visual anticuado que afectaba la experiencia de usuario (UX) en transacciones y servicios.",
    solution: "Rediseño completo aplicando Bootstrap y la librería Animate.css para transiciones suaves y frescas.",
    result: "Interfaz atractiva que transmite mayor seguridad y dinamismo comercial.",
    tools: ["Bootstrap", "Animate.css", "UX/UI"],
    url: "https://recargavoip.com/web/",
    image: "img/sites/3.webp",
    bg: "#c4eb3a", fg: "#0b2a1c", accent: "#005c53",
  },
  {
    title: "NEBUFIT30", kind: "App fitness",
    problem: "Una plataforma de rutinas de 30 días necesitaba mantener motivados a los usuarios y evitar el abandono.",
    solution: "Interfaz UX/UI intuitiva y desarrollo Front-End mobile-first con transiciones dinámicas.",
    result: "Experiencia motivadora, navegación rápida y diseño moderno alineado a objetivos fitness.",
    tools: ["UX/UI", "Front-End", "JavaScript"],
    url: "https://omitarangel92.github.io/NEBU-Plan-31/",
    image: "img/sites/fit30.webp",
    bg: "#ff5a36", fg: "#190a06", accent: "#190a06",
  },
];

// Otros sitios (lista con vista previa)
export const moreSites = [
  { title: "Zoni Teacher Training", image: "img/sites/4.webp" },
  { title: "El Rincón de Pily", image: "img/sites/5.webp" },
  { title: "Fotones Energy", image: "img/sites/6.webp" },
];

// Piezas gráficas. group: "pub" = publicidad, "logo" = logos e ilustración
const g = (n, group, title) => ({ n, group, title });
export const works = [
  g(1, "pub", "Zoni, convocatoria diseñador"), g(2, "pub", "Zoni, clases en Brooklyn"),
  g(3, "pub", "Zoni, campus Hempstead"), g(4, "pub", "Zoni, Martin Luther King Day"),
  g(5, "pub", "Zoni, nuevo campus"), g(6, "pub", "Parceros, Cerro Bravo"),
  g(7, "pub", "Parceros, Navidad"), g(8, "pub", "La Ruta Fucsia"),
  g(9, "pub", "Juanchito Plaza, almuerzos"), g(10, "pub", "Juanchito Plaza, domicilios"),
  g(11, "pub", "Juanchito Plaza, menú"), g(12, "pub", "Juanchito Plaza, local"),
  g(13, "pub", "Juanchito Plaza, carta"), g(23, "pub", "Fiesta Crossover"),
  g(14, "logo", "Nebu, versión negativa"), g(15, "logo", "Nebu, versión positiva"),
  g(16, "logo", "Casa Lasaña"), g(17, "logo", "Código 2x4"),
  g(18, "logo", "Código 2x4, versión dorada"), g(19, "logo", "Integra Contac Center"),
  g(20, "logo", "Revolution Bike"), g(21, "logo", "Karbonepa"), g(22, "logo", "Innova Center"),
];

// Proceso con IA. Mientras provisional = true la página avisa que es un ejemplo.
// Cuando tengas tu boceto y prompt reales: agrega "sketch", edita los textos y pon false.
export const aiProcess = {
  provisional: true,
  final: "img/work/8.webp",
  sketch: "", // ej: "img/process/boceto.webp"
  steps: [
    { name: "Idea", text: "Entiendo el objetivo, el público y la acción que debe provocar la pieza." },
    { name: "Boceto", text: "Defino jerarquía y composición antes de gastar tiempo en detalles." },
    { name: "Prompt", text: "Uso IA para explorar fondos, textos y variaciones con instrucciones precisas." },
    { name: "Final", text: "Selecciono, corrijo y compongo a mano. La IA propone, el criterio es mío." },
  ],
  prompt:
    "Afiche cuadrado para una rodada ciclista solidaria en Colombia. Fondo fotográfico en tono fucsia, titular manuscrito grande al centro, espacio inferior para logos de aliados, alto contraste.",
};

export const services = [
  { name: "Desarrollo web Front-End", text: "Mi metodología es mobile first, adecuando la UX/UI de cada proyecto para atraer clientes con información e imágenes de calidad.", image: "img/sites/2.webp", tools: ["html", "css", "javascript", "bootstrap"] },
  { name: "Diseño gráfico digital", text: "Piezas para redes sociales o impresas que combinan imagen, color y palabras con llamados a la acción.", image: "img/work/6.webp", tools: ["photoshop", "illustrator", "coreldraw", "premier", "capcut"] },
  { name: "Diseño UX/UI", text: "Interfaces funcionales, estéticas y orientadas a resultados, de la idea al prototipo.", image: "img/sites/8.webp", tools: ["figma", "xd"] },
  { name: "Ilustración vectorial", text: "Ilustración digital y tradicional en papel y lápiz. Soy dibujante empírico y también hago manualidades.", image: "img/work/20.webp", tools: ["illustrator", "coreldraw"] },
  { name: "Flujo de trabajo con IA", text: "Generación de recursos gráficos, textos y apoyo en lógica y código en tiempo real.", image: "img/work/8.webp", tools: ["chatgpt", "gemini", "firefly"] },
];

export const career = {
  work: [
    { from: 2026, title: "Nebuexperiencias.com: automatización con IA y chats con IA", place: "Proyecto propio", date: "2026" },
    {
      from: 2024.67, title: "Desarrollador web y diseñador gráfico", place: "AstraZeneca, Bogotá", date: "Sep 2024 a hoy",
      points: [
        "Desarrollo Front-End: componentes y sitios web dinámicos con HTML5, CSS3 y JavaScript, con altos estándares de rendimiento.",
        "Gestión de plataforma AEM: codificación y soporte técnico de productos digitales en Adobe Experience Manager.",
        "Alcance regional: landing pages estratégicas para AZMED y AZACADEMY de Centroamérica y programas de pacientes en LATAM.",
        "Diseño UI/UX: prototipos de alta fidelidad en Figma, XD e Illustrator.",
      ],
    },
    {
      from: 2022.67, title: "Desarrollador y administrador web", place: "Zoni Language Centers", date: "Sep 2022 a Ene 2024",
      points: [
        "Desarrollo web global: diseño y maquetación de la infraestructura web internacional, con presencia en EE. UU., México y Taiwán.",
        "Marketing digital: piezas gráficas y banners publicitarios para campañas en redes sociales.",
        "Administración CMS: gestión de contenidos y mantenimiento de los sitios web.",
      ],
    },
    { from: 2022.08, title: "Ingeniero de soporte, diseñador web y gráfico", place: "Recarga VoIP S.A.S, Manizales", date: "Feb 2022 a Ago 2022" },
    {
      from: 2019.33, title: "Desarrollador web y diseñador gráfico", place: "BeCall Outsourcing S.A.S", date: "May 2019 a Dic 2021",
      points: [
        "Optimización web y SEO: landing pages con Bootstrap, estrategias SEO y aceleración móvil.",
        "Infraestructura IT: soporte técnico de hardware y software en centros de llamadas.",
        "Imagen corporativa: material publicitario y campañas en Google Ads y Google Tag Manager.",
      ],
    },
  ],
  study: [
    { from: 2023, title: "Inglés, nivel B1", place: "American School Way", date: "Ene 2023 a May 2025" },
    { from: 2013, title: "Ingeniería de Sistemas", place: "Corporación Universitaria Remington, Manizales", date: "2013 a 2019" },
    { from: 2010, title: "Técnico en Diseño Gráfico Digital", place: "Unitécnica, Manizales", date: "2010 a 2012" },
    { from: 2004, title: "Bachiller académico en Diseño Gráfico", place: "Liceo Isabel La Católica, Manizales", date: "2004 a 2009" },
  ],
};

// Habilidades, tal como aparecen en la hoja de vida
export const cvSkills = ["HTML5", "CSS3", "JavaScript", "Bootstrap", "SEO web", "WordPress", "Photoshop", "Illustrator", "Premiere Pro", "CorelDRAW", "Figma", "Adobe XD", "UX/UI", "IA", "Automatizaciones"];

// Slider de herramientas, dos filas: [nombre, archivo en public/img/tools/]
export const toolRows = [
  [
    ["Photoshop", "photoshop.webp"], ["Illustrator", "illustrator.webp"], ["CorelDRAW", "coreldraw.webp"], ["Premiere Pro", "premier.webp"],
    ["Adobe XD", "xd.webp"], ["Adobe Firefly", "firefly.webp"], ["Figma", "figma.webp"], ["CapCut", "capcut.svg"],
    ["Gemini", "gemini.svg"], ["ChatGPT", "chatgpt.svg"], ["Claude Code", "claudecode.svg"], ["Grok", "grok.svg"], ["n8n", "n8n.svg"],
  ],
  [
    ["HTML5", "html.webp"], ["CSS3", "css.webp"], ["Tailwind CSS", "tailwindcss.svg"], ["Bootstrap", "bootstrap.svg"],
    ["JavaScript", "javascript.webp"], ["React", "react.svg"], ["Electron", "electron.svg"], ["WordPress", "wordpress.svg"],
    ["GitHub", "github.svg"], ["Firebase", "firebase.svg"], ["Vercel", "vercel.svg"], ["Cloudflare", "cloudflare.svg"],
  ],
];
