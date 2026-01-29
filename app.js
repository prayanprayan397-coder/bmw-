// Load saved scores from localStorage
let userScore = parseInt(localStorage.getItem("userScore")) || 0;
let computerScore = parseInt(localStorage.getItem("computerScore")) || 0;

document.getElementById("user-score").textContent = userScore;
document.getElementById("computer-score").textContent = computerScore;

const resultText = document.getElementById("result");

// Choices array
const choices = ["rock", "paper", "scissors"];

// Main function
document.querySelectorAll(".choice").forEach(button => {
  button.addEventListener("click", () => {
    const userChoice = button.dataset.choice;
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    playGame(userChoice, computerChoice);
  });
});

function playGame(user, computer) {
  let result = "";

  if (user === computer) {
    result = "It's a Draw!";
  } else if (
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ) {
    result = "You Win!";
    userScore++;
  } else {
    result = "You Lose!";
    computerScore++;
  }

  // Update UI
  document.getElementById("user-score").textContent = userScore;
  document.getElementById("computer-score").textContent = computerScore;
  resultText.textContent = `You chose ${user}, computer chose ${computer}. ${result}`;

  // Save scores
  localStorage.setItem("userScore", userScore);
  localStorage.setItem("computerScore", computerScore);
}