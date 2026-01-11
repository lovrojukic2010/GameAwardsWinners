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

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-us-form');
  const errorEl = document.getElementById('form-error');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const first = document.getElementById('first-name').value.trim();
    const last = document.getElementById('last-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const errors = [];
    const emailError = 'Email must be in the form name@example.com.';
    let shouldShowEmailError = false;

    if (!first) errors.push('First name');
    if (!last) errors.push('Last name');
    if (!email) {
      errors.push('Email');
    } else if (!emailRegex.test(email)) {
      shouldShowEmailError = true;
    }
    if (!msg) errors.push('Message');
    const fieldErrors = "Following fields are required: " + errors.join(', ') + "."

    if (errors.length > 0 || shouldShowEmailError) {
      if (shouldShowEmailError) {
        if (errors.length == 0) {
          errorEl.textContent = emailError;
        }
        else {
          errorEl.textContent = fieldErrors + " " + emailError;
        }
      }
      else {
        errorEl.textContent = fieldErrors
      }
      return;
    }

    errorEl.textContent = '';
    window.location.href = 'redirect.html';
  });
});

