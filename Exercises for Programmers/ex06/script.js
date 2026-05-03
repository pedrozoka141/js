function calcular() {
    let res = document.getElementById('res');
    let agora = new Date();
    let ano = agora.getFullYear();

    let idadeAtual = Number(document.getElementById('idade').value);
    let idadeAposen = Number(document.getElementById('aposentadoria').value);
    let anosAposen = idadeAposen - idadeAtual;

    res.innerHTML = `${idadeAtual} ${idadeAposen} ${anosAposen}`;

    if (anosAposen <= 0) {
        res.innerHTML = `Você já pode se aposentar há ${Math.abs(anosAposen)} anos`;
    } else {
        res.innerHTML = `Você tem mais ${anosAposen} anos até se aposentar<br>
        Estamos em ${ano}, então você poderá se aposentar em ${ano+anosAposen}`;
    }
}