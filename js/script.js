
(() => {

  'use strict';


  // ELEMENTOS PRINCIPALES

  const intro = document.getElementById('intro');

  const openButton = document.getElementById('openInvitation');

  const invitation = document.getElementById('invitation');

  const audio = document.getElementById('backgroundMusic');

  const musicButton = document.getElementById('musicToggle');

  const musicIcon = document.getElementById('musicIcon');

  const musicLabel = document.getElementById('musicLabel');

  const musicStatus = document.getElementById('musicStatus');


  // ELEMENTOS DE LA GALERÍA

  const lightbox = document.getElementById('lightbox');

  const lightboxImage = document.getElementById('lightboxImage');

  const lightboxClose = document.getElementById('lightboxClose');


  // VARIABLES DE CONTROL

  let invitationOpened = false;

  let userPausedMusic = false;

  let wasPlayingBeforeLeaving = false;

  let statusTimer = null;



  // MENSAJE DEL REPRODUCTOR

  function showMusicStatus(message) {

    musicStatus.textContent = message;

    musicStatus.classList.add('show');

    window.clearTimeout(statusTimer);

    statusTimer = window.setTimeout(() => {

      musicStatus.classList.remove('show');

    }, 3600);

  }



  // ACTUALIZAR BOTÓN DE MÚSICA

  function updateMusicButton() {

    const playing = !audio.paused && !audio.ended;

    musicButton.classList.toggle('is-playing', playing);

    musicButton.setAttribute('aria-pressed', String(playing));

    musicButton.setAttribute(
      'aria-label',
      playing ? 'Pausar música' : 'Reproducir música'
    );

    musicIcon.textContent = playing ? 'Ⅱ' : '♫';

    musicLabel.textContent = playing
      ? 'Pausar música'
      : 'Reproducir música';

  }



  // REPRODUCIR MÚSICA

  async function playMusic(showMessage = false) {

    try {

      await audio.play();

      userPausedMusic = false;

      updateMusicButton();

      if (showMessage) {

        showMusicStatus('La música está reproduciéndose.');

      }

      return true;

    } catch (error) {

      updateMusicButton();

      showMusicStatus(
        'Toca el botón de música para comenzar o continuar la reproducción.'
      );

      return false;

    }

  }



  // PAUSAR MÚSICA

  function pauseMusic({ byUser = false, message = '' } = {}) {

    if (byUser) {

      userPausedMusic = true;

    }

    audio.pause();

    updateMusicButton();

    if (message) {

      showMusicStatus(message);

    }

  }



  // ABRIR INVITACIÓN

  openButton.addEventListener('click', async () => {

    if (invitationOpened) return;

    invitationOpened = true;

    document.body.classList.remove('locked');

    invitation.classList.add('visible');

    invitation.setAttribute('aria-hidden', 'false');

    musicButton.hidden = false;

    intro.classList.add('opening');


    // La música comienza después de la acción del usuario.

    await playMusic();


    // Termina la animación de las puertas.

    window.setTimeout(() => {

      intro.classList.add('is-open');

      intro.setAttribute('aria-hidden', 'true');

      document.getElementById('inicio').scrollIntoView({

        behavior: 'smooth',

        block: 'start'

      });

    }, 850);

  });



  // BOTÓN PARA PAUSAR Y REANUDAR

  musicButton.addEventListener('click', async () => {

    if (audio.paused) {

      await playMusic(true);

    } else {

      pauseMusic({

        byUser: true,

        message: 'La música está en pausa.'

      });

    }

  });



  // EVENTOS DEL AUDIO

  audio.addEventListener('play', updateMusicButton);

  audio.addEventListener('pause', updateMusicButton);

  audio.addEventListener('ended', updateMusicButton);


  // ERROR DE ARCHIVO DE MÚSICA

  audio.addEventListener('error', () => {

    showMusicStatus(
      'No se encontró musica/1.mp3. Revisa que el archivo exista y tenga ese nombre.'
    );

    updateMusicButton();

  });



  // DETECTAR CUANDO LA PERSONA CAMBIA DE PESTAÑA
  // O SALE DE LA INVITACIÓN

  document.addEventListener('visibilitychange', async () => {

    if (!invitationOpened) return;


    // CUANDO SALE DE LA PESTAÑA

    if (document.hidden) {

      wasPlayingBeforeLeaving = !audio.paused && !userPausedMusic;

      if (wasPlayingBeforeLeaving) {

        try {

          sessionStorage.setItem(
            'dayanaMusicTime',
            String(audio.currentTime)
          );

        } catch (_) {}


        pauseMusic({

          message: 'Música pausada mientras estás fuera de la invitación.'

        });

      }

      return;

    }


    // CUANDO REGRESA A LA INVITACIÓN

    if (wasPlayingBeforeLeaving && !userPausedMusic) {

      try {

        const savedTime = sessionStorage.getItem('dayanaMusicTime');

        if (
          savedTime !== null &&
          Number.isFinite(Number(savedTime))
        ) {

          audio.currentTime = Number(savedTime);

        }

      } catch (_) {}


      const resumed = await playMusic();

      if (!resumed) {

        showMusicStatus(
          'Ya regresaste. Toca el botón para continuar la música.'
        );

      }

      wasPlayingBeforeLeaving = false;

    }

  });



  // DETECTAR CUANDO EL NAVEGADOR OCULTA LA PÁGINA
  // O LA COLOCA EN CACHÉ

  window.addEventListener('pagehide', () => {

    if (!audio.paused && !userPausedMusic) {

      wasPlayingBeforeLeaving = true;

      try {

        sessionStorage.setItem(
          'dayanaMusicTime',
          String(audio.currentTime)
        );

      } catch (_) {}


      audio.pause();

    }

  });



  // DETECTAR CUANDO SE REGRESA A LA PÁGINA

  window.addEventListener('pageshow', async (event) => {

    if (
      !invitationOpened ||
      !wasPlayingBeforeLeaving ||
      userPausedMusic
    ) {

      return;

    }


    if (event.persisted && !document.hidden) {

      try {

        const savedTime = sessionStorage.getItem('dayanaMusicTime');

        if (
          savedTime !== null &&
          Number.isFinite(Number(savedTime))
        ) {

          audio.currentTime = Number(savedTime);

        }

      } catch (_) {}


      await playMusic();

      wasPlayingBeforeLeaving = false;

    }

  });



  // CUENTA REGRESIVA
  // SÁBADO 19 DE DICIEMBRE DE 2026 A LAS 08:00 H

  const eventDate = new Date(
    '2026-12-19T08:00:00-06:00'
  ).getTime();


  const countdownParts = {

    days: document.getElementById('days'),

    hours: document.getElementById('hours'),

    minutes: document.getElementById('minutes'),

    seconds: document.getElementById('seconds')

  };



  // ACTUALIZAR CUENTA REGRESIVA

  function updateCountdown() {

    const difference = eventDate - Date.now();


    if (difference <= 0) {

      Object.values(countdownParts).forEach((element) => {

        element.textContent = '00';

      });

      document.querySelector('.countdown-date').textContent =
        '¡Hoy es un día muy especial!';

      return;

    }


    const days = Math.floor(
      difference / 86400000
    );

    const hours = Math.floor(
      (difference % 86400000) / 3600000
    );

    const minutes = Math.floor(
      (difference % 3600000) / 60000
    );

    const seconds = Math.floor(
      (difference % 60000) / 1000
    );


    countdownParts.days.textContent =
      String(days).padStart(2, '0');

    countdownParts.hours.textContent =
      String(hours).padStart(2, '0');

    countdownParts.minutes.textContent =
      String(minutes).padStart(2, '0');

    countdownParts.seconds.textContent =
      String(seconds).padStart(2, '0');

  }


  updateCountdown();

  window.setInterval(updateCountdown, 1000);



  // GALERÍA DE FOTOGRAFÍAS

  document.querySelectorAll('.gallery-photo').forEach((button) => {

    button.addEventListener('click', () => {

      const imagePath = button.dataset.image;

      lightboxImage.src = imagePath;

      lightbox.classList.add('open');

      lightbox.setAttribute('aria-hidden', 'false');

      document.body.classList.add('locked');

      lightboxClose.focus();

    });

  });



  // CERRAR GALERÍA

  function closeLightbox() {

    lightbox.classList.remove('open');

    lightbox.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('locked');

    lightboxImage.src = '';

  }



  lightboxClose.addEventListener('click', closeLightbox);


  // CERRAR AL TOCAR FUERA DE LA FOTOGRAFÍA

  lightbox.addEventListener('click', (event) => {

    if (event.target === lightbox) {

      closeLightbox();

    }

  });


  // CERRAR CON LA TECLA ESCAPE

  document.addEventListener('keydown', (event) => {

    if (
      event.key === 'Escape' &&
      lightbox.classList.contains('open')
    ) {

      closeLightbox();

    }

  });



  // BLOQUEAR EL DESPLAZAMIENTO AL INICIO

  document.body.classList.add('locked');

  updateMusicButton();


})();
