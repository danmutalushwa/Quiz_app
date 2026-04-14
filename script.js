let defaultQuestions = [
  {
    q: "2 + 2 = ?",
    options: ["3", "4", "5"],
    answer: 1
  },
  {
    q: "Water is a?",
    options: ["Solid", "Liquid", "Gas"],
    answer: 1
  },
  {
    q: "Sun rises in the?",
    options: ["West", "East", "North"],
    answer: 1
  }
];

// Load saved questions or use default
let questions = JSON.parse(localStorage.getItem("questions")) || defaultQuestions;

let current = 0;
let score = 0;

function loadQuestion() {
  let q = questions[current];

  document.getElementById("question").innerText = q.q;

  let optionsHTML = "";
  q.options.forEach((opt, index) => {
    optionsHTML += `<button onclick="checkAnswer(${index})">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;
  document.getElementById("feedback").innerText = "";
}

function checkAnswer(choice) {
  let correct = questions[current].answer;

  if (choice === correct) {
    score++;
    document.getElementById("feedback").innerText = "✅ Correct!";
  } else {
    document.getElementById("feedback").innerText = "❌ Wrong!";
  }
}

function nextQuestion() {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz-container").innerHTML =
      "<h2>🎉 Quiz Finished!</h2>";
    document.getElementById("score").innerText =
      "Final Score: " + score;

    localStorage.setItem("lastScore", score);
  }
}

loadQuestion();