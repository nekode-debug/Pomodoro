//Texto que se muestra en la consola del navegador
console.log("Welcome, User curious! My name is Tomatín, and I am the mascot of this Pomodoro timer. I will help you stay focused and productive while you work on your tasks. Let's get started!");
console.log(`
    🍅
   (••)
  <(  )>
   /  \\
`);

//Variables
//Variables para cambiar al tiempo largo
const largo = document.querySelector(".largo"); //No se reasigna, solo cambia su contenido 
const breve = document.querySelector(".breve");
const time = document.getElementById("time");

//Constantes para cambiar los valores en un solo lugar y que se refleje en todo el código
const MINUTOS_BREVE = 25;
const MINUTOS_LARGO = 45;
const MINUTOS_DESCANSO = 5;

//Variables para el sonido
const cambiar_modo = new Audio("audios/modo-cambiar.mp3"); //Crea un objeto de audio
const play_pause = new Audio("audios/play-pause.mp3"); //Crea un objeto de audio
const alarma = new Audio("audios/campana.wav"); //Crea un objeto de audio
const nieve = new Audio("audios/sonido_quita_nieve.mp3"); 

//Variables para el temporizador
let timer;
let horaFin; //Momento exacto en el que debe terminar el temporizador
let timeLeft = MINUTOS_BREVE * 60; // convierte a segundos
let corriendo = false; //Variable que recuerde el estado del temporizador, si está corriendo o no
let largoActivo = false; //Variable que recuerde si el tiempo largo está activo o no
const startButton = document.querySelector(".start-button"); //Botón de inicio del temporizador
const startIcon = document.querySelector(".start-icon"); //Icono del botón de inicio del temporizador
const tomatico = document.querySelector(".tomato"); //Imagen del tomate que se mueve al iniciar el temporizador
//Variable para el tiempo de descanso
let enDescanso = false; //Variable que recuerde si el tiempo de descanso está activo o no

//Variables para el botón de reinicio
const reiniciarButton = document.querySelector(".reset-button"); //Botón de reinicio del temporizador

//Variables para el botón de nieve
/*Botón de nieve */
const nieveButton = document.querySelector(".snow-button"); //Botón de nieve

//Variables para la animación del tomate
const tomatoImages = [
    "img/tomatico-1.png",
    "img/tomatico2-.png",
    "img/tomatico4.png",
    "img/tomatico2-.png",
    "img/tomatico_3.png",
    "img/tomatico2-.png",
    "img/tomatico4.png",
    "img/tomatico2-.png"
];
let tomateTimer; //Temporizador para la animación del tomate
let tomatePos = 0; //Posición inicial del tomate

//Haciendo el ciclo para que la nieve caiga
function crearNieve() {
    for (let i = 0; i < 45; i++) {
        //Crear el elemento de la nieve
        const nieve = document.createElement("img");
        //Configurar el elemento de la nieve
        nieve.src = "img/punto-blanco.png";
        nieve.classList.add("punto1-blanco");
        nieve.style.left = Math.random()*100 + "vw"; //Posición aleatoria en el eje X
        nieve.style.animationDelay = Math.random()*(20) + "s"; //Retraso aleatorio en la animación
        //Ponerlo en el body
        document.body.appendChild(nieve);
    }
}
//Llamando a la función para crear la nieve
crearNieve();

//Función para reiniciar la nieve
const reiniciarNieve = () => {
    const todos = document.querySelectorAll(".punto1-blanco");
    todos.forEach((nieve) => {
        nieve.remove();
    });
    crearNieve(); //Para poner puntos nuevos
};

//Para mostra el valor incial del temporizador en pantalla cualquiera que sea
time.textContent = formatearTiempo(timeLeft);

//Función para detener
const detener = () => {
  clearInterval(timer);
  clearInterval(tomateTimer);
  document.body.classList.remove("nevando");  // se congela
  corriendo = false;
  startIcon.src = "img/button-start.png";
};

//Función para el tiempos de descanso
const tiempoDescanso = () => {
  timeLeft = MINUTOS_DESCANSO * 60; //  convierte a segundos
  time.textContent = formatearTiempo(timeLeft);
  enDescanso = true;
  
};

//Cambiar al tiempo largo
largo.addEventListener("click", () => {
    largoActivo = true;
    largo.classList.add("activo");
    breve.classList.remove("activo");
    timeLeft = MINUTOS_LARGO * 60;
    time.textContent = formatearTiempo(timeLeft);
    detener(); //Detener el temporizador si estaba corriendo
    enDescanso = false; //Porque ya no se está descansando
    tomatico.src = "img/tomatico-1.png";
    reiniciarNieve(); //Reinicia la nieve para que caiga de nuevo
    cambiar_modo.currentTime = 0; //Reinicia el sonido para que se pueda reproducir de nuevo
    cambiar_modo.play(); //Reproduce el sonido
});

//Cambiar al tiempo breve
breve.addEventListener("click", () => {
    largoActivo = false;
    breve.classList.add("activo");
    largo.classList.remove("activo");   
    timeLeft = MINUTOS_BREVE * 60; 
    time.textContent = formatearTiempo(timeLeft);
    detener(); //Detener el temporizador si estaba corriendo
    enDescanso = false; //Porque ya no se está descansando
    tomatico.src = "img/tomatico-1.png";
    reiniciarNieve(); //Reinicia la nieve para que caiga de nuevo
    cambiar_modo.currentTime = 0; //Reinicia el sonido para que se pueda reproducir de nuevo
    cambiar_modo.play(); //Reproduce el sonido
});

//Función para reiniciar el temporizador
reiniciarButton.addEventListener("click", () => {
    if (largoActivo) {
        timeLeft = MINUTOS_LARGO * 60; //  convierte a segundos
    } else { 
        timeLeft = MINUTOS_BREVE * 60; //  convierte a segundos
    }
    time.textContent = formatearTiempo(timeLeft);
    detener(); //Detener el temporizador si estaba corriendo
    enDescanso = false; //Porque ya no se está descansando
    tomatico.src = "img/tomatico-1.png";
    reiniciarNieve(); //Reinicia la nieve para que caiga de nuevo
    cambiar_modo.currentTime = 0; //Reinicia el sonido para que se pueda reproducir de nuevo
    play_pause.play(); //Reproduce el sonido
});

//Función para quitar o colocar la nieve
nieveButton.addEventListener("click", () => {
    document.body.classList.toggle("sin-nieve"); //Quita o coloca la nieve
    nieve.currentTime = 0; //Reinicia el sonido para que se pueda reproducir de nuevo
    nieve.play(); //Reproduce el sonido
});

//Función para el botón de play/pause
startButton.addEventListener("click", () => {
    if (corriendo === true) {
        detener(); // cuando se detiene
        play_pause.currentTime = 0; 
        play_pause.play(); //Pausa el sonido
    } else {
        horaFin = Date.now() + timeLeft * 1000; //Calcula el momento exacto en el que debe terminar el temporizador
        corriendo = true;
        document.body.classList.add("nevando");     // empieza a nevar
        startIcon.src = "img/pause.png"; // cuando se inicia
        play_pause.currentTime = 0; 
        play_pause.play(); //Reproduce el sonido
        //El tic del reloj que dice el tiempo que va pasando, se ejecuta cada segundo
        timer = setInterval(() => {
            timeLeft = Math.round((horaFin - Date.now())/1000); //Resta 1 a timelLeft cada segundo
            time.textContent = formatearTiempo(timeLeft); //Actualiza el tiempo en pantalla
            //Si llega a cero
            if (timeLeft <= 0) {
                detener(); //Detener el temporizador si estaba corriendo
                alarma.play(); //Reproduce el sonido de la alarma
                if (enDescanso === true) {
                    enDescanso = false; //Porque ya no se está descansando
                    if (largoActivo) {
                        timeLeft = MINUTOS_LARGO * 60; //  convierte a segundos
                    } else { //else if (breveActivo) 
                        timeLeft = MINUTOS_BREVE * 60; //  convierte a segundos
                    }
                    time.textContent = formatearTiempo(timeLeft);
                    tomatico.src = "img/letsfocus.png";
                    reiniciarNieve(); //Reinicia la nieve para que caiga de nuevo
                } else {
                    tiempoDescanso();
                    tomatico.src = "img/timetorecharge.png"; //Cambia la imagen del tomate a la de descanso
                    reiniciarNieve(); //Reinicia la nieve para que caiga de nuevo
                }
            }
        }, 1000); // cierra el setInterval del reloj

        //Animación del tomate
        tomateTimer = setInterval(() => {
            tomatePos++;
            if (tomatePos >= tomatoImages.length) {
                tomatePos = 0;
            }
            tomatico.src = tomatoImages[tomatePos];
        }, 1200); // cierra el setInterval del tomate
    } // cierra el else
}); // cierra el addEventListener del botón de play


//función para actualizar el temporizador
function formatearTiempo(segundos) {
    const minutos = Math.floor(segundos / 60);
    const segundosSobrantes = segundos % 60; //Nos da el residuo de la división, es decir, los segundos que sobran
    
    return String(minutos).padStart(2, "0") + ":" + String(segundosSobrantes).padStart(2, "0");
}

