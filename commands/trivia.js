const axios = require('axios');
let triviaGames = {};

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function startTrivia(sock, chatId) {
    if (triviaGames[chatId]) {
        await sock.sendMessage(chatId, { text: 'A trivia game is already in progress!' });
        return;
    }
    try {
        const response = await axios.get('https://opentdb.com/api.php?amount=5&type=multiple');
        const results = response.data.results;

        triviaGames[chatId] = {
            scores: {},
            currentCorrect: '',
            currentRoundCorrect: 0,
            round: 0
        };

        await sock.sendMessage(chatId, { text: '🎮 Trivia Started!\n5 Questions | 20 seconds each\nTap to vote!' });

        for (let i = 0; i < 5; i++) {
            const q = results[i];
            const options = [...q.incorrect_answers, q.correct_answer].sort();
            triviaGames[chatId].currentCorrect = q.correct_answer;
            triviaGames[chatId].currentRoundCorrect = 0;
            triviaGames[chatId].round = i + 1;

            const difficulty = q.difficulty.charAt(0).toUpperCase
