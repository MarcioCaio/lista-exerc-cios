

// Quando o botão for clicado, executa a função
document.querySelector("#btnVerificar").addEventListener("click", () => {
    const numero = Number(document.querySelector("#entradaNumero").value);
    const saida = document.querySelector("#saida");

    if (numero > 0) {
        saida.innerHTML = "Positivo";
    } else if (numero < 0) {
        saida.innerHTML = "Negativo";
    } else {
        saida.innerHTML = "Nulo";
    }
});
