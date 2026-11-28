const imagenPrincipal = document.getElementById("principal");
const titulo = document.getElementById("titulo");
const lasMiniaturas = document.querySelectorAll(".miniatura");

lasMiniaturas.forEach(function(miniatura){
    miniatura.addEventListener("click", function(){
        lasMiniaturas.forEach(function(item){
            item.classList.remove("activa");
        });

        miniatura.classList.add("activa");
        imagenPrincipal.src = miniatura.getAttribute("data-grande");
        titulo.textContent = miniatura.getAttribute("data-titulo");
    });
});
