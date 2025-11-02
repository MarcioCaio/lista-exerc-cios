// Quando o botão for clicado, executa a verificação
document.querySelector("#btnChecar").addEventListener("click", () => {

    // Obtém o valor digitado e converte para número
    const valorDigitado = Number(document.querySelector("#entradaNumero").value);

    // Seleciona o elemento onde o resultado será exibido
    const saida = document.querySelector("#saida");

    // Limpa resultados anteriores
    saida.innerHTML = "";

    // Verificações básicas
    if (valorDigitado <= 1) {
        saida.innerHTML = "<p>Não é primo</p>";
        return;
    }

    if (valorDigitado === 2) {
        saida.innerHTML = "<p>É primo</p>";
        return;
    }

    if (valorDigitado % 2 === 0) {
        saida.innerHTML = "<p>Não é primo</p>";
        return;
    }

    // Supõe que é primo até encontrar um divisor
    let ehPrimo = true;

    // Verifica divisores até a raiz quadrada
    for (let divisor = 3; divisor <= Math.sqrt(valorDigitado); divisor += 2) {
        if (valorDigitado % divisor === 0) {
            ehPrimo = false;
            break;
        }
    }

    // Exibe o resultado no console e na tela
    console.log(ehPrimo ? "É primo" : "Não é primo");
    saida.innerHTML = `<p>${ehPrimo ? "É primo" : "Não é primo"}</p>`;
});
