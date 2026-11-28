const elPresupuesto = document.getElementById("presupuesto");
const botonFijar = document.getElementById("fijar");
const elGasto = document.getElementById("gasto");
const elValor = document.getElementById("valor");
const botonAgregar = document.getElementById("agregar");
const elAviso = document.getElementById("aviso");

const elInicial = document.getElementById("inicial");
const elGastado = document.getElementById("gastado");
const elRestante = document.getElementById("restante");
const laAlerta = document.getElementById("alerta");
const laLista = document.getElementById("lista");

let presupuesto = 0;
let totalGastado = 0;

function actualizarResumen(){
    const restante = presupuesto - totalGastado;
    elInicial.textContent = presupuesto;
    elGastado.textContent = totalGastado;
    elRestante.textContent = restante;

    if(restante < 0){
        elRestante.style.color = "red";
        laAlerta.textContent = "Has superado tu presupuesto";
        laAlerta.style.color = "red";
    }
    else{
        elRestante.style.color = "black";
        laAlerta.textContent = "";
    }
}

botonFijar.addEventListener("click", function(){
    const valor = Number(elPresupuesto.value);

    if(valor > 0){
        presupuesto = valor;
        actualizarResumen();
        elAviso.textContent = "";
    }
    else{
        elAviso.textContent = "Ingresa un presupuesto inicial válido";
    }
});

botonAgregar.addEventListener("click", function(){
    const nombre = elGasto.value.trim();
    const costo = Number(elValor.value);

    if(presupuesto === 0){
        elAviso.textContent = "Primero fija un presupuesto";
        return;
    }

    if(nombre === "" || isNaN(costo) || costo <= 0){
        elAviso.textContent = "Escribe el nombre y un valor válido del gasto";
        return;
    }

    totalGastado += costo;

    const item = document.createElement("li");
    item.textContent = `${nombre}: $${costo}`;
    laLista.appendChild(item);

    actualizarResumen();

    elGasto.value = "";
    elValor.value = "";
    elAviso.textContent = "";
});
