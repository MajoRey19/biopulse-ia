let botonBuscar =
    document.getElementById("botonBuscar");


botonBuscar.addEventListener("click", function() {

    let codigo =
        document.getElementById("buscarMuestra").value;

    let mensaje =
        document.getElementById("mensajeHistorial");


    if (codigo == "") {

        mensaje.innerHTML =
            "Ingrese el código de la muestra.";

        mensaje.style.color = "#E53E3E";

    } else {

        mensaje.innerHTML =
            "Consulta realizada correctamente para la muestra " + codigo + ".";

        mensaje.style.color = "#1A365D";

    }

});