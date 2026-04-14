// Default questions (used if teacher hasn't added any yet)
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

// Load saved questions or use defaults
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
    document.getElementById("feedback").innerText =
      "❌ Wrong! Correct answer: " + questions[current].options[correct];
  }
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    // Quiz finished
    document.getElementById("quiz-container").innerHTML =
      "<h2>🎉 Quiz Finished!</h2>";
    document.getElementById("score").innerText =
      "Final Score: " + score + "/" + questions.length;

    // Motivational message
    let message = "";
    if (score === questions.length) {
      message = "🌟 Excellent work! You got everything right!";
    } else if (score >= questions.length / 2) {
      message = "👍 Good job! Keep practicing to improve!";
    } else {
      message = "💡 Don’t worry, keep learning and you’ll get better!";
    }
    document.getElementById("score").innerText += "\n" + message;

    // Save score history for teacher mode
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    scores.push(score);
    localStorage.setItem("scores", JSON.stringify(scores));

    // Also save last score separately
    localStorage.setItem("lastScore", score);
  }
}

// Load first question
loadQuestion();