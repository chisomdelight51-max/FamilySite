const mottoButton = document.getElementById('mottoButton');
const mottoText = document.getElementById('mottoText');

const quotes = [
  '“We grow stronger when we grow together.”',
  '“Love is the thread that ties our days together.”',
  '“Every small moment becomes a cherished memory.”'
];

if (mottoButton && mottoText) {
  mottoButton.addEventListener('click', () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    mottoText.textContent = randomQuote;
  });
}

const footer = document.querySelector('.footer p:last-child');
if (footer) {
  footer.textContent = `Made with love in ${new Date().getFullYear()}`;
}
