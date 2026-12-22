/* Adds a script that listens for a click to expand the menu */
const menu = document.querySelector('.menu');

			menu?.addEventListener('click', () => {
				const isExpanded = menu.getAttribute('aria-expanded') === 'true';
				menu.setAttribute('aria-expanded', `${!isExpanded}`);
			});