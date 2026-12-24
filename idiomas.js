// Textos del portfolio en inglés, con el español como idioma predeterminado.
const traducciones = new Map(Object.entries({
    "Certificado de Desarrollo con IA: de 0 a Producción": "AI Development Certificate — From Zero to Production",
    "Certificado de Iniciación al desarrollo con IA — El Nuevo Programador": "Introduction to AI Development Certificate — The New Programmer",
    "Certificado de Hacking ético: de 0 a Hackear Aplicaciones": "Ethical Hacking Certificate — From Basics to Application Hacking",
    "Certificado de Ciberseguridad y hacking ético: detección de vulnerabilidades y defensa digital": "Cybersecurity and Ethical Hacking Certificate — Vulnerability Detection and Digital Defense",
    "Certificado de Iniciación a la IA — El Nuevo ChatGPT": "Introduction to AI Certificate — The New ChatGPT",
    "Gestión manual de memoria, estructuras de datos, algoritmos.": "Manual memory management, data structures and algorithms.",
    "Manipulación del DOM, manejo de eventos y lógica de aplicaciones web.": "DOM manipulation, event handling and web application logic.",
    "Scripting, automatización, estructuras de datos nativas.": "Scripting, automation and built-in data structures.",
    "Estructura semántica, accesibilidad, formularios.": "Semantic markup, accessibility and forms.",
    "Flexbox, Grid, responsive design, transiciones.": "Flexbox, Grid, responsive design and transitions.",
    "Ramas, merge, rebase, resolución de conflictos.": "Branches, merging, rebasing and conflict resolution.",
    "Repositorios remotos, Pull Requests, Codespaces.": "Remote repositories, pull requests and Codespaces.",
    "Editor principal, extensiones, debugging.": "My main editor, extensions and debugging.",
    "Terminal, compilación, gestión de entornos.": "Terminal, compilation and environment management.",
    "Componentes, useState, props.": "Components, useState and props.",
    "App Router, rutas, estructura y build.": "App Router, routing, project structure and builds.",
    "Clases utilitarias en JSX.": "Utility classes in JSX.",
    "Entorno de ejecución para correr el proyecto.": "JavaScript runtime for running projects.",
    "Gestor de paquetes, scripts de desarrollo.": "Package management and development scripts.",
    "Linter para errores y buenas prácticas.": "Linting for errors and best practices.",
    "Base de datos PostgreSQL y backend as a service.": "PostgreSQL database and backend as a service.",
    "En M&R Academia, los alumnos eligen el día y la hora de su clase, pagan por transferencia y suben el comprobante. Cada profesor confirma los turnos desde su panel.": "At M&R Academia, students choose a class date and time, pay by bank transfer and upload their receipt. Teachers confirm bookings from their dashboard.",
    "El sistema también se puede adaptar a consultorios, peluquerías y talleres que cobran por adelantado.": "The system can also handle advance bookings and payments for clinics, salons and workshops.",
    "Inicio de M&R Academia y acceso a reservas": "M&R Academia homepage and booking options",
    "Identificación del alumno": "Student identification",
    "Selección de materia con el campo de DNI vacío": "Subject selection with an empty ID field",
    "Calendario de clases, horario y duración": "Class calendar, start time and duration",
    "Datos de cursada y carga de apuntes": "Course details and file uploads",
    "Confirmación y carga del comprobante": "Booking confirmation and receipt upload",
    "Acceso al panel docente": "Teacher sign-in",
    "Agenda semanal y cupos disponibles": "Weekly schedule and available spots",
    "Configuración de horarios de clase": "Class scheduling",
    "Horarios cargados y ocupación": "Published time slots and occupancy",
    "Reservas pendientes y próximas clases": "Pending bookings and upcoming classes",
    "Gestión de materias y tarifas": "Subjects and pricing",
    "Registro y gestión de alumnos con datos ocultos": "Student registration and management with personal details removed",
    "Configuración de tarifas con los campos bancarios vacíos": "Pricing settings with bank details removed",
    "Resumen de archivos antiguos antes de la limpieza": "Old files before cleanup",
    "Confirmación del espacio liberado": "Storage recovered after cleanup",
    "Presentación de M&R Academia": "M&R Academia welcome screen",
    "Plataforma de scouting para esports, ganadora del Krakenthon 2026. Ofrece perfiles con estadísticas verificadas, informes de scouting con IA y compatibilidad entre jugadores y equipos.": "An esports scouting platform that won Krakenthon 2026. It features verified player stats, AI scouting reports and player-to-team matching.",
    "Los equipos aficionados y semiprofesionales pueden evaluar qué jugadores encajan en su plantel. Los jugadores pueden mostrar su rendimiento con datos de sus partidas.": "Amateur and semi-professional teams can find players who fit their roster. Players can showcase their performance with match data.",
    "Inicio de RankedPass": "RankedPass homepage",
    "Búsqueda de jugadores con filtros": "Player search with filters",
    "Perfil y estadísticas verificadas": "Player profile and verified stats",
    "Informe de rendimiento con IA": "AI performance report",
    "Disponibilidad semanal del jugador": "Weekly player availability",
    "Equipos que buscan jugadores": "Teams recruiting players",
    "Propuesta de torneos": "Proposed tournament format",
    "Profundizar en React e incorporar TypeScript.": "Deepen my React skills and start using TypeScript.",
    "Construir arquitecturas backend escalables y APIs robustas, aprovechando la versatilidad de JavaScript para conectar interfaces con bases de datos relacionales como PostgreSQL.": "Build scalable backends and reliable APIs with JavaScript, connecting user interfaces to relational databases such as PostgreSQL.",
    "Express.js (para armar APIs más robustas con Node) y profundización en Docker (contenedores básicos).": "Build APIs with Express.js and learn more about Docker containers.",
    "ORM/Query Builders (como Prisma o Sequelize) o despliegue básico (Render, Vercel, Railway).": "Explore ORMs and query builders such as Prisma and Sequelize, and deploy apps on Render, Vercel or Railway.",
    "Modelado relacional complejo, optimización de consultas, indexación y diseño de bases de datos robustas para aplicaciones escalables.": "Study relational modeling, query optimization, indexing and database design for scalable applications.",
    "Incorporación de tipado estático sobre JavaScript para prevenir errores en tiempo de desarrollo y escribir código más predecible y mantenible.": "Use static typing to catch errors during development and write more predictable, maintainable JavaScript.",
    "Buenas prácticas de diseño modular (Clean Architecture / MVC), manejo seguro de datos, autenticación/autorización y protección contra vulnerabilidades web comunes.": "Practice modular design (Clean Architecture and MVC), secure data handling, authentication, authorization and protection against common web vulnerabilities.",
    "Consolidarme como Full Stack Developer, unificando el desarrollo de frontend moderno con backends escalables, seguros y conectados a bases de datos robustas.": "Become a full-stack developer building modern interfaces and secure, scalable backends backed by reliable databases.",
    "¡Hola! Soy Ian y estudio Ingeniería en Informática. Me interesa tanto armar y mantener equipos como desarrollar aplicaciones web. Hoy me enfoco en crear sistemas que resuelvan problemas concretos.": "Hi! I’m Ian, a Computer Engineering student. I enjoy building and maintaining computers as well as developing web applications. Right now, I focus on building systems that solve everyday problems.",
    "Ian Miño | Portfolio de desarrollo web": "Ian Miño | Web Development Portfolio",
    "Soy Ian Miño, estudiante de Ingeniería en Informática. Conocé M&R Academia, mi sistema de turnos, y RankedPass, ganador de Krakenthon 2026.": "I’m Ian Miño, a Computer Engineering student. Explore M&R Academia, my booking system, and RankedPass, winner of Krakenthon 2026.",
    "Inicio": "Home",
    "Proyectos": "Projects",
    "Herramientas": "Tools",
    "Cursos": "Courses",
    "Contacto": "Contact",
    "Mis redes": "Social links",
    "Accesos rápidos": "Quick links",
    "Disponible para proyectos y oportunidades laborales": "Open to projects and job opportunities",
    "Mis proyectos": "My projects",
    "Sistema de Gestión de Turnos": "Class booking system",
    "Terminado": "Completed",
    "En desarrollo": "In development",
    "Ganador del Krakenthon 2026": "Krakenthon 2026 winner",
    "Ver sitio →": "Visit site →",
    "Ver repositorio →": "View repository →",
    "Ver capturas": "View screenshots",
    "Fijar capturas": "Keep screenshots open",
    "Ver detalles": "View details",
    "Ampliar captura": "Enlarge screenshot",
    "Captura anterior": "Previous screenshot",
    "Captura siguiente": "Next screenshot",
    "Imagen ampliada": "Enlarged image",
    "Cerrar": "Close",
    "Ampliar": "Zoom in",
    "Ajustar": "Fit",
    "También puedo desarrollar:": "I also build",
    "Sistemas de turnos/citas": "Booking systems",
    "Formularios con backend": "Forms with backend integration",
    "Paneles de administración": "Admin dashboards",
    "Portfolios y sitios institucionales": "Portfolios and organization websites",
    "Integraciones con bases de datos": "Database integrations",
    "Ver todo en GitHub": "View all on GitHub",
    "Herramientas y lenguajes de programación": "Tools and programming languages",
    "Herramientas base": "Core tools",
    "Aprendiendo": "Currently learning",
    "intermedio/avanzado": "intermediate/advanced",
    "avanzado": "advanced",
    "intermedio": "intermediate",
    "básico": "basic",
    "Lo que quiero aprender y profundizar": "What I’m learning next",
    "Frontend moderno:": "Modern frontend:",
    "Backend y arquitectura:": "Backend and architecture:",
    "Bases de datos / Cloud:": "Databases and cloud:",
    "Arquitectura de Software y Seguridad:": "Software architecture and security:",
    "Objetivo a mediano plazo:": "Medium-term goal:",
    "Cursos completados": "Completed courses",
    "Desarrollo Web — Universidad Nacional de Salta (UNSa)": "Web Development — Universidad Nacional de Salta (UNSa)",
    "Curso finalizado y aprobado.": "Course completed and passed.",
    "Certificado en trámite": "Certificate pending",
    "Mi contacto:": "Contact me",
    "Tu nombre:": "Your name",
    "Tu correo:": "Your email",
    "Mensaje:": "Message",
    "Escribe tu nombre": "Enter your name",
    "ejemplo@correo.com": "name@example.com",
    "Escribe tu mensaje...": "Enter your message...",
    "Enviar mensaje": "Send message",
    "Enviando…": "Sending…",
    "¡Mensaje enviado! Gracias por escribirme.": "Message sent! Thanks for reaching out.",
    "No se pudo enviar el mensaje. Intentá de nuevo o escribime por LinkedIn.": "Couldn’t send your message. Please try again or contact me on LinkedIn.",
    "Descargar CV": "Download résumé (Spanish)",
    "Diseñado y desarrollado por mí. Todos los derechos reservados": "Designed and developed by me. All rights reserved.",
    "Volver al inicio": "Back to top",
    "mi rostro": "Portrait of Ian Miño",
    "Idioma": "Language",
    "Experiencia": "Experience",
    "Actualmente": "Current",
    "Desarrollador web independiente": "Independent web developer",
    "Desarrollo sitios y aplicaciones web con React y Next.js. Diseño las pantallas, conecto los formularios con la base de datos y publico los proyectos en Netlify.": "I build websites and web apps with React and Next.js. I design interfaces, connect forms to the database and deploy projects on Netlify.",
    "Para M&R Academia armé un sistema donde los alumnos pueden elegir un horario y subir el comprobante de pago. También desarrollé un panel para que cada profesor gestione su disponibilidad y confirme las reservas.": "For M&R Academia, I built a booking system where students can choose a time and upload proof of payment. I also built a dashboard where teachers manage their availability and confirm bookings.",
    "Ver mis proyectos": "View my projects",
    "Profesor particular de programación": "Private programming tutor",
    "Doy clases particulares de Python a estudiantes de la Universidad Católica de Salta (UCASAL). Trabajamos la lógica de programación y resolvemos ejercicios paso a paso.": "I tutor students from Universidad Católica de Salta (UCASAL) in Python. We work on programming logic and solve exercises step by step.",
    "Docencia": "Teaching",
    "Ver ejercicios en GitHub": "View exercises on GitHub",
    "Hackatón en Salta, Argentina": "Hackathon in Salta, Argentina"
}));
const originales = new Map([...traducciones].map(([es, en]) => [en, es]));
let idioma = "es";

function traducir(texto) {
    return idioma === "en" ? traducciones.get(texto) ?? texto : texto;
}

function cambiarIdioma(nuevo) {
    idioma = nuevo;
    document.documentElement.lang = idioma;
    const diccionario = idioma === "en" ? traducciones : originales;
    document.title = diccionario.get(document.title) ?? document.title;
    const nodos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (nodos.nextNode()) {
        const nodo = nodos.currentNode;
        const clave = nodo.data.trim();
        if (diccionario.has(clave)) nodo.data = nodo.data.replace(clave, diccionario.get(clave));
    }
    document.querySelectorAll("[alt], [aria-label], [placeholder], [title], meta[name=description]").forEach(el => {
        for (const atributo of ["alt", "aria-label", "placeholder", "title", "content"]) {
            const valor = el.getAttribute(atributo);
            if (diccionario.has(valor)) el.setAttribute(atributo, diccionario.get(valor));
        }
    });
    document.querySelectorAll(".idiomas button").forEach(b => {
        b.setAttribute("aria-pressed", String(b.lang === idioma));
    });
    try { localStorage.setItem("idioma", idioma); } catch {}
}

document.querySelectorAll(".idiomas button").forEach(b => {
    b.addEventListener("click", () => cambiarIdioma(b.lang));
});
