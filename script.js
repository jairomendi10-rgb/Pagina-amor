// =======================
// BOTÓN DE ENTRADA
// =======================

const loader = document.getElementById("loader");
const contenido = document.getElementById("contenido");
const entrar = document.getElementById("entrar");

entrar.addEventListener("click", () => {
    loader.style.display = "none";
    contenido.style.display = "block";
    actualizarContador();
});

// =======================
// CONTADOR
// =======================

const fechaInicio = new Date("2024-08-28T00:00:00");

function actualizarContador() {

    const ahora = new Date();

    const diferencia = ahora - fechaInicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    document.getElementById("tiempo").textContent = dias + " días juntos 🤍";
}

setInterval(actualizarContador, 1000);

// =======================
// CARTA
// =======================

const btnCarta = document.querySelector(".btnCarta");
const modal = document.getElementById("modalCarta");
const cerrar = document.getElementById("cerrarCarta");

btnCarta.addEventListener("click", () => {
    modal.style.display = "flex";
});

cerrar.addEventListener("click", () => {
    modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// =======================
// MÚSICA
// =======================

const musica = document.getElementById("musica");
const musicaBtn = document.getElementById("musicaBtn");

musicaBtn.addEventListener("click", () => {

    if (musica.paused) {

        musica.play();

        musicaBtn.textContent = "⏸️ Pausar música";

    } else {

        musica.pause();

        musicaBtn.textContent = "🎵 Nuestra canción";

    }

});

// =======================
// CORAZONES BLANCOS
// =======================

const contenedor = document.getElementById("corazones");

function crearCorazon() {

    const corazon = document.createElement("div");

    corazon.className = "corazon";

    corazon.innerHTML = "🤍";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.fontSize = (18 + Math.random() * 25) + "px";

    corazon.style.animationDuration = (5 + Math.random() * 4) + "s";

    contenedor.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 9000);

}

setInterval(crearCorazon, 350);