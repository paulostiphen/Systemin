// Referência ao botão e ao flash
const button = document.getElementById('go-to-doc');
const flash = document.getElementById('flash');

// Função de explosão flash
function explosaoFlash() {
  if (!flash) return;

  // Exibe o flash e reinicia a animação
  flash.hidden = false;
  flash.classList.remove('flash');
  void flash.offsetWidth; // força reflow
  flash.classList.add('flash');

  // Após a duração da animação, esconde e redireciona
  setTimeout(() => {
    flash.hidden = true;
    window.location.href = 'documentacao.html';
  }, 600);
}

// Evento de clique no botão
if (button) {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    explosaoFlash();
  });
}
