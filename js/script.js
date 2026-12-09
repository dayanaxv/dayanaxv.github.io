/* =========================================
   INTRODUCCIÓN: APERTURA DE PUERTAS
========================================= */

const openingScreen = document.getElementById("openingScreen");
const enterButton = document.getElementById("enterButton");


/* =========================================
   ELEMENTOS DEL REPRODUCTOR
========================================= */

const music = document.getElementById("backgroundMusic");

const playPauseButton = document.getElementById("playPauseButton");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

const muteButton = document.getElementById("muteButton");

const progressBar = document.getElementById("progressBar");
const volumeControl = document.getElementById("volumeControl");

const currentTimeDisplay = document.getElementById("currentTime");
const durationDisplay = document.getElementById("duration");
const volumePercentage = document.getElementById("volumePercentage");

const playerStatus = document.getElementById("playerStatus");
const musicDisc = document.getElementById("musicDisc");


/* =========================================
   ABRIR INVITACIÓN Y COMENZAR MÚSICA
========================================= */

if (openingScreen && enterButton) {

    enterButton.addEventListener("click", () => {

        // Comenzar música al tocar el botón
        playMusic();

        // Abrir puertas
        openingScreen.classList.add("is-open");

        // Permitir desplazamiento
        document.body.classList.remove("no-scroll");

    });

}


/* =========================================
   CUENTA REGRESIVA
   19 DE DICIEMBRE DE 2026
   4:30 P. M.
========================================= */

const eventDate = new Date(
    "2026-12-19T16:30:00-06:00"
).getTime();


const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownMessage = document.getElementById("countdownMessage");


function formatNumber(number) {

    return String(number).padStart(2, "0");

}


function updateCountdown() {

    const now = Date.now();

    const distance = eventDate - now;

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownMessage.textContent =
            "¡La celebración ha comenzado!";

        return;

    }


    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );


    daysElement.textContent = formatNumber(days);
    hoursElement.textContent = formatNumber(hours);
    minutesElement.textContent = formatNumber(minutes);
    secondsElement.textContent = formatNumber(seconds);

    countdownMessage.textContent =
        "19 de diciembre de 2026";

}


updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================
   REPRODUCTOR MUSICAL
========================================= */

music.volume = 0.65;

let previousVolume = 0.65;


/* FORMATO DEL TIEMPO */

function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;

}


/* ACTUALIZAR INTERFAZ */

function updatePlayer() {

    const playing = !music.paused;

    playIcon.classList.toggle("hidden", playing);

    pauseIcon.classList.toggle("hidden", !playing);

    musicDisc.classList.toggle("playing", playing);


    if (playing) {

        playerStatus.textContent = "REPRODUCIENDO";

    } else if (music.currentTime > 0) {

        playerStatus.textContent = "EN PAUSA";

    } else {

        playerStatus.textContent = "LISTA PARA REPRODUCIR";

    }


    playPauseButton.setAttribute(
        "aria-label",
        playing ? "Pausar música" : "Reproducir música"
    );

}


/* REPRODUCIR MÚSICA */

async function playMusic() {

    try {

        await music.play();

        updatePlayer();

    } catch (error) {

        playerStatus.textContent =
            "TOCA PARA REPRODUCIR";

        console.warn(
            "No se pudo reproducir el audio:",
            error
        );

    }

}


/* BOTÓN PLAY / PAUSA */

playPauseButton.addEventListener("click", () => {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

    }

});


/* EVENTOS DE AUDIO */

music.addEventListener("play", updatePlayer);

music.addEventListener("pause", updatePlayer);

music.addEventListener("loadedmetadata", updateProgress);

music.addEventListener("timeupdate", updateProgress);


/* =========================================
   DETENER MÚSICA AL SALIR
========================================= */

function stopMusic() {

    if (!music.paused) {

        music.pause();

    }

}


/* Si el invitado cambia de pestaña o minimiza */

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        stopMusic();

    }

});


/* Si abandona o cierra la página */

window.addEventListener("pagehide", stopMusic);

window.addEventListener("beforeunload", stopMusic);


/* =========================================
   BARRA DE PROGRESO
========================================= */

function updateProgress() {

    const duration = music.duration;

    const current = music.currentTime;

    currentTimeDisplay.textContent = formatTime(current);


    if (Number.isFinite(duration) && duration > 0) {

        const percentage = (current / duration) * 100;

        progressBar.value = percentage;

        progressBar.style.background =
            `linear-gradient(
                to right,
                #789bb6 ${percentage}%,
                #dce6ed ${percentage}%
            )`;

        durationDisplay.textContent = formatTime(duration);

    }

}


/* ADELANTAR O RETROCEDER */

progressBar.addEventListener("input", () => {

    if (
        Number.isFinite(music.duration) &&
        music.duration > 0
    ) {

        music.currentTime =
            (Number(progressBar.value) / 100) *
            music.duration;

        updateProgress();

    }

});


/* =========================================
   CONTROL DE VOLUMEN
========================================= */

function updateVolume() {

    const volume = music.muted ? 0 : music.volume;

    volumeControl.value = music.volume;

    volumePercentage.textContent =
        `${Math.round(volume * 100)}%`;

    muteButton.textContent =
        volume === 0 ? "×" : "♫";

    volumeControl.style.background =
        `linear-gradient(
            to right,
            #789bb6 ${volume * 100}%,
            #dce6ed ${volume * 100}%
        )`;

}


volumeControl.addEventListener("input", () => {

    const value = Number(volumeControl.value);

    music.volume = value;

    music.muted = value === 0;

    if (value > 0) {

        previousVolume = value;

    }

    updateVolume();

});


/* SILENCIAR Y ACTIVAR */

muteButton.addEventListener("click", () => {

    if (music.muted || music.volume === 0) {

        music.muted = false;

        if (music.volume === 0) {

            music.volume = previousVolume || 0.65;

        }

    } else {

        previousVolume = music.volume;

        music.muted = true;

    }

    updateVolume();

});


/* =========================================
   ERRORES
========================================= */

music.addEventListener("error", () => {

    playerStatus.textContent =
        "ERROR AL CARGAR EL AUDIO";

});


/* =========================================
   INICIALIZACIÓN
========================================= */

updatePlayer();

updateVolume();

updateProgress();