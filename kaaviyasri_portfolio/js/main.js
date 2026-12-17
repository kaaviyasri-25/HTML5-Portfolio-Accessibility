'use strict';

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#primary-menu');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isExpanded));
    menu.classList.toggle('is-open', !isExpanded);
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    if (!contactForm.reportValidity()) return;
    status.textContent = 'Your form is valid. This demo does not send or store messages yet.';
  });
}
