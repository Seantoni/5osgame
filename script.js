const timer = document.querySelector('.timer');
const controlBtn = document.getElementById('controlBtn');
const resultMessage = document.getElementById('resultMessage');
const resultText = document.getElementById('resultText');
const modal = document.getElementById('gameModal');
const openGameBtn = document.getElementById('openGameBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const wildcardBtn = document.getElementById('wildcardBtn');

let startTime;
let timerInterval;
let isRunning = false;
let lastSecond = 0;
let attemptCount = 0;
let wildcardUsed = false;

const formatTime = (time) => {
    return time.toFixed(2);
};

const getTimerColor = (currentTime) => {
    if (currentTime <= 2) return '#b0d333';  // green 0-2
    if (currentTime <= 3) return '#f7c800';  // yellow 2-3
    if (currentTime <= 4) return '#fb9f06';  // orange 3-4
    return '#a81313';  // red 4-5 and beyond
};

const getAttemptMessage = (attempt, difference) => {
    const attemptNum = attempt + 1;
    if (attemptNum > 0 && attemptNum % 3 === 0) {
        wildcardBtn.classList.add('show');
        return "🤔 Ufff... creo que necesitas ayuda... acá tienes un comodín 🐌";
    }

    const otherMessages = {
        1: "😅 ¡Uy! Por poco… inténtalo de nuevo. ¡Tú puedes!",
        2: "😬 ¡Esa estuvo cerca! Pero no aún. Vamos otra vez…",
        4: "🔥 ¡Casi, casi! Te juro que ya casi lo tienes…",
        5: "🤨 Mmm… ¿Estás seguro que puedes hacerlo? 😏",
        7: "😤 ¡No te rindas ahora! ¡Ya te vi tan cerca que me emocioné!",
        8: "🤯 ¿Otra vez? Esto ya es personal… ¡Vamos!",
        10: "🧠 Quizás es momento de consultar a los astros… o intentarlo otra vez."
    };

    return otherMessages[attemptNum] || `¡Sigue intentando! Diferencia de ${(difference * 1000).toFixed(0)}ms.`;
};

const triggerBounce = () => {
    timer.classList.add('bounce');
    setTimeout(() => {
        timer.classList.remove('bounce');
    }, 200);
};

const updateTimer = () => {
    const timeMultiplier = wildcardUsed ? 2 : 1;
    const currentTime = (Date.now() - startTime) / 1000 / timeMultiplier;
    const currentSecond = Math.floor(currentTime);

    if (currentSecond !== lastSecond) {
        triggerBounce();
        lastSecond = currentSecond;
    }

    timer.textContent = formatTime(currentTime);
    timer.style.color = getTimerColor(currentTime);

    if (currentTime >= 10) {
        stopTimer();
    }
};

const checkResult = (finalTime) => {
    const targetTime = 5.00;
    const difference = Math.abs(finalTime - targetTime);

    resultMessage.classList.remove('success', 'error');
    wildcardBtn.classList.remove('show');

    if (difference === 0) {
        resultText.textContent = '🎉 ¡Perfecto! ¡Ganaste $5! 🎉';
        resultMessage.classList.add('success');
        attemptCount = 0;
    } else {
        resultText.textContent = getAttemptMessage(attemptCount, difference);
        resultMessage.classList.add('error');
        attemptCount++;
    }
};

const startTimer = () => {
    startTime = Date.now();
    isRunning = true;
    lastSecond = -1;
    controlBtn.textContent = 'Detener';
    resultMessage.classList.remove('success', 'error');
    resultText.textContent = '';
    wildcardBtn.classList.remove('show');
    timer.style.color = getTimerColor(0);

    timerInterval = setInterval(updateTimer, 10);
};

const stopTimer = () => {
    clearInterval(timerInterval);
    isRunning = false;
    lastSecond = -1;
    controlBtn.textContent = 'Iniciar';
    wildcardUsed = false; // Reset wildcard after use

    const finalTime = parseFloat(timer.textContent);
    checkResult(finalTime);
};

const resetGame = () => {
    timer.textContent = '0.00';
    timer.style.color = '#08447e';
    resultText.textContent = '';
    resultMessage.classList.remove('success', 'error');
    controlBtn.textContent = 'Iniciar';
    isRunning = false;
    clearInterval(timerInterval);
    lastSecond = -1;
    attemptCount = 0;
    wildcardUsed = false;
    wildcardBtn.classList.remove('show');
    wildcardBtn.disabled = false;
};

const openModal = () => {
    modal.classList.add('active');
    resetGame();
};

const closeModal = () => {
    modal.classList.remove('active');
    clearInterval(timerInterval);
    isRunning = false;
};

controlBtn.addEventListener('click', () => {
    if (!isRunning) {
        startTimer();
    } else {
        stopTimer();
    }
});

wildcardBtn.addEventListener('click', () => {
    if (isRunning) return;
    wildcardUsed = true;
    wildcardBtn.classList.remove('show');
    resultText.textContent = ''; // Clear message before starting
    startTimer();
});

openGameBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && modal.classList.contains('active')) {
        event.preventDefault();
        controlBtn.click();
    } else if (event.code === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});