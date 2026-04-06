function verificar() {

    let numero = document.getElementById("numero").value;
    let Valor = document.getElementById("valor");

    if (numero % 2 == 0) {
        Valor.innerHTML = "O número é PAR.";
    } else {
        Valor.innerHTML = "O número é ÍMPAR.";
    }

}