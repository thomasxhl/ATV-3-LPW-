
function verificarTriangulo() {
  let inLadoA = document.getElementById("inLadoA");
  let inLadoB = document.getElementById("inLadoB");
  let inLadoC = document.getElementById("inLadoC");

  let outResultado = document.getElementById("outResultado");
  let outTipo = document.getElementById("outTipo");

  let a = Number(inLadoA.value);
  let b = Number(inLadoB.value);
  let c = Number(inLadoC.value);

  if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
    outResultado.textContent = "Por favor, insira valores válidos e positivos para os lados.";
    outTipo.textContent = "";
    return;
  }

  if (a > b + c || b > a + c || c > a + b) {
    outResultado.textContent = "Não podem formar um triângulo";
    outTipo.textContent = "";
  } else {
    outResultado.textContent = "Podem formar um triângulo";

    if (a === b && b === c) {
      outTipo.textContent = "Tipo: Equilátero";
    } else if (a === b || a === c || b === c) {
      outTipo.textContent = "Tipo: Isósceles";
    } else {
      outTipo.textContent = "Tipo: Escaleno";
    }
  }
}

let verificar = document.getElementById("verificar");
verificar.addEventListener("click", verificarTriangulo);