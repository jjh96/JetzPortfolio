/* DEVELOPER: YOUR NAME HERE, IS117-XXX, Fall 2026 */
/* Contact form: Bootstrap validation. The form does not submit to a server,
   so a valid form shows a confirmation message instead. */
(function () {
	'use strict';

	var form = document.getElementById('contactForm');
	if (!form) { return; }

	var success = document.getElementById('formSuccess');

	form.addEventListener('submit', function (event) {
		event.preventDefault();
		event.stopPropagation();

		if (!form.checkValidity()) {
			form.classList.add('was-validated');
			success.classList.add('d-none');
			return;
		}

		form.reset();
		form.classList.remove('was-validated');
		success.classList.remove('d-none');
		success.focus();
	});
})();
