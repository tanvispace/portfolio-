const hamburgIcon = document.querySelector('.hamburg');
const cancelIcon = document.querySelector('.cancel');
const dropdown = document.querySelector('.dropdown');

function hamburg() {   // 👈 this matches your onclick
  dropdown.style.display = 'flex';
  hamburgIcon.style.display = 'none';
  cancelIcon.style.display = 'block';
}

function cancel() {    // 👈 this matches your onclick
  dropdown.style.display = 'none';
  hamburgIcon.style.display = 'block';
  cancelIcon.style.display = 'none';
}

function closeMenu() {
  dropdown.style.display = 'none';
  hamburgIcon.style.display = 'block';
  cancelIcon.style.display = 'none';
}
