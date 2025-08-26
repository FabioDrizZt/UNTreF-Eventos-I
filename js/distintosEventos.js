const miBoton = document.querySelector('#my-event-button');
const contadorClick = document.querySelector('#click-count');


miBoton.addEventListener('click', () => {
  contadorClick.innerHTML = ++contadorClick.innerHTML;

  if (contadorClick.innerHTML > 10) {
    contadorClick.innerHTML = 0;
  }
});


/* Eventos del ratón en el Area Interactiva */

const areaInteractiva = document.querySelector('#interactive-area');
const mousePosition = document.querySelector('#mouse-position');
const clickStatus = document.querySelector('#click-status');
const dblClickStatus = document.querySelector('#double-click-status');

// mousemove: se activa cuando el ratón se mueve sobre el área interactiva
areaInteractiva.addEventListener('mousemove', (event) => {
  mousePosition.innerHTML = `Posición: ${event.clientX}, ${event.clientY}`;
})
// mouseout: se activa cuando el ratón  deja  el área interactiva
areaInteractiva.addEventListener('mouseout', () => {
  mousePosition.innerHTML = 'Posición: --';
})
// mousedown: se activa cuando el ratón se presiona sobre el área interactiva
areaInteractiva.addEventListener('mousedown', () => {
  clickStatus.innerHTML = 'Click presionado';
})
// mouseup: se activa cuando el ratón se libera sobre el área interactiva
areaInteractiva.addEventListener('mouseup', () => {
  clickStatus.innerHTML = 'Click soltado';
})
// dblclick: se activa cuando el ratón se presiona dos veces sobre el área interactiva
areaInteractiva.addEventListener('dblclick', () => {
  dblClickStatus.innerHTML = 'Doble click';
  setTimeout(() => {
    dblClickStatus.innerHTML = ''
  }, 2000);
})
// contextmenu: se activa cuando el ratón se presiona el botón derecho sobre el área interactiva
areaInteractiva.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  clickStatus.innerHTML = 'Clic derecho';
  setTimeout(() => {
    clickStatus.innerHTML = ''
  }, 2000);
})

/* Eventos para la tarjeta de rick y morty */ 
const cardImage = document.querySelector('.card-img');
console.log(cardImage)
let currentIndex = 824;

function mostrarSiguiente() {
  if (currentIndex === 826) {
    currentIndex = 0;
  }
  cardImage.src = `https://rickandmortyapi.com/api/character/avatar/${++currentIndex}.jpeg`;
}

function mostrarAnterior() {
  if (currentIndex === 1) {
    currentIndex = 827;
  }
  cardImage.src = `https://rickandmortyapi.com/api/character/avatar/${--currentIndex}.jpeg`;
}