document.getElementById('btnCalcular').onclick = function () {
  // Cria uma lista com os valores informados e converte para número decimal (float)
  let tempos = [
    parseFloat(document.getElementById('tempo1').value),
    parseFloat(document.getElementById('tempo2').value),
    parseFloat(document.getElementById('tempo3').value)
  ];

  // Ordena os tempos em ordem crescente (do menor para o maior)
  tempos.sort((a, b) => a - b);

  // Seleciona o local onde vai aparecer o resultado
  let resultado = document.getElementById('resultado');
  resultado.innerHTML = "";

  // Mostra a classificação
  resultado.innerHTML += `<p><strong>🥇 Ouro:</strong> ${tempos[0]} segundos</p>`;
  resultado.innerHTML += `<p><strong>🥈 Prata:</strong> ${tempos[1]} segundos</p>`;
  resultado.innerHTML += `<p><strong>🥉 Bronze:</strong> ${tempos[2]} segundos</p>`;
};

    

