const elproducto = document.getElementById("producto");
const agregar = document.getElementById("agregar");
const lalista = document.getElementById("lista");
const elaviso = document.getElementById("aviso");

agregar.addEventListener("click", function(){
    const producto = elproducto.value.trim();

    if(producto === ""){
        elaviso.textContent = "Escribe un producto";
    }
    else{
        const nuevo = document.createElement("li");
        nuevo.textContent = producto;
        lalista.appendChild(nuevo);
        elproducto.value = "";
        elaviso.textContent = "";
        elproducto.focus();
    }
});
