let botonTrazabilidad =
    document.getElementById("botonTrazabilidad");


botonTrazabilidad.addEventListener("click", function() {

    let codigo =
        document.getElementById("codigoTrazabilidad").value;

    let mensaje =
        document.getElementById("mensajeTrazabilidad");


    if (codigo == "") {

        mensaje.innerHTML =
            "Ingrese el código de la muestra.";

        mensaje.style.color = "#E53E3E";

    } else {

        mensaje.innerHTML =
            "Trazabilidad consultada correctamente para la muestra " + codigo + ".";

        mensaje.style.color = "#1A365D";

    }

});