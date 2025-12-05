// Espera a que todo el contenido HTML se cargue
document.addEventListener('DOMContentLoaded', () => {
    // 1. Ocultamos la sección del mensaje al inicio con CSS
    // Tienes que añadir la clase 'hidden' al CSS (ver abajo)
    const mensajeSection = document.querySelector('.mensaje');

    if (mensajeSection) {
        // Agregamos una pausa de 1 segundo (1000 milisegundos)
        // para que se note la carga y el mensaje
        setTimeout(() => {
            mensajeSection.classList.remove('hidden');
            mensajeSection.classList.add('fade-in'); // Clase para la animación
        }, 1000); 
    }
});