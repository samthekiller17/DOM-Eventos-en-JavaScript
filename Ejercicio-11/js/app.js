const elformulario = document.getElementById("formulario");
const elnombre = document.getElementById("nombre");
const elcorreo = document.getElementById("correo");
const laedad = document.getElementById("edad");

const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");
const errorEdad = document.getElementById("error-edad");
const mensajeExito = document.getElementById("mensaje-exito");

elformulario.addEventListener("submit", function(e){
    e.preventDefault();

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorEdad.textContent = "";
    mensajeExito.textContent = "";

    let esValido = true;

    if(elnombre.value.trim() === ""){
        errorNombre.textContent = "El nombre no puede estar vacío";
        esValido = false;
    }

    if(elcorreo.value.trim() === ""){
        errorCorreo.textContent = "El correo no puede estar vacío";
        esValido = false;
    }
    else if(!elcorreo.value.includes("@")){
        errorCorreo.textContent = "Escribe un correo válido";
        esValido = false;
    }

    if(laedad.value.trim() === ""){
        errorEdad.textContent = "La edad no puede estar vacía";
        esValido = false;
    }
    else if(Number(laedad.value) < 18){
        errorEdad.textContent = "Debes ser mayor o igual a 18 años";
        esValido = false;
    }

    if(esValido){
        mensajeExito.textContent = "Registro completado correctamente";
        elformulario.reset();
    }
});
