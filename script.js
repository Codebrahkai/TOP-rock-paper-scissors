   
   let humanScore = 0
   let computerScore = 0


function getComputerChoice () {
    
    const compChoice = (Math.floor(Math.random() * 3));

    if (compChoice === 0) {
    return "rock";
    }

    else if (compChoice === 1) {
    return "paper"; 
    }

    else {
    return "scissors";
    }
}

const results = document.querySelector(".results")

function playRound (humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let message;

    if (humanChoice === "rock" && computerChoice === "scissors") {
        message = "You win! Rock beats Scissors.";
                humanScore++;
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        message = "You lose! Paper beats Rock.";
                computerScore++;
    }
      else if (humanChoice === "paper" && computerChoice === "rock") {
        message = "You win! Paper beats Rock.";
                humanScore++;
    }
      else if (humanChoice === "paper" && computerChoice === "scissors") {
        message = "You lose! Scissors beats Paper.";
                computerScore++;
    }
      else if (humanChoice === "scissors" && computerChoice === "paper") {
        message = "You win! Scissors beats Paper.";
                humanScore++;
    }
      else if (humanChoice === "scissors" && computerChoice === "rock") {
        message = "You lose! Rock beats scissors.";
                computerScore++;
    }
      else if (humanChoice === computerChoice) {
        message = "It's a tie!"
    }

    const result = document.createElement("p");
    result.textContent = message + " Player now has " + humanScore + " points and Computer now has " + computerScore + " points."
    results.appendChild(result)

    if (humanScore === 5) {
    const gameEnd = document.createElement("p");
    gameEnd.textContent = "The player has reached 5 points and has won the game! Congratulations!"
    results.appendChild(gameEnd)
    humanScore = 0 
    computerScore = 0
    }

    if (computerScore === 5) {
    const gameEnd = document.createElement("p");
    gameEnd.textContent = "The Computer has reached 5 points and has won the game! Unlucky!"
    results.appendChild(gameEnd)
    humanScore = 0 
    computerScore = 0
    }

    }

const rock = document.querySelector(".rock")
const paper = document.querySelector(".paper")
const scissors = document.querySelector(".scissors")

rock.addEventListener("click", () => playRound("rock", getComputerChoice()))
paper.addEventListener("click", () => playRound("paper", getComputerChoice()))
scissors.addEventListener("click", () => playRound("scissors", getComputerChoice()))

