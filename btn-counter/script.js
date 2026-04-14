let contador = 0;

let resultado = document.getElementById("result");
let btnSoma = document.getElementById("btn-soma");
let btnSubtracao = document.getElementById("btn-subtracao");

btnSoma.addEventListener("click", function() {
    contador++;
    resultado.textContent = contador;
});

btnSubtracao.addEventListener("click", function() {
    contador--;
    resultado.textContent = contador;
});