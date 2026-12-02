let formularioEstadistica =
    document.getElementById("formularioEstadistica");

let fechaInicioEstadistica =
    document.getElementById("fechaInicioEstadistica");

let fechaFinEstadistica =
    document.getElementById("fechaFinEstadistica");

let fechaActual = new Date();

let hoy =
    fechaActual.getFullYear() + "-" +
    String(fechaActual.getMonth() + 1).padStart(2, "0") + "-" +
    String(fechaActual.getDate()).padStart(2, "0");

fechaInicioEstadistica.max = hoy;
fechaFinEstadistica.max = hoy;


formularioEstadistica.addEventListener("submit", function(event) {

    event.preventDefault();


    let fechaInicio =
        document.getElementById("fechaInicioEstadistica").value;


    let fechaFin =
        document.getElementById("fechaFinEstadistica").value;


    let mensaje =
        document.getElementById("mensajeEstadistica");


    if (fechaInicio == "") {

        mensaje.innerHTML =
            "Seleccione la fecha inicial.";

        mensaje.style.color = "#E53E3E";


    } else if (fechaFin == "") {

        mensaje.innerHTML =
            "Seleccione la fecha final.";

        mensaje.style.color = "#E53E3E";


    } else if (fechaFin < fechaInicio) {

        mensaje.innerHTML =
            "La fecha final no puede ser anterior a la fecha inicial.";

        mensaje.style.color = "#E53E3E";


    } else {

        mensaje.innerHTML =
            "Consulta realizada correctamente para el período seleccionado.";

        mensaje.style.color = "#1A365D";

    }

});