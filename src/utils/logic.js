export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const createRound = (emojis) => ({
  cards: shuffleArray(emojis),
  winner: Math.floor(Math.random() * emojis.length),
  flipped: [],
});

export const isWon = ({ flipped, winner }) => flipped.includes(winner);

export const flipCard = (round, index) =>
  isWon(round) || round.flipped.includes(index)
    ? round
    : { ...round, flipped: [...round.flipped, index] };
