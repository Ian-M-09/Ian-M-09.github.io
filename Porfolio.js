// 1. Inicialización de la librería EmailJS
window.emailjs?.init("hZAoI7xClx4xxxTPc");
// 2. Selección de elementos del DOM
const formulario = document.getElementById("form-contacto");// declara una variable de lectura
const textoEnviar = document.querySelector("#btn-enviar span");
const botonEnviar = document.getElementById("btn-enviar");// declara una variable de lectura
// document representa todo el arbol del documento html en momoria(EL DOM)
//getElementById busca en el html el elemento que tenga el id que esta entre parentecis y lo guarda en la variable formulario

const estadoEnvio = document.getElementById("estado-envio");

formulario.addEventListener("submit", async evento => {
    evento.preventDefault();
    if (botonEnviar.disabled) return;
    textoEnviar.textContent = traducir("Enviando…");
    botonEnviar.disabled = true;
    estadoEnvio.textContent = traducir("");
    try {
        await window.emailjs.sendForm("service_30bl28e", "template_ysjmcac", formulario);
        formulario.reset();
        estadoEnvio.dataset.estado = "exito";
        estadoEnvio.textContent = traducir("¡Mensaje enviado! Gracias por escribirme.");
    } catch (error) {
        estadoEnvio.dataset.estado = "error";
        estadoEnvio.textContent = traducir("No se pudo enviar el mensaje. Intentá de nuevo o escribime por LinkedIn.");
        console.error("Error EmailJS:", error);
    } finally {
        textoEnviar.textContent = traducir("Enviar mensaje");
        botonEnviar.disabled = false;
    }
});

formulario.addEventListener("input", () => { estadoEnvio.textContent = traducir(""); });

// Reservamos el espacio del texto para evitar saltos durante la animación.
function efectoEscribir(elemento, intervalo) {
    const texto = elemento.textContent.trim();
    const resto = document.createElement("span");
    resto.style.visibility = "hidden";
    const visible = document.createTextNode("");
    elemento.replaceChildren(visible, resto);
    const inicio = performance.now();
    function escribir(ahora) {
        const indice = 1 + Math.floor(Math.max(0, ahora - inicio) / intervalo);
        visible.data = texto.slice(0, indice);
        resto.textContent = texto.slice(indice);
        if (indice < texto.length) requestAnimationFrame(escribir);
        else resto.remove();
    }
    escribir(inicio);
}
// ============================================
// "TABLA" DE CERTIFICADOS
// Cada objeto = una fila. Cuando termine un 
// curso nuevo, solo agrego un objeto más acá,
// no toco el HTML ni el CSS.
// ============================================
// ============================================
// "TABLA" DE CERTIFICADOS
// ============================================
const certificados = [
    { titulo: "Certificado de Desarrollo con IA: de 0 a Producción", archivo: "assets/certificados/curso-01.jpg" },
    { titulo: "Certificado de Iniciación al desarrollo con IA — El Nuevo Programador", archivo: "assets/certificados/curso-04.jpg" },
    { titulo: "Certificado de Hacking ético: de 0 a Hackear Aplicaciones", archivo: "assets/certificados/curso-05.jpg" },
    { titulo: "Certificado de Ciberseguridad y hacking ético: detección de vulnerabilidades y defensa digital", archivo: "assets/certificados/curso-02.jpg" },
    { titulo: "Certificado de Iniciación a la IA — El Nuevo ChatGPT", archivo: "assets/certificados/curso-03.jpg" },
    // Nuevo curso: agregar un objeto más acá
];

// Selecciona el contenedor donde van los certificados
const contenedorCursos = document.querySelector(".Cursos");

// Dibuja las imágenes en el HTML a partir de la tabla
certificados.forEach(function (cert) {
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.src = cert.archivo;
    img.alt = cert.titulo;
    contenedorCursos.appendChild(img);
});

// Visor compartido por certificados y proyectos
const lightbox = document.getElementById("lightbox");
const vista = lightbox.querySelector(".vista");
const foto = document.getElementById("lightbox-img");
const navegacion = lightbox.querySelector(".visor-controles");
const [previa, proxima, zoom] = navegacion.querySelectorAll("button");
let avanzar;

function ajustarZoom(ampliada) {
    vista.classList.toggle("ampliada", ampliada);
    zoom.textContent = traducir(ampliada ? "Ajustar" : "Ampliar");
    vista.scrollLeft = (vista.scrollWidth - vista.clientWidth) / 2;
    vista.scrollTop = (vista.scrollHeight - vista.clientHeight) / 2;
}

function abrirLightbox(imagen, galeria) {
    navegacion.hidden = !galeria;
    avanzar = paso => {
        if (galeria) navegacion.querySelector("span").textContent = galeria(paso);
        foto.src = imagen.src;
        foto.alt = imagen.alt;
        ajustarZoom(false);
    };
    avanzar(0);
    lightbox.showModal();
}

document.querySelectorAll(".Cursos img").forEach(imagen => {
    imagen.addEventListener("click", () => abrirLightbox(imagen));
});
previa.onclick = () => avanzar(-1);
proxima.onclick = () => avanzar(1);
zoom.onclick = () => ajustarZoom(!vista.classList.contains("ampliada"));
foto.onclick = () => { if (!navegacion.hidden) zoom.click(); };
document.getElementById("lightbox-cerrar").onclick = () => lightbox.close();
lightbox.onclick = evento => {
    if (evento.target === lightbox || evento.target === vista) lightbox.close();
};
lightbox.onkeydown = evento => {
    if (navegacion.hidden || vista.classList.contains("ampliada")) return;
    if (evento.key === "ArrowLeft") avanzar(-1);
    if (evento.key === "ArrowRight") avanzar(1);
};
lightbox.onclose = () => {
    foto.removeAttribute("src");
    avanzar = null;
};

// ============================================
// "TABLA" DE HERRAMIENTAS
// icono: clase de Devicon (librería de íconos de 
// tecnologías, gratuita, cargada por CDN)
// categoria: "base" (con experiencia práctica) o 
// "aprendiendo" (en proceso, proyecto de gestión de clases)
// ============================================
const herramientas = [
    // --- Base ---
    { nombre: "C / C++",   icono: "devicon-cplusplus-plain",  etiqueta:"intermedio/avanzado", categoria: "base", descripcion: "Gestión manual de memoria, estructuras de datos, algoritmos." },
    { nombre: "JavaScript", icono: "devicon-javascript-plain", etiqueta:"intermedio/avanzado", categoria: "base", descripcion: "Manipulación del DOM, manejo de eventos y lógica de aplicaciones web." },
    { nombre: "Python",    icono: "devicon-python-plain",     etiqueta:"intermedio/avanzado", categoria: "base", descripcion: "Scripting, automatización, estructuras de datos nativas." },
    { nombre: "HTML",      icono: "devicon-html5-plain",      etiqueta: "avanzado", categoria: "base", descripcion: "Estructura semántica, accesibilidad, formularios." },
    { nombre: "CSS",       icono: "devicon-css3-plain",       etiqueta: "avanzado", categoria: "base", descripcion: "Flexbox, Grid, responsive design, transiciones." },
    { nombre: "Git",       icono: "devicon-git-plain",        etiqueta: "avanzado", categoria: "base", descripcion: "Ramas, merge, rebase, resolución de conflictos." },
    { nombre: "GitHub",    icono: "devicon-github-original",  etiqueta: "avanzado", categoria: "base", descripcion: "Repositorios remotos, Pull Requests, Codespaces." },
    { nombre: "VS Code",   icono: "devicon-vscode-plain",     etiqueta: "avanzado", categoria: "base", descripcion: "Editor principal, extensiones, debugging." },
    { nombre: "Bash/Zsh",  icono: "devicon-bash-plain",       etiqueta: "intermedio/avanzado", categoria: "base", descripcion: "Terminal, compilación, gestión de entornos." },

    // --- Aprendiendo ahora (proyecto de gestión de clases) ---
    { nombre: "React",     icono: "devicon-react-original",   etiqueta: "intermedio", categoria: "aprendiendo", descripcion: "Componentes, useState, props." },
    { nombre: "Next.js",   icono: "devicon-nextjs-plain",     etiqueta: "intermedio", categoria: "aprendiendo", descripcion: "App Router, rutas, estructura y build." },
    { nombre: "Tailwind CSS", icono: "devicon-tailwindcss-plain", etiqueta: "intermedio", categoria: "aprendiendo", descripcion: "Clases utilitarias en JSX." },
    { nombre: "Node.js",   icono: "devicon-nodejs-plain",     etiqueta: "intermedio", categoria: "aprendiendo", descripcion: "Entorno de ejecución para correr el proyecto." },
    { nombre: "npm",       icono: "devicon-npm-original-wordmark", etiqueta: "intermedio", categoria: "aprendiendo", descripcion: "Gestor de paquetes, scripts de desarrollo." },
    { nombre: "ESLint",    icono: "devicon-eslint-original",  etiqueta: "básico", categoria: "aprendiendo", descripcion: "Linter para errores y buenas prácticas." },
    { nombre: "Supabase",  icono: "devicon-supabase-plain",   etiqueta: "básico", categoria: "aprendiendo", descripcion: "Base de datos PostgreSQL y backend as a service." }
];

function dibujarTarjetas(lista, contenedor, colorBadge) {
    lista.forEach(function (h) {
        contenedor.innerHTML += `
            <div class="tarjeta-herramienta">
                <i class="${h.icono}"></i>
                <h3>${h.nombre}</h3>
                <p class="texto-xs">${h.descripcion}</p>
                <span class="badge-nivel" style="background-color: ${colorBadge}">${h.etiqueta}</span>
            </div>
        `;
    });
}
// Filtramos la tabla por categoría y dibujamos cada grupo en su contenedor

const herramientasBase = herramientas.filter(h => h.categoria === "base");
const herramientasAprendiendo = herramientas.filter(h => h.categoria === "aprendiendo");

dibujarTarjetas(herramientasBase, document.getElementById("grid-base"), "var(--color-secundario)");
dibujarTarjetas(herramientasAprendiendo, document.getElementById("grid-aprendiendo"), "var(--color-accion)");



// ===================
// "TABLA" DE PROYECTOS
// ===================
const proyectos = [
    {
        nombre: "Sistema de Gestión de Turnos",
        estado: "Terminado",
        descripcion: "En M&amp;R Academia, los alumnos eligen el día y la hora de su clase, pagan por transferencia y suben el comprobante. Cada profesor confirma los turnos desde su panel.",
        aplicacion: "El sistema también se puede adaptar a consultorios, peluquerías y talleres que cobran por adelantado.",
        stack: ["React", "Next.js", "Tailwind CSS", "Supabase", "Gemini API", "Netlify"],
        capturas: [
            { src: "assets/proyectos/mr/inicio.png", alt: "Inicio de M&R Academia y acceso a reservas" },
            { src: "assets/proyectos/mr/identificar.png", alt: "Identificación del alumno" },
            { src: "assets/proyectos/mr/materia.png", alt: "Selección de materia con el campo de DNI vacío" },
            { src: "assets/proyectos/mr/calendario.png", alt: "Calendario de clases, horario y duración" },
            { src: "assets/proyectos/mr/apuntes.png", alt: "Datos de cursada y carga de apuntes" },
            { src: "assets/proyectos/mr/pago.png", alt: "Confirmación y carga del comprobante" },
            { src: "assets/proyectos/mr/acceso.png", alt: "Acceso al panel docente" },
            { src: "assets/proyectos/mr/agenda.png", alt: "Agenda semanal y cupos disponibles" },
            { src: "assets/proyectos/mr/horarios.png", alt: "Configuración de horarios de clase" },
            { src: "assets/proyectos/mr/disponibilidad.png", alt: "Horarios cargados y ocupación" },
            { src: "assets/proyectos/mr/reservas.png", alt: "Reservas pendientes y próximas clases" },
            { src: "assets/proyectos/mr/materias.png", alt: "Gestión de materias y tarifas" },
            { src: "assets/proyectos/mr/alumnos.png", alt: "Registro y gestión de alumnos con datos ocultos" },
            { src: "assets/proyectos/mr/configuracion.png", alt: "Configuración de tarifas con los campos bancarios vacíos" },
            { src: "assets/proyectos/mr/limpieza.png", alt: "Resumen de archivos antiguos antes de la limpieza" },
            { src: "assets/proyectos/mr/resultado-limpieza.png", alt: "Confirmación del espacio liberado" },
            { src: "assets/proyectos/mr/logo.png", alt: "Presentación de M&R Academia" }
        ],
        demo: "https://m-r-academia.netlify.app/",
        repo: "https://github.com/Ian-M-09/sistema-turnos-clases"
    },
    {
        nombre: "RankedPass",
        premio: true,
        estado: "En desarrollo",
        descripcion: "Plataforma de scouting para esports, ganadora del Krakenthon 2026. Ofrece perfiles con estadísticas verificadas, informes de scouting con IA y compatibilidad entre jugadores y equipos.",
        aplicacion: "Los equipos aficionados y semiprofesionales pueden evaluar qué jugadores encajan en su plantel. Los jugadores pueden mostrar su rendimiento con datos de sus partidas.",
        stack: ["React", "Next.js", "Tailwind CSS", "Supabase", "Gemini API", "Riot API", "Vercel"],
        capturas: [
            { src: "assets/proyectos/rankedpass/portada.png", alt: "Inicio de RankedPass" },
            { src: "assets/proyectos/rankedpass/jugadores.png", alt: "Búsqueda de jugadores con filtros" },
            { src: "assets/proyectos/rankedpass/perfil.png", alt: "Perfil y estadísticas verificadas" },
            { src: "assets/proyectos/rankedpass/informe.png", alt: "Informe de rendimiento con IA" },
            { src: "assets/proyectos/rankedpass/actividad.png", alt: "Disponibilidad semanal del jugador" },
            { src: "assets/proyectos/rankedpass/equipos.png", alt: "Equipos que buscan jugadores" },
            { src: "assets/proyectos/rankedpass/torneos.png", alt: "Propuesta de torneos" }
        ],
        demo: "https://krakenthon2026.vercel.app/",
        repo: "https://github.com/Ian-M-09/Krakenthon_2026"
    }
    // Nuevo proyecto: agregar un objeto más acá cuando termine o empiece otro
];

const contenedorProyectos = document.querySelector(".grid-proyectos");

proyectos.forEach(function (p) {
    const tags = p.stack.map(t => `<span class="tag">${t}</span>`).join("");
    // El color del badge depende del estado del proyecto
    const claseEstado = p.estado === "Terminado" ? "badge-terminado" : "badge-en-desarrollo";
    contenedorProyectos.insertAdjacentHTML("beforeend", `
        <div class="tarjeta-proyecto">
            <span class="badge-estado ${claseEstado}">${p.estado}</span>
            <h3>${p.nombre}</h3>
            ${p.premio ? `<div class="premio">
                <svg class="icono" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 3h10v5a5 5 0 0 1-10 0ZM7 5H3q0 6 5 6m9-6h4q0 6-5 6m-4 2v7m-5 1h10"/></svg>
                <div><strong>Ganador del Krakenthon 2026</strong><small>Hackatón en Salta, Argentina</small></div>
            </div>` : ""}
            <div class="contenido-proyecto">
                <div class="detalle-proyecto">
                    <p>${p.descripcion}</p>
                    <p class="aplicacion-proyecto">${p.aplicacion}</p>
                    <div class="tags-stack">${tags}</div>
                </div>
            </div>
            <div class="enlaces-proyecto">
                <a href="${p.demo}" target="_blank" rel="noopener noreferrer">Ver sitio →</a>
                <a href="${p.repo}" target="_blank" rel="noopener noreferrer"><i class="devicon-github-original" aria-hidden="true"></i> Ver repositorio →</a>
            </div>
        </div>
    `);
    if (p.capturas.length) prepararGaleria(contenedorProyectos.lastElementChild, p.capturas);
});

// Dejar el desplazamiento vertical y el zoom en manos del navegador.
function activarDeslizamiento(elemento, mover) {
    let inicio;
    elemento.addEventListener("touchstart", evento => {
        inicio = evento.touches.length === 1 ? evento.touches[0] : null;
    }, { passive: true });
    elemento.addEventListener("touchcancel", () => { inicio = null; });
    elemento.addEventListener("touchend", evento => {
        if (!inicio) return;
        const fin = evento.changedTouches[0];
        const dx = fin.clientX - inicio.clientX;
        const dy = fin.clientY - inicio.clientY;
        inicio = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        if (evento.cancelable) evento.preventDefault();
        mover(dx < 0 ? 1 : -1);
    }, { passive: false });
}

activarDeslizamiento(foto, paso => {
    if (!navegacion.hidden && !vista.classList.contains("ampliada")) avanzar(paso);
});

function prepararGaleria(tarjeta, capturas) {
    const contenido = tarjeta.querySelector(".contenido-proyecto");
    const detalle = contenido.querySelector(".detalle-proyecto");
    contenido.insertAdjacentHTML("beforeend", `
        <div class="galeria" hidden>
            <button class="ampliar-captura" type="button" aria-label="Ampliar captura"><img alt=""></button>
            <div class="controles">
                <button type="button" aria-label="Captura anterior">←</button>
                <span aria-live="polite"></span>
                <button type="button" aria-label="Captura siguiente">→</button>
            </div>
        </div>`);
    contenido.insertAdjacentHTML("afterend", '<button class="ver-capturas" type="button" aria-expanded="false">Ver capturas</button>');
    const boton = contenido.nextElementSibling;
    const galeria = contenido.querySelector(".galeria");
    const imagen = galeria.querySelector("img");
    const controles = galeria.querySelector(".controles");
    const [anterior, siguiente] = controles.querySelectorAll("button");
    controles.hidden = capturas.length === 1;
    let indice = 0;
    let temporal = false;

    function mostrar(posicion) {
        indice = (posicion + capturas.length) % capturas.length;
        imagen.alt = traducir(capturas[indice].alt);
        imagen.src = capturas[indice].src;
        controles.querySelector("span").textContent = (indice + 1) + " / " + capturas.length;
    }

    function abrir(visible, vistaPrevia = false) {
        temporal = vistaPrevia;
        if (visible && galeria.hidden) mostrar(0);
        galeria.hidden = !visible;
        detalle.style.visibility = visible ? "hidden" : "";
        boton.setAttribute("aria-expanded", String(visible));
        boton.textContent = traducir(visible ? (temporal ? "Fijar capturas" : "Ver detalles") : "Ver capturas");
    }

    boton.addEventListener("pointerenter", evento => {
        if (evento.pointerType === "mouse" && galeria.hidden) abrir(true, true);
    });
    tarjeta.addEventListener("pointerleave", () => {
        if (temporal && !galeria.matches(":focus-within")) abrir(false);
    });
    boton.addEventListener("click", () => abrir(temporal || galeria.hidden));
    galeria.querySelector(".ampliar-captura").addEventListener("click", () => {
        abrir(true);
        abrirLightbox(imagen, paso => {
            mostrar(indice + paso);
            return controles.querySelector("span").textContent;
        });
    });
    activarDeslizamiento(imagen, paso => mostrar(indice + paso));
    anterior.addEventListener("click", () => mostrar(indice - 1));
    siguiente.addEventListener("click", () => mostrar(indice + 1));
    tarjeta.addEventListener("keydown", evento => {
        if (evento.key === "Escape" && !galeria.hidden) {
            abrir(false);
            boton.focus();
        }
    });
}

const progreso = document.getElementById("progreso");
document.getElementById("anio").textContent = new Date().getFullYear();

const menu = document.querySelector(".menu-rapido");
const volver = document.getElementById("volver");
const accesos = Array.from(menu.querySelectorAll("a"), enlace => ({
    enlace,
    seccion: document.querySelector(enlace.hash)
}));

let accesoActual;
function actualizarMenu() {
    const recorrido = document.documentElement.scrollHeight - window.innerHeight;
    const fraccion = recorrido > 0 ? Math.min(1, Math.max(0, window.scrollY / recorrido)) : 0;
    const barra = menu.getBoundingClientRect();
    const alFinal = window.scrollY >= recorrido - 2;
    const limite = barra.height + window.innerHeight * 0.2;
    let actual = accesos[0];
    for (const acceso of accesos) {
        if (acceso.seccion.getBoundingClientRect().top <= limite) actual = acceso;
    }
    if (alFinal) {
        // En tablets altas ambos enlaces pueden llegar al mismo punto de desplazamiento.
        const contacto = accesos.find(a => a.enlace.hash === "#contacto");
        const contactoVisible = contacto.seccion.getBoundingClientRect().top >= barra.height - 1;
        actual = location.hash === "#contacto" && contactoVisible ? contacto : accesos[accesos.length - 1];
    }
    progreso.style.transform = "scaleX(" + fraccion + ")";
    const ocultar = window.scrollY < window.innerHeight * 0.65;
    if (volver.hidden !== ocultar) volver.hidden = ocultar;
    if (actual !== accesoActual) {
        accesoActual?.enlace.removeAttribute("aria-current");
        actual.enlace.setAttribute("aria-current", "location");
        accesoActual = actual;
    }
}

let preferencia = "es";
try { preferencia = localStorage.getItem("idioma") || "es"; } catch {}
cambiarIdioma(preferencia === "en" ? "en" : "es");
document.querySelector(".idiomas").addEventListener("click", () => {
    document.getElementById("parrafo").textContent = idioma === "en" ? "Hi! I’m Ian, a Computer Engineering student. I enjoy building and maintaining computers as well as developing web applications. Right now, I focus on building systems that solve everyday problems." : "¡Hola! Soy Ian y estudio Ingeniería en Informática. Me interesa tanto armar y mantener equipos como desarrollar aplicaciones web. Hoy me enfoco en crear sistemas que resuelvan problemas concretos.";
    actualizarMenu();
});
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    efectoEscribir(document.getElementById("titulo-principal"), 50);
    const parrafo = document.getElementById("parrafo");
    efectoEscribir(parrafo, 1000 / parrafo.textContent.trim().length);
}



window.addEventListener("scroll", actualizarMenu, { passive: true });
window.addEventListener("resize", actualizarMenu);
window.addEventListener("hashchange", actualizarMenu);
window.addEventListener("load", actualizarMenu);
actualizarMenu();

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observador = new IntersectionObserver(entradas => {
        for (const entrada of entradas) {
            if (!entrada.isIntersecting) continue;
            entrada.target.classList.add("aparecer");
            observador.unobserve(entrada.target);
        }
    });
    document.querySelectorAll(".tarjeta-proyecto, .tarjeta-herramienta").forEach(tarjeta => observador.observe(tarjeta));
}
