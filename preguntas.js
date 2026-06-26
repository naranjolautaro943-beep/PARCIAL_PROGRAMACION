const preguntas = [
{
    pregunta: "¿Qué selección ganó el Mundial de Qatar 2022?",
    respuestas: ["Francia", "Brasil", "Argentina", "Croacia", "Alemania"],
    correcta: "Argentina"
},
{
    pregunta: "¿Cada cuántos años se disputa la Copa Mundial de la FIFA?",
    respuestas: ["2 años", "3 años", "4 años", "5 años", "6 años"],
    correcta: "4 años"
},
{
    pregunta: "¿Qué país ha ganado más Copas del Mundo?",
    respuestas: ["Alemania", "Italia", "Argentina", "Brasil", "Francia"],
    correcta: "Brasil"
},
{
    pregunta: "¿Cuántos jugadores tiene un equipo en la cancha al comenzar un partido?",
    respuestas: ["9", "10", "11", "12", "13"],
    correcta: "11"
},
{
    pregunta: "¿Qué trofeo recibe el campeón del Mundial?",
    respuestas: ["Copa América", "Balón de Oro", "Copa Libertadores", "Copa Mundial de la FIFA", "Supercopa"],
    correcta: "Copa Mundial de la FIFA"
}
];
const preguntaHTML = document.getElementById("pregunta");
const botones = document.querySelectorAll(".respuestas-boton");

let indicePregunta = 0;
let puntaje = 0;
function mostrarPregunta() {
    let preguntaActual = preguntas[indicePregunta];

    preguntaHTML.textContent = preguntaActual.pregunta;

    botones.forEach((boton, indiceBoton) => {
        boton.textContent = preguntaActual.respuestas[indiceBoton];
    });
}
mostrarPregunta();

botones.forEach((boton) => {
    boton.addEventListener("click", function () {

        let respuestaUsuario = boton.textContent;
        let respuestaCorrecta = preguntas[indicePregunta].correcta;

        if (respuestaUsuario === respuestaCorrecta) {
            boton.style.backgroundColor = "green";
            boton.style.color = "white";
            puntaje++;
        } else {
            boton.style.backgroundColor = "red";
            boton.style.color = "white";
        }

        setTimeout(function () {

            boton.style.backgroundColor = "";
            boton.style.color = "";

            indicePregunta++;

            if (indicePregunta < preguntas.length) {
                mostrarPregunta();
            } else {
                alert("Juego terminado. Puntaje: " + puntaje);
                localStorage.removeItem("apodoJugador");

                window.location.href = "index.html";
            }

        }, 800);

    });
});

