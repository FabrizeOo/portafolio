// Todo el texto del sitio vive aquí. Cambiar la marca = editar este archivo.

export const site = {
  name: 'Fabrizio León',
  role: 'Full-Stack Developer',
  // En Vercel se usa el dominio de producción automáticamente; NEXT_PUBLIC_SITE_URL lo sobrescribe.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  description:
    'Portafolio de Fabrizio León, estudiante de Ingeniería de Sistemas (UTP, Lima). Webs con Next.js, APIs con FastAPI y Spring Boot, pipelines de datos con Spark. Todo publicado en producción.',
  location: { city: 'Lima, Perú', coords: '12.05°S 77.04°W', tz: 'America/Lima' },
};

export const contact = {
  whatsappNumber: '51953148729',
  whatsappDisplay: '+51 953 148 729',
  whatsappMessage: 'Hola Fabrizio, vi tu portafolio y me gustaría conversar contigo.',
  email: 'fabrizioj.leonpanduro@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fabrizioleonp',
  linkedinHandle: 'in/fabrizioleonp',
  github: 'https://github.com/FabrizeOo',
  githubUser: 'FabrizeOo',
  cv: '/CV_Fabrizio_Leon.pdf',
};

export const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

export const nav = [
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'contacto', label: 'Contacto' },
];

export const hero = {
  status: 'Disponible para prácticas y proyectos freelance',
  // La palabra entre * va en serif itálica.
  titleA: 'Del dato crudo',
  titleB: 'a la web en',
  titleWord: 'producción',
  sub: 'Soy Fabrizio, estudiante de Ingeniería de Sistemas en la UTP. Construyo sitios con Next.js, APIs con FastAPI y Spring Boot, y pipelines de datos con Spark. Y los publico: cada proyecto de esta página tiene un enlace que funciona.',
  ctaPrimary: 'Escríbeme por WhatsApp',
  ctaSecondary: 'Ver proyectos',
};

export const about = {
  eyebrow: 'Sobre mí',
  title: 'Full-stack, con hábitos de',
  titleWord: 'soporte',
  body: [
    'Empecé Ingeniería de Sistemas e Informática en 2021. Desde entonces he pasado por casi todas las capas: interfaces con animación, APIs con roles y JWT, bases de datos en Supabase y MongoDB, y limpieza de datos a escala con Spark.',
    'Lo que me diferencia es la mentalidad de soporte TI: pienso en qué pasa cuando algo falla. Por eso mis sitios salen con cabeceras de seguridad, validación con Zod, límites de uso y un script que revisa todo antes de publicar.',
  ],
  facts: [
    { k: 'Base', v: 'Lima, Perú (UTC−5)' },
    { k: 'Estudio', v: 'Ing. de Sistemas e Informática · UTP' },
    { k: 'Rol', v: 'Full-Stack Developer · Soporte TI' },
    { k: 'Enfoque', v: 'Web, datos y seguridad' },
  ],
};

// Comandos de la terminal interactiva.
export const terminal = {
  prompt: 'fabrizio@lima:~$',
  hint: 'Escribe un comando o toca uno:',
  commands: {
    whoami: ['Fabrizio León — estudiante de Ing. de Sistemas (UTP) · full-stack · soporte TI'],
    stack: [
      'lenguajes  → Python · JavaScript · TypeScript · Java · SQL',
      'frontend   → React · Next.js · Tailwind · Framer Motion · GSAP',
      'backend    → FastAPI · Spring Boot · REST · JWT',
      'datos      → PostgreSQL/Supabase · MongoDB · pandas · Spark',
    ],
    proyectos: [
      'utp-ia ............ asistente académico con Gemini + Telegram',
      'puchismo .......... comunidad de fútbol · quiniela · recompensas',
      'peru-conchuela .... sitio corporativo endurecido (CSP, HSTS)',
      'centinela-sismico . +80k sismos del USGS con Spark + MongoDB',
    ],
    contacto: ['whatsapp → +51 953 148 729', 'linkedin → in/fabrizioleonp', 'github   → FabrizeOo'],
    seguridad: ['OWASP Top 10 · CSP · HSTS · validación con Zod · rate limiting · auditoría pre-deploy'],
    ayuda: ['comandos: whoami · stack · proyectos · seguridad · contacto · clear'],
  } as Record<string, string[]>,
  boot: ['whoami', 'stack'],
};

// La línea que se dibuja sola al hacer scroll. Cada paso es un "commit".
export const timeline = {
  eyebrow: 'Trayectoria',
  title: 'Cinco años,',
  titleWord: 'un solo branch',
  steps: [
    {
      date: '2021',
      hash: 'a1f03c2',
      title: 'init: Ingeniería de Sistemas',
      body: 'Ingreso a Ingeniería de Sistemas e Informática en la Universidad Tecnológica del Perú.',
      tags: ['UTP', 'Sistemas', 'Informática'],
    },
    {
      date: 'Abr – Jul 2025',
      hash: '4be81d9',
      title: 'feat: HomeRescue',
      body: 'Plataforma que conecta personas con proveedores del hogar. Registro con roles y flujo completo de solicitudes.',
      tags: ['Roles', 'Auth', 'CRUD'],
    },
    {
      date: 'Ago – Dic 2025',
      hash: '7c2e9a0',
      title: 'research: Big Data en un hospital',
      body: 'Tesis aplicada. Migré datos de sistemas antiguos (DBF/SISMED) de 252k a 163k registros útiles, con consultas en menos de 10 s.',
      tags: ['pandas', 'Spark', 'Streamlit'],
    },
    {
      date: 'Abr – Jul 2026',
      hash: 'e05f7b1',
      title: 'feat: UTP IA + Portal Académico',
      body: 'Asistente con Gemini API y FastAPI, conectado a Telegram, con panel de métricas y acceso por roles (JWT).',
      tags: ['Gemini', 'FastAPI', 'JWT'],
    },
    {
      date: '2026',
      hash: '9d41c63',
      title: 'deploy: Puchismo y Perú Conchuela',
      body: 'Dos sitios reales en producción: una comunidad de fútbol con Supabase y una web corporativa con CSP, HSTS y auditoría automática.',
      tags: ['Next.js', 'Supabase', 'OWASP'],
    },
    {
      date: 'Nov 2026',
      hash: 'HEAD',
      title: 'feat: arquitectura hexagonal + NoSQL',
      body: 'Centinela Sísmico, LootRadar y Monitor Cripto: Spring Boot hexagonal, MongoDB Atlas y eventos en tiempo real (SSE).',
      tags: ['Spring Boot', 'MongoDB', 'SSE'],
    },
  ],
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  proof: string;
  stack: string[];
  image: string;
  imageAlt: string;
  live?: string;
  repo?: string;
};

export const projectsIntro = {
  eyebrow: 'Proyectos en producción',
  title: 'Cosas que puedes',
  titleWord: 'abrir',
  sub: 'Capturas tomadas de los sitios publicados. Cada tarjeta enlaza a la demo y al código.',
};

export const projects: Project[] = [
  {
    slug: 'utp-ia',
    title: 'UTP IA',
    kind: 'Asistente académico con IA',
    year: '2026',
    summary: 'Responde dudas de estudiantes, docentes y administradores sobre horarios, notas y trámites, usando información oficial de la UTP.',
    proof: 'Gemini API + FastAPI, bot de Telegram, panel con Chart.js y acceso por roles con JWT.',
    stack: ['Python', 'FastAPI', 'Gemini', 'JWT', 'Chart.js', 'Railway'],
    image: '/projects/utp-ia.png',
    imageAlt: 'Pantalla de acceso de UTP IA, asistente académico inteligente.',
    live: 'https://utpbot-academic-assistant.vercel.app',
    repo: 'https://github.com/FabrizeOo/utpbot-academic-assistant',
  },
  {
    slug: 'puchismo',
    title: 'Puchismo',
    kind: 'Comunidad de fútbol',
    year: '2026',
    summary: 'Partidos del día en horario de Lima, tablas de posiciones, quinielas con puntos, ranking y tienda de recompensas.',
    proof: 'Next.js + TypeScript, datos de football-data.org, Supabase, validación con Zod y dominio propio.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Zod', 'Framer Motion'],
    image: '/projects/puchismo.png',
    imageAlt: 'Portada de Puchismo: comunidad de fútbol con partidos, quiniela y recompensas.',
    live: 'https://www.puchismo.com',
    repo: 'https://github.com/FabrizeOo/puchismo',
  },
  {
    slug: 'conchuela',
    title: 'Perú Conchuela',
    kind: 'Sitio corporativo',
    year: '2026',
    summary: 'Página institucional rápida y atractiva para una concesión minera no metálica.',
    proof: 'Animaciones con GSAP, CSP y HSTS, formulario protegido contra bots y un script de auditoría antes de cada deploy.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'OWASP'],
    image: '/projects/conchuela.png',
    imageAlt: 'Portada del sitio de Perú Conchuela con una pila de conchuela natural.',
    live: 'https://per-conchuela.vercel.app',
    repo: 'https://github.com/FabrizeOo/per-conchuela',
  },
  {
    slug: 'pnp',
    title: 'Dashboard PNP',
    kind: 'Analítica de datos públicos',
    year: '2026',
    summary: 'Análisis de 7,3 millones de denuncias policiales del Perú (2018–2026) con filtros por año, región, distrito y tipo de hecho.',
    proof: 'PostgreSQL con funciones PL/pgSQL, ETL en Python y gráficos interactivos.',
    stack: ['PostgreSQL', 'PL/pgSQL', 'Python', 'Chart.js'],
    image: '/projects/negocios.png',
    imageAlt: 'Dashboard de análisis de denuncias policiales con KPIs y gráficos temporales.',
    live: 'https://bd-negocios.vercel.app',
    repo: 'https://github.com/FabrizeOo/BD_Negocios',
  },
  {
    slug: 'lootradar',
    title: 'LootRadar',
    kind: 'Ofertas de videojuegos en vivo',
    year: '2026',
    summary: 'Radar de ofertas de PC que consume la API de CheapShark, con estadísticas y comentarios de la comunidad en tiempo real.',
    proof: 'Spring Boot con arquitectura hexagonal, MongoDB con aggregation pipelines y Server-Sent Events.',
    stack: ['Java 21', 'Spring Boot', 'MongoDB', 'SSE', 'Docker'],
    image: '/projects/radar.png',
    imageAlt: 'LootRadar mostrando ofertas destacadas de videojuegos y estadísticas.',
    live: 'https://radar-ofertas-juegos-frontend.vercel.app',
    repo: 'https://github.com/FabrizeOo/radar-ofertas-juegos',
  },
  {
    slug: 'kajiko',
    title: 'Kajiko Bang',
    kind: 'Portafolio para un diseñador',
    year: '2026',
    summary: 'Sitio para un diseñador gráfico peruano que trabaja con artistas, streamers y marcas.',
    proof: 'React + TypeScript con dirección de arte propia y tipografía display.',
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    image: '/projects/kajikobang.png',
    imageAlt: 'Portada del portafolio de Kajiko Bang con tipografía roja sobre una calle nocturna.',
    live: 'https://kajikobangdesigner.vercel.app',
    repo: 'https://github.com/FabrizeOo/kajikobangdesigner',
  },
];

// Más proyectos en GitHub (sin captura).
export const moreProjects = [
  {
    title: 'Centinela Sísmico',
    body: 'Arquitectura Medallion sobre +80.000 sismos reales del USGS: limpieza con PySpark, energía en toneladas de TNT e índice de severidad.',
    stack: ['PySpark', 'MongoDB Atlas', 'Spring Boot'],
    repo: 'https://github.com/FabrizeOo/centinela-sismico-spark',
  },
  {
    title: 'Monitor Cripto & Foro',
    body: '1.500 criptomonedas con snapshots cada 90 s desde CoinPaprika y un foro en tiempo real.',
    stack: ['Java 21', 'MongoDB', 'SSE'],
    repo: 'https://github.com/FabrizeOo/monitor-cripto-foro',
  },
  {
    title: 'InvenPro',
    body: 'Gestión de inventarios en arquitectura de N capas, con automatizaciones en n8n.',
    stack: ['Angular 17', '.NET 9', 'Supabase', 'n8n'],
    repo: 'https://github.com/FabrizeOo/inventory-system',
  },
  {
    title: 'Asistencia facial',
    body: 'Control de asistencia por reconocimiento facial: cliente JavaFX + OpenCV y microservicio de IA en FastAPI.',
    stack: ['JavaFX', 'FastAPI', 'FaceNet'],
    repo: 'https://github.com/FabrizeOo/asistencia-reconocimiento-facial',
  },
  {
    title: 'FarmaSystem',
    body: 'Inventario de escritorio para farmacias con exportación a Excel y PDF y contraseñas con bcrypt.',
    stack: ['Java Swing', 'SQLite', 'Apache POI'],
    repo: 'https://github.com/FabrizeOo/farmacia-inventario',
  },
  {
    title: 'Flores Amarillas',
    body: 'Experiencia interactiva en Canvas a 60 FPS: un girasol con espiral de Fibonacci y enlaces personalizados.',
    stack: ['Canvas', 'JavaScript', 'CSS'],
    repo: 'https://github.com/FabrizeOo/f-amarillas',
    live: 'https://f-amarillas-ten.vercel.app',
  },
];

export const stack = {
  eyebrow: 'Stack',
  title: 'Herramientas que ya',
  titleWord: 'desplegué',
  groups: [
    { name: 'Lenguajes', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL'] },
    { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Chart.js', 'Angular'] },
    { name: 'Backend', items: ['FastAPI', 'Spring Boot', 'REST APIs', '.NET', 'Server-Sent Events'] },
    { name: 'Datos', items: ['PostgreSQL', 'Supabase', 'MongoDB', 'pandas', 'Apache Spark', 'Streamlit', 'ETL'] },
    { name: 'IA y seguridad', items: ['Gemini API', 'JWT', 'OWASP', 'CSP / HSTS', 'Zod', 'Rate limiting'] },
    { name: 'Despliegue', items: ['Vercel', 'Railway', 'Docker', 'Git / GitHub', 'n8n'] },
  ],
  numbers: [
    { value: '252k → 163k', label: 'registros limpiados en la tesis' },
    { value: '< 10 s', label: 'por consulta sobre el histórico' },
    { value: '80.000+', label: 'sismos del USGS procesados con Spark' },
    { value: '7,3 M', label: 'denuncias analizadas en el dashboard PNP' },
  ],
};

export const education = {
  eyebrow: 'Formación',
  school: 'Universidad Tecnológica del Perú',
  degree: 'Ingeniería de Sistemas e Informática',
  period: '2021 – Actualidad',
  certs: [
    { org: 'Fundación Romero – UPC', name: 'Design Thinking' },
    { org: 'Fundación Romero – UPC', name: 'Fundamentos de UX' },
    { org: 'Fundación Romero – UPC', name: 'Diseño y Experiencia de Usuario' },
    { org: 'Fundación Romero – UPC', name: 'Gestión ágil de proyectos (Scrum)' },
    { org: 'Santander Open Academy', name: 'Internet de las Cosas' },
    { org: 'freeCodeCamp', name: 'JavaScript' },
  ],
};

export const closing = {
  eyebrow: 'Contacto',
  title: '¿Construimos',
  titleWord: 'algo?',
  sub: 'Respondo más rápido por WhatsApp. Si prefieres algo formal, LinkedIn o correo.',
  wordmark: 'FABRIZIO LEÓN',
};
