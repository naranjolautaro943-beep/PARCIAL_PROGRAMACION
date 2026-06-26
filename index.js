const boton = document.getElementById("boton_comenzar");
const inputNombre = document.getElementById("nombre");
const inputEdad = document.getElementById("edad");

boton.addEventListener("click", function () {

    const apodo = inputNombre.value;
    const edad = Number(inputEdad.value);

    if (apodo.trim() === "") {
        alert("Ingresa un apodo");
        return;
    }

    if (edad < 10 || edad > 100) {
        alert("La edad debe estar entre 10 y 100 años.");
        return;
    }

    localStorage.setItem("apodoJugador", apodo);

    window.location.href = "preguntas_mias.html";

});
