// Initial state
let balance = 2000;
const BET_AMOUNT = 10;

// DOM Elements
const balanceValueEl = document.getElementById('balance-value');
const btnRed = document.getElementById('btn-red');
const btnBlue = document.getElementById('btn-blue');
const resultPanel = document.getElementById('result-panel');
const resultStatus = document.getElementById('result-status');
const resultMessage = document.getElementById('result-message');
const resultChange = document.getElementById('result-change');
const btnPlayAgain = document.getElementById('btn-play-again');
const btnRestartGame = document.getElementById('btn-restart-game');

// Audio-visual feedback helpers
function updateBalanceDisplay(newBalance, changeType) {
    balanceValueEl.textContent = newBalance;
    
    // Remove existing pulse classes
    balanceValueEl.classList.remove('pulse-balance-up', 'pulse-balance-down');
    
    // Force reflow to restart animation
    void balanceValueEl.offsetWidth;
    
    // Apply appropriate pulse animation class
    if (changeType === 'win') {
        balanceValueEl.classList.add('pulse-balance-up');
    } else if (changeType === 'lose') {
        balanceValueEl.classList.add('pulse-balance-down');
    }
}

// Main Play Function
function play(choice) {
    if (balance < BET_AMOUNT) {
        showBankruptcy();
        return;
    }

    // Deduct bet amount immediately
    balance -= BET_AMOUNT;
    updateBalanceDisplay(balance, 'lose');
    
    // Disable buttons to prevent double-clicking
    btnRed.disabled = true;
    btnBlue.disabled = true;

    // Visual loading state on the clicked button
    const activeBtn = choice === 'red' ? btnRed : btnBlue;
    const inactiveBtn = choice === 'red' ? btnBlue : btnRed;
    const originalText = choice === 'red' ? 'ROJO' : 'AZUL';
    
    activeBtn.querySelector('.btn-text').textContent = 'APOSTANDO...';
    inactiveBtn.style.opacity = '0.15';

    // Suspense delay (600ms) to simulate the roulette/game spin
    setTimeout(() => {
        // Restore button text
        activeBtn.querySelector('.btn-text').textContent = originalText;
        inactiveBtn.style.opacity = '';

        // Determine outcome: 50% win rate
        const isWin = Math.random() < 0.5;
        let changeText = '';
        
        if (isWin) {
            // Wins double the bet (20 credits returned)
            const prize = BET_AMOUNT * 2;
            balance += prize;
            updateBalanceDisplay(balance, 'win');
            
            // Set success UI
            resultStatus.textContent = '¡Has ganado!';
            resultStatus.className = 'result-status status-win';
            resultMessage.textContent = `¡Felicidades! Elegiste el botón ${choice === 'red' ? 'Rojo' : 'Azul'} y la suerte está de tu lado.`;
            resultChange.textContent = `+$${prize} (+${BET_AMOUNT} neto)`;
            resultChange.className = 'result-change change-win';
        } else {
            // Loses the bet (nothing returned)
            // Balance already updated at start of round
            
            // Set failure UI
            resultStatus.textContent = '¡Has perdido!';
            resultStatus.className = 'result-status status-lose';
            resultMessage.textContent = `El destino no te favoreció esta vez. El botón ${choice === 'red' ? 'Rojo' : 'Azul'} no era el ganador.`;
            resultChange.textContent = `-$${BET_AMOUNT}`;
            resultChange.className = 'result-change change-lose';
        }

        // Show result panel
        resultPanel.classList.remove('hidden');

        // Check if player is bankrupt
        if (balance < BET_AMOUNT) {
            btnPlayAgain.classList.add('hidden');
            btnRestartGame.classList.remove('hidden');
        } else {
            btnPlayAgain.classList.remove('hidden');
            btnRestartGame.classList.add('hidden');
        }
    }, 600);
}

// Reset UI state for another round
function resetRound() {
    // Hide result panel
    resultPanel.classList.add('hidden');
    
    // Re-enable buttons if balance allows
    if (balance >= BET_AMOUNT) {
        btnRed.disabled = false;
        btnBlue.disabled = false;
    } else {
        showBankruptcy();
    }
}

// Restart game balance
function restartGame() {
    balance = 2000;
    updateBalanceDisplay(balance, 'win');
    
    // Hide result panel
    resultPanel.classList.add('hidden');
    
    // Enable buttons
    btnRed.disabled = false;
    btnBlue.disabled = false;
}

// Show Bankruptcy State
function showBankruptcy() {
    btnRed.disabled = true;
    btnBlue.disabled = true;
    
    resultStatus.textContent = '¡Bancarrota!';
    resultStatus.className = 'result-status status-lose';
    resultMessage.textContent = 'Te has quedado sin créditos suficientes para realizar una apuesta.';
    resultChange.textContent = 'Saldo insuficiente';
    resultChange.className = 'result-change change-lose';
    
    btnPlayAgain.classList.add('hidden');
    btnRestartGame.classList.remove('hidden');
    
    resultPanel.classList.remove('hidden');
}

// Event Listeners
btnRed.addEventListener('click', () => play('red'));
btnBlue.addEventListener('click', () => play('blue'));
btnPlayAgain.addEventListener('click', resetRound);
btnRestartGame.addEventListener('click', restartGame);
