function calcularTempo() {

    let inValor = document.getElementById("inValor")
    let outTempo = document.getElementById("outTempo")
    let outTroco = document.getElementById("outTroco")
    
    let valor = Number(inValor.value)
    
    if (valor < 1) {
        outTempo.textContent = "Valor Insuficiente"
        outTroco.textContent = ""
        return
    }
    
    let tempo
    let troco
    
    if (valor >= 3) {
        tempo = 120
        troco = valor - 3
    } else if (valor >= 1.75) {
        tempo = 60
        troco = valor - 1.75
    } else {
        tempo = 30
        troco = valor - 1
    }
    
    outTempo.textContent = "Tempo: " + tempo + " minutos"
    outTroco.textContent = "Troco R$: " + troco
    
    }
    
    let confirmar = document.getElementById("confirmar")
    confirmar.addEventListener("click", calcularTempo)