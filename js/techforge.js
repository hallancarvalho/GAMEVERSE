// VALIDAÇÃO DE IDADE

const idadeUsuario = prompt("GAMEVERSE: Digite sua idade:");

const conteudoSensivel = document.getElementById("conteudoSensivel");

if (
    idadeUsuario !== null &&
    idadeUsuario.trim() !== "" &&
    Number.isFinite(Number(idadeUsuario)) &&
    Number(idadeUsuario) >= 0
) {
    if (Number(idadeUsuario) >= 10) {
        alert("Acesso liberado! Bem-vindo ao GAMEVERSE.");

        if (conteudoSensivel) {
            conteudoSensivel.style.filter = "blur(0px)";
        }

    } else {
        alert("Acesso negado! Conteúdo bloqueado.");

        if (conteudoSensivel) {
            conteudoSensivel.style.filter = "blur(8px)";
        }
    }
} else {
    alert("Idade inválida. Atualize a página e tente novamente.");

    if (conteudoSensivel) {
        conteudoSensivel.style.filter = "blur(8px)";
    }
}

// SAUDAÇÃO PERSONALIZADA

const nomeUsuario = document.getElementById("nomeUsuario");
const saudacaoButton = document.getElementById("saudacaoButton");
const mensagemSaudacao = document.getElementById("mensagemSaudacao");

if (saudacaoButton) {
    saudacaoButton.addEventListener("click", function() {
        const nome = nomeUsuario.value.trim();

        if (nome !== "") {
            mensagemSaudacao.textContent =
                "Olá, " + nome + "! Seja bem-vindo ao GAMEVERSE!";
        } else {
            mensagemSaudacao.textContent =
                "Por favor, digite seu nome.";
        }
    });
}
// ANO AUTOMÁTICO NO RODAPÉ

const anoAtual = document.getElementById("anoAtual");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}
