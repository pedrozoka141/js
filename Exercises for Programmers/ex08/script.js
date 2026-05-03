function calcular() {
    const quantPessoas = Number(document.getElementById("pessoas").value);
    const quantPizzas = Number(document.getElementById("pizzas").value);
    const fatiasPorPizza = Number(document.getElementById("fatias").value);
    const res = document.getElementById("res");

    const totalFatias = quantPizzas * fatiasPorPizza;
    const fatiasPorPessoa = Math.floor(totalFatias / quantPessoas);
    const sobra = totalFatias % quantPessoas;

    res.innerHTML = `
        ${quantPessoas} pessoas com ${quantPizzas} pizzas (${totalFatias} fatias total).<br>
        Cada pessoa recebe ${fatiasPorPessoa} pedaços de pizza.<br>
        Existem ${sobra} pedaços restantes.
    `;
}
