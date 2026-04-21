function calcular() {

    let n1 = Number(window.prompt('Digite o primeiro valor'))
    let n2 = Number(window.prompt('Digite o segundo valor'))
    let op = Number(prompt(`Valores informados: ${n1} e ${n2}. \nO que vamos fazer? \n[1] Somar \n[2] Subtrair \n[3] Multiplicar \n[4] Dividir`))

    let saida = document.getElementById('saida')
    
    switch(op) {
        case 1: 
            result = n1 + n2
            saida.innerHTML += `<p>${n1} + ${n2} = ${result}</p>`
            break
        case 2:
            result = n1 - n2
            saida.innerHTML += `<p>${n1} - ${n2} = ${result}</p>`
            break
        case 3:
            result = n1 * n2
            saidas.innerHTML += `<p>${n1} x ${n2} = ${result}</p>`
            break
        case 4:
            result = n1 / n2
            saida.innerHTML += `<p>${n1} / ${n2} = ${result}</p>`
            break
        default:
            saida.innerHTML += `<p>ERRO! Operação não reconhecida</p>`
            break
    }

}