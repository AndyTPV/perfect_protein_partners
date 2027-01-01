// Illustrative values only; this is not a PPP scoring or classification calculator.
export const categoryExamples = [
  { name: 'Bar A', weight: 60, protein: 20, source: 'animal' },
  { name: 'Bar B', weight: 80, protein: 20, source: 'plant' },
  { name: 'Bar C', weight: 40, protein: 20, source: 'animal' },
].map(bar => {
  const concentration = bar.protein / bar.weight * 100;
  return { ...bar, concentration, category: concentration >= 50 ? 'Nutraceutical' : 'Food' };
});
