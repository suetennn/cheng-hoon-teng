function toggleMenu() {
    let menu = document.getElementById("dropdown-menu");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function changeLanguage(lang) {
    let english = document.querySelectorAll(".en");
    let chinese = document.querySelectorAll(".zh");

    if (lang === "en") {
        english.forEach(element => element.style.display = "");
        chinese.forEach(element => element.style.display = "none");
    } else {
        english.forEach(element => element.style.display = "none");
        chinese.forEach(element => element.style.display = "");
    }

    document.documentElement.lang = lang;
    localStorage.setItem("language", lang);
}

function nextQuestion(number) {
    document.getElementById("question" + (number - 1)).hidden = true;

    document.getElementById("question" + number).hidden = false;
}
let score = 0;
function checkAnswer(button, correct) {

    let question = button.closest(".question");

    if (correct === true) {
    score++;
    button.style.backgroundColor = "#D4EDDA";
    button.style.borderColor = "green";

        question.querySelector(".feedback-en").textContent =
            "Correct! Well done!";

        question.querySelector(".feedback-zh").textContent =
            "答对了！真棒！";

    } else {
        button.style.backgroundColor = "#F8D7DA";
        button.style.borderColor = "red";

        question.querySelector(".feedback-en").textContent =
            "Incorrect. Try the next question!";

        question.querySelector(".feedback-zh").textContent =
            "答错了，继续挑战下一题吧！";
    }

    let buttons = question.querySelectorAll(".answer-card");

    buttons.forEach(button => button.disabled = true);

    let next = question.querySelector(".next-btn");

    if (next) {
        next.hidden = false;
    }
}
function showResult() {
    document.getElementById("question3").hidden = true;

    document.getElementById("quiz-result").hidden = false;

    document.getElementById("score").textContent = score + " / 3";
}

let savedLanguage = localStorage.getItem("language");

if (savedLanguage) {
    changeLanguage(savedLanguage);
}