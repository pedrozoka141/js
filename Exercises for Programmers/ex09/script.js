function calcular() {
    const largura = Number(document.getElementById('largura').value);
    const comprimento = Number(document.getElementById('comprimento').value);
    const res = document.getElementById('res');

    if (largura <= 0 || comprimento <= 0) {
        alert("Por favor insira números válidos e maiores que zero.");
        return;
    }

    // isNaN(largura) || isNaN(comprimento) caso o input do HTML permitisse strings

    const cobertura_por_galao = 350;

    const area = largura * comprimento;
    const quantGaloes = Math.ceil((area / cobertura_por_galao));
    res.innerHTML = `Você precisará de ${quantGaloes} para pintar ${area} pés quadrados`;
}