
/* =====================================================
   BIOPULSE IA - IDIOMAS E INICIO DE SESIÓN
   ===================================================== */

// 1. Obtener los elementos del HTML
const formulario = document.getElementById("formularioLogin");
const selectorIdioma = document.getElementById("selectorIdioma");
const campoUsuario = document.getElementById("usuario");
const campoClave = document.getElementById("clave");
const mensaje = document.getElementById("mensaje");
const enlaceRecuperacion = document.getElementById("olvidoClave");

// 2. Diccionario de traducciones
// Cada propiedad contiene el texto correspondiente a un idioma.
const traducciones = {
    es: {
        titulo: "BioPulse IA",
        subtitulo: "Sistema de Control de Resultados Microbiológicos",
        bienvenida: "Bienvenido. Ingrese sus datos para continuar.",
        etiquetaUsuario: "Correo electrónico / Usuario",
        placeholderUsuario: "Ingrese su usuario",
        etiquetaClave: "Contraseña",
        placeholderClave: "Ingrese su contraseña",
        recordar: "Recordarme",
        recuperar: "¿Olvidó su contraseña?",
        boton: "Iniciar sesión",
        pie: "TECNOLOGÍA AL SERVICIO DEL LABORATORIO",
        aviso: "Prototipo demostrativo. No utilizar para decisiones clínicas reales.",
        errorUsuario: "Ingrese su correo electrónico o usuario.",
        errorClave: "Ingrese su contraseña.",
        accesoCorrecto: "Inicio de sesión correcto. Ingresando...",
        accesoIncorrecto: "Usuario o contraseña incorrectos.",
        mensajeRecuperacion: "Para recuperar el acceso, comuníquese con el administrador del sistema."
    },

    en: {
        titulo: "BioPulse IA",
        subtitulo: "Microbiological Results Control System",
        bienvenida: "Welcome. Enter your details to continue.",
        etiquetaUsuario: "Email / Username",
        placeholderUsuario: "Enter your username",
        etiquetaClave: "Password",
        placeholderClave: "Enter your password",
        recordar: "Remember me",
        recuperar: "Forgot your password?",
        boton: "Log in",
        pie: "TECHNOLOGY AT THE SERVICE OF THE LABORATORY",
        aviso: "Demonstration prototype. Do not use for clinical decisions.",
        errorUsuario: "Enter your email or username.",
        errorClave: "Enter your password.",
        accesoCorrecto: "Login successful. Redirecting...",
        accesoIncorrecto: "Incorrect username or password.",
        mensajeRecuperacion: "To recover access, contact the system administrator."
    },

    pt: {
        titulo: "BioPulse IA",
        subtitulo: "Sistema de Controle de Resultados Microbiológicos",
        bienvenida: "Bem-vindo. Insira seus dados para continuar.",
        etiquetaUsuario: "E-mail / Usuário",
        placeholderUsuario: "Digite seu usuário",
        etiquetaClave: "Senha",
        placeholderClave: "Digite sua senha",
        recordar: "Lembrar-me",
        recuperar: "Esqueceu sua senha?",
        boton: "Entrar",
        pie: "TECNOLOGIA A SERVIÇO DO LABORATÓRIO",
        aviso: "Protótipo demonstrativo. Não utilizar para decisões clínicas reais.",
        errorUsuario: "Digite seu e-mail ou usuário.",
        errorClave: "Digite sua senha.",
        accesoCorrecto: "Login realizado com sucesso. Entrando...",
        accesoIncorrecto: "Usuário ou senha incorretos.",
        mensajeRecuperacion: "Para recuperar o acesso, entre em contato com o administrador do sistema."
    },

    fr: {
        titulo: "BioPulse IA",
        subtitulo: "Système de contrôle des résultats microbiologiques",
        bienvenida: "Bienvenue. Saisissez vos informations pour continuer.",
        etiquetaUsuario: "E-mail / Nom d'utilisateur",
        placeholderUsuario: "Saisissez votre nom d'utilisateur",
        etiquetaClave: "Mot de passe",
        placeholderClave: "Saisissez votre mot de passe",
        recordar: "Se souvenir de moi",
        recuperar: "Mot de passe oublié ?",
        boton: "Se connecter",
        pie: "LA TECHNOLOGIE AU SERVICE DU LABORATOIRE",
        aviso: "Prototype de démonstration. Ne pas utiliser pour des décisions cliniques.",
        errorUsuario: "Saisissez votre e-mail ou votre nom d'utilisateur.",
        errorClave: "Saisissez votre mot de passe.",
        accesoCorrecto: "Connexion réussie. Redirection...",
        accesoIncorrecto: "Nom d'utilisateur ou mot de passe incorrect.",
        mensajeRecuperacion: "Pour récupérer l'accès, contactez l'administrateur du système."
    },

    it: {
        titulo: "BioPulse IA",
        subtitulo: "Sistema di controllo dei risultati microbiologici",
        bienvenida: "Benvenuto. Inserisci i tuoi dati per continuare.",
        etiquetaUsuario: "E-mail / Nome utente",
        placeholderUsuario: "Inserisci il tuo nome utente",
        etiquetaClave: "Password",
        placeholderClave: "Inserisci la password",
        recordar: "Ricordami",
        recuperar: "Password dimenticata?",
        boton: "Accedi",
        pie: "TECNOLOGIA AL SERVIZIO DEL LABORATORIO",
        aviso: "Prototipo dimostrativo. Non utilizzare per decisioni cliniche reali.",
        errorUsuario: "Inserisci la tua e-mail o il nome utente.",
        errorClave: "Inserisci la password.",
        accesoCorrecto: "Accesso riuscito. Reindirizzamento...",
        accesoIncorrecto: "Nome utente o password non corretti.",
        mensajeRecuperacion: "Per recuperare l'accesso, contatta l'amministratore del sistema."
    },

    de: {
        titulo: "BioPulse IA",
        subtitulo: "System zur Kontrolle mikrobiologischer Ergebnisse",
        bienvenida: "Willkommen. Geben Sie Ihre Daten ein, um fortzufahren.",
        etiquetaUsuario: "E-Mail / Benutzername",
        placeholderUsuario: "Benutzernamen eingeben",
        etiquetaClave: "Passwort",
        placeholderClave: "Passwort eingeben",
        recordar: "Angemeldet bleiben",
        recuperar: "Passwort vergessen?",
        boton: "Anmelden",
        pie: "TECHNOLOGIE IM DIENSTE DES LABORS",
        aviso: "Demonstrationsprototyp. Nicht für klinische Entscheidungen verwenden.",
        errorUsuario: "Geben Sie Ihre E-Mail oder Ihren Benutzernamen ein.",
        errorClave: "Geben Sie Ihr Passwort ein.",
        accesoCorrecto: "Anmeldung erfolgreich. Weiterleitung...",
        accesoIncorrecto: "Benutzername oder Passwort falsch.",
        mensajeRecuperacion: "Wenden Sie sich zur Wiederherstellung des Zugangs an den Systemadministrator."
    }
};


// 3. Cambiar los textos de la pantalla
function cambiarIdioma(idiomaSeleccionado) {

    // Buscar las traducciones del idioma elegido.
    const textos = traducciones[idiomaSeleccionado] || traducciones.es;

    // Actualizar el idioma declarado en el documento.
    document.documentElement.lang = idiomaSeleccionado;

    // Actualizar títulos y textos.
    document.getElementById("titulo").textContent = textos.titulo;
    document.getElementById("subtitulo").textContent = textos.subtitulo;
    document.getElementById("textoBienvenida").textContent = textos.bienvenida;

    document.getElementById("textoUsuario").textContent = textos.etiquetaUsuario;
    campoUsuario.placeholder = textos.placeholderUsuario;

    document.getElementById("textoClave").textContent = textos.etiquetaClave;
    campoClave.placeholder = textos.placeholderClave;

    document.getElementById("textoRecordar").textContent = textos.recordar;
    enlaceRecuperacion.textContent = textos.recuperar;
    document.getElementById("textoBoton").textContent = textos.boton;

    document.getElementById("textoPie").textContent = textos.pie;
    document.getElementById("avisoDemo").textContent = textos.aviso;

    // Limpiar mensajes que estuvieran en el idioma anterior.
    mensaje.textContent = "";
    mensaje.style.color = "";
}


// 4. Escuchar cuando el usuario cambia el idioma
selectorIdioma.addEventListener("change", function () {
    cambiarIdioma(selectorIdioma.value);
});


// 5. Validación demostrativa del inicio de sesión
formulario.addEventListener("submit", function (event) {

    // Evita que el formulario recargue la página.
    event.preventDefault();

    const idioma = selectorIdioma.value;
    const textos = traducciones[idioma] || traducciones.es;

    const usuario = campoUsuario.value.trim();
    const clave = campoClave.value;

    // Comprobar el usuario.
    if (usuario === "") {
        mensaje.textContent = textos.errorUsuario;
        mensaje.style.color = "#C0392B";
        return;
    }

    // Comprobar la contraseña.
    if (clave === "") {
        mensaje.textContent = textos.errorClave;
        mensaje.style.color = "#C0392B";
        return;
    }

    // Credenciales de prueba originales.
    if (usuario === "administrador" && clave === "BioPulse123") {

        mensaje.textContent = textos.accesoCorrecto;
        mensaje.style.color = "#21845B";

        // Esperar un segundo antes de abrir el Dashboard.
        setTimeout(function() {
            window.location.assign("./dashboard.html"); 
        }, 1000);

    } else {

        mensaje.textContent = textos.accesoIncorrecto;
        mensaje.style.color = "#C0392B";
    }
});


// 6. Mensaje demostrativo de recuperación de contraseña
enlaceRecuperacion.addEventListener("click", function (event) {

    event.preventDefault();

    const idioma = selectorIdioma.value;
    const textos = traducciones[idioma] || traducciones.es;

    mensaje.textContent = textos.mensajeRecuperacion;
    mensaje.style.color = "#1768D2";
});


// 7. Mostrar inicialmente los textos en español.
cambiarIdioma("es");
