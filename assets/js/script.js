// Elements used by the quiz screens.
const startButton = document.getElementById('start-btn');
const homeArea = document.querySelector('.home-area');
const difficultyContainer = document.getElementById('difficulty-container');
const questionContainer = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('ans-btn');
const nextButton = document.getElementById('nxt-btn');
const rightCounter = document.getElementById('right-counter');
const wrongCounter = document.getElementById('wrong-counter');
const timerElement = document.getElementById('timer');

let selectedQuestions = questions.easy;
let currentQuestionIndex = 0;
let score = 0;
let countdown;
const timeLimit = 10;

startButton.addEventListener('click', showDifficultySelection);

function showDifficultySelection() {
    stopTimer();
    timerElement.style.display = 'block';
    homeArea.classList.add('hidden');
    difficultyContainer.style.display = 'block';
    questionContainer.style.display = 'none';
    currentQuestionIndex = 0;
    score = 0;
    rightCounter.textContent = '0';
    wrongCounter.textContent = '0';
}

function showQuestion() {
    updateProgressBar();
    const current = selectedQuestions[currentQuestionIndex];
    if (!current || !Array.isArray(current.answers)) {
        showScore();
        return;
    }
    answerButtons.innerHTML = '';
    nextButton.style.display = 'none';
    timerElement.style.display = 'block';
    questionElement.textContent = `${currentQuestionIndex + 1}. ${current.question}`;

    current.answers.forEach(answer => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = answer.text;
        button.dataset.correct = answer.correct;
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
    startTimer();
}

function selectAnswer(event) {
    stopTimer();
    const selected = event.currentTarget;
    const correct = selected.dataset.correct === 'true';
    if (correct) {
        selected.classList.add('correct');
        score++;
        rightCounter.textContent = score;
    } else {
        selected.classList.add('incorrect');
        wrongCounter.textContent = Number(wrongCounter.textContent) + 1;
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === 'true') button.classList.add('correct');
        button.disabled = true;
    });
    nextButton.style.display = 'block';
}

function showScore() {
    stopTimer();
    timerElement.style.display = 'none';
    answerButtons.innerHTML = '';
    questionElement.textContent = `You scored ${score} goals from ${selectedQuestions.length} shots!`;
    nextButton.textContent = 'Fancy another shot?';
    nextButton.style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < selectedQuestions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener('click', () => {
    if (currentQuestionIndex < selectedQuestions.length) {
        nextQuestion();
    } else {
        showDifficultySelection();
    }
});

const easyButton = document.getElementById('easy-btn');
const mediumButton = document.getElementById('med-btn');
const hardButton = document.getElementById('hard-btn');

function startGame(difficulty) {
    selectedQuestions = questions[difficulty] || [];
    if (!selectedQuestions.length) {
        questionElement.textContent = 'There are no questions for this level yet.';
        questionContainer.style.display = 'block';
        difficultyContainer.style.display = 'none';
        nextButton.style.display = 'none';
        return;
    }
    currentQuestionIndex = 0;
    score = 0;
    rightCounter.textContent = '0';
    wrongCounter.textContent = '0';
    difficultyContainer.style.display = 'none';
    questionContainer.style.display = 'block';
    nextButton.textContent = 'Next Question';
    showQuestion();
}

easyButton.addEventListener('click', () => startGame('easy'));
mediumButton.addEventListener('click', () => startGame('medium'));
hardButton.addEventListener('click', () => startGame('hard'));

function startTimer() {
    let remaining = timeLimit;
    timerElement.textContent = `Time Left: ${remaining}`;
    countdown = setInterval(() => {
        remaining--;
        timerElement.textContent = `Time Left: ${remaining}`;
        if (remaining <= 0) {
            stopTimer();
            markQuestionIncorrect();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(countdown);
}

function markQuestionIncorrect() {
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add('correct');
        } else {
            button.classList.add('incorrect');
        }
        button.disabled = true;
    });
    wrongCounter.textContent = Number(wrongCounter.textContent) + 1;
    nextButton.style.display = 'block';
}

function updateProgressBar() {
    const total = selectedQuestions.length;
    const percentage = ((currentQuestionIndex + 1) / total) * 100;
    document.getElementById('progress-bar').style.width = `${percentage}%`;
    document.getElementById('progress-text').textContent = `${percentage.toFixed(0)}%`;
}
