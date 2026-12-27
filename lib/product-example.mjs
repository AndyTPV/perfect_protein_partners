import { profile, isSrtTail } from "./profile.mjs";

// Wholly fictional data for an interactive packaging demonstration.
// All quantities are per 100 g of product, not per 100 g protein.
export const examplePath = "/products/partner-protein-example";
export const labelProteinGrams = 30;
export const measuredAminoAcidGrams = 28.8;

export const exampleProfile = profile.map(([abbr, name, share], i) => ({
  abbr, name, mg: Math.round(share * measuredAminoAcidGrams * 10) / 10,
  // Visual grouping only; this demonstration is not an SRT computation.
  tail: isSrtTail(i, profile.length),
}));
const essential = new Set(["His", "Ile", "Leu", "Lys", "Met", "Phe", "Thr", "Trp", "Val"]);
const branched = new Set(["Ile", "Leu", "Val"]);
const totalFor = names => exampleProfile.filter(aa => names.has(aa.abbr)).reduce((sum, aa) => sum + aa.mg, 0) / 1000;
export const essentialGrams = totalFor(essential);
export const bcaaGrams = totalFor(branched);
export const leucineGrams = exampleProfile.find(aa => aa.abbr === "Leu").mg / 1000;
export const aminoAcidToLabelPercent = measuredAminoAcidGrams / labelProteinGrams * 100;
// Independent fictional concentrations, with no safety thresholds or pass/fail labels.
export const exampleMetals = [
  { name: "Lead", micrograms: 0.42 }, { name: "Cadmium", micrograms: 0.68 },
  { name: "Mercury", micrograms: 0.08 }, { name: "Arsenic", micrograms: 0.24 },
];
