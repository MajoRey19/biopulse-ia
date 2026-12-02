let formularioReporte =
    document.getElementById("formularioReporte");

let fechaInicio =
    document.getElementById("fechaInicio");

let fechaFin =
    document.getElementById("fechaFin");

let fechaActual = new Date();

let hoy =
    fechaActual.getFullYear() + "-" +
    String(fechaActual.getMonth() + 1).padStart(2, "0") + "-" +
    String(fechaActual.getDate()).padStart(2, "0");

fechaInicio.max = hoy;
fechaFin.max = hoy;


formularioReporte.addEventListener("submit", function(event) {

    event.preventDefault();


    let tipoReporte =
        document.getElementById("tipoReporte").value;

    let fechaInicio =
        document.getElementById("fechaInicio").value;

    let fechaFin =
        document.getElementById("fechaFin").value;

    let mensaje =
        document.getElementById("mensajeReporte");


    if (tipoReporte == "") {

        mensaje.innerHTML =
            "Seleccione el tipo de reporte.";

        mensaje.style.color = "#E53E3E";

    } else if (fechaInicio == "") {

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
            "Reporte generado correctamente para el período seleccionado.";

        mensaje.style.color = "#1A365D";

    }

});