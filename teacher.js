function unlockTeacher() {
  const pwd = document.getElementById("teacher-password").value;
  if (pwd === "teacher123") {
    document.getElementById("teacher-panel").style.display = "block";
    displayQuestions();
    displayScores();
  } else {
    alert("Wrong password!");
  }
}

function addQuestion() {
  const qText = document.getElementById("questionInput").value.trim();
  const opt1 = document.getElementById("opt1").value.trim();
  const opt2 = document.getElementById("opt2").value.trim();
  const opt3 = document.getElementById("opt3").value.trim();
  const ansIndex = parseInt(document.getElementById("answer").value) - 1;

  if (!qText || !opt1 || !opt2 || !opt3 || isNaN(ansIndex) || ansIndex < 0 || ansIndex > 2) {
    alert("Please fill all fields correctly. Answer index must be 1–3.");
    return;
  }

  const newQuestion = { q: qText, options: [opt1, opt2, opt3], answer: ansIndex };

  let questions = JSON.parse(localStorage.getItem("questions")) || [];
  questions.push(newQuestion);
  localStorage.setItem("questions", JSON.stringify(questions));

  clearInputs();
  displayQuestions();
}

function clearInputs() {
  document.getElementById("questionInput").value = "";
  document.getElementById("opt1").value = "";
  document.getElementById("opt2").value = "";
  document.getElementById("opt3").value = "";
  document.getElementById("answer").value = "";
}

function displayQuestions() {
  let questions = JSON.parse(localStorage.getItem("questions")) || [];
  const list = document.getElementById("questionList");
  list.innerHTML = "";

  questions.forEach((q, i) => {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${q.q} (Answer: ${q.options[q.answer]})`;

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌ Delete";
    delBtn.style.marginLeft = "10px";
    delBtn.onclick = () => {
      questions.splice(i, 1);
      localStorage.setItem("questions", JSON.stringify(questions));
      displayQuestions();
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️ Edit";
    editBtn.style.marginLeft = "10px";
    editBtn.onclick = () => {
      document.getElementById("questionInput").value = q.q;
      document.getElementById("opt1").value = q.options[0];
      document.getElementById("opt2").value = q.options[1];
      document.getElementById("opt3").value = q.options[2];
      document.getElementById("answer").value = q.answer + 1;

      questions.splice(i, 1);
      localStorage.setItem("questions", JSON.stringify(questions));
      displayQuestions();
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function displayScores() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  if (scores.length === 0) {
    document.getElementById("scores").innerText = "No scores recorded yet.";
  } else {
    document.getElementById("scores").innerText = "Scores: " + scores.join(", ");
  }
}