// VALIDAÇÃO DE IDADE

let idadePermitida = sessionStorage.getItem("gameverseIdade");

if (idadePermitida === null) {
    const idadeUsuario = prompt("GAMEVERSE: Digite sua idade:");

    if (
        idadeUsuario !== null &&
        idadeUsuario.trim() !== "" &&
        Number.isFinite(Number(idadeUsuario)) &&
        Number(idadeUsuario) >= 0
    ) {
        if (Number(idadeUsuario) >= 10) {
            idadePermitida = "sim";
            alert("Acesso liberado! Bem-vindo ao GAMEVERSE.");
        } else {
            idadePermitida = "nao";
            alert("Acesso negado! Conteúdo bloqueado.");
        }
    } else {
        idadePermitida = "nao";
        alert("Idade inválida. Conteúdo bloqueado.");
    }

    sessionStorage.setItem("gameverseIdade", idadePermitida);
}

// APLICAR BLOQUEIO DO CONTEÚDO

const conteudoSensivel = document.getElementById("conteudoSensivel");

if (conteudoSensivel) {
    if (idadePermitida === "sim") {
        conteudoSensivel.style.filter = "blur(0px)";
    } else {
        conteudoSensivel.style.filter = "blur(8px)";
    }
}

// SAUDAÇÃO PERSONALIZADA

const nomeUsuario = document.getElementById("nomeUsuario");
const saudacaoButton = document.getElementById("saudacaoButton");
const mensagemSaudacao = document.getElementById("mensagemSaudacao");

if (saudacaoButton && nomeUsuario && mensagemSaudacao) {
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