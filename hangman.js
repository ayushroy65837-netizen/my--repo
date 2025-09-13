// Simple Hangman game in JavaScript (console-based)

const readline = require('readline');

const words = [
    "javascript",
    "hangman",
    "programming",
    "computer",
    "function",
    "variable",
    "object",
    "array",
    "nodejs",
    "syntax"
];

function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)];
}

function displayWord(word, guessed) {
    let display = "";
    for (let letter of word) {
        display += guessed.has(letter) ? letter : "_";
        display += " ";
    }
    return display.trim();
}

function isWordGuessed(word, guessed) {
    for (let letter of word) {
        if (!guessed.has(letter)) return false;
    }
    return true;
}

function startGame() {
    const word = getRandomWord();
    const guessed = new Set();
    let attemptsLeft = 6;
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log("Welcome to Hangman!");
    console.log(`Guess the word: ${displayWord(word, guessed)}`);
    console.log(`You have ${attemptsLeft} wrong guesses.`);

    function askGuess() {
        rl.question("Guess a letter: ", (input) => {
            const guess = input.toLowerCase();
            if (guess.length !== 1 || !/[a-z]/.test(guess)) {
                console.log("Please enter a single valid letter.");
                askGuess();
                return;
            }
            if (guessed.has(guess)) {
                console.log("You already guessed that letter.");
                askGuess();
                return;
            }
            guessed.add(guess);
            if (word.includes(guess)) {
                console.log("Correct!");
            } else {
                attemptsLeft--;
                console.log("Wrong!");
            }
            console.log(`Word: ${displayWord(word, guessed)}`);
            console.log(`Attempts left: ${attemptsLeft}`);

            if (isWordGuessed(word, guessed)) {
                console.log(`Congratulations! You guessed the word: ${word}`);
                rl.close();
            } else if (attemptsLeft === 0) {
                console.log(`Game over! The word was: ${word}`);
                rl.close();
            } else {
                askGuess();
            }
        });
    }


    askGuess();
}

startGame();