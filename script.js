// Aguarda o HTML carregar completamente antes de rodar
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona o botão da página
    const botaoInterativo = document.querySelector('#btnInterativo');

    // Se o botão existir, adiciona a função de clique
    if (botaoInterativo) {
        botaoInterativo.addEventListener('click', () => {
            exibirMensagemSucesso();
        });
    }

});

function exibirMensagemSucesso() {
    alert('Incrível! Você está vendo a lógica separada da estrutura.');
    console.log('Interação realizada com sucesso no projeto Agrinho 2026.');
}