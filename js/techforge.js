// VALIDAÇÃO DE IDADE

const idadeUsuario = prompt("GAMEVERSE: Digite sua idade:");

if (idadeUsuario !== null && idadeUsuario.trim() !== "" &&
    Number.isFinite(Number(idadeUsuario)) &&
    Number(idadeUsuario) >= 0) {

    if (Number(idadeUsuario) >= 10) {
        alert("Acesso liberado! Bem-vindo ao GAMEVERSE.");
        document.body.classList.add("acesso-liberado");
    } else {
        alert("Acesso negado! Você não possui a idade mínima.");
        document.body.classList.add("acesso-negado");
    }

} else {
    alert("Idade inválida. Atualize a página e tente novamente.");
}
