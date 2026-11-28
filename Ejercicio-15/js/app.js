const laTarea = document.getElementById("tarea");
const laPrioridad = document.getElementById("prioridad");
const botonAgregar = document.getElementById("agregar");
const elAviso = document.getElementById("aviso");
const elContador = document.getElementById("contador");
const elInfo = document.getElementById("info");
const laLista = document.getElementById("lista");
const losFiltros = document.querySelectorAll(".filtro");

let pendientes = 0;
let filtroActual = "todas";

function actualizarContador(){
    elContador.textContent = pendientes;
}

function aplicarFiltro(){
    const items = laLista.querySelectorAll("li");
    items.forEach(function(item){
        const estaCompletada = item.classList.contains("completada");

        if(filtroActual === "todas"){
            item.style.display = "flex";
        }
        else if(filtroActual === "pendientes"){
            item.style.display = estaCompletada ? "none" : "flex";
        }
        else if(filtroActual === "completadas"){
            item.style.display = estaCompletada ? "flex" : "none";
        }
    });
}

losFiltros.forEach(function(filtro){
    filtro.addEventListener("click", function(){
        losFiltros.forEach(function(f){
            f.classList.remove("activo");
        });
        filtro.classList.add("activo");
        filtroActual = filtro.getAttribute("data-filtro");
        aplicarFiltro();
    });
});

botonAgregar.addEventListener("click", function(){
    const texto = laTarea.value.trim();
    const prioridad = laPrioridad.value;

    if(texto === ""){
        elAviso.textContent = "Escribe una tarea";
        return;
    }

    elAviso.textContent = "";

    const item = document.createElement("li");

    const textoSpan = document.createElement("span");
    textoSpan.classList.add("texto");
    textoSpan.textContent = `${texto} [${prioridad}]`;

    const contenedorBotones = document.createElement("div");
    contenedorBotones.classList.add("acciones");

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("btn-completar");

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("btn-eliminar");

    contenedorBotones.appendChild(botonCompletar);
    contenedorBotones.appendChild(botonEliminar);

    item.appendChild(textoSpan);
    item.appendChild(contenedorBotones);

    pendientes++;
    actualizarContador();

    botonCompletar.addEventListener("click", function(){
        if(item.classList.contains("completada")){
            item.classList.remove("completada");
            botonCompletar.textContent = "Completar";
            pendientes++;
        }
        else{
            item.classList.add("completada");
            botonCompletar.textContent = "Desmarcar";
            pendientes--;
        }
        actualizarContador();
        aplicarFiltro();
    });

    botonEliminar.addEventListener("click", function(){
        if(!item.classList.contains("completada")){
            pendientes--;
            actualizarContador();
        }
        item.remove();
    });

    item.addEventListener("mouseenter", function(){
        elInfo.textContent = `Detalle: "${texto}" con prioridad ${prioridad}`;
    });

    item.addEventListener("mouseleave", function(){
        elInfo.textContent = "";
    });

    laLista.appendChild(item);
    laTarea.value = "";
    aplicarFiltro();
});
