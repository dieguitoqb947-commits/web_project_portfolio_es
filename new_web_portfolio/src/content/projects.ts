export type Project = {
  slug: string;
  title: string;
  label: string;
  category: 'web-app' | 'web-page';
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  repositoryUrl?: string;
  demoCredentials?: {
    email: string;
    password: string;
  };
};

export const projects: Project[] = [
  {
    slug: 'skills-hub',
    title: 'Skills Hub',
    label: 'Proyecto full-stack',
    category: 'web-app',
    image: '/images/skillshub.png',
    imageAlt: 'Skills Hub, plataforma full-stack de contratación por habilidades',
    description:
      'Proyecto final full-stack de TripleTen para contratar por habilidades: cada profesional publica una compensación base en su moneda y la empresa la convierte a dólares para enviar una oferta por encima de ese piso. Integra la Frankfurter API (11 monedas) con manejo de errores HTTP y de red, cuentas de empresa con JWT y bcrypt, validación antes del controlador, Helmet y Winston.',
    technologies: ['React', 'Node.js', 'Frankfurter API', 'JWT', 'bcrypt', 'Helmet', 'Winston'],
    demoUrl: 'https://project-skillshub-01-client.vercel.app',
    repositoryUrl: 'https://github.com/dieguitoqb947-commits/project-skillshub-01',
  },
  {
    slug: 'around-the-us',
    title: 'Around the U.S.',
    label: 'Proyecto full-stack',
    category: 'web-app',
    image: '/images/appwebviajes.png',
    imageAlt: 'Around the U.S., aplicación full-stack para compartir lugares',
    description:
      'Aplicación full-stack para compartir lugares mediante tarjetas: registro e inicio de sesión, edición de perfil y avatar, y alta, me gusta y eliminación de tarjetas propias. Autenticación con JWT, contraseñas con hash (bcrypt), rutas protegidas en el cliente, limitación de solicitudes y CORS. Stack: React, TypeScript, Vite, Node.js, Express y MongoDB.',
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt'],
    demoUrl: 'https://web-project-around-full-client-mu.vercel.app',
    repositoryUrl: 'https://github.com/dieguitoqb947-commits/web_project_around_full',
    demoCredentials: {
      email: 'test@email.com',
      password: 'user123456789',
    },
  },
  {
    slug: 'snapone',
    title: 'SnapOne',
    label: 'Proyecto full-stack',   
    category: 'web-app',
    image: '/images/snapone.png',
    imageAlt: 'SnapOne, libreta web full-stack con corrección de notas',
    description:
      'Libreta web con cuentas de usuario: cuadernos y notas privados, etiquetas y papelera con recuperación. Al guardar conserva el original y genera una versión corregida con LanguageTool y reglas propias en el servidor; la nota se guarda aunque el corrector no responda. Stack: React, Vite, Node.js, Express, TypeScript, MongoDB, JWT y bcrypt.',
    technologies: ['React', 'Vite', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'JWT', 'bcrypt', 'LanguageTool'],
    demoUrl: 'https://lat-web-notes-full-wxbr.vercel.app',
    repositoryUrl: 'https://github.com/dieguitoqb947-commits/snap-one-project',
    demoCredentials: {
      email: 'test@email.com',
      password: 'user123456789',
    },
  },
  {
    slug: 'triplepeaks-cafeteria',
    title: 'TriplePeaks Cafetería',
    label: 'Landing page responsiva',
    category: 'web-page',
    image: '/images/Rectangle 3.png',
    imageAlt: 'Landing page de TriplePeaks Cafetería',
    description:
      'Landing page responsiva para una cafetería creada con HTML semántico y Flexbox. Resuelve la necesidad de presentar la marca de forma clara en desktop y móvil, con secciones ordenadas y un formulario funcional. Me permitió reforzar maquetación responsive, estructura semántica y organización de componentes visuales.',
    technologies: ['HTML5', 'CSS3', 'Flexbox'],
    demoUrl: 'https://dieguitoqb947-commits.github.io/web_project_coffeeshop_es/',
    repositoryUrl: 'https://github.com/dieguitoqb947-commits?tab=repositories',
  },
  {
    slug: 'aplicacion-de-gastos',
    title: 'Aplicación de Gastos',
    label: 'Aplicacion web',
    category: 'web-app',
    image: '/images/appgastos.png',
    imageAlt: 'Aplicación de control de gastos',
    description:
      'Aplicación de control de gastos hecha con JavaScript. Permite agregar, editar, eliminar y filtrar movimientos por categoría, con persistencia en localStorage para no perder la información entre sesiones. Aquí reforcé lógica de estado, manipulación del DOM y manejo de datos persistentes.',
    technologies: ['JavaScript', 'DOM', 'localStorage'],
    demoUrl: 'https://web-project-expenses-es.vercel.app/',
    repositoryUrl: 'https://github.com/dieguitoqb947-commits/web_project_expenses_es',
  },
  {
    slug: 'ticket-generator',
    
    title: 'Ticket Generator',
    label: 'Aplicación web',
    category: 'web-app',
    image: '/images/tickets.png',
    imageAlt: 'Formulario de Ticket Generator',
    secondaryImage: '/images/ticketGenerated.png',
    secondaryImageAlt: 'Ticket generado por Ticket Generator',
    description:
      'App que genera tickets con número serial aleatorio y valida los datos del usuario antes de mostrar el resultado. Presenta dos vistas, una de captura y otra del ticket final, para representar el flujo completo de forma clara. Me ayudó a reforzar validación, generación de datos dinámicos y diseño de vistas alternas dentro de una misma experiencia.',
    technologies: ['JavaScript', 'React'],
    demoUrl: 'https://ticket-generator-neon-eight.vercel.app/',
    repositoryUrl: 'https://github.com/dieguitoqb947-commits/ticket-generator',
  },
];
