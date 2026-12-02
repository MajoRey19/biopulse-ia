let formularioPersonal =
    document.getElementById("formularioPersonal");


formularioPersonal.addEventListener("submit", function(event) {

    event.preventDefault();


    let nombre =
        document.getElementById("nombrePersonal").value;


    let correo =
        document.getElementById("correoPersonal").value;


    let rol =
        document.getElementById("rolPersonal").value;


    let mensaje =
        document.getElementById("mensajePersonal");


    if (nombre == "") {

        mensaje.innerHTML =
            "Ingrese el nombre completo.";

        mensaje.style.color = "#E53E3E";


    } else if (correo == "") {

        mensaje.innerHTML =
            "Ingrese el correo electrónico.";

        mensaje.style.color = "#E53E3E";


    } else if (rol == "") {

        mensaje.innerHTML =
            "Seleccione el rol del personal.";

        mensaje.style.color = "#E53E3E";


    } else {

        mensaje.innerHTML =
            "Personal autorizado registrado correctamente.";

        mensaje.style.color = "#1A365D";

    }

});