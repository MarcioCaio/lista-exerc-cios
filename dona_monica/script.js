
document.querySelector("#btnCalcular").addEventListener("click", () => {
  const idadeMae = parseInt(document.querySelector("#idadeMae").value);
  const filhoNovo = parseInt(document.querySelector("#filhoNovo").value);
  const filhoMeio = parseInt(document.querySelector("#filhoMeio").value);

  // Soma das idades dos dois filhos menores
  const somaFilhos = filhoNovo + filhoMeio;

  // Idade do mais velho = idade da mãe - soma dos outros
  const filhoVelho = idadeMae - somaFilhos;

  // Cria um array com as idades e ordena
  const idades = [filhoNovo, filhoMeio, filhoVelho].sort((a, b) => a - b);

  // Exibe o resultado
  document.querySelector("#saida").innerHTML = `O filho mais velho tem ${idades[2]} anos.`;
});


