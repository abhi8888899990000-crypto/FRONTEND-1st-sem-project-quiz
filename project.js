let questions = [];
let selectedQuestions = [];
let currentIndex = 0;
let answers = {};

// Load questions from JSON
fetch('./question.json')
  .then(response => response.json())
  .then(data => {
    questions = data;
    // Pick 15 random questions
    selectedQuestions = questions.sort(() => 0.5 - Math.random()).slice(0, 15);
    showQuestion();
  })
  .catch(error => {
    console.error('Error loading questions:', error);
    document.getElementById('question-text').innerText = 'Error loading questions: ' + error.message;
  });

// Show current question
function showQuestion() {
  if (!selectedQuestions || selectedQuestions.length === 0) {
    console.error('No questions loaded');
    return;
  }
  
  let q = selectedQuestions[currentIndex];
  if (!q) {
    console.error('Question not found at index:', currentIndex);
    return;
  }
  
  document.getElementById('question-text').innerText = (currentIndex+1) + ". " + q.question;

  // Update progress
  document.getElementById('progress-text').innerText = 
    `Question ${currentIndex+1} of ${selectedQuestions.length}`;

  let optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = "";

  if (!q.options || q.options.length === 0) {
    console.error('No options found for question:', q);
    return;
  }

  q.options.forEach((opt, i) => {
    let div = document.createElement('div');
    div.className = "form-check";

    let input = document.createElement('input');
    input.type = "radio";
    input.name = "option";
    input.value = i;
    input.className = "form-check-input";
    if (answers[currentIndex] === i) {
      input.checked = true;
    }

    input.onclick = () => {
      answers[currentIndex] = i;
    };

    let label = document.createElement('label');
    label.className = "form-check-label";
    label.innerText = opt;

    div.appendChild(input);
    div.appendChild(label);
    optionsDiv.appendChild(div);
  });
}

// Next button
document.getElementById('next-btn').onclick = () => {
  if (currentIndex < selectedQuestions.length - 1) {
    currentIndex++;
    showQuestion();
  }
};

// Prev button
document.getElementById('prev-btn').onclick = () => {
  if (currentIndex > 0) {
    currentIndex--;
    showQuestion();
  }
};

// Submit button
document.getElementById('submit-btn').onclick = () => {
  let score = 0;
  selectedQuestions.forEach((q, i) => {
    if (answers[i] === q.answer) {
      score++;
    }
  });
  document.getElementById('result').innerText = 
    `You scored ${score} out of ${selectedQuestions.length}`;
};