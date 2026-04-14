let square = document.getElementById("square");

// Quando o mouse entra
square.addEventListener("mouseover", function() {
    square.style.backgroundColor = "green";
    square.textContent = "Entrou!";
});

// Quando o mouse sai
square.addEventListener("mouseout", function() {
    square.style.backgroundColor = "red";
    square.textContent = "Saiu!";
});