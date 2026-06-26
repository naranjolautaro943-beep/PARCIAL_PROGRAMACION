const nombreJugador = document.getElementById("nombre_jugador");

const apodo = localStorage.getItem("apodoJugador");

nombreJugador.textContent = "Jugador: " + apodo;





