const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const quotes = [
  'Mutluluk, hazır bulduğumuz bir şey değil; yaptığımız seçimlerden doğar.',
  'En güzel gün, içinde küçük de olsa bir güzellik fark ettiğin gündür.',
  'Kendine iyi davranmak da mutluluğa giden yollardan biridir.',
  'Bir tebessüm, bazen koca bir günü aydınlatabilir.',
  'Huzur, her şeyin mükemmel olmasında değil; olduğu hâliyle kabul edebilmekte saklıdır.'
];
let quoteIndex = 0;
document.querySelector('#newQuote').addEventListener('click', () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  document.querySelector('blockquote').textContent = quotes[quoteIndex];
});
