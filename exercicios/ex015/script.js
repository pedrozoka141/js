function mostrar() {
    let msg = window.document.getElementById('res')
    let agora = new Date()
    
    let dia = agora.getDate()
    let mes = agora.getMonth()
    let ano = agora.getFullYear()
    let diaSem = agora.getDay()
    let hora = agora.getHours()
    let min = agora.getMinutes()
    let seg = agora.getSeconds()

    let fdiaSem = ''
    let fmes = ''

    switch(diaSem) {
        case 0: fdiaSem = 'Domingo'; break
        case 1: fdiaSem = 'Segunda-feira'; break
        case 2: fdiaSem = 'Terça-feira'; break
        case 3: fdiaSem = 'Quarta-feira'; break
        case 4: fdiaSem = 'Quinta-feira'; break
        case 5: fdiaSem = 'Sexta-feira'; break
        case 6: fdiaSem = 'Sábado'; break
    }

    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 
                   'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
    fmes = meses[mes]

    msg.innerHTML = `<p>Análise concluída às <strong>${hora}:${min}:${seg}</strong></p>`
    msg.innerHTML += `
    Dia: ${dia}<br>
    Mês: ${fmes}<br>
    Ano: ${ano}<br>
    Dia da semana: ${fdiaSem}<br>
    Horas: ${hora}<br>
    Minutos: ${min}<br>
    Segundos: ${seg}`
}