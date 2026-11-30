// Questão 05 - Lista de palavras-chave interativa
// TODO: Implementar a lógica do formulário e lista

// Selecionar elementos
const form = document.getElementById('form-palavras');
const input = document.getElementById('input-palavra');
const lista = document.getElementById('lista-palavras');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = input.value.trim();
    if (texto) {
        lista.appendChild(criarItemPalavra(texto));
        input.value = '';
    }
});

function criarItemPalavra(texto) {
    const li = document.createElement('li');
    li.className = 'keyword-item';
    li.innerHTML = `<span class="keyword-text">${texto}</span>
                    <button type="button" class="keyword-btn-remove" aria-label="Remover ${texto}">×</button>`;
    li.querySelector('.keyword-btn-remove').addEventListener('click', () => li.remove());
    return li;
}
