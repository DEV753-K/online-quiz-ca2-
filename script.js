// Question bank: each object stores a question, four options and the correct index.
const questions = [
  { topic: "HTML", question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Main Language", "Home Tool Markup Language"], answer: 0, explanation: "HTML defines the structure of a web page." },
  { topic: "CSS", question: "Which language is used to style web pages?", options: ["SQL", "Python", "CSS", "HTML"], answer: 2, explanation: "CSS controls the appearance and layout of web pages." },
  { topic: "JavaScript", question: "Which keyword declares a variable that can be reassigned in JavaScript?", options: ["const", "let", "return", "function"], answer: 1, explanation: "A variable declared with let can be assigned a new value." },
  { topic: "HTML", question: "Which HTML tag creates a hyperlink?", options: ["<p>", "<img>", "<h1>", "<a>"], answer: 3, explanation: "The anchor tag creates hyperlinks." },
  { topic: "GitHub", question: "What is GitHub mainly used for?", options: ["Hosting and collaborating on code", "Editing photographs", "Creating spreadsheets", "Sending text messages"], answer: 0, explanation: "GitHub stores Git repositories and supports collaboration." },
  { topic: "AWS", question: "Which AWS service can host a static website?", options: ["Amazon RDS", "Amazon S3", "Amazon SNS", "Amazon SQS"], answer: 1, explanation: "Amazon S3 stores objects and supports static website hosting." },
  { topic: "JavaScript", question: "Which data structure stores an ordered list of values?", options: ["Boolean", "Number", "Array", "Null"], answer: 2, explanation: "An array stores multiple values in an ordered list." },
  { topic: "Computer fundamentals", question: "What does CPU stand for?", options: ["Central Program Utility", "Computer Processing Unit", "Control Power Unit", "Central Processing Unit"], answer: 3, explanation: "The CPU executes instructions and processes data." },
  { topic: "CSS", question: "Which CSS property changes the color of text?", options: ["color", "background-color", "font-size", "margin"], answer: 0, explanation: "The color property sets the foreground text color." },
  { topic: "JavaScript", question: "Which event occurs when a user presses a button with a mouse?", options: ["load", "scroll", "click", "resize"], answer: 2, explanation: "A click event is triggered when a button is clicked." }
];

let currentQuestion = 0;
let answers = Array(questions.length).fill(null);

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");

// Display the current question and restore any previously selected answer.
function showQuestion() {
  const item = questions[currentQuestion];
  const selected = answers[currentQuestion];
  const answered = answers.filter(value => value !== null).length;
  document.getElementById("question-number").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("answered-count").textContent = `${answered} answered`;
  document.getElementById("progress-bar").style.width = `${answered / questions.length * 100}%`;
  document.getElementById("progress-track").setAttribute("aria-valuenow", answered);
  document.getElementById("topic").textContent = item.topic;
  document.getElementById("question").textContent = item.question;
  optionsBox.innerHTML = "";
  feedback.className = "feedback";
  feedback.textContent = "Select an answer to continue.";

  item.options.forEach(function(option, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);
    if (selected !== null) {
      button.disabled = true;
      if (index === item.answer) button.classList.add("correct");
      if (index === selected && selected !== item.answer) button.classList.add("wrong");
    }
    button.addEventListener("click", function() { selectAnswer(index); });
    optionsBox.appendChild(button);
  });

  if (selected !== null) {
    const correct = selected === item.answer;
    feedback.classList.add(correct ? "good" : "bad");
    feedback.textContent = (correct ? "Correct! " : "Incorrect. Correct answer: " + item.options[item.answer] + ". ") + item.explanation;
  }
  previousButton.disabled = currentQuestion === 0;
  nextButton.disabled = selected === null;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "Submit Quiz →" : "Next →";
}

// Lock the selected answer so that each question counts only once.
function selectAnswer(index) {
  if (answers[currentQuestion] !== null) return;
  answers[currentQuestion] = index;
  showQuestion();
  nextButton.focus();
}

// Calculate the score using the stored answers.
function showResult() {
  if (answers.includes(null)) return;
  let score = 0;
  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === questions[i].answer) score++;
  }
  const percent = Math.round(score / questions.length * 100);
  document.getElementById("score").textContent = `${score}/${questions.length}`;
  document.getElementById("percentage").textContent = `${percent}%`;
  document.getElementById("correct-count").textContent = score;
  document.getElementById("incorrect-count").textContent = questions.length - score;
  document.getElementById("total-count").textContent = questions.length;
  document.getElementById("result-message").textContent = percent >= 80 ? "Excellent work!" : percent >= 50 ? "Good effort! Keep practising." : "Keep learning and try again!";
  quiz.hidden = true;
  result.hidden = false;
  document.getElementById("restart").focus();
}

previousButton.addEventListener("click", function() {
  if (currentQuestion > 0) { currentQuestion--; showQuestion(); }
});
nextButton.addEventListener("click", function() {
  if (answers[currentQuestion] === null) return;
  if (currentQuestion < questions.length - 1) { currentQuestion++; showQuestion(); }
  else showResult();
});
document.getElementById("restart").addEventListener("click", function() {
  currentQuestion = 0;
  answers = Array(questions.length).fill(null);
  result.hidden = true;
  quiz.hidden = false;
  showQuestion();
  optionsBox.firstElementChild.focus();
});

showQuestion();
