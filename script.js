const toggleBtn = document.getElementById('toggle-theme');


toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    toggleBtn.textContent = ' Tema Claro';
  } else {
    toggleBtn.textContent = ' Tema Escuro';
  }
});
