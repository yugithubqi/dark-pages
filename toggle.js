const button = document.querySelector('.toggle');
const hint = button.querySelector('span');
button.addEventListener('click', () => {
  const dark = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(dark));
  hint.textContent = dark ? 'Click again' : 'Click the icon';
});
