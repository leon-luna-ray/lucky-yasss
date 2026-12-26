import { ignoreHeldKey } from '../utils/events';

const keepFocus = (event) => event.preventDefault();

const Card = ({ ref, emoji, position, isWinner, isFlipped, isLocked, onFlip }) => {
  const result = isWinner ? 'YASSS!' : 'Unlucky!';
  const name = `Card ${position}, ${emoji.name}`;

  return (
    <button
      ref={ref}
      type="button"
      className={`flip-card ${isFlipped ? 'is-flipped' : ''}`}
      aria-label={isFlipped ? `${name}: ${result}` : name}
      aria-disabled={isFlipped || isLocked}
      onClick={onFlip}
      onKeyDown={ignoreHeldKey}
      onMouseDown={isLocked ? keepFocus : undefined}
    >
      <span className="flip-card-inner">
        <span className="card card-front">{emoji.symbol}</span>
        <span className={`card card-back ${isFlipped && isWinner ? 'card-winner' : ''}`}>
          {isFlipped && result}
        </span>
      </span>
    </button>
  );
};

export default Card;
