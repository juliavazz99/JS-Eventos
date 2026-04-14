let input = document.getElementById("input-text");
let resultado = document.getElementById("resultado");

input.addEventListener("input", function() {
    let texto = input.value;

    resultado.textContent = texto;

    if (texto.length > 10) {
        resultado.style.color = "red";
    } else {
        resultado.style.color = "black";
    }
});