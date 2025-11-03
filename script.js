// Adicione este ID ao seu <button> no index.html:
// <button id="toggle-theme-btn">Alternar Tema</button>

// =======================================================
// SEU CÓDIGO INICIAL (JÁ ESTÁ CORRETO)
// =======================================================
const themeButton = document.getElementById('toggle-theme-btn');

// =======================================================
// NOVO CÓDIGO: FAZENDO O BOTÃO MUDAR O TEMA
// =======================================================

// 1. Captura o elemento <body> (que tem a classe 'dark-theme' ou 'light-theme')
const bodyElement = document.body;

// 2. Adiciona um "ouvinte" que espera pelo evento de 'click'
themeButton.addEventListener('click', function() {

    // .classList.toggle('dark-theme') é a mágica!
    // Ele REMOVE a classe 'dark-theme' se ela existir.
    // Ele ADICIONA a classe 'dark-theme' se ela NÃO existir.
    bodyElement.classList.toggle('dark-theme');

    // CÓDIGO OPCIONAL: Muda o texto do botão
    if (bodyElement.classList.contains('dark-theme')) {
        themeButton.innerText = 'Mudar para Claro';
    } else {
        themeButton.innerText = 'Mudar para Escuro';
    }
});