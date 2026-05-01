function contar() {
    let string = window.prompt('Digite uma string')
    if (string.length == 0) {
        alert('Digite algo')
    }
    else {
    alert(`${string} tem ${string.length} letras`)
    }
}