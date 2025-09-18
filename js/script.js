const pug = document.querySelector('.pug');
const gato_dormindo = document.querySelector('.gato_dormindo');
const gameOverScreen = document.getElementById('gameOver');

function jump() {
    pug.classList.add('jump');
    setTimeout(() => {
        pug.classList.remove('jump');
    }, 500);
}

document.addEventListener('keydown', function(event) {
    if(event.code === 'Space') {
        jump();
    }
});

const loop = setInterval(() => {

  const gato_dormindoPosition = gato_dormindo.offsetLeft;
  const pugPosition = +window.getComputedStyle(pug).bottom.replace('px', '');
  const isJumping = pug.classList.contains('jump');

  // Só considera colisão se o gato estiver próximo E o pug estiver no chão (não pulando)
  if(gato_dormindoPosition <= 120 && gato_dormindoPosition > 0 && pugPosition < 50 && !isJumping) {

    gato_dormindo.style.animation = 'none';
    gato_dormindo.style.left = `${gato_dormindoPosition}px`;

    pug.style.animation = 'none';
    pug.style.bottom = `${pugPosition}px`;

    clearInterval(loop);
    
    // Mostrar tela de game over
    gameOverScreen.style.display = 'flex';

  }

}, 10);

// Função para reiniciar o jogo
function restartGame() {
    location.reload();
}

// Adicionar evento de clique na tela de game over para reiniciar
gameOverScreen.addEventListener('click', restartGame);