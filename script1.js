document.addEventListener('DOMContentLoaded', function () {
  var currentYear = new Date().getFullYear();
  document.getElementById('currentYear').textContent = currentYear;
});

const cards = document.querySelectorAll('.vote-card');
const result = document.getElementById('vote-result');
const voteButton = document.getElementById('vote-button');
let selectedGame = null;

cards.forEach(card => {
  card.addEventListener('click', () => {
    cards.forEach(c => c.classList.remove('selected'));

    card.classList.add('selected');
    selectedGame = card.dataset.game;

    voteButton.style.display = 'inline-block';
    voteButton.disabled = false;
  });
});
