// Questão 04 - JavaScript Interativo

// Selecionar elementos
const titulo = document.getElementById('titulo-principal');
const btnAlteraTitulo = document.getElementById('btn-altera-titulo');
const btnAlteraCor = document.getElementById('btn-altera-cor');
const btnReset = document.getElementById('reset-titulo');

// Botão "Altera título"
btnAlteraTitulo.addEventListener('click', () => {
  const novoTitulo = window.prompt('Digite o novo titulo');
  if (novoTitulo !== null && novoTitulo.trim() !== '') {
    titulo.textContent = novoTitulo;
    titulo.classList.add('alterado');
  }
});

// Botão "Alterar cor do fundo" - muda background do body
btnAlteraCor.addEventListener('click', () => {
  const novaCor = window.prompt('Digite a cor em Hexadecimal (ex: #ff0000 ou red)');
  if (novaCor !== null && novaCor.trim() !== '') {
    document.body.style.backgroundColor = novaCor.trim();
  }
});

// Botão "Reset"
btnReset.addEventListener('click', () => {
  titulo.textContent = 'Meu título';
  titulo.style.color = '';
  titulo.classList.remove('alterado');
  document.body.style.backgroundColor = '';
});
