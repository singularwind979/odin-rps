import { isIn } from './is.js';
import { randomIn } from './random.js';
import { query, queryAll } from './dom.js';
const MOVES = ['rock', 'paper', 'scissors'];
const isMove = isIn(MOVES);
const ROLES = ['user', 'bot'];
const isRole = isIn(ROLES);
const BEATS = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper',
};
const createRound = () => ({
    roundNumber: 0,
    roundWinner: 'tie',
    roundNumberEl: query('#round-number'),
    roundWinnerEl: query('#round-winner'),
});
const createPlayer = (role) => ({
    role,
    score: 0,
    move: 'rock',
    scoreEl: query(`#${role}-score`),
    moveEls: queryAll(`#${role}-moves [data-move]`),
});
const round = createRound();
const user = createPlayer('user');
const bot = createPlayer('bot');
const updateRoundNumber = (round) => {
    round.roundNumber++;
    round.roundNumberEl.textContent = String(round.roundNumber);
};
const updateRoundWinner = (round, winner) => {
    round.roundWinner = winner;
    round.roundWinnerEl.textContent = round.roundWinner;
};
const updatePlayerScore = (player) => {
    player.score++;
    player.scoreEl.textContent = String(player.score);
};
const updatePlayerMove = (player, move) => {
    player.move = move;
};
const winnerOfRound = (user, bot) => {
    if (BEATS[user.move] === bot.move) {
        return 'user';
    }
    else if (BEATS[bot.move] === user.move) {
        return 'bot';
    }
    else {
        return 'tie';
    }
};
const isGameOver = (user, bot) => {
    return user.score >= 5 || bot.score >= 5;
};
user.moveEls.forEach((el) => {
    el.addEventListener('click', () => {
        if (isGameOver(user, bot))
            return;
        const userMove = el.dataset['move'];
        if (!isMove(userMove))
            throw new Error(`Invalid move: ${userMove}`);
        const botMove = randomIn(MOVES);
        updatePlayerMove(user, userMove);
        updatePlayerMove(bot, botMove);
        updateRoundNumber(round);
        const roundWinner = winnerOfRound(user, bot);
        switch (roundWinner) {
            case 'user':
                updatePlayerScore(user);
                break;
            case 'bot':
                updatePlayerScore(bot);
                break;
            case 'tie': break;
        }
        updateRoundWinner(round, roundWinner);
    });
});
