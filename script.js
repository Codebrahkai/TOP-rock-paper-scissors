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

function getHumanChoice () {

   return prompt("Rock, Paper or Scissors?")

}

function playRound (humanChoice, computerChoice) {
    
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win! Rock beats Scissors.");
                humanScore++;
    }
    else if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! Paper beats Rock.");
                computerScore++;
    }
      else if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! Paper beats Rock.");
                humanScore++;
    }
      else if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose! Scissors beats Paper.");
                computerScore++;
    }
      else if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win! Scissors beats Paper.");
                humanScore++;
    }
      else if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock beats scissors.");
                computerScore++;
    }
      else if (humanChoice === "rock" && computerChoice === "rock") {
        console.log("It's a tie!")
    }
      else if (humanChoice === "paper" && computerChoice === "paper") {
        console.log("It's a tie!")
    }
      else if (humanChoice === "scissors" && computerChoice === "scissors") {
        console.log("It's a tie!")
    }

}

function playGame() {

    for (let i = 1; i <= 5; i++) {
    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection)
    }

    if (humanScore > computerScore) {
      alert("Congratulations, with a score of " + humanScore + "-" + computerScore + ", you succesfully defeated the computer!");
    }
    else if (computerScore > humanScore) {
      alert("Uh oh! With a score of " + computerScore + ", the computer has defeated you!");
    }
    else alert("It's a tie!");

}

playGame()
