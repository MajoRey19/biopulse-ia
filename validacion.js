function validarResultado(codigo) {

    let mensaje =
        document.getElementById("mensajeValidacion");


    mensaje.innerHTML =
        "El resultado de la muestra " + codigo +
        " fue validado correctamente.";

    mensaje.style.color = "#1A365D";

}


function revisarResultado(codigo) {

    let mensaje =
        document.getElementById("mensajeValidacion");


    mensaje.innerHTML =
        "La muestra " + codigo +
        " fue marcada para revisión.";

    mensaje.style.color = "#E53E3E";

}
