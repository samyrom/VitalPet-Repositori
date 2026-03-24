document.addEventListener('DOMContentLoaded', () => {
    
  // 1. MANIPULACIÓN DEL DOM: Formulario
  const form = document.getElementById('adoption-form');
  const msg = document.getElementById('success-msg');

  form.addEventListener('submit', (e) => {
      e.preventDefault(); // Evita que la página se recargue
      form.classList.add('d-none'); // Esconde el formulario
      msg.classList.remove('d-none'); // Muestra el mensaje de éxito
  });

  //CSSOM: Cambiar estilos directamente desde JS
  const buttons = document.querySelectorAll('.btn-interact');
  const titulo = document.getElementById('titulo-principal');

  buttons.forEach(btn => {
      btn.addEventListener('click', () => {
          // Modifica el estilo directamente
          btn.style.backgroundColor = '#28a745'; 
          btn.style.color = 'white';
          btn.innerText = '¡Seleccionado!';
          
          //Cambiar el color del título
          titulo.style.color = '#57BAF7';
          titulo.style.fontSize = '3.5rem';
      });
  });
});

document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos todas las tarjetas del equipo
    const tarjetas = document.querySelectorAll('.card-personal');

    tarjetas.forEach(tarjeta => {
        const foto = tarjeta.querySelector('.img-miembro');
        const titulo = tarjeta.querySelector('.card-title');
        const descripcion = tarjeta.querySelector('.card-text');

        //Cuando se deja el mouse encima de la tarjeta de los usuarios
        tarjeta.addEventListener('mouseenter', () => {
            // 1. Cambio de color del círculo (CSSOM)
            foto.style.borderColor = '#57BAF7'; // Cambia a azul 
            
            // 2. Movimiento de las letras (DOM Style)
            titulo.style.transform = 'translateY(-10px)'; 
            descripcion.style.transform = 'translateY(-10px)';
        });

        // Evento cuando el mouse sale de la tarjeta
        tarjeta.addEventListener('mouseleave', () => {
            // 1. Restaurar color original
            foto.style.borderColor = '#0c002e'; 
            
            // 2. Restaurar posición de las letras
            titulo.style.transform = 'translateY(0)';
            descripcion.style.transform = 'translateY(0)';
        });
    });
});