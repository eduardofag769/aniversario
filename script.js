const surpriseButton = document.getElementById('surpriseButton');
const hiddenNote = document.getElementById('hiddenNote');

surpriseButton.addEventListener('click', () => {
  hiddenNote.classList.toggle('show');
  surpriseButton.textContent = hiddenNote.classList.contains('show')
    ? 'Fechar surpresa 💗'
    : 'Clique para uma última surpresa 💌';
});
