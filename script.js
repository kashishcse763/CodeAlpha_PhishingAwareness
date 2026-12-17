
const questions = [
    {
        question: "1. An email asks you to share your OTP urgently. What should you do?",
        options: [
            "Share the OTP immediately",
            "Never share it and verify the request independently",
            "Forward the OTP to friends"
        ],
        answer: 1,
        explanation: "Correct! Never share your OTP, even with someone claiming to be support staff."
    },
    {
        question: "2. What is a common warning sign of a phishing email?",
        options: [
            "Unexpected urgency and suspicious links",
            "A message you were expecting",
            "A familiar website you opened yourself"
        ],
        answer: 0,
        explanation: "Correct! Urgent threats and unexpected links are common phishing warning signs."
    },
    {
        question: "3. What should you do before opening a suspicious link?",
        options: [
            "Click it to check whether it works",
            "Enter your password to verify it",
            "Verify the sender and website independently"
        ],
        answer: 2,
        explanation: "Correct! Verify through a trusted website or contact method instead of the suspicious link."
    },
    {
        question: "4. What is social engineering?",
        options: [
            "Updating computer software",
            "Manipulating people into revealing information or taking unsafe actions",
            "Creating a strong password"
        ],
        answer: 1,
        explanation: "Correct! Attackers use deception, trust, fear, or urgency to manipulate people."
    },
    {
        question: "5. What is the safest way to visit your bank's website?",
        options: [
            "Use a link in an unexpected email",
            "Use the official address or trusted banking app",
            "Click the first advertisement in search results"
        ],
        answer: 1,
        explanation: "Correct! Use your bank's official address or trusted app."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.querySelector(".quiz-options");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("nextButton");

function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;
    feedbackElement.textContent = "";
    scoreElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length} | Score: ${score}`;

    optionsElement.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.type = "button";
        button.addEventListener("click", () => checkAnswer(index));

        optionsElement.appendChild(button);
    });

    nextButton.hidden = true;
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Final Result"
            : "Next Question";
}

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const optionButtons = optionsElement.querySelectorAll("button");

    optionButtons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === question.answer) {
        score++;
        feedbackElement.textContent = question.explanation;
        feedbackElement.style.color = "#167a39";
    } else {
        feedbackElement.textContent =
            "Not quite. " + question.explanation.replace("Correct! ", "");
        feedbackElement.style.color = "#b42318";
    }

    scoreElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length} | Score: ${score}`;

    nextButton.hidden = false;
}

function nextQuestion() {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionElement.textContent = "Quiz Completed!";
    optionsElement.innerHTML = "";

    const percentage = Math.round((score / questions.length) * 100);

    feedbackElement.textContent =
        percentage >= 80
            ? "Excellent! You have a strong understanding of phishing awareness."
            : percentage >= 60
                ? "Good effort! Review the safety tips and try again."
                : "Keep learning! Review the warning signs and take the quiz again.";

    feedbackElement.style.color = "#174c82";

    scoreElement.textContent =
        `Your final score: ${score}/${questions.length} (${percentage}%)`;

    nextButton.hidden = true;

    const restartButton = document.createElement("button");
    restartButton.textContent = "Try Again";
    restartButton.type = "button";
    restartButton.addEventListener("click", restartQuiz);

    optionsElement.appendChild(restartButton);
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

loadQuestion();
