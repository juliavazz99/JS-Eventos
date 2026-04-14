let square = document.getElementById("square");
let mensagem = document.getElementById("mensagem-square");

// Quando o mouse entra no quadrado
square.addEventListener("mouseover", function() {
    square.style.backgroundColor = "green";
    square.textContent = "Entrou!";
    mensagem.textContent = "Você passou o mouse sobre o quadrado!";
});

// Quando o mouse sai do quadrado
square.addEventListener("mouseout", function() {
    square.style.backgroundColor = "red";
    square.textContent = "Saiu!";
    mensagem.textContent = "Você tirou o mouse do quadrado!";
});