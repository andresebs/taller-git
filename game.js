const MAX_NUMBER = 100;
const PROXIMITY_THRESHOLD = 10;


function generateTargetNumber(limit) {
    return Math.floor(Math.random() * limit) + 1;
}


function evaluateGuess(guess, target) {
    const difference = Math.abs(guess - target);

    if (difference === 0) {
        return "Correct";
    } else if (difference <= PROXIMITY_THRESHOLD) {
        return "Hot";
    } else {
        return "Cold";
    }
}


function startLevel() {
    const targetNumber = generateTargetNumber(MAX_NUMBER);
    let hasWon = false;

    console.log("Game started! Debug hint:", targetNumber); // Internal log

    while (!hasWon) {
        const userInput = prompt(`Guess a number between 1 and ${MAX_NUMBER}:`);
        
        // Handling user cancellation
        if (userInput === null) break;

        const currentGuess = parseInt(userInput);
        const feedback = evaluateGuess(currentGuess, targetNumber);

        if (feedback === "Correct") {
            alert("Congratulations! You guessed the right number.");
            hasWon = true;
        } else {
            alert(`Result: ${feedback}. Try again!`);
        }
    }
}

startLevel();