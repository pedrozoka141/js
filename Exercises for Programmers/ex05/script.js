function calcular() {
    let num1 = Number(prompt('Digite um numero'));
    let num2 = Number(prompt('Digite outro numero'));

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        alert('Digite um número válido!');
    }
    else if (num1 < 0 || num2 < 0) {
        alert('Digite um número positivo!');
    }
    else {
        let res = document.getElementById('res');
        res.innerHTML = `${num1} + ${num2} = ${num1+num2}<br>
        ${num1} - ${num2} = ${num1-num2}<br>
        ${num1} * ${num2} = ${num1*num2}<br>
        ${num1} / ${num2} = ${num1/num2}<br>`
    }
}