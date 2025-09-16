// Som de clique
const clickSound = new Audio('../assets/efeito botoes.mp3');

// Adiciona o som de clique nos botões
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', () => {
    clickSound.play(); // Toca o som ao clicar no botão
  });
});

// Abertura e fechamento da modal
const modal = document.getElementById('modal-regras');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-btn');

// Quando o botão "Regras" for clicado, abre a modal
openModalBtn.addEventListener('click', () => {
  modal.style.display = 'block'; // Exibe a modal
});

// Quando o botão de fechar for clicado, fecha a modal
closeModalBtn.addEventListener('click', () => {
  modal.style.display = 'none'; // Esconde a modal
});

// Fecha a modal quando o usuário clicar fora dela
window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none'; // Esconde a modal
  }
});
