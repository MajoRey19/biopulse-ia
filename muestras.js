let formularioMuestra =
    document.getElementById("formularioMuestra");

let fechaMuestra =
    document.getElementById("fechaMuestra");

let fechaActual = new Date();

let hoy =
    fechaActual.getFullYear() + "-" +
    String(fechaActual.getMonth() + 1).padStart(2, "0") + "-" +
    String(fechaActual.getDate()).padStart(2, "0");

fechaMuestra.max = hoy;


formularioMuestra.addEventListener("submit", function(event) {

    event.preventDefault();


    let codigo =
        document.getElementById("codigoMuestra").value;

    let producto =
        document.getElementById("producto").value;

    let tipoMuestra =
        document.getElementById("tipoMuestra").value;

    let fecha =
        document.getElementById("fechaMuestra").value;

    let mensaje =
        document.getElementById("mensajeMuestra");


    if (codigo == "") {

        mensaje.innerHTML =
            "Ingrese el código de la muestra.";

        mensaje.style.color = "#E53E3E";

    } else if (producto == "") {

        mensaje.innerHTML =
            "Ingrese el producto.";

        mensaje.style.color = "#E53E3E";

    } else if (tipoMuestra == "") {

        mensaje.innerHTML =
            "Seleccione el tipo de muestra.";

        mensaje.style.color = "#E53E3E";

    } else if (fecha == "") {

        mensaje.innerHTML =
            "Seleccione la fecha de recepción.";

        mensaje.style.color = "#E53E3E";

    } else {

        mensaje.innerHTML =
            "Muestra registrada correctamente.";

        mensaje.style.color = "#1A365D";

    }

});