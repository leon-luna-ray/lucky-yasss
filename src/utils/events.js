// Stops a held Enter key from pressing a button over and over
export const ignoreHeldKey = (event) => {
  if (event.repeat && event.key === 'Enter') event.preventDefault();
};
