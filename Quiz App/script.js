const questions = [
    {
        question: "What is HTML?",
        options: ["Language", "Database", "Compiler", "OS"],
        answer: "Language"
    },
    {
        question: "What is CSS used for?",
        options: ["Styling", "Logic", "Database", "Storage"],
        answer: "Styling"
    },
    {
        question: "What is JavaScript?",
        options: ["Programming Language", "Image", "Server", "Browser"],
        answer: "Programming Language"
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Machine", "Digital Ordinance Model", "Desktop Object Method"],
        answer: "Document Object Model"
    },
    {
        question: "Which language runs in the browser?",
        options: ["Python","JavaScript",  "C++", "Java"],
        answer: "JavaScript"
    },
    {
        question: "Which tag is used for links in HTML?",
        options: ["href", "link","a","url"],
        answer: "a"
    },
    {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style System", "Color Style Sheet", "Creative Style Syntax"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "What symbol ends a JavaScript statement?",
        options: [".", ",", ";", ":"],
        answer: ";"
    },
    {
        question: "Which tag is used for images in HTML?",
        options: ["img", "image", "pic", "src"],
        answer: "img"
    },
    {
        question: "Which property changes text color in CSS?",
        options: ["color", "text-color", "font-color", "style"],
        answer: "color"
    },
    {
        question: "Who created JavaScript?",
        options: ["Netscape", "Microsoft", "Google", "Oracle"],
        answer: "Netscape"
    },
    {
        question: "What is a variable?",
        options: ["Storage container", "Function", "Loop", "File"],
        answer: "Storage container"
    },
    {
        question: "Which is a loop type in JavaScript?",
        options: ["for loop", "if statement", "class", "tag"],
        answer: "for loop"
    },
    {
        question: "What does CSS mainly control?",
        options: ["Design/Styling", "Database", "Server", "Logic"],
        answer: "Design/Styling"
    },
    {
        question: "What is the root HTML element?",
        options: ["html", "head", "body", "main"],
        answer: "html"
    }
];

let currentQuestion = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

showWelcome();

function showWelcome() {
    quiz.innerHTML = `
        <h2>Welcome!</h2>
    <button onclick="startQuiz()">
            Start Quiz
        </button>
    `;
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    result.innerHTML = "";
    showQuestion();
}

function showQuestion() {

    let q = questions[currentQuestion];

    quiz.innerHTML = `
        <h3>Question ${currentQuestion + 1} of ${questions.length}</h3>
        <h2>${q.question}</h2>
    `;

    q.options.forEach(option => {

        quiz.innerHTML += `
            <div class="option"
                 onclick="checkAnswer(this,'${option}')">
                 ${option}
            </div>
        `;

    });

}

function checkAnswer(element, selected) {

    let answer = questions[currentQuestion].answer;

    let options = document.querySelectorAll(".option");

    options.forEach(option => option.onclick = null);

    if (selected === answer) {

        element.classList.add("correct");
        score++;

    } else {

        element.classList.add("wrong");

        options.forEach(option => {

            if (option.textContent.trim() === answer) {

                option.classList.add("correct");

            }

        });

    }

    setTimeout(() => {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            showResult();

        }

    }, 1000);

}

function showResult() {

    let percentage = Math.round((score / questions.length) * 100);

    let remark = "";

    if (percentage >= 80) {
        remark = "🎉 Excellent!";
    } else if (percentage >= 70) {
        remark = "👏 Very Good!";
    } else if (percentage >= 60) {
        remark = "👍 Good!";
    } else if (percentage >= 50) {
        remark = "🙂 Fair!";
    } else {
        remark = "😔 Keep Practicing!";
    }

    quiz.innerHTML = "";

    result.innerHTML = `
        <h2>Your Score</h2>

        <h1>${score}/${questions.length}</h1>

        <p>${percentage}%</p>

        <p>${remark}</p>

        <button onclick="startQuiz()">
            Restart Quiz
        </button>
    `;
} 