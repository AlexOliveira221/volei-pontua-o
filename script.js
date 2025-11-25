// Variáveis de estado do jogo
let scoreA = 0;
let scoreB = 0;
let setsA = 0;
let setsB = 0;
let servingTeam = 'A'; // 'A' ou 'B'
const MAX_SETS = 5; // Jogo melhor de 5 sets
const POINTS_TO_WIN_SET = 25; // Pontos para vencer o set (exceto no tie-break)
const MIN_POINT_DIFFERENCE = 2; // Diferença mínima de pontos para vencer

// Elementos do DOM
const scoreDisplayA = document.getElementById('scoreA');
const scoreDisplayB = document.getElementById('scoreB');
const setsDisplayA = document.getElementById('setsA');
const setsDisplayB = document.getElementById('setsB');
const teamADiv = document.getElementById('teamA');
const teamBDiv = document.getElementById('teamB');
const gameMessage = document.getElementById('gameMessage');

// Funções de atualização do DOM
function updateScoreDisplay() {
    scoreDisplayA.textContent = scoreA;
    scoreDisplayB.textContent = scoreB;
    setsDisplayA.textContent = setsA;
    setsDisplayB.textContent = setsB;
    
    // Atualiza o indicador de saque
    teamADiv.classList.toggle('serving', servingTeam === 'A');
    teamBDiv.classList.toggle('serving', servingTeam === 'B');
}

function displayMessage(msg) {
    gameMessage.textContent = msg;
}

// Lógica para verificar a vitória do set
function checkSetWin() {
    let winner = null;
    let scoreDiff = Math.abs(scoreA - scoreB);

    // Condição de vitória: atingir 25 (ou 15 no set final) e ter 2 pontos de diferença.
    let requiredPoints = (setsA + setsB) < (MAX_SETS - 1) ? POINTS_TO_WIN_SET : 15;
    
    if (scoreA >= requiredPoints && scoreDiff >= MIN_POINT_DIFFERENCE) {
        winner = 'A';
    } else if (scoreB >= requiredPoints && scoreDiff >= MIN_POINT_DIFFERENCE) {
        winner = 'B';
    }

    if (winner) {
        if (winner === 'A') {
            setsA++;
            displayMessage(`Set para ${document.getElementById('nameA').value}!`);
        } else {
            setsB++;
            displayMessage(`Set para ${document.getElementById('nameB').value}!`);
        }
        updateScoreDisplay();
        checkGameWin();
        setTimeout(resetSet, 3000); // Reseta o placar de pontos após 3 segundos
        return true;
    }
    return false;
}

// Lógica para verificar a vitória do jogo
function checkGameWin() {
    const requiredSets = Math.ceil(MAX_SETS / 2); // 3 sets para um "Melhor de 5"

    if (setsA >= requiredSets) {
        displayMessage(`🏆 FIM DE JOGO! ${document.getElementById('nameA').value} VENCEU! 🏆`);
        disableControls();
    } else if (setsB >= requiredSets) {
        displayMessage(`🏆 FIM DE JOGO! ${document.getElementById('nameB').value} VENCEU! 🏆`);
        disableControls();
    }
}

// Adicionar Ponto
function addPoint(team) {
    if (gameMessage.textContent.includes('FIM DE JOGO')) return;

    if (team === 'A') {
        scoreA++;
        servingTeam = 'A';
    } else {
        scoreB++;
        servingTeam = 'B';
    }
    
    updateScoreDisplay();
    // A verificação de vitória deve vir depois da atualização
    checkSetWin(); 
}

// Subtrair Ponto (para correção de erro)
function subPoint(team) {
    if (team === 'A' && scoreA > 0) {
        scoreA--;
    } else if (team === 'B' && scoreB > 0) {
        scoreB--;
    }
    // A troca de saque não deve ocorrer ao subtrair ponto, apenas a correção.
    updateScoreDisplay();
}

// Reiniciar o set (apenas os pontos)
function resetSet() {
    scoreA = 0;
    scoreB = 0;
    servingTeam = 'A'; // O saque pode ser definido pela regra do próximo set. Aqui, simplificamos.
    updateScoreDisplay();
    displayMessage('Novo Set Iniciado!');
    enableControls();
}

// Reiniciar o jogo (sets e pontos)
function resetGame() {
    scoreA = 0;
    scoreB = 0;
    setsA = 0;
    setsB = 0;
    servingTeam = 'A'; 
    updateScoreDisplay();
    displayMessage('Novo Jogo Iniciado!');
    enableControls();
}

// Desabilitar controles após a vitória
function disableControls() {
    document.querySelectorAll('.btn-add, .btn-sub').forEach(btn => {
        btn.disabled = true;
    });
}

// Habilitar controles
function enableControls() {
    document.querySelectorAll('.btn-add, .btn-sub').forEach(btn => {
        btn.disabled = false;
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    updateScoreDisplay();
    displayMessage('Clique para Iniciar o Jogo!');
});