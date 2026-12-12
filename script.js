// Flashcard Questions and Answers
let flashcards = [
    {
        question: "What is Python?",
        answer: "Python is a high-level programming language."
    },
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style and design web pages."
    }
];

let currentIndex = 0;

// Get HTML Elements
const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");

const showAnswerButton = document.getElementById("showAnswer");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

const newQuestionInput = document.getElementById("newQuestion");
const newAnswerInput = document.getElementById("newAnswer");
const addCardButton = document.getElementById("addCard");

const editCardButton = document.getElementById("editCard");
const deleteCardButton = document.getElementById("deleteCard");

// Display Flashcard
function displayCard() {
    if (flashcards.length === 0) {
        questionElement.textContent = "No flashcards available";
        answerElement.textContent = "";
        answerElement.style.display = "none";
        showAnswerButton.style.display = "none";
        return;
    }

    showAnswerButton.style.display = "inline-block";

    questionElement.textContent = flashcards[currentIndex].question;
    answerElement.textContent = flashcards[currentIndex].answer;

    answerElement.style.display = "none";
    showAnswerButton.textContent = "Show Answer";
}

// Show Answer
showAnswerButton.addEventListener("click", function () {
    if (answerElement.style.display === "none") {
        answerElement.style.display = "block";
        showAnswerButton.textContent = "Hide Answer";
    } else {
        answerElement.style.display = "none";
        showAnswerButton.textContent = "Show Answer";
    }
});

// Next Button
nextButton.addEventListener("click", function () {
    if (flashcards.length === 0) return;

    currentIndex = (currentIndex + 1) % flashcards.length;
    displayCard();
});

// Previous Button
previousButton.addEventListener("click", function () {
    if (flashcards.length === 0) return;

    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    displayCard();
});

// Add New Flashcard
addCardButton.addEventListener("click", function () {
    const question = newQuestionInput.value.trim();
    const answer = newAnswerInput.value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    currentIndex = flashcards.length - 1;

    newQuestionInput.value = "";
    newAnswerInput.value = "";

    displayCard();

    alert("Flashcard added successfully!");
});

// Edit Flashcard
editCardButton.addEventListener("click", function () {
    if (flashcards.length === 0) {
        alert("No flashcard available to edit!");
        return;
    }

    const updatedQuestion = prompt(
        "Enter updated question:",
        flashcards[currentIndex].question
    );

    if (updatedQuestion === null) return;

    const updatedAnswer = prompt(
        "Enter updated answer:",
        flashcards[currentIndex].answer
    );

    if (updatedAnswer === null) return;

    if (updatedQuestion.trim() === "" || updatedAnswer.trim() === "") {
        alert("Question and answer cannot be empty!");
        return;
    }

    flashcards[currentIndex].question = updatedQuestion.trim();
    flashcards[currentIndex].answer = updatedAnswer.trim();

    displayCard();

    alert("Flashcard updated successfully!");
});

// Delete Flashcard
deleteCardButton.addEventListener("click", function () {
    if (flashcards.length === 0) {
        alert("No flashcard available to delete!");
        return;
    }

    const confirmDelete = confirm("Are you sure you want to delete this flashcard?");

    if (confirmDelete) {
        flashcards.splice(currentIndex, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = Math.max(0, flashcards.length - 1);
        }

        displayCard();

        alert("Flashcard deleted successfully!");
    }
});

// Display First Flashcard
displayCard();