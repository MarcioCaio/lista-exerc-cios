document.getElementById("bnt").onclick = function() {
    let tabuada = document.getElementById("tabuada").value;
    let resultado = document.getElementById("resul_final");

    resultado.innerHTML = "";

    // Gera a nova tabuada
    for (let i = 1; i <= 10; i++) {
        let multi = `<p>${tabuada} x ${i} = ${i * tabuada}</p>`;
        resultado.innerHTML += multi;
    }
};