const themeButton = document.getElementById("themeButton");

// Verifica se existe um tema salvo
const temaSalvo = localStorage.getItem("gameverseTema");

// Aplica o tema salvo
if (temaSalvo === "claro") {
    document.body.classList.add("light-mode");
    themeButton.textContent = "Tema Escuro";
} else {
    document.body.classList.remove("light-mode");
    themeButton.textContent = "Tema Claro";
}

// Altera e salva o tema escolhido
themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("gameverseTema", "claro");
        themeButton.textContent = "Tema Escuro";
    } else {
        localStorage.setItem("gameverseTema", "escuro");
        themeButton.textContent = "Tema Claro";
    }
});