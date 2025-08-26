function saludar() {
  alert("hoal mundo!");
}

window.addEventListener('load', () => {
  const miBtn = document.querySelector("#miBtn");
  /* miBtn.onclick = () => alert("Hola señor usuario!")
  miBtn.onclick = () => console.log('Se hizo click en el botón') // sobreescribe el primer evento click
  */

  /* miBtn.addEventListener('click',
    saludar
  )

  miBtn.addEventListener('click', () => {
    console.log('Se hizo click en el botón')
  })

  miBtn.addEventListener('click', function() {
    miBtn.style.color = 'red'
  }) */

  function handleClickBtn(event) {
    console.log('Se hizo click en el botón')
    miBtn.style.color = 'red'
    miBtn.style.backgroundColor = 'blue'
    console.log(event)
  }

  miBtn.addEventListener('click', handleClickBtn)

  const miForm = document.querySelector('form');
  miForm.addEventListener('submit', (event) => {
    console.log(event)
    event.preventDefault();
    console.log('Formulario enviado');
  })

  const miHipervinculo = document.querySelector('a');
  miHipervinculo.addEventListener('click', (e) => {
    console.log(e)
    e.preventDefault();
    console.log('Hipervinculo clickado');
  })
})