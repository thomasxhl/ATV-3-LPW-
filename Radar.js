function verificarVelocidade() {

    let inPermitida = document.getElementById("inPermitida")
    let inCondutor = document.getElementById("inCondutor")
    let outValor = document.getElementById("outValor")
    
    let permitida = Number(inPermitida.value)
    let condutor = Number(inCondutor.value)
    
    let limite = permitida * 1.2
    
    if (condutor <= permitida) {
        outValor.textContent = "Sem Multa"
    } else if (condutor <= limite) {
        outValor.textContent = "Multa Leve"
    } else {
        outValor.textContent = "Multa Grave"
    }
    
    }
    
    let verificar = document.getElementById("verificar")
    verificar.addEventListener("click", verificarVelocidade)