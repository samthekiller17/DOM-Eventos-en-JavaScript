const elpeso = document.getElementById("peso");
const laestatura = document.getElementById("estatura");
const calcular = document.getElementById("calcular");
const elresultado = document.getElementById("resultado");

calcular.addEventListener("click", function(){
    const peso = Number(elpeso.value);
    const estatura = Number(laestatura.value);

    if(peso <= 0 || estatura <= 0){
        elresultado.textContent = "Completa el peso y la estatura correctamente";
    }
    else{
        const imc = peso / (estatura * estatura);
        elresultado.textContent = `Tu IMC es ${imc.toFixed(2)}`;
    }
});
