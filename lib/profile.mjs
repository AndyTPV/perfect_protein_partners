// Fictional, descending amino acid profile in mg per 1 g protein.
// Shared visual definition only, not a regression calculation or seal score.
export const SRT_TAIL_COUNT = 5;
export const profile = [
  ["Glu", "Glutamic acid", 160], ["Asp", "Aspartic acid", 102],
  ["Leu", "Leucine", 88], ["Lys", "Lysine", 76], ["Pro", "Proline", 68],
  ["Val", "Valine", 62], ["Ile", "Isoleucine", 58], ["Thr", "Threonine", 54],
  ["Ser", "Serine", 48], ["Ala", "Alanine", 44], ["Phe", "Phenylalanine", 40],
  ["Arg", "Arginine", 36], ["Gly", "Glycine", 32], ["Tyr", "Tyrosine", 30],
  ["Met", "Methionine", 28], ["His", "Histidine", 26],
  ["Cys", "Cystine", 25], ["Trp", "Tryptophan", 23],
];
export const isSrtTail = (index, length) => index >= Math.max(0, length - SRT_TAIL_COUNT);
