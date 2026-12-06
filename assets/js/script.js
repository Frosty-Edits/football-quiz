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

startButton.addEventListener('click', startGame);

function showDifficultySelection() {
    homeArea.classList.add('hidden');
    difficultyContainer.style.display = 'block';
    questionContainer.style.display = 'none';
    currentQuestionIndex = 0;
    score = 0;
    rightCounter.textContent = '0';
    wrongCounter.textContent = '0';
}

function showQuestion() {
    const current = selectedQuestions[currentQuestionIndex];
    answerButtons.innerHTML = '';
    nextButton.style.display = 'none';
    questionElement.textContent = `${currentQuestionIndex + 1}. ${current.question}`;

    current.answers.forEach(answer => {
        const button = document.createElement('button');
        button.className = 'btn';
        button.textContent = answer.text;
        button.dataset.correct = answer.correct;
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function selectAnswer(event) {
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
    answerButtons.innerHTML = '';
    questionElement.textContent = `You scored ${score} goals from ${selectedQuestions.length} shots!`;
    nextButton.textContent = 'Play again';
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

function startGame() {
    homeArea.classList.add('hidden');
    questionContainer.classList.remove('hidden');
    questionContainer.style.display = 'block';
    showQuestion();
}
