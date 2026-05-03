function calcular() {
    const larg = Number(document.getElementById('largura').value);
    const comp = Number(document.getElementById('comprimento').value);
    const res = document.getElementById('res');

    const fator_conversao = 0.09290304;

    const areaFeet = larg * comp;
    const areaMet = areaFeet * fator_conversao;

    res.innerHTML = `Você inseriu as dimensões de ${larg} pés por ${comp} pés.<br>
                    <strong>A área é:</strong><br>
                    ${areaFeet.toFixed(3)} pés quadrados<br>
                    ${areaMet.toFixed(3)} metros quadrados`;
} 