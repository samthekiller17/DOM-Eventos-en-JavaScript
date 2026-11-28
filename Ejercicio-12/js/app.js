const elnumero = document.getElementById("numero");
const elboton = document.getElementById("generar");
const elaviso = document.getElementById("aviso");
const elresultado = document.getElementById("resultado");

elboton.addEventListener("click", function(){
    elresultado.innerHTML = "";
    elaviso.textContent = "";

    const valor = elnumero.value.trim();

    if(valor === ""){
        elaviso.textContent = "Por favor ingresa un número";
        return;
    }

    const num = Number(valor);
    const tabla = document.createElement("table");

    for(let i = 1; i <= 10; i++){
        const fila = document.createElement("tr");
        const celdaOperacion = document.createElement("td");
        const celdaResultado = document.createElement("td");

        celdaOperacion.textContent = `${num} × ${i}`;
        celdaResultado.textContent = `= ${num * i}`;

        fila.appendChild(celdaOperacion);
        fila.appendChild(celdaResultado);
        tabla.appendChild(fila);
    }

    elresultado.appendChild(tabla);
});
