import { useState } from 'react';

const COLORS = ['#ffc93c', '#fff6e0', '#ff7a59', '#7fd6c8'];

const createPieces = () =>
  Array.from({ length: 48 }, (_, id) => ({
    id,
    left: `${Math.random() * 100}%`,
    backgroundColor: COLORS[id % COLORS.length],
    animationDelay: `${Math.random() * 0.6}s`,
    animationDuration: `${1.8 + Math.random() * 1.4}s`,
  }));

const Confetti = () => {
  const [pieces] = useState(createPieces);

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map(({ id, ...style }) => (
        <span key={id} style={style} />
      ))}
    </div>
  );
};

export default Confetti;
