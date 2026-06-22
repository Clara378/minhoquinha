// 2. Número Secreto (Gerado aleatoriamente entre 1 e 100)
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Arrays (Desafios) - Armazena o histórico de palpites
let palpitesFeitos = [];

// Seleção de elementos do DOM
const botaoChutar = document.getElementById('btnChutar');
const inputChute = document.getElementById('chuteUsuario');
const campoFeedback = document.getElementById('feedback');
const campoHistorico = document.getElementById('historico');

// 3. Capturar o chute através do Evento de Click
botaoChutar.addEventListener('click', verificarChute);

// Atalho: Permite pressionar "Enter" no teclado para chutar também
inputChute.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        verificarChute();
    }
});

// 4. Lógica do jogo e 5. Feedback na tela
function verificarChute() {
    const chute = Number(inputChute.value);

    // Validação para garantir que o número digitado está no intervalo correto
    if (!chute || chute < 1 || chute > 100) {
        campoFeedback.textContent = "Digite um número válido entre 1 e 100!";
        campoFeedback.style.color = "orange";
        return;
    }

    // Adiciona o palpite atual ao array de histórico
    palpitesFeitos.push(chute);
    campoHistorico.textContent = `Tentativas: [${palpitesFeitos.join(', ')}]`;

    // Estruturas condicionais (if/else) para comparar o chute com o número secreto
    if (chute === numeroSecreto) {
        campoFeedback.textContent = `🎉 Acertou! O número era ${numeroSecreto}. Parabéns!`;
        campoFeedback.style.color = "green";
        botaoChutar.disabled = true; // Desabilita o botão após a vitória
    } else if (chute > numeroSecreto) {
        campoFeedback.textContent = "Muito alto! Tente um número menor.";
        campoFeedback.style.color = "red";
    } else {
        campoFeedback.textContent = "Muito baixo! Tente um número maior.";
        campoFeedback.style.color = "red";
    }

    // Limpa o campo de entrada e coloca o cursor de volta nele
    inputChute.value = '';
    inputChute.focus();
}