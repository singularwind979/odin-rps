import { isIn } from './is.js';
import { randomIn } from './random.js';
import { query, queryAll } from './dom.js';

const MOVES = ['rock', 'paper', 'scissors'] as const;
const isMove = isIn(MOVES);
type Move = typeof MOVES[number];

const ROLES = ['user', 'bot'] as const;
const isRole = isIn(ROLES);
type Role = typeof ROLES[number];

const BEATS: Record<Move, Move> = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper',
};

type Round = {
  roundNumber: number,
  roundWinner: Role | 'tie',
  roundNumberEl: HTMLElement,
  roundWinnerEl: HTMLElement,
};

type Player = {
  role: Role,
  score: number,
  move: Move,
  scoreEl: HTMLElement,
  moveEls: HTMLElement[],
};

const createRound = (): Round => ({
  roundNumber: 0,
  roundWinner: 'tie',
  roundNumberEl: query('#round-number'),
  roundWinnerEl: query('#round-winner'),
});

const createPlayer = (role: Role): Player => ({
  role,
  score: 0,
  move: 'rock',
  scoreEl: query(`#${role}-score`),
  moveEls: queryAll(`#${role}-moves [data-move]`),
});

const round = createRound();
const user = createPlayer('user');
const bot = createPlayer('bot');

const updateRoundNumber = (round: Round): void => {
  round.roundNumber++;
  round.roundNumberEl.textContent = String(round.roundNumber);
};

const updateRoundWinner = (round: Round, winner: Role | 'tie'): void => {
  round.roundWinner = winner;
  round.roundWinnerEl.textContent = round.roundWinner;
};

const updatePlayerScore = (player: Player): void => {
  player.score++;
  player.scoreEl.textContent = String(player.score);
};

const updatePlayerMove = (player: Player, move: Move): void => {
  player.move = move;
};

const winnerOfRound = (user: Player, bot: Player): Role | 'tie' => {
  if (BEATS[user.move] === bot.move) {
    return 'user';
  } else if (BEATS[bot.move] === user.move) {
    return 'bot';
  } else {
    return 'tie';
  }
};

const isGameOver = (user: Player, bot: Player): boolean => {
  return user.score >= 5 || bot.score >= 5;
};

user.moveEls.forEach((el) => {
  el.addEventListener('click', () => {
    if (isGameOver(user, bot)) return;

    const userMove = el.dataset['move'];
    if (!isMove(userMove)) throw new Error(`Invalid move: ${userMove}`);
    const botMove = randomIn(MOVES);

    updatePlayerMove(user, userMove);
    updatePlayerMove(bot, botMove);

    updateRoundNumber(round);

    const roundWinner = winnerOfRound(user, bot);
    switch (roundWinner) {
      case 'user':  updatePlayerScore(user);  break;
      case 'bot':   updatePlayerScore(bot);   break;
      case 'tie':   break;
    }

    updateRoundWinner(round, roundWinner);
  });
});
