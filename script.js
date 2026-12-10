
const button = document.querySelector('.follow-button');

button.addEventListener('click', () => {
  const isFollowing =
    button.getAttribute('aria-pressed') === 'true';

  button.setAttribute('aria-pressed', String(!isFollowing));

  button.textContent = isFollowing
    ? 'Підписатися'
    : 'Ви підписані';

  button.setAttribute('aria-label',
    button.textContent + ' — підписка на профіль Матвія');
});

