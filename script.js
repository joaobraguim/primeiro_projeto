const imagens = document.querySelectorAll('.animais-lista li');
const descricoes = document.querySelectorAll('.animais-descricao section');

descricoes[0].classList.add('ativo')

imagens.forEach((item, index) => {
  item.addEventListener('click', () => {
    ativaDescricao(index);
  });
});

function ativaDescricao(index) {
  descricoes.forEach((section) => {
    section.classList.remove('ativo');
  });

  descricoes[index].classList.add('ativo');
}

