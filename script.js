const form = document.getElementById('contactForm');
const feedbackMessage = document.getElementById('feedbackMessage');

form.addEventListener('submit',function(event)
// evitando recarregamento
{event.preventDefault();
    if (validarFormulario())
        {simularEnvio();}
});

//checando se os dados são válidos
function validarFormulario() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === '' || email === '' || mensagem === '') {
        exibirFeedback('Preencha todos os campos obrigatórios.','error');
        return false;
    }
    if (!emailRegex.test(email)) {
        exibirFeedback('Insira um e-mail válido (ex: seu@email.com)','error');
        return false;
    }
    return true
    }

//simulando o correto envio da mensagem
function simularEnvio() {
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';

    exibirFeedback('Mensagem enviada com sucesso!','success');
}

//auxiliando a estilização e apagando dados escritos nos campos
function exibirFeedback(mensagem, tipo) {
    feedbackMessage.textContent = mensagem;
    feedbackMessage.className = '';
    feedbackMessage.classList.add(tipo);
    feedbackMessage.style.display = 'block';

    setTimeout(() => {
        feedbackMessage.style.display = 'none';
    }, 5000);
}