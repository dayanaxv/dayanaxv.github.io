
// =============================================
// LENS STUDIO
// INVITACIÓN 02 - DAYANA ACOSTA CHÁVEZ
// =============================================


/* =============================================
   1. CONFIGURACIÓN
============================================= */

const invitationData = {

    celebrant: "Dayana Acosta Chávez",

    father: "Efraín Acosta Velázquez",

    mother: "María Emma Chávez Andrade",

    godfather: "Ramiro Rodríguez Olvera",

    godmother: "Lidia Chávez Chávez",

    // 19 de diciembre de 2026, hora local
    eventDate: new Date(2026, 11, 19, 0, 0, 0),

    musicFile: "assets/musica.mp3"

};


/* =============================================
   2. ELEMENTOS DEL DOM
============================================= */

const intro = document.getElementById("intro");

const openButton = document.getElementById("openInvitation");

const musicPlayer = document.getElementById("musicPlayer");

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


/* =============================================
   3. ABRIR INVITACIÓN
============================================= */

let invitationOpened = false;

openButton.addEventListener("click", () => {

    if (invitationOpened) {
        return;
    }

    invitationOpened = true;

    // Deshabilitar el botón para evitar dobles clics
    openButton.disabled = true;

    // Comenzar animación de las puertas
    intro.classList.add("opened");

    // Mostrar reproductor
    musicPlayer.classList.add("visible");

    // Intentar iniciar música directamente desde
    // la interacción del usuario
    playMusic();

    // Esperar a que termine la animación
    setTimeout(() => {

        intro.classList.add("hide");

        document.body.classList.remove("locked");

    }, 2100);

});


/* =============================================
   4. CUENTA REGRESIVA
============================================= */

const daysElement = document.getElementById("days");

const hoursElement = document.getElementById("hours");

const minutesElement = document.getElementById("minutes");

const secondsElement = document.getElementById("seconds");

const countdownMessage = document.getElementById("countdownMessage");


function updateCountdown() {

    const now = new Date();

    const difference = invitationData.eventDate.getTime() - now.getTime();


    if (difference <= 0) {

        daysElement.textContent = "00";

        hoursElement.textContent = "00";

        minutesElement.textContent = "00";

        secondsElement.textContent = "00";


        const sameDay =
            now.getFullYear() === invitationData.eventDate.getFullYear() &&
            now.getMonth() === invitationData.eventDate.getMonth() &&
            now.getDate() === invitationData.eventDate.getDate();


        countdownMessage.textContent = sameDay
            ? "¡Hoy es el gran día!"
            : "¡Gracias por acompañarme en este día tan especial!";

        return;

    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    daysElement.textContent = String(days).padStart(2, "0");

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");


    countdownMessage.textContent = "¡Te espero para celebrar juntos!";

}


// Ejecutar inmediatamente y después cada segundo
updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);


/* =============================================
   5. CONFIGURACIÓN DEL REPRODUCTOR
============================================= */

// Volumen inicial: 65 %
music.volume = 0.65;

volumeControl.value = 0.65;


// Memoria del último volumen antes de silenciar
let previousVolume = 0.65;


// Evitar saltos inesperados durante la carga
music.preload = "metadata";


/* =============================================
   6. FORMATO DEL TIEMPO
============================================= */

function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;

}


/* =============================================
   7. ACTUALIZAR BOTÓN DE REPRODUCCIÓN
============================================= */

function updatePlayButton() {

    if (music.paused) {

        playIcon.classList.remove("hidden");

        pauseIcon.classList.add("hidden");

        playPauseButton.setAttribute(
            "aria-label",
            "Reproducir música"
        );

        playPauseButton.setAttribute(
            "title",
            "Reproducir música"
        );

        musicPlayer.classList.remove("is-playing");

    } else {

        playIcon.classList.add("hidden");

        pauseIcon.classList.remove("hidden");

        playPauseButton.setAttribute(
            "aria-label",
            "Pausar música"
        );

        playPauseButton.setAttribute(
            "title",
            "Pausar música"
        );

        musicPlayer.classList.add("is-playing");

    }

}


/* =============================================
   8. ESTADO DEL REPRODUCTOR
============================================= */

function updatePlayerStatus() {

    if (music.error) {

        playerStatus.textContent = "ERROR AL CARGAR EL AUDIO";

        return;

    }

    if (music.paused) {

        if (music.currentTime > 0) {

            playerStatus.textContent = "EN PAUSA";

        } else {

            playerStatus.textContent = "LISTA PARA REPRODUCIR";

        }

    } else {

        playerStatus.textContent = "REPRODUCIENDO";

    }

}


/* =============================================
   9. REPRODUCIR MÚSICA
============================================= */

async function playMusic() {

    try {

        const playPromise = music.play();

        if (playPromise !== undefined) {

            await playPromise;

        }

        updatePlayButton();

        updatePlayerStatus();

    } catch (error) {

        updatePlayButton();

        playerStatus.textContent = "TOCA PARA REPRODUCIR";

        console.warn(
            "No fue posible iniciar la música automáticamente:",
            error
        );

    }

}


/* =============================================
   10. PAUSAR Y REANUDAR
============================================= */

function toggleMusic() {

    if (music.paused) {

        playMusic();

    } else {

        music.pause();

    }

}


playPauseButton.addEventListener("click", toggleMusic);


/* =============================================
   11. ACTUALIZAR TIEMPOS Y PROGRESO
============================================= */

function updateProgress() {

    const duration = music.duration;

    const currentTime = music.currentTime;


    currentTimeDisplay.textContent = formatTime(currentTime);

    if (Number.isFinite(duration) && duration > 0) {

        const progress = (currentTime / duration) * 100;

        progressBar.value = progress;

        progressBar.style.background =
            `linear-gradient(to right, #789bb6 ${progress}%, #dce6ed ${progress}%)`;

        durationDisplay.textContent = formatTime(duration);

    } else {

        progressBar.value = 0;

        durationDisplay.textContent = "0:00";

    }

}


// Cuando el audio carga sus datos
music.addEventListener("loadedmetadata", updateProgress);


// Mientras se reproduce
music.addEventListener("timeupdate", updateProgress);


/* =============================================
   12. ADELANTAR Y RETROCEDER CANCIÓN
============================================= */

progressBar.addEventListener("input", () => {

    if (
        Number.isFinite(music.duration) &&
        music.duration > 0
    ) {

        const percentage = Number(progressBar.value);

        music.currentTime =
            (percentage / 100) * music.duration;

        updateProgress();

    }

});


/* =============================================
   13. CONTROL DE VOLUMEN
============================================= */

function updateVolumeDisplay() {

    const volume = music.muted ? 0 : music.volume;

    volumePercentage.textContent =
        `${Math.round(volume * 100)}%`;


    volumeControl.style.background =
        `linear-gradient(to right, #789bb6 ${volume * 100}%, #dce6ed ${volume * 100}%)`;


    muteButton.textContent = music.muted || music.volume === 0
        ? "×"
        : "♫";


    muteButton.setAttribute(
        "aria-label",
        music.muted || music.volume === 0
            ? "Activar sonido"
            : "Silenciar música"
    );

    muteButton.setAttribute(
        "title",
        music.muted || music.volume === 0
            ? "Activar sonido"
            : "Silenciar música"
    );

}


// Escuchar cambios del volumen
volumeControl.addEventListener("input", () => {

    const newVolume = Number(volumeControl.value);

    music.volume = newVolume;

    music.muted = newVolume === 0;

    if (newVolume > 0) {

        previousVolume = newVolume;

    }

    updateVolumeDisplay();

});


/* =============================================
   14. SILENCIAR Y ACTIVAR SONIDO
============================================= */

muteButton.addEventListener("click", () => {

    if (music.muted || music.volume === 0) {

        music.muted = false;

        if (music.volume === 0) {

            music.volume = previousVolume || 0.65;

            volumeControl.value = music.volume;

        }

    } else {

        previousVolume = music.volume;

        music.muted = true;

    }

    updateVolumeDisplay();

});


/* =============================================
   15. EVENTOS DEL AUDIO
============================================= */

music.addEventListener("play", () => {

    updatePlayButton();

    updatePlayerStatus();

});


music.addEventListener("pause", () => {

    updatePlayButton();

    updatePlayerStatus();

});


music.addEventListener("volumechange", updateVolumeDisplay);


music.addEventListener("ended", () => {

    updateProgress();

    // El audio también tiene loop en HTML.
    // Este evento actualiza la interfaz si termina.

});


music.addEventListener("error", () => {

    playerStatus.textContent = "ERROR AL CARGAR EL AUDIO";

    updatePlayButton();

});


/* =============================================
   16. INICIALIZACIÓN
============================================= */

updatePlayButton();

updateVolumeDisplay();

updatePlayerStatus();

updateProgress();
