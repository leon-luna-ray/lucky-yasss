const KEY = 'lucky-yasss-best';

export const loadBest = () => {
  try {
    const best = Number(localStorage.getItem(KEY));
    return Number.isInteger(best) && best > 0 ? best : null;
  } catch {
    return null;
  }
};

export const saveBest = (best) => {
  try {
    localStorage.setItem(KEY, best);
  } catch {
    // Storage is blocked, so the score lasts until the page closes
  }
};
