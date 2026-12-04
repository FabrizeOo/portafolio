// Todo el texto del sitio vive aquí. Los datos salen del CV de Fabrizio y de sus certificados.

export const site = {
  name: 'Fabrizio León',
  role: 'Desarrollador full-stack',
  // En Vercel se usa el dominio de producción automáticamente; NEXT_PUBLIC_SITE_URL lo sobrescribe.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  description:
    'Fabrizio León, desarrollador full-stack en Lima. Estudiante de Ingeniería de Sistemas e Informática en la UTP. Proyectos con Next.js, FastAPI, Supabase y Python.',
  city: 'Lima, Perú',
  tz: 'America/Lima',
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
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'contacto', label: 'Contacto' },
];

export const hero = {
  status: 'Busco empleo o prácticas como desarrollador full-stack',
  name: 'Fabrizio León',
  role: 'Desarrollador full-stack',
  sub: 'Estudio Ingeniería de Sistemas e Informática en la UTP. Hago aplicaciones web completas: la interfaz, la API y la base de datos, y las dejo publicadas.',
  ctaPrimary: 'Escribirme por WhatsApp',
  ctaSecondary: 'Descargar CV',
};

export const about = {
  title: 'Sobre mí',
  body: [
    'Soy de Lima y estoy en Ingeniería de Sistemas e Informática en la Universidad Tecnológica del Perú desde 2021.',
    'Donde más cómodo me siento es en el desarrollo full-stack: armo el frontend con React y Next.js, el backend con FastAPI o Supabase, y me encargo de publicarlo. En mi tesis trabajé con datos de un hospital usando pandas y Spark, así que también puedo desempeñarme como analista de datos.',
    'Además busco oportunidades en soporte TI. Tengo certificados de Cisco en defensa de redes y seguridad de endpoints, y en mis proyectos aplico medidas de seguridad web: cabeceras CSP y HSTS, validación de datos y límites de uso.',
  ],
  looking: [
    { role: 'Desarrollador full-stack', note: 'Mi objetivo principal' },
    { role: 'Analista de datos', note: 'Python, SQL, pandas y Spark' },
    { role: 'Soporte TI', note: 'Redes y seguridad de endpoints' },
  ],
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  did: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  live?: string;
  liveLabel?: string;
  repo?: string;
};

export const projectsIntro = {
  title: 'Proyectos',
  sub: 'Cuatro proyectos publicados. Cada uno tiene su enlace y su código en GitHub.',
};

export const projects: Project[] = [
  {
    slug: 'utp-ia',
    title: 'UTP IA',
    kind: 'Asistente académico',
    year: '2026',
    summary: 'Asistente virtual para estudiantes, docentes y administradores de la UTP. Responde dudas sobre horarios, notas y trámites con información oficial de la universidad.',
    did: [
      'Creé el asistente con la API de Gemini y un backend en Python con FastAPI.',
      'Lo conecté a Telegram para que se pueda consultar desde el celular.',
      'Armé un panel de administración con Chart.js que muestra cuántas consultas llegan y sobre qué temas.',
      'Protegí el acceso con inicio de sesión por roles (JWT) y límites de uso.',
    ],
    stack: ['Python', 'FastAPI', 'Gemini API', 'JWT', 'Chart.js', 'Vercel', 'Railway'],
    image: '/projects/utp-ia.png',
    imageAlt: 'Pantalla de inicio de sesión de UTP IA.',
    live: 'https://utpbot-academic-assistant.vercel.app',
    repo: 'https://github.com/FabrizeOo/utpbot-academic-assistant',
  },
  {
    slug: 'puchismo',
    title: 'Puchismo',
    kind: 'Comunidad de fútbol',
    year: '2026',
    summary: 'Sitio de una comunidad futbolera: partidos del día, tablas de las ligas, quinielas con puntos y una tienda donde se canjean recompensas.',
    did: [
      'Lo desarrollé con Next.js, React, TypeScript y Tailwind CSS, adaptado a celular.',
      'Muestro los partidos en horario de Lima y las tablas de posiciones con datos de football-data.org.',
      'Implementé la quiniela, el ranking de puntos y la tienda de recompensas sobre Supabase.',
      'Validé los datos con Zod, puse límites de uso y lo publiqué con dominio propio.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Zod', 'Framer Motion'],
    image: '/projects/puchismo.png',
    imageAlt: 'Portada de Puchismo con los partidos del día.',
    live: 'https://www.puchismo.com',
    liveLabel: 'puchismo.com',
    repo: 'https://github.com/FabrizeOo/puchismo',
  },
  {
    slug: 'conchuela',
    title: 'Perú Conchuela',
    kind: 'Sitio de empresa',
    year: '2026',
    summary: 'Página institucional de una empresa. La idea era que cargara rápido, se viera bien y fuera segura para quien la visita.',
    did: [
      'La hice con HTML, CSS y JavaScript, con animaciones en GSAP.',
      'Configuré cabeceras de seguridad (CSP y HSTS) siguiendo OWASP para bloquear scripts externos y ataques como XSS.',
      'Protegí el formulario de contacto contra bots y datos maliciosos.',
      'Escribí un script que revisa la seguridad del sitio antes de cada publicación.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'OWASP', 'Vercel'],
    image: '/projects/conchuela.png',
    imageAlt: 'Portada del sitio de Perú Conchuela.',
    live: 'https://per-conchuela.vercel.app',
    repo: 'https://github.com/FabrizeOo/per-conchuela',
  },
  {
    slug: 'kajiko',
    title: 'Kajiko Bang',
    kind: 'Portafolio de un diseñador',
    year: '2026',
    summary: 'Portafolio para un diseñador gráfico peruano que trabaja con artistas, streamers y marcas.',
    did: ['Lo construí con React, TypeScript y Vite, y lo publiqué en Vercel.'],
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    image: '/projects/kajikobang.png',
    imageAlt: 'Portada del portafolio de Kajiko Bang.',
    live: 'https://kajikobangdesigner.vercel.app',
    repo: 'https://github.com/FabrizeOo/kajikobangdesigner',
  },
];

// La línea que se dibuja al hacer scroll.
export const timeline = {
  title: 'Trayectoria',
  steps: [
    {
      date: '2021',
      title: 'Ingreso a la UTP',
      body: 'Empiezo Ingeniería de Sistemas e Informática en la Universidad Tecnológica del Perú.',
      tags: ['UTP'],
    },
    {
      date: 'Abr – Jul 2025',
      title: 'HomeRescue',
      body: 'Plataforma que conecta personas con proveedores de servicios del hogar. Hice el registro de usuarios y proveedores con roles, y el flujo para pedir y atender un servicio.',
      tags: ['Roles', 'Autenticación'],
    },
    {
      date: 'Ago – Dic 2025',
      title: 'Tesis: Big Data en un hospital',
      body: 'Migré y limpié datos de sistemas antiguos (DBF/SISMED): de 252 mil a 163 mil registros útiles, y logré consultas en menos de 10 segundos.',
      tags: ['pandas', 'Spark', 'Streamlit'],
    },
    {
      date: 'Abr – Jul 2026',
      title: 'UTP IA y Portal Académico',
      body: 'Un asistente con IA conectado a Telegram y un portal donde docentes y alumnos gestionan su actividad, cada uno con sus permisos.',
      tags: ['FastAPI', 'Gemini API', 'JWT'],
    },
    {
      date: '2026',
      title: 'Puchismo y Perú Conchuela',
      body: 'Dos sitios publicados: una comunidad de fútbol con dominio propio y la web de una empresa.',
      tags: ['Next.js', 'Supabase', 'Seguridad web'],
    },
  ],
};

export const skills = {
  title: 'Habilidades',
  groups: [
    { name: 'Lenguajes', items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C#', 'SQL'], where: 'Proyectos propios y de la universidad' },
    { name: 'Frontend', items: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'Framer Motion', 'Chart.js', 'HTML y CSS'], where: 'Puchismo, Kajiko Bang, Perú Conchuela' },
    { name: 'Backend', items: ['FastAPI', 'Spring Boot', 'REST APIs', 'PostgreSQL / Supabase'], where: 'UTP IA, Puchismo' },
    { name: 'Datos', items: ['pandas', 'Apache Spark', 'Streamlit', 'Power BI', 'ETL'], where: 'Tesis de Big Data' },
    { name: 'IA, seguridad y despliegue', items: ['Gemini API', 'JWT', 'OWASP', 'Vercel', 'Railway', 'Render', 'Git y GitHub'], where: 'UTP IA, Perú Conchuela' },
  ],
};

export const education = {
  school: 'Universidad Tecnológica del Perú',
  degree: 'Ingeniería de Sistemas e Informática',
  period: '2021 – actualidad',
};

export const certificates = {
  title: 'Certificados',
  items: [
    { name: 'Google Cloud Engineering Certificate', org: 'Google Cloud Skills Boost', note: 'Computación y almacenamiento en la nube' },
    { name: 'Network Defense', org: 'Cisco Networking Academy' },
    { name: 'Endpoint Security', org: 'Cisco Networking Academy' },
    { name: 'JavaScript', org: 'freeCodeCamp' },
    { name: 'Getting Started with Artificial Intelligence', org: 'IBM' },
    { name: 'Project Management Fundamentals', org: 'IBM' },
    { name: 'Gestión ágil de proyectos (Scrum)', org: 'Fundación Romero – UPC' },
    { name: 'Design Thinking', org: 'Fundación Romero – UPC' },
    { name: 'Fundamentos de UX', org: 'Fundación Romero – UPC' },
    { name: 'Diseño y Experiencia de Usuario', org: 'Fundación Romero – UPC' },
    { name: 'Internet de las Cosas', org: 'Santander Open Academy' },
  ],
};

export const closing = {
  title: 'Contacto',
  sub: 'Si tienes una vacante o un proyecto, escríbeme. Por WhatsApp respondo más rápido; también estoy en LinkedIn y por correo.',
  wordmark: 'FABRIZIO LEÓN',
};
