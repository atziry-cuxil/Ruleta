let jugadores = ['Joscress', 'Chris', 'Abner', 'Error404', 'Jochis',"Netdroll"]
let contenedorChips = document.querySelector('#contenedor-chips')
let formAgregarJugador = document.querySelector('#agregar-jugador')
let ruleta = document.querySelector('#wheel')
let botonGirar = document.querySelector('#spinButton')
let result = document.querySelector('#result')
let inicio = 0;
let posicionActual = 0;

const renderizarJugadores = () => {
    contenedorChips.innerHTML = ''
    ruleta.innerHTML = ''

    ruleta.style.setProperty('--count', Math.max(jugadores.length, 1))

    for (let i = 0; i < jugadores.length; i++) {
        let span = document.createElement('span')
        span.className = 'chip'
        span.textContent = jugadores[i]
        contenedorChips.appendChild(span)

        let spanRuleta = document.createElement('span')
        spanRuleta.textContent = jugadores[i]
        spanRuleta.className = 'wheel__label'
        //spanRuleta.setAttribute('id', `span-${i}`)
        spanRuleta.style.setProperty('--index', i + 1)
        ruleta.appendChild(spanRuleta)
    }
}

formAgregarJugador.addEventListener('submit', (event) => {
    event.preventDefault()//Previene la actualizacion
    jugadores.push(event.target.participantName.value)
    formAgregarJugador.reset()
    renderizarJugadores();
})

const girarRuleta = () => {
    let espacioPorParticipante = 360 / jugadores.length //Distribuimos el espacion entre cada jugador 

    let grados = 360 * jugadores.length

    let numeroAleatorio = Math.floor(Math.random() * ((jugadores.length-1) - 0 + 1)) + 0 //Buscamos un numero aleatorio dentro delramgo de jugadores

    let posicionDeGanador = (numeroAleatorio * espacioPorParticipante + (espacioPorParticipante / 2)) //Multiplicamos random por el espacio de cada jugador mas la mital de ese espacio
    let extra = 90 - posicionDeGanador //A la posicion anterior le restamos 90 ya que es la posicion donde se inicia
    posicionActual = extra - posicionActual //Cambiamos a posicion actual
    inicio += grados + posicionActual//Acumulamos los grados para el dimamismo

    ruleta.style.setProperty('transition','transform 4s ease-out')
    ruleta.style.transform = `rotate(${inicio}deg)`
    
    setTimeout(() => {
        result.textContent = jugadores[(numeroAleatorio)]
    }, 4100)
}

botonGirar.addEventListener('click', girarRuleta);

renderizarJugadores();





