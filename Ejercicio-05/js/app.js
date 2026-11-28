const latarea = document.getElementById("tarea");
const elresultado = document.getElementById("resultado");

latarea.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        const leertexto = latarea.value.trim();
        if(leertexto === ""){
            elresultado.textContent = "Escribe una tarea";
        }
        else{
            elresultado.textContent = `Nueva tarea: ${leertexto}`;
            latarea.value = "";
        }
    }
})
