// ============================================
// FONDO INTERACTIVO: partículas conectadas
// Reacciona al mouse: al pasar cerca, las líneas 
// se atraen/repelen según la config
// ============================================
const colorParticulas = "#00ffcc";
window.tsParticles?.load("fondo-particulas", {
    fpsLimit: 60,
    // Mantener el fondo liviano en móviles y limitarlo a 300 puntos en monitores.
    responsive: [
        { maxWidth: 801, options: { particles: { number: { value: 50 } } } },
        { maxWidth: 1201, options: { particles: { number: { value: 110 } } } },
        { maxWidth: 1501, options: { particles: { number: { value: 165 } } } },
        { maxWidth: 1921, options: { particles: { number: { value: 240 } } } }
    ],
    particles: {
        number: { value: 300 },
        color: { value: colorParticulas }, // color de los puntos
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
}).then(animarConstelaciones);

// Los dos primeros puntos definen el eje de cada figura. Los demás se
// expresan en proporción a ese eje para reconocer giros y cambios de escala.
const patrones = [
    { nombre: "Casiopea", puntos: [[.22,.32],[.5,.04],[.76,.31]], trazos: [[0,2,3,4,1]] },
    { nombre: "Carro", puntos: [[.2,.02],[.37,.12],[.54,.13],[.65,.36],[.93,.28]], trazos: [[0,2,3,4,5,6,1,4]] },
    { nombre: "Cruz del Sur", puntos: [[.4,.36],[.4,-.36]], trazos: [[0,1],[2,3]] },
    { nombre: "Cefeo", puntos: [[.12,.46],[.58,.72],[.95,.43]], trazos: [[0,2,3,4,1,0]] },
    { nombre: "Corona Boreal", puntos: [[.1,.28],[.34,.46],[.64,.48],[.9,.29]], trazos: [[0,2,3,4,5,1]] },
    { nombre: "Delfín", puntos: [[.48,.04],[.72,-.15],[.78,.17]], trazos: [[0,2,3,1,4,2]] },
    { nombre: "Triángulo", puntos: [[.26,.32]], trazos: [[0,2,1,0]] }
];

function buscarFigura(particulas, patron, escala, zonaCentral) {
    // Agrupar por celdas para buscar vecinos sin recorrer toda la pantalla.
    const lado = 48 * escala;
    const celdas = new Map();
    const clave = (x, y) => Math.floor(x / lado) + 65536 * Math.floor(y / lado);
    for (const p of particulas) {
        const { x, y } = p.getPosition();
        const k = clave(x, y);
        if (!celdas.has(k)) celdas.set(k, []);
        celdas.get(k).push(p);
    }

    // Solo las celdas a 240 píxeles o menos pueden contener el otro extremo.
    function* extremos(origen) {
        const centro = clave(origen.x, origen.y);
        const radio = Math.ceil(240 * escala / lado);
        for (let i = -radio; i <= radio; i++) {
            for (let j = -radio; j <= radio; j++) {
                const celda = celdas.get(centro + i + j * 65536);
                if (celda) yield* celda;
            }
        }
    }

    let mejor = null;
    let minimo = Infinity;
    for (const a of particulas) {
        const origen = a.getPosition();
        for (const b of extremos(origen)) {
            const extremo = b.getPosition();
            const dx = extremo.x - origen.x;
            const dy = extremo.y - origen.y;
            const largo2 = dx * dx + dy * dy;
            if (largo2 < (120 * escala) ** 2 || largo2 > (240 * escala) ** 2) continue;
            const grupo = [a, b];
            let error = 0;
            for (const [u, v] of patron.puntos) {
                const x = origen.x + u * dx - v * dy;
                const y = origen.y + u * dy + v * dx;
                let distancia = largo2 * .09 ** 2;
                let vecino = null;
                const k = clave(x, y);
                for (let i = -1; i <= 1; i++) {
                    for (let j = -1; j <= 1; j++) {
                        const celda = celdas.get(k + i + j * 65536);
                        if (!celda) continue;
                        for (const p of celda) {
                            const pos = p.getPosition();
                            const d = (pos.x - x) ** 2 + (pos.y - y) ** 2;
                            if (d < distancia && !grupo.includes(p)) {
                                vecino = p;
                                distancia = d;
                            }
                        }
                    }
                }
                if (!vecino) break;
                grupo.push(vecino);
                error += distancia / largo2;
            }
            if (grupo.length !== patron.puntos.length + 2) continue;
            // Preferir figuras completas en un margen libre si hay varias coincidencias.
            if (zonaCentral && !grupo.every(p => p.getPosition().x < zonaCentral.left * escala)
                && !grupo.every(p => p.getPosition().x > zonaCentral.right * escala)) {
                error += 0.035;
            }
            if (error < minimo) {
                mejor = grupo;
                minimo = error;
            }
        }
    }
    return mejor;
}

function animarConstelaciones(fondo) {
    if (!fondo) return;
    const capa = document.createElement("canvas");
    capa.setAttribute("aria-hidden", "true");
    capa.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1";
    document.getElementById("fondo-particulas").after(capa);
    const ctx = capa.getContext("2d");
    const temaClaro = window.matchMedia("(prefers-color-scheme: light)");
    const activas = new Map();
    const duracion = 2000;
    const pausa = new Map();

    function finalizar(patron) {
        const { grupo, velocidades } = activas.get(patron);
        grupo.forEach((p, i) => {
            if (p.destroyed) return;
            p.velocity.x = velocidades[i].x;
            p.velocity.y = velocidades[i].y;
        });
        activas.delete(patron);
    }
    let siguiente = 0;
    let turno = 0;
    const contenido = document.querySelector("main");
    const obstaculos = document.querySelectorAll(
        ".menu-item, .tarjeta-proyecto, .tarjeta-herramienta, .Cursos img, .texto-imagen img, .formulario-contacto"
    );

    function dibujar(tiempo) {
        if (fondo.destroyed) {
            capa.remove();
            return;
        }
        const original = fondo.canvas.element;
        const escala = fondo.retina.pixelRatio;
        if (capa.width !== original.width || capa.height !== original.height) {
            capa.width = original.width;
            capa.height = original.height;
            for (const patron of activas.keys()) finalizar(patron);
        }
        // Alternar patrones para repartir el trabajo entre fotogramas.
        if (tiempo >= siguiente && activas.size < (original.width / escala <= 800 ? 1 : 2)) {
            siguiente = tiempo + 100;
            const patron = patrones[turno++ % patrones.length];
            if (!activas.has(patron) && tiempo >= (pausa.get(patron) ?? 0)) {
                const ocupadas = new Set([...activas.values()].flatMap(figura => figura.grupo));
                // Evitar que las figuras nacientes queden ocultas detrás de contenido opaco.
                const zonas = Array.from(obstaculos, elemento => elemento.getBoundingClientRect()).filter(r => r.bottom > 0 && r.top < innerHeight);
                const libres = fondo.particles.filter(p => {
                    if (p.destroyed || ocupadas.has(p)) return false;
                    const pos = p.getPosition();
                    const x = pos.x / escala;
                    const y = pos.y / escala;
                    return x >= 0 && y >= 0 && x < innerWidth && y < innerHeight &&
                        !zonas.some(r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);
                });
                const grupo = buscarFigura(libres, patron, escala, contenido.getBoundingClientRect());
                if (grupo) {
                    // Reducir la velocidad sin cambiar la dirección ni fijar posiciones.
                    const velocidades = grupo.map(p => ({ x: p.velocity.x, y: p.velocity.y }));
                    for (const p of grupo) {
                        p.velocity.x *= .15;
                        p.velocity.y *= .15;
                    }
                    activas.set(patron, { grupo, velocidades, inicio: tiempo });
                    pausa.set(patron, tiempo + duracion + 1200);
                }
            }
        }
        // Una capa vacía no necesita volver a borrarse.
        if (activas.size === 0) {
            requestAnimationFrame(dibujar);
            return;
        }
        ctx.clearRect(0, 0, capa.width, capa.height);
        ctx.lineWidth = 2.4 * escala;
        ctx.strokeStyle = colorParticulas;
        for (const [patron, { grupo, inicio }] of activas) {
            const edad = tiempo - inicio;
            if (edad >= duracion || grupo.some(p => p.destroyed)) {
                finalizar(patron);
                continue;
            }
            const posiciones = grupo.map(p => p.getPosition());
            // Evitar líneas que crucen toda la pantalla si un punto sale por un borde.
            if (posiciones.some(p => p.x < 0 || p.y < 0 || p.x > capa.width || p.y > capa.height)) {
                finalizar(patron);
                continue;
            }
            ctx.globalAlpha = Math.min(1, edad / 150, (duracion - edad) / 450);
            ctx.beginPath();
            for (const trazo of patron.trazos) {
                const inicio = posiciones[trazo[0]];
                ctx.moveTo(inicio.x, inicio.y);
                for (const indice of trazo.slice(1)) {
                    ctx.lineTo(posiciones[indice].x, posiciones[indice].y);
                }
            }
            if (temaClaro.matches) {
                ctx.save();
                ctx.strokeStyle = "#00685a";
                ctx.lineWidth = 4 * escala;
                ctx.stroke();
                ctx.restore();
            }
            ctx.stroke();
            ctx.save();
            ctx.fillStyle = colorParticulas;
            ctx.shadowBlur = 8 * escala;
            ctx.shadowColor = temaClaro.matches ? "#00685a" : colorParticulas;
            for (const p of posiciones) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3.5 * escala, 0, 2 * Math.PI);
                ctx.fill();
            }
            ctx.restore();
        }
        requestAnimationFrame(dibujar);
    }
    requestAnimationFrame(dibujar);
}
