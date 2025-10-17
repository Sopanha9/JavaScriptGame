const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("submit-btn");
const resultDisplay = document.getElementById("message");

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 10;

guessButton.addEventListener("click", () => {
  // const userGuess = Number(guessInput);
  checkGuess(Number(guessInput.value));
//   alert('hi')
});

function checkGuess(userGuess) {
  if (!validateInput(userGuess)) return;

  if (attempts >= maxAttempts && userGuess !== randomNumber) {
    resultDisplay.textContent = `Game Over! The correct number was ${randomNumber}.`;
    return;
  }

  if (userGuess < randomNumber) {
    resultDisplay.textContent = "Too low! Try again.";
    attempts++;
  } else if (userGuess > randomNumber) {
    resultDisplay.textContent = "Too high! Try again.";
    attempts++;
  } else if (userGuess === randomNumber) {
    playSound();
    resultDisplay.textContent = `Congratulations! You've guessed the number ${randomNumber} in ${
      attempts++
    } attempts.`;
    guessInput.value = "";
    // attempts = 0;
    // randomNumber = Math.floor(Math.random() * 100) + 1; // Reset the game
    //     }else if(attempts >= maxAttempts){
    //         resultDisplay.textContent = `Game Over! The correct number was ${randomNumber}.`;
  }
}

function validateInput(input) {
  if (input === "") {
    resultDisplay.textContent = "Input cannot be empty";
    return false;
  }

  if (isNaN(input) || input < 1 || input > 100) {
    resultDisplay.textContent = "Please enter a valid number between 1 and 100";
    return false;
  }

  return true;
}


function playSound(){
    const audio = new Audio('yay.m4a');
    audio.play().catch(error => {
        alert('Error playing sound:', error);
    })
}


