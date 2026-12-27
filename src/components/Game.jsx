import { useEffect, useRef, useState } from 'react';
import Card from './Card';
import Confetti from './Confetti';
import { emojis } from '../utils/emojis';
import { createRound, flipCard, isWon } from '../utils/logic';
import { ignoreHeldKey } from '../utils/events';
import { loadBest, saveBest } from '../utils/bestScore';

const countTries = (tries) => `${tries} ${tries === 1 ? 'try' : 'tries'}`;

const Game = () => {
  const [round, setRound] = useState(() => createRound(emojis));
  const [roundNumber, setRoundNumber] = useState(1);
  const [best, setBest] = useState(loadBest);
  const firstCard = useRef(null);
  const playAgain = useRef(null);

  const won = isWon(round);
  const tries = round.flipped.length;

  let message = 'One of these cards is the winner.';
  if (won) message = `You're a winner! Found in ${countTries(tries)}.`;
  else if (tries) message = `Unlucky! ${countTries(tries)} so far.`;

  useEffect(() => {
    if (won) playAgain.current.focus();
  }, [won]);

  useEffect(() => {
    if (roundNumber > 1) firstCard.current.focus();
  }, [roundNumber]);

  const handleFlip = (index) => {
    const next = flipCard(round, index);
    setRound(next);

    if (!won && isWon(next) && (best === null || next.flipped.length < best)) {
      setBest(next.flipped.length);
      saveBest(next.flipped.length);
    }
  };

  const handlePlayAgain = () => {
    setRound(createRound(emojis));
    setRoundNumber((number) => number + 1);
  };

  return (
    <>
      <div className="scoreboard">
        <dl className="scores">
          <div>
            <dt>Tries</dt>
            <dd>{tries}</dd>
          </div>
          <div>
            <dt>Best</dt>
            <dd>{best ?? '–'}</dd>
          </div>
        </dl>
        <p className="message" role="status">
          {message}
        </p>
        {won && (
          <button
            ref={playAgain}
            type="button"
            className="btn"
            onClick={handlePlayAgain}
            onKeyDown={ignoreHeldKey}
          >
            Play again
          </button>
        )}
      </div>

      <div key={roundNumber} className="board" role="group" aria-label="Cards">
        {round.cards.map((emoji, index) => (
          <Card
            key={emoji.symbol}
            ref={index === 0 ? firstCard : null}
            emoji={emoji}
            position={index + 1}
            isWinner={index === round.winner}
            isFlipped={round.flipped.includes(index)}
            isLocked={won}
            onFlip={() => handleFlip(index)}
          />
        ))}
      </div>

      {won && <Confetti />}
    </>
  );
};

export default Game;
