// 1. Inicialización de la librería EmailJS
window.emailjs?.init("hZAoI7xClx4xxxTPc");
// 2. Selección de elementos del DOM
const formulario = document.getElementById("form-contacto");// declara una variable de lectura
const botonEnviar = document.getElementById("btn-enviar");// declara una variable de lectura
// document representa todo el arbol del documento html en momoria(EL DOM)
//getElementById busca en el html el elemento que tenga el id que esta entre parentecis y lo guarda en la variable formulario

// 3. Escuchar el evento de envío (submit)
formulario.addEventListener("submit", function(evento) {
    //espera las acciones del usuario. submit se dispara si el formulario se intenta enviar
    // 4. Detener la recarga por defecto
    evento.preventDefault();
    //cancela la recarga de la pagina y procesa el envio del formulario

    if (!window.emailjs) {
        alert("No se pudo cargar el servicio de correo. Recargá la página e intentá de nuevo.");
        return;
    }

    // 5. Estado de carga en el botón
    botonEnviar.innerText = "Enviando...";//.innerText modifica el texto que hay en el boton una vez enviado el correo
    botonEnviar.disabled = true;//.disabled desactiva el boton para que el usuario no mande mas de una vez el mismo correo

    // 6. Identificadores de EmailJS
    const serviceID = "service_30bl28e";//claves
    const templateID = "template_ysjmcac";//claves

    // 7. Envío de los datos del formulario
    emailjs.sendForm(serviceID, templateID, this)//sendFrom sube todo lo que haya en los campos del formulario
        .then(function() {//se ejecuta si el correo se envio correctamente
            // 8. Manejo de éxito
            alert("¡Correo enviado con éxito!");//genera una alerta
            formulario.reset();//reincia el formulario
            botonEnviar.innerText = "Enviar Mensaje";//corrige el texto del boton
            botonEnviar.disabled = false;//activa el boton de nuevo
        })
        .catch(function(error) {//se ejecuta si el mensaje no se pudo enviar
            // 9. Manejo de errores
            alert("Hubo un error al enviar el mensaje.");
            console.error("Error EmailJS:", error);
            botonEnviar.innerText = "Enviar Mensaje";
            botonEnviar.disabled = false;
        });
});

// Reservamos el espacio del texto para evitar saltos durante la animación.
function efectoEscribir(elemento, intervalo) {
    const texto = elemento.textContent.trim();
    const resto = document.createElement("span");
    resto.style.visibility = "hidden";
    const visible = document.createTextNode("");
    elemento.replaceChildren(visible, resto);
    let indice = 0;
    function escribir() {
        indice++;
        visible.data = texto.slice(0, indice);
        resto.textContent = texto.slice(indice);
        if (indice < texto.length) setTimeout(escribir, intervalo);
        else resto.remove();
    }
    escribir();
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    efectoEscribir(document.getElementById("titulo-principal"), 100);
    efectoEscribir(document.getElementById("parrafo"), 12);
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
    img.src = cert.archivo;
    img.alt = cert.titulo;
    contenedorCursos.appendChild(img);
});

// --- Lightbox: abrir certificados en grande ---

// Selecciona el modal, la imagen dentro del modal y el botón de cerrar
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCerrar = document.getElementById("lightbox-cerrar");

// Función para cerrar el modal (la recuperamos igual que la tenías)
function cerrarLightbox() {
    lightbox.classList.remove("activo");
    lightboxImg.src = ""; // limpia la imagen (evita que siga cargada de fondo)
}

// 👇 ESTA es la función que abre el lightbox — la recupero y la dejo
// declarada aparte para poder reutilizarla cada vez que se cree una imagen nueva
function abrirLightbox(imagen) {
    lightboxImg.src = imagen.src; // copia la imagen clickeada al modal
    lightboxImg.alt = imagen.alt; // copia la descripción de la imagen clickeada
    lightbox.classList.add("activo"); // muestra el modal
}

// Ahora sí: recién ACÁ seleccionamos las imágenes de certificados,
// porque en este punto del código ya fueron creadas por el forEach de arriba
const imagenesCursos = document.querySelectorAll(".Cursos img");

// A cada certificado le agrego el evento de clic para abrirlo en grande
imagenesCursos.forEach(function (imagen) {
    imagen.addEventListener("click", function () {
        abrirLightbox(imagen); // reutilizamos la función en vez de repetir el código
    });
});

// Cerrar con el botón "X"
lightboxCerrar.addEventListener("click", cerrarLightbox);

// Cerrar haciendo clic en el fondo oscuro (fuera de la imagen)
lightbox.addEventListener("click", function (evento) {
    if (evento.target === lightbox) {
        cerrarLightbox();
    }
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
        cerrarLightbox();
    }
});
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
        demo: "https://m-r-academia.netlify.app/",
        repo: "https://github.com/Ian-M-09/sistema-turnos-clases"
    },
    {
        nombre: "Krakethon",
        estado: "En desarrollo",
        descripcion: "Plataforma para buscar jugadores de League of Legends en América Latina, creada para Krakethon 2026. Usa estadísticas de la API de Riot y genera informes con inteligencia artificial.",
        aplicacion: "Los equipos aficionados y semiprofesionales pueden evaluar qué jugadores encajan en su plantel. Los jugadores pueden mostrar su rendimiento con datos de sus partidas.",
        stack: ["React", "Next.js", "Tailwind CSS", "Supabase", "Gemini API", "Riot API", "Vercel"],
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
    contenedorProyectos.innerHTML += `
        <div class="tarjeta-proyecto">
            <span class="badge-estado ${claseEstado}">${p.estado}</span>
            <h3>${p.nombre}</h3>
            <p>${p.descripcion}</p>
            <p class="aplicacion-proyecto"> ${p.aplicacion}</p>
            <div class="tags-stack">${tags}</div>
            <div class="enlaces-proyecto">
                <a href="${p.demo}" target="_blank" rel="noopener noreferrer">Ver sitio →</a>
                <a href="${p.repo}" target="_blank" rel="noopener noreferrer">Ver repositorio →</a>
            </div>
        </div>
    `;
});

// ============================================
// FONDO INTERACTIVO: partículas conectadas
// Reacciona al mouse: al pasar cerca, las líneas 
// se atraen/repelen según la config
// ============================================
window.tsParticles?.load("fondo-particulas", {
    fpsLimit: 60,
    particles: {
        number: { value: 50 }, // cantidad de puntos — 50 es liviano, no satura
        color: { value: "#00ffcc" }, // color de los puntos
        links: {
            enable: true,
            color: "#ff00ff", // color de las líneas que conectan puntos cercanos
            distance: 150,     // distancia máxima para que dos puntos se conecten
            opacity: 0.3
        },
        move: {
            enable: true,
            speed: 1 // velocidad de movimiento — lento
        },
        size: { value: 2 },
        opacity: { value: 0.5 }
    },
    interactivity: {
        events: {
            onHover: { enable: true, mode: "grab" } // al pasar el mouse, "atrapa" los puntos cercanos
        },
        modes: {
            grab: { distance: 140, links: { opacity: 0.6 } }
        }
    },
    background: { color: "transparent" } // usa el fondo que ya tengo en el CSS
});