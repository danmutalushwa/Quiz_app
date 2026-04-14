let questions = JSON.parse(localStorage.getItem("questions")) || [];

function displayQuestions() {
  let list = document.getElementById("questionList");
  list.innerHTML = "";

  questions.forEach((q, index) => {
    list.innerHTML += `
      <li>
        ${q.q}
        <button onclick="deleteQuestion(${index})">❌</button>
      </li>
    `;
  });
}

function addQuestion() {
  let q = document.getElementById("questionInput").value;
  let opt1 = document.getElementById("opt1").value;
  let opt2 = document.getElementById("opt2").value;
  let opt3 = document.getElementById("opt3").value;
  let answer = parseInt(document.getElementById("answer").value);

  if (!q || !opt1 || !opt2 || !opt3 || isNaN(answer) || answer < 0 || answer > 2) {
    alert("Enter correct option between 1 and 3!");
    return;
  }

  let newQuestion = {
    q: q,
    options: [opt1, opt2, opt3],
    answer: answer
  };

  questions.push(newQuestion);
  localStorage.setItem("questions", JSON.stringify(questions));

  displayQuestions();

  // Clear inputs
  document.getElementById("questionInput").value = "";
  document.getElementById("opt1").value = "";
  document.getElementById("opt2").value = "";
  document.getElementById("opt3").value = "";
  document.getElementById("answer").value = "";
}

function deleteQuestion(index) {
  questions.splice(index, 1);
  localStorage.setItem("questions", JSON.stringify(questions));
  displayQuestions();
}

displayQuestions();