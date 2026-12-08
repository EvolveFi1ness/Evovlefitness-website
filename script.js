const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const contactDialog = document.querySelector('#contact-dialog');

document.querySelectorAll('[data-contact-open]').forEach((trigger) => {
  trigger.addEventListener('click', () => contactDialog?.showModal());
});

contactDialog?.querySelector('[data-contact-close]')?.addEventListener('click', () => {
  contactDialog.close();
});

contactDialog?.addEventListener('click', (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation?.classList.toggle('open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
  });
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
