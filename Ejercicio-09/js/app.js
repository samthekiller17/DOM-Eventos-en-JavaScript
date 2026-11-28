const elnombre = document.getElementById("nombre");
const laprofesion = document.getElementById("profesion");
const lafoto = document.getElementById("foto");
const nombretarjeta = document.getElementById("nombretarjeta");
const profesiontarjeta = document.getElementById("profesiontarjeta");
const laimagen = document.getElementById("imagen");

elnombre.addEventListener("input", function(){
    nombretarjeta.textContent = elnombre.value || "Tu nombre";
});

laprofesion.addEventListener("input", function(){
    profesiontarjeta.textContent = laprofesion.value || "Tu profesión";
});

lafoto.addEventListener("change", function(){
    if(lafoto.value !== ""){
        laimagen.src = lafoto.value;
    }
});
