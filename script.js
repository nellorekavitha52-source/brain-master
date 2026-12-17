// =====================================
// BRAIN MASTER AI - JAVASCRIPT
// =====================================

const questions = {
daily: [
{
question: "Which is the largest planet in our Solar System?",
options: ["Earth", "Mars", "Jupiter", "Venus"],
answer: 2,
explanation: "Jupiter is the largest planet in our Solar System."
},
{
question: "What is the capital of India?",
options: ["Mumbai", "New Delhi", "Chennai", "Hyderabad"],
answer: 1,
explanation: "New Delhi is the capital of India."
},
{
question: "What is 15 × 4?",
options: ["45", "50", "60", "65"],
answer: 2,
explanation: "15 multiplied by 4 equals 60."
}
],

aptitude: [
    {
        question: "What is 25% of 200?",
        options: ["25", "40", "50", "75"],
        answer: 2,
        explanation: "25% of 200 = 200 × 25 / 100 = 50."
    },
    {
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"],
        answer: 2,
        explanation: "Each number is multiplied by 2. So the answer is 32."
    },
    {
        question: "A train travels 60 km in one hour. How far in 2 hours?",
        options: ["90 km", "100 km", "120 km", "150 km"],
        answer: 2,
        explanation: "Distance = Speed × Time = 60 × 2 = 120 km."
    }
],

gk: [
    {
        question: "Who is known as the Father of the Indian Constitution?",
        options: [
            "Mahatma Gandhi",
            "Dr. B. R. Ambedkar",
            "Jawaharlal Nehru",
            "Sardar Patel"
        ],
        answer: 1,
        explanation: "Dr. B. R. Ambedkar is known as the Father of the Indian Constitution."
    },
    {
        question: "Which is the national animal of India?",
        options: ["Lion", "Elephant", "Tiger", "Leopard"],
        answer: 2,
        explanation: "The Bengal Tiger is India's national animal."
    },
    {
        question: "How many states are there in India?",
        options: ["26", "27", "28", "29"],
        answer: 2,
        explanation: "India has 28 states."
    }
],

computer: [
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0,
        explanation: "CPU stands for Central Processing Unit."
    },
    {
        question: "Which language is used for web page structure?",
        options: ["Python", "HTML", "Java", "SQL"],
        answer: 1,
        explanation: "HTML is used to structure web pages."
    },
    {
        question: "Which of these is an operating system?",
        options: ["MS Word", "Google", "Windows", "HTML"],
        answer: 2,
        explanation: "Windows is an operating system."
    }
],

mock: [
    {
        question: "What is the square of 12?",
        options: ["124", "144", "122", "154"],
        answer: 1,
        explanation: "12 × 12 = 144."
    },
    {
        question: "Which planet is called the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Saturn"],
        answer: 2,
        explanation: "Mars is called the Red Planet."
    },
    {
        question: "What is the full form of RAM?",
        options: [
            "Read Access Memory",
            "Random Access Memory",
            "Run Access Memory",
            "Real Application Memory"
        ],
        answer: 1,
        explanation: "RAM stands for Random Access Memory."
    }
]

};

let currentQuestions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];
let currentQuizType = "";

// =====================================
// HELPER FUNCTIONS
// =====================================

function getElement(...ids) {
for (const id of ids) {
const element = document.getElementById(id);
if (element) return element;
}
return null;
}

async function readResponse(response) {
const text = await response.text();

try {
    return JSON.parse(text);
} catch {
    return {
        success: response.ok,
        message: text || "Request completed."
    };
}

}

function showMessage(message) {
alert(message);
}

// =====================================
// PASSWORD SHOW / HIDE
// =====================================

function togglePassword(id) {
const input = document.getElementById(id);

if (!input) return;

input.type = input.type === "password" ? "text" : "password";

}

// =====================================
// LOGIN / SIGNUP PAGE SWITCH
// =====================================

function showLogin() {
const loginBox = getElement("loginBox", "loginForm");
const signupBox = getElement("signupBox", "signupForm");

if (loginBox) loginBox.style.display = "block";
if (signupBox) signupBox.style.display = "none";

}

function showSignup() {
const loginBox = getElement("loginBox", "loginForm");
const signupBox = getElement("signupBox", "signupForm");

if (loginBox) loginBox.style.display = "none";
if (signupBox) signupBox.style.display = "block";

}

// =====================================
// SHOW MAIN APP
// =====================================

function openApp(username) {
const auth = getElement("authPage", "authContainer");
const app = getElement("appPage", "mainApp");

if (auth) auth.style.display = "none";
if (app) app.style.display = "block";

const nameElement = getElement("studentName", "userName");

if (nameElement && username) {
    nameElement.textContent = username;
}

showSection("dashboard");

}

// =====================================
// SIGNUP
// =====================================

async function signup() {
const nameInput = getElement(
"signupName",
"registerName",
"newUsername"
);

const passwordInput = getElement(
    "signupPassword",
    "registerPassword",
    "newPassword"
);

if (!nameInput || !passwordInput) {
    showMessage("Signup fields not found. Check index.html.");
    return;
}

const username = nameInput.value.trim();
const password = passwordInput.value;

if (!username || !password) {
    showMessage("Please enter your name and password.");
    return;
}

if (password.length < 6) {
    showMessage("Password must contain at least 6 characters.");
    return;
}

try {
    const response = await fetch("/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            username: username,
            password: password
        })
    });

    const data = await readResponse(response);

    if (response.ok && data.success !== false) {
        showMessage(data.message || "Account created successfully!");
        openApp(username);
    } else {
        showMessage(data.message || "Signup failed. Try another username.");
    }

} catch (error) {
    showMessage("Server connection failed. Start app.py first.");
}

}

// =====================================
// LOGIN
// =====================================

async function login() {
const nameInput = getElement(
"loginName",
"loginUsername",
"username"
);

const passwordInput = getElement(
    "loginPassword",
    "password"
);

if (!nameInput || !passwordInput) {
    showMessage("Login fields not found. Check index.html.");
    return;
}

const username = nameInput.value.trim();
const password = passwordInput.value;

if (!username || !password) {
    showMessage("Please enter username and password.");
    return;
}

try {
    const response = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            username: username,
            password: password
        })
    });

    const data = await readResponse(response);

    if (response.ok && data.success !== false) {
        openApp(data.username || username);
    } else {
        showMessage(data.message || "Invalid username or password.");
    }

} catch (error) {
    showMessage("Server connection failed. Start app.py first.");
}

}

// =====================================
// LOGOUT
// =====================================

async function logout() {
try {
await fetch("/logout", {
method: "GET"
});
} catch (error) {
console.log("Logout request failed.");
}

window.location.reload();

}

// =====================================
// SIDEBAR NAVIGATION
// =====================================

function showSection(sectionId) {
document.querySelectorAll(".section").forEach(section => {
section.style.display = "none";
});

const selectedSection = document.getElementById(sectionId);

if (selectedSection) {
    selectedSection.style.display = "block";
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
});

const activeLink = document.querySelector(
    `[data-section="${sectionId}"]`
);

if (activeLink) {
    activeLink.classList.add("active");
}

if (sectionId === "results") {
    loadResults();
}

}

// =====================================
// QUIZ START
// =====================================

function startQuiz(type) {
if (!questions[type]) {
showMessage("Quiz not available.");
return;
}

currentQuizType = type;
currentQuestions = questions[type];
currentQuestion = 0;
score = 0;
selectedAnswers = [];

let area;

if (type === "mock") {
    const mockSection = document.getElementById("mock");

    if (!mockSection) {
        showMessage("Mock Test section not found.");
        return;
    }

    area = document.getElementById("mockArea");

    if (!area) {
        area = document.createElement("div");
        area.id = "mockArea";
        mockSection.appendChild(area);
    }
} else {
    const areaIds = {
        daily: "quizArea",
        aptitude: "aptitudeArea",
        gk: "gkArea",
        computer: "computerArea"
    };

    area = document.getElementById(areaIds[type]);
}

if (!area) {
    showMessage("Quiz area not found. Check index.html.");
    return;
}

area.style.display = "block";
displayQuestion();

}

// =====================================
// DISPLAY QUESTION
// =====================================

function displayQuestion() {
let areaId = "quizArea";

if (currentQuizType === "aptitude") areaId = "aptitudeArea";
if (currentQuizType === "gk") areaId = "gkArea";
if (currentQuizType === "computer") areaId = "computerArea";
if (currentQuizType === "mock") areaId = "mockArea";

const area = document.getElementById(areaId);

if (!area) return;

const q = currentQuestions[currentQuestion];

let html = `
    <div class="quiz-question">
        <h3>Question ${currentQuestion + 1} of ${currentQuestions.length}</h3>
        <h2>${q.question}</h2>
        <div class="quiz-options">
`;

q.options.forEach((option, index) => {
    html += `
        <button class="option-button"
            onclick="selectAnswer(${index})">
            ${option}
        </button>
    `;
});

html += `
        </div>
        <div id="answerFeedback"></div>
        <button id="nextQuestionButton"
            onclick="nextQuestion()"
            disabled>
            Next Question
        </button>
    </div>
`;

area.innerHTML = html;

}

// =====================================
// SELECT ANSWER
// =====================================

function selectAnswer(index) {
if (selectedAnswers[currentQuestion] !== undefined) {
return;
}

selectedAnswers[currentQuestion] = index;

const q = currentQuestions[currentQuestion];
const buttons = document.querySelectorAll(".option-button");
const feedback = document.getElementById("answerFeedback");

if (index === q.answer) {
    score++;

    if (feedback) {
        feedback.innerHTML =
            `<p class="correct-answer">Correct answer! ✓</p>
             <p>${q.explanation}</p>`;
    }
} else {
    if (feedback) {
        feedback.innerHTML =
            `<p class="wrong-answer">Incorrect answer.</p>
             <p>Correct answer: ${q.options[q.answer]}</p>
             <p>${q.explanation}</p>`;
    }
}

buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.answer) {
        button.classList.add("correct");
    } else if (i === index) {
        button.classList.add("wrong");
    }
});

const nextButton = document.getElementById("nextQuestionButton");

if (nextButton) {
    nextButton.disabled = false;
}

}

// =====================================
// NEXT QUESTION
// =====================================

function nextQuestion() {
if (selectedAnswers[currentQuestion] === undefined) {
showMessage("Please select an answer.");
return;
}

currentQuestion++;

if (currentQuestion < currentQuestions.length) {
    displayQuestion();
} else {
    showQuizResult();
}

}

// =====================================
// QUIZ RESULT
// =====================================

async function showQuizResult() {
let areaId = "quizArea";

if (currentQuizType === "aptitude") areaId = "aptitudeArea";
if (currentQuizType === "gk") areaId = "gkArea";
if (currentQuizType === "computer") areaId = "computerArea";
if (currentQuizType === "mock") areaId = "mockArea";

const area = document.getElementById(areaId);

const total = currentQuestions.length;
const percentage = Math.round((score / total) * 100);

if (area) {
    area.innerHTML = `
        <div class="quiz-result">
            <h2>Quiz Completed!</h2>
            <h3>Your Score: ${score} / ${total}</h3>
            <h3>Percentage: ${percentage}%</h3>
            <p>Keep practising to improve your score!</p>
            <button onclick="startQuiz('${currentQuizType}')">
                Try Again
            </button>
        </div>
    `;
}

try {
    await fetch("/save-result", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            quiz_type: currentQuizType,
            score: score,
            total: total,
            percentage: percentage
        })
    });
} catch (error) {
    console.log("Result could not be saved.");
}

}

// =====================================
// MY RESULTS
// =====================================

async function loadResults() {
const area = getElement("resultsArea", "myResults");

if (!area) return;

area.innerHTML = "<p>Loading results...</p>";

try {
    const response = await fetch("/my-results");
    const data = await readResponse(response);

    if (!response.ok) {
        area.innerHTML = "<p>Unable to load results.</p>";
        return;
    }

    const results = Array.isArray(data) ? data : data.results;

    if (!Array.isArray(results) || results.length === 0) {
        area.innerHTML = "<p>No quiz results yet. Complete a quiz first!</p>";
        return;
    }

    let html = `
        <h2>My Performance</h2>
        <table>
            <tr>
                <th>Quiz</th>
                <th>Score</th>
                <th>Total</th>
                <th>Percentage</th>
            </tr>
    `;

    results.forEach(result => {
        html += `
            <tr>
                <td>${result.quiz_type || result.type || "-"}</td>
                <td>${result.score ?? "-"}</td>
                <td>${result.total ?? "-"}</td>
                <td>${result.percentage ?? "-"}%</td>
            </tr>
        `;
    });

    html += "</table>";
    area.innerHTML = html;

} catch (error) {
    area.innerHTML = "<p>Server connection failed.</p>";
}

}

// =====================================
// AI ASSISTANT - DEMO
// =====================================

function askAI() {
const input = getElement("aiQuestion", "questionInput");
const answerArea = getElement("aiAnswer", "aiResponse");

if (!input || !answerArea) {
    showMessage("AI Assistant fields not found.");
    return;
}

const question = input.value.trim().toLowerCase();

if (!question) {
    answerArea.textContent = "Please type your question.";
    return;
}

let answer = "Keep practising regularly. Read the question carefully and try to solve it step by step.";

if (question.includes("python")) {
    answer = "Python is a beginner-friendly programming language used in AI, data science and web development.";
} else if (question.includes("sql")) {
    answer = "SQL is used to store, manage and retrieve data from databases.";
} else if (question.includes("cpu")) {
    answer = "CPU stands for Central Processing Unit. It processes instructions in a computer.";
} else if (question.includes("aptitude")) {
    answer = "Practise percentages, ratios, averages, profit and loss, time and distance regularly.";
} else if (question.includes("html")) {
    answer = "HTML stands for HyperText Markup Language. It is used to create the structure of web pages.";
} else if (question.includes("study")) {
    answer = "Make a daily study plan, practise questions and revise topics regularly.";
}

answerArea.textContent = answer;

}

// =====================================
// CHECK LOGIN STATUS
// =====================================

async function checkLogin() {
try {
const response = await fetch("/check-login");
const data = await readResponse(response);

    if (response.ok && data.logged_in) {
        openApp(data.username || data.name || "");
    } else {
        const auth = getElement("authPage", "authContainer");
        const app = getElement("appPage", "mainApp");

        if (auth) auth.style.display = "block";
        if (app) app.style.display = "none";
    }
} catch (error) {
    const auth = getElement("authPage", "authContainer");
    const app = getElement("appPage", "mainApp");

    if (auth) auth.style.display = "block";
    if (app) app.style.display = "none";
}

}

// =====================================
// PAGE START
// =====================================

document.addEventListener("DOMContentLoaded", function () {
checkLogin();
});