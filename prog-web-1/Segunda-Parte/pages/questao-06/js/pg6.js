// Questão 06 - Formulário de login com validação

// Selecionar elementos
const form = document.getElementById('form-login');
const emailInput = document.getElementById('input-email');
const senhaInput = document.getElementById('input-senha');
const emailField = document.getElementById('field-email');
const senhaField = document.getElementById('field-senha');
const emailError = document.getElementById('error-email');
const senhaError = document.getElementById('error-senha');

// Função para mostrar erro
function mostrarErro(field, errorElement, mensagem) {
    field.classList.add('has-error');
    errorElement.textContent = mensagem;
}

// Função para limpar erro
function limparErro(field, errorElement) {
    field.classList.remove('has-error');
    errorElement.textContent = '';
}

// Validar campo individual
function validarCampo(input, field, errorElement, nomeCampo) {
    if (input.value.trim() === '') {
        mostrarErro(field, errorElement, `O campo ${nomeCampo} deve ser preenchido.`);
        return false;
    }
    limparErro(field, errorElement);
    return true;
}

// Event listeners para limpar erro ao digitar
emailInput.addEventListener('input', () => {
    if (emailField.classList.contains('has-error')) {
        validarCampo(emailInput, emailField, emailError, 'E-mail');
    }
});

senhaInput.addEventListener('input', () => {
    if (senhaField.classList.contains('has-error')) {
        validarCampo(senhaInput, senhaField, senhaError, 'Senha');
    }
});

// Submit do formulário
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede recarregamento da página

    const emailValido = validarCampo(emailInput, emailField, emailError, 'E-mail');
    const senhaValida = validarCampo(senhaInput, senhaField, senhaError, 'Senha');

    if (emailValido && senhaValida) {
        // Login válido - aqui você faria a autenticação real
        console.log('Login válido:', { email: emailInput.value, senha: senhaInput.value });
        alert('Login realizado com sucesso!');
    }
});