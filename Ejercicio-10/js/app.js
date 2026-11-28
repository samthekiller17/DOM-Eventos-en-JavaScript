const rojo = document.getElementById("rojo");
const amarillo = document.getElementById("amarillo");
const verde = document.getElementById("verde");
const mensaje = document.getElementById("mensaje");

function prender(luz, texto){
    rojo.classList.remove("encendida");
    amarillo.classList.remove("encendida");
    verde.classList.remove("encendida");
    luz.classList.add("encendida");
    mensaje.textContent = texto;
}

document.getElementById("botonrojo").addEventListener("click", function(){
    prender(rojo, "Detente");
});

document.getElementById("botonamarillo").addEventListener("click", function(){
    prender(amarillo, "Precaución");
});

document.getElementById("botonverde").addEventListener("click", function(){
    prender(verde, "Puedes avanzar");
});
