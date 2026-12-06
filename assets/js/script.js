// A first pass at the quiz: one set of questions and a simple next button.
const questions = [
    {
        question: "Which club is based in Liverpool?",
        answers: [
            { text: "Arsenal", correct: false },
            { text: "Liverpool", correct: true },
            { text: "Chelsea", correct: false },
            { text: "Leeds United", correct: false }
        ]
    },
    {
        question: "How many players does a team start with?",
        answers: [
            { text: "9", correct: false },
            { text: "10", correct: false },
            { text: "11", correct: true },
            { text: "12", correct: false }
        ]
    },
    {
        question: "What colour card means a player is sent off?",
        answers: [
            { text: "Yellow", correct: false },
            { text: "Blue", correct: false },
            { text: "Red", correct: true },
            { text: "Green", correct: false }
        ]
    }
];

const welcome = document.getElementById("welcome");
const game = document.getElementById("game");
const questionText = document.getElementById("question");
const answersArea = document.getElementById("answers");
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const result = document.getElementById("result");

let questionIndex = 0;
let score = 0;

startButton.addEventListener("click", () => {
    welcome.classList.add("hidden");
    game.classList.remove("hidden");
    showQuestion();
});

function showQuestion() {
    const current = questions[questionIndex];
    answersArea.innerHTML = "";
    nextButton.classList.add("hidden");
    questionText.textContent = current.question;

    current.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.addEventListener("click", () => {
            if (answer.correct) {
                score++;
                result.textContent = "Correct!";
            } else {
                result.textContent = "Not quite.";
            }
            Array.from(answersArea.children).forEach(choice => {
                choice.disabled = true;
            });
            nextButton.classList.remove("hidden");
        });
        answersArea.appendChild(button);
    });
}

nextButton.addEventListener("click", () => {
    questionIndex++;
    if (questionIndex < questions.length) {
        showQuestion();
    } else {
        game.classList.add("hidden");
        result.textContent = `You scored ${score} out of ${questions.length}.`;
    }
});
