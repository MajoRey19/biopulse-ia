let formularioResultado =
    document.getElementById("formularioResultado");

let fechaResultado =
    document.getElementById("fechaResultado");

let fechaActual = new Date();

let hoy =
    fechaActual.getFullYear() + "-" +
    String(fechaActual.getMonth() + 1).padStart(2, "0") + "-" +
    String(fechaActual.getDate()).padStart(2, "0");

fechaResultado.max = hoy;


formularioResultado.addEventListener("submit", function(event) {

    event.preventDefault();


    let codigo =
        document.getElementById("codigoResultado").value;

    let analisis =
        document.getElementById("analisis").value;

    let resultado =
        document.getElementById("resultado").value;

    let unidad =
        document.getElementById("unidad").value;

    let limite =
        document.getElementById("limite").value;

    let fecha =
        document.getElementById("fechaResultado").value;

    let mensaje =
        document.getElementById("mensajeResultado");


    if (codigo == "") {

        mensaje.innerHTML =
            "Ingrese el código de la muestra.";

        mensaje.style.color = "#E53E3E";

    } else if (analisis == "") {

        mensaje.innerHTML =
            "Seleccione el análisis microbiológico.";

        mensaje.style.color = "#E53E3E";

    } else if (resultado == "") {

        mensaje.innerHTML =
            "Ingrese el resultado.";

        mensaje.style.color = "#E53E3E";

    } else if (unidad == "") {

        mensaje.innerHTML =
            "Seleccione la unidad.";

        mensaje.style.color = "#E53E3E";

    } else if (limite == "") {

        mensaje.innerHTML =
            "Ingrese el límite permitido.";

        mensaje.style.color = "#E53E3E";

    } else if (fecha == "") {

        mensaje.innerHTML =
            "Seleccione la fecha del análisis.";

        mensaje.style.color = "#E53E3E";

    } else {

        if (Number(resultado) <= Number(limite)) {

            mensaje.innerHTML =
                "Resultado registrado correctamente. El resultado está dentro de rango.";

            mensaje.style.color = "#1A365D";

        } else {

            mensaje.innerHTML =
                "Resultado registrado. El resultado se encuentra fuera de rango y requiere revisión.";

            mensaje.style.color = "#E53E3E";

        }

    }

});