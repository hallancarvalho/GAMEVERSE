const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Tema Escuro";
    } else {
        themeButton.textContent = "Tema Claro";
    }
});
