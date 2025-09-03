
let progresoModulo = {
    module_1: {
        totalDiapositivas: 13,
        diapositivasVistas: 1,
        currentIndex: 1
    },
    module_2: {
        totalDiapositivas: 11,
        diapositivasVistas: 0,
        currentIndex: 1
    },
    module_3: {
        totalDiapositivas: 8,
        diapositivasVistas: 0,
        currentIndex: 1
    }
};
let progresoTotal = 0;
let playbackRatesGeneral = [1, 1.25,1.5, 2];
let rateIndexGeneral = 0;
function cambiarDiapositiva(modulo, direction) {
   const audioIntro = document.getElementById('audio_intro');
    const btnIntro = document.getElementById('btn_intro');
    audioIntro.pause();   
    audioIntro.currentTime = 0; 
    btnIntro.style.display = 'none';
    let moduleData = progresoModulo[modulo];

    let nextIndex = moduleData.currentIndex + direction;

    if (nextIndex == moduleData.totalDiapositivas) {
        document.getElementById('siguente1').style.display = 'none';
        document.getElementById('modulo2').style.display = 'block';
    } else {
        document.getElementById('siguente1').style.display = 'block';
        document.getElementById('modulo2').style.display = 'none';
    }

    if (nextIndex >= 1 && nextIndex <= moduleData.totalDiapositivas) {
        document.getElementById(`con_mod_1_${moduleData.currentIndex}`).style.display = 'none';
        document.getElementById(`con_mod_1_${nextIndex}`).style.display = 'block';
        const audioElement = document.getElementById('audio');
        const audioSource = `assets/dist/audios/con_mod_1_${nextIndex}.mp3`;
        audioElement.src = audioSource;

        // Cargar el nuevo audio de la diapositiva
        const audioGeneral = document.getElementById('audio');
        const btnSpeedGeneral = document.getElementById('btn_speed_player');
        audioGeneral.src = audioSource;

        // Resetear SIEMPRE la velocidad a 1x
        audioGeneral.playbackRate = 1;
        btnSpeedGeneral.textContent = "1x";
        rateIndexGeneral = 0; 

        const button = document.getElementById('play-pause-btn');
        const buttonText = button.querySelector('.button-text');
        const icon = button.querySelector('i');
        buttonText.textContent = 'Iniciar Audio';
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');

        moduleData.currentIndex = nextIndex;
        if (direction === 1 && moduleData.diapositivasVistas < nextIndex) {
            moduleData.diapositivasVistas++;
        }
        if (direction === -1) {
            moduleData.diapositivasVistas--;
        }

        actualizarProgreso(modulo);
        actualizarProgresoTotal();
    }
}


// Función para actualizar el progreso del módulo
function actualizarProgreso(modulo) {
    let moduleData = progresoModulo[modulo];
    let fullDiapositivas = moduleData.totalDiapositivas - 1;
    let fullDiapositivasVistas = moduleData.diapositivasVistas - 1;
    let porcentaje = (fullDiapositivasVistas / fullDiapositivas) * 100;

    document.querySelector(` .porcentaje-esfera`).textContent = `${Math.round(porcentaje)}%`;
    let barraLlena = document.querySelector(`#${modulo} .barra-llena`);
    /* if (barraLlena) {
       barraLlena.style.width = ${porcentaje}%;
   }  */
}
function actualizarProgresoTotal() {
    let totalProgreso = 0;
    let numeroDeModulos = Object.keys(progresoModulo).length;

    for (let modulo in progresoModulo) {
        let moduleData = progresoModulo[modulo];
        let progresoModuloIndividual = (moduleData.diapositivasVistas / moduleData.totalDiapositivas) * 100;
        totalProgreso += progresoModuloIndividual;
    }
    progresoTotal = totalProgreso / numeroDeModulos;
    if (progresoTotal == 100) {
        let inputFinal = document.getElementById('finalizado');
        inputFinal.value = "SI";
    }
    document.querySelector('.barra-lateral .progreso').textContent = `${Math.round(progresoTotal)}%`;
    document.querySelector('.barra-lateral .barra-progreso .avanceTotal').style.higth = ` ${progresoTotal}%`;
}

// Función para inicializar el primer módulo 
function iniciarModulo(modulo, diap) {
    // --- Detener cualquier audio que esté sonando ---
    src1 = `assets/dist/audios/con_mod_1_1.mp3`;
    src2 = `assets/dist/audios/con_mod_1_${diap}.mp3`
    const audioElement = document.getElementById('audio');
    audioElement.pause();
    audioElement.currentTime = 0;
        // --- Resetear SIEMPRE la velocidad a 1x ---
    const btnSpeedGeneral = document.getElementById('btn_speed_player');
    audioElement.playbackRate = 1;
    btnSpeedGeneral.textContent = "1x";
    rateIndexGeneral = 0;
    let dir = (diap > 0) ? src2 : src1
    audioElement.src = dir
    const button = document.getElementById('play-pause-btn');
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    buttonText.textContent = 'Iniciar Audio';
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
    
    let moduleData = progresoModulo[modulo];
    document.getElementById('conten_modulo1').style.display = 'block';
    document.getElementById('conten_modulo2').style.display = 'none';
    document.getElementById('con_mod_2_1').style.display = 'none';


    document.getElementById('con_mod_1_1').classList.add('active');
    /* actualizarProgreso(modulo); */
}

iniciarModulo('module_1', 0);

function iniciarModulo2(modulo, estado,diap) {
    
    let moduleData = progresoModulo[modulo];
    const audioElement = document.getElementById('audio');
    const button = document.getElementById('play-pause-btn');
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    buttonText.textContent = 'Iniciar Audio';
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
           // --- Resetear SIEMPRE la velocidad a 1x ---
    const btnSpeedGeneral = document.getElementById('btn_speed_player');
    audioElement.playbackRate = 1;
    btnSpeedGeneral.textContent = "1x";
     rateIndexGeneral = 0;
    
    src1 = `assets/dist/audios/con_mod_2_1.mp3`;
    src2 = `assets/dist/audios/con_mod_2_${diap}.mp3`

    audioElement.currentTime = 0;
    let dir = (diap > 0) ? src2 : src1
    audioElement.src = dir
    document.getElementById('conten_modulo2').style.display = 'block';
    if (estado == 1) {

        document.getElementById('con_mod_2_1').style.display = 'block';
        document.getElementById('con_mod_2_1').classList.add('active');
        const audioSource = 'assets/dist/audios/con_mod_2_1.mp3'; // Asumiendo que los audios tienen este formato
        audioElement.src = audioSource;
        // audioElement.play();
    }

    if (moduleData.diapositivasVistas == 0) {
        moduleData.diapositivasVistas++;
    }
    document.getElementById('conten_modulo1').style.display = 'none';
    document.getElementById('conten_modulo3').style.display = 'none';


    /* actualizarProgreso2(modulo); */
}

function actualizarProgreso2(modulo) {
    let moduleData = progresoModulo[modulo];
    let fullDiapositivas = moduleData.totalDiapositivas - 1;
    let fullDiapositivasVistas = moduleData.diapositivasVistas - 1;
    let porcentaje = (fullDiapositivasVistas / fullDiapositivas) * 100;
    document.querySelector(`.porcentaje-esfera2`).textContent = `${Math.round(porcentaje)}%`;
    let barraLlena = document.querySelector(`#${modulo} .barra-llena`);
    /* if (barraLlena) {
       barraLlena.style.width = ${porcentaje}%;
   }  */
}

function cambiarDiapositiva2(modulo, direction) {
    const button = document.getElementById('play-pause-btn');
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    buttonText.textContent = 'Iniciar Audio';
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play')

    let moduleData = progresoModulo[modulo];

    let nextIndex = moduleData.currentIndex + direction;

    if (nextIndex == 1) {
        document.getElementById('atras2').style.display = 'none';
        document.getElementById('modulo1').style.display = 'block';
    } else {
        document.getElementById('atras2').style.display = 'block';
        document.getElementById('modulo1').style.display = 'none';
    }

    if (nextIndex == moduleData.totalDiapositivas) {
        document.getElementById(`siguente2`).style.display = 'none';
        document.getElementById(`modulo3`).style.display = 'block';

    } else {
        document.getElementById('siguente2').style.display = 'block';
        document.getElementById('modulo3').style.display = 'none';
    }

    if (nextIndex >= 1 && nextIndex <= moduleData.totalDiapositivas) {
        document.getElementById(`con_mod_2_${moduleData.currentIndex}`).style.display = 'none';
        document.getElementById(`con_mod_2_${nextIndex}`).style.display = 'block';
        const audioElement = document.getElementById('audio');
        const audioSource = `assets/dist/audios/con_mod_2_${nextIndex}.mp3`; // Asumiendo que los audios tienen este formato
        audioElement.src = audioSource;

        // Cargar el nuevo audio de la diapositiva
        const audioGeneral = document.getElementById('audio');
        const btnSpeedGeneral = document.getElementById('btn_speed_player');
        audioGeneral.src = audioSource;

        // Resetear SIEMPRE la velocidad a 1x
        audioGeneral.playbackRate = 1;
        btnSpeedGeneral.textContent = "1x";
        rateIndexGeneral = 0; 
        moduleData.currentIndex = nextIndex;
        if (direction === 1 && moduleData.diapositivasVistas < nextIndex) {
            moduleData.diapositivasVistas++;
        }
        if (direction === -1) {
            moduleData.diapositivasVistas--;
        }
        actualizarProgreso2(modulo);
        actualizarProgresoTotal();
    }
}

function iniciarModulo3(modulo) {
   
    const button = document.getElementById('play-pause-btn');
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    buttonText.textContent = 'Iniciar Audio';
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
     const audioElement = document.getElementById('audio');
           // --- Resetear SIEMPRE la velocidad a 1x ---
    const btnSpeedGeneral = document.getElementById('btn_speed_player');
    audioElement.playbackRate = 1;
    btnSpeedGeneral.textContent = "1x";
    let moduleData = progresoModulo[modulo];
    document.getElementById('conten_modulo3').style.display = 'block';
    document.getElementById('con_mod_3_1').style.display = 'block';
    document.getElementById('con_mod_3_2').style.display = 'none';
    document.getElementById('con_mod_3_1').classList.add('active');
    document.getElementById('conten_modulo2').style.display = 'none';


    const audioSource = 'assets/dist/audios/con_mod_3_1.mp3';
    audioElement.src = audioSource;
    // audioElement.play();
    if (moduleData.diapositivasVistas == 0) {
        moduleData.diapositivasVistas++;
    }
    /* actualizarProgreso3(modulo);  */
}

function cambiarDiapositiva3(modulo, direction) {
   const button = document.getElementById('play-pause-btn');
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    buttonText.textContent = 'Iniciar Audio';
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play')
    let moduleData = progresoModulo[modulo];

    let nextIndex = moduleData.currentIndex + direction;

    if (nextIndex == 1) {
        document.getElementById('atras3').style.display = 'none';
        document.getElementById('btn_3').style.display = 'block';
    } else {
        document.getElementById('atras3').style.display = 'block';
        document.getElementById('btn_3').style.display = 'none';
    }

    if (nextIndex == moduleData.totalDiapositivas) {
        document.getElementById('siguente3').style.display = 'none';
        document.getElementById('modulo3').style.display = 'block';
    } else {
        document.getElementById('siguente3').style.display = 'block';
        document.getElementById('modulo3').style.display = 'none';
    }

    if (nextIndex >= 1 && nextIndex <= moduleData.totalDiapositivas) {
        document.getElementById(`con_mod_3_${moduleData.currentIndex}`).style.display = 'none';
        document.getElementById(`con_mod_3_${nextIndex}`).style.display = 'block';
        const audioElement = document.getElementById('audio');
        const audioSource = `assets/dist/audios/con_mod_3_${nextIndex}.mp3`;
        audioElement.src = audioSource;
      // Cargar el nuevo audio de la diapositiva
        const audioGeneral = document.getElementById('audio');
        const btnSpeedGeneral = document.getElementById('btn_speed_player');
        audioGeneral.src = audioSource;

        // Resetear SIEMPRE la velocidad a 1x
        audioGeneral.playbackRate = 1;
        btnSpeedGeneral.textContent = "1x";
        rateIndexGeneral = 0; 
        moduleData.currentIndex = nextIndex;
        if (direction === 1 && moduleData.diapositivasVistas < nextIndex) {
            moduleData.diapositivasVistas++;
        }
        if (direction === -1) {
            moduleData.diapositivasVistas--;
        }
        actualizarProgreso3(modulo);
        actualizarProgresoTotal();
    }
}



function actualizarProgreso3(modulo) {
    let moduleData = progresoModulo[modulo];
    let fullDiapositivas = moduleData.totalDiapositivas - 1;
    let fullDiapositivasVistas = moduleData.diapositivasVistas - 1;
    let porcentaje = (fullDiapositivasVistas / fullDiapositivas) * 100;

    document.querySelector(` .porcentaje-esfera3`).textContent = `${Math.round(porcentaje)}%`;
    let barraLlena = document.querySelector(`#${modulo} .barra-llena`);
    /* if (barraLlena) {
       barraLlena.style.width = ${porcentaje}%;
   }  */
}

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("video-modal");
    const videoPlayer = document.getElementById("video-player");
    const videoSource = document.getElementById("video-source");
    const closeModal = document.querySelector(".close-video");

    // Configuración de introJs
    introJs()
        .setOptions({
            nextLabel: "Siguiente",
            prevLabel: "Anterior",
            doneLabel: "Listo",
            dontShowAgain: true,
            dontShowAgainLabel: "No mostrar esto nuevamente",
            dontShowAgainCookie: "Cookie_ESING_Intro_Expresiones_Graficas",
        })

        .oncomplete(() => {
            // Mostrar el modal cuando el tour termine
            openModal("assets/dist/videos/GloriagomezSistemageneralriesgoslaborales.mp4");
        })
        .onexit(() => {
            // Mostrar el modal si el usuario cancela el tour
            openModal("assets/dist/videos/GloriagomezSistemageneralriesgoslaborales.mp4");
        })
        .start();

    // Función para abrir el modal y asignar el video dinámicamente
    function openModal(videoUrl) {
        videoSource.src = videoUrl; // Asignar la URL del video al source
        videoPlayer.load(); // Cargar el video en el reproductor
        modal.style.display = "block"; // Mostrar el modal
    }

    // Función para cerrar el modal
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
        videoPlayer.pause();
        const isFromAssets = videoSource.src.includes("assets/dist/videos/");
        if (isFromAssets) {
            videoSource.src = ''
        }
    });

    // Cerrar el modal si se hace clic fuera del contenido
    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
            videoPlayer.pause(); // Pausar el video cuando se cierra el modal
            const isFromAssets = videoSource.src.includes("assets/dist/videos/");
            if (isFromAssets) {
                videoSource.src = ''
            }
        }

    });
});

document.getElementById('play-pause-btn').addEventListener('click', function () {
    const audio = document.getElementById('audio');
    const button = this;
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    const audioIntro = document.getElementById('audio_intro');
    const BtnIntro = document.getElementById('btn_intro');
    audioIntro.pause();
    BtnIntro.style.display = 'none';
    if (audio.paused) {
        audio.play();
        buttonText.textContent = 'Pausar Audio';
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    } else {
        audio.pause();
        buttonText.textContent = 'Iniciar Audio';
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    }
});

function player(audio) {
    const button = document.getElementById('play-pause-btn');
    const buttonText = button.querySelector('.button-text');
    const icon = button.querySelector('i');
    if (!audio || typeof audio.play !== 'function') {
        icon.classList.add('fa-play');
        buttonText.textContent = 'Iniciar Audio';
        return;
    }
    audio.play();

    buttonText.textContent = 'Pausar Audio';
    icon.classList.remove('fa-play');
    icon.classList.add('fa-pause');
}

// ----------------- CONTROL PARA EL SEGUNDO AUDIO -----------------
const audioGeneral = document.getElementById('audio');  
const btnSpeedGeneral = document.getElementById('btn_speed_player');  
const btnPlayGeneral = document.getElementById('play-pause-btn');



// Control de velocidad sin afectar Play/Pause
btnSpeedGeneral.addEventListener('click', function (event) {
    event.stopPropagation(); // evita que dispare el play/pause
    rateIndexGeneral = (rateIndexGeneral + 1) % playbackRatesGeneral.length;
    audioGeneral.playbackRate = playbackRatesGeneral[rateIndexGeneral];
    this.textContent = playbackRatesGeneral[rateIndexGeneral] + "x";
});

// Reset cuando termina
audioGeneral.addEventListener('ended', function () {
    const buttonText = btnPlayGeneral.querySelector('.button-text');
    const icon = btnPlayGeneral.querySelector('i');

    buttonText.textContent = "Iniciar Audio";
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
});



document.getElementById('btn_intro').addEventListener('click', function () {
    const audio = document.getElementById('audio_intro');
    const buttonText = this.querySelector('.button-text'); // solo el texto
    const icon = this.querySelector('i'); // solo el ícono

    if (audio.paused) {
        audio.play();
        buttonText.textContent = "Pausar";
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    } else {
        audio.pause();
        buttonText.textContent = "Reproducir";
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    }
});

const audioIntro = document.getElementById('audio_intro');
const btnSpeed = document.getElementById('btn_speed');

let playbackRates = [1,1.25, 1.5, 2];
let currentRateIndex = 0;

// Control de velocidad sin afectar Play/Pause
btnSpeed.addEventListener('click', function (event) {
    event.stopPropagation(); 
    currentRateIndex = (currentRateIndex + 1) % playbackRates.length;
    audioIntro.playbackRate = playbackRates[currentRateIndex];
    this.textContent = playbackRates[currentRateIndex] + "x";
});

// Cuando el audio termina, resetear botón a "Reproducir"
audioIntro.addEventListener('ended', function () {
    const btnIntro = document.getElementById('btn_intro');
    const buttonText = btnIntro.querySelector('.button-text');
    const icon = btnIntro.querySelector('i');

    buttonText.textContent = "Reproducir";
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
});


