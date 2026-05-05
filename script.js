document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input');

    // Añadir clase 'touched' cuando el usuario sale del input
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            input.classList.add('touched');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evitar recarga de página

        // Validar si el formulario es válido según HTML5
        if (form.checkValidity()) {
            document.getElementById('successMessage').classList.remove('hidden');
            form.reset();
            
            // Quitar clases de validación después de enviar
            inputs.forEach(input => input.classList.remove('touched'));
            
            setTimeout(() => {
                document.getElementById('successMessage').classList.add('hidden');
            }, 4000);
        } else {
            // Si no es válido, marcar todos como tocados para mostrar errores
            inputs.forEach(input => input.classList.add('touched'));
            alert("Por favor, revisa los campos marcados en rojo.");
        }
    });
});