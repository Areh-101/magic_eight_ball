// Magic 8-Ball responses
const responses = [
  "Yes, definitely!",
  "No way!",
  "Ask again later.",
  "It’s uncertain right now.",
  "Without a doubt!",
  "Don’t count on it.",
  "Maybe… if you’re lucky!",
  "Absolutely not!"
];

// Get elements
const askButton = document.getElementById('askButton');
const questionInput = document.getElementById('question');
const answerBox = document.getElementById('answerBox');

// Button click function
askButton.addEventListener('click', function() {
  const question = questionInput.value.trim();

  if (question === "") {
    answerBox.textContent = "Please ask a question!";
    return;
  }

  const randomIndex = Math.floor(Math.random() * responses.length);
  answerBox.textContent = responses[randomIndex];

  questionInput.value = "";
});
