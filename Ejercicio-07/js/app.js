const lacontrasena = document.getElementById("contrasena");
const elmensaje = document.getElementById("mensaje");

lacontrasena.addEventListener("input", function(){
    const cantidad = lacontrasena.value.length;

    if(cantidad < 6){
        elmensaje.textContent = "Contraseña muy corta";
        elmensaje.style.color = "red";
    }
    else if(cantidad < 10){
        elmensaje.textContent = "Contraseña aceptable";
        elmensaje.style.color = "orange";
    }
    else{
        elmensaje.textContent = "Contraseña fuerte";
        elmensaje.style.color = "green";
    }
});
