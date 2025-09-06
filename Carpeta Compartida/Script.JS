// Script funcional para la pizzería

// Alerta al enviar el formulario de contacto
document.addEventListener('DOMContentLoaded', function() {
	const form = document.querySelector('form');
	if (form) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();
			alert('¡Gracias por contactarnos! Pronto responderemos tu mensaje.');
			form.reset();
		});
	}

	// Scroll suave para los enlaces del menú
	document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function(e) {
			e.preventDefault();
			const target = document.querySelector(this.getAttribute('href'));
			if (target) {
				target.scrollIntoView({ behavior: 'smooth' });
			}
		});
	});
});
