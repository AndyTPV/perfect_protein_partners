// Prototype-only fixture and presentation rules. No real applicant data or eligibility engine.
import { exampleProfile, exampleMetals, essentialGrams, bcaaGrams, leucineGrams } from './product-example.mjs';
export const demoRecord = {
  schemaVersion: 'ppp-public-verification/draft-0.1', demo: true,
  verificationId: 'DEMO-PPP-VANILLA', publicationVersion: 1,
  status: 'active', published: true,
  product: { brand: 'Partner Protein', name: 'Vanilla protein bar', variant: 'Vanilla', sku: 'DEMO-VAN-01', formulaVersion: 'Example formulation A', market: 'Fictional example', category: 'CPG' },
  recognition: { tier: 'Three-star design example', criteriaVersion: 'Illustrative criteria — no actual qualification' },
  evaluation: { evaluatedAt: '2026-12-01T12:00:00Z', scope: 'Fictional finished-product amino acid composition example; not all batches, overall safety, clinical effects or full label compliance.', basis: { quantity: 100, unit: 'g', material: 'product' } },
  validity: { startsAt: '2026-12-01T00:00:00Z', endsAt: '2027-02-01T00:00:00Z', updatedAt: '2026-12-28T12:00:00Z' },
  disclosure: { findings: true, metals: false },
  findings: { totalAminoAcidsGrams: 28.8, labeledProteinGrams: 30, eaaGrams: essentialGrams, bcaaGrams, leucineGrams, profile: exampleProfile, metals: exampleMetals },
};
export const scenarioLabels = { current: 'Current', expired: 'Expired', suspended: 'Suspended', withdrawn: 'Withdrawn', superseded: 'Superseded', unpublished: 'Unpublished', missing: 'Unknown ID', unavailable: 'Service unavailable' };
export function resolveStatus(record, now = new Date()) {
  if (!record || !record.published) return 'unpublished';
  if (['suspended', 'withdrawn', 'superseded'].includes(record.status)) return record.status;
  if (record.status !== 'active') return 'unavailable';
  const start = Date.parse(record.validity?.startsAt), end = Date.parse(record.validity?.endsAt), stamp = new Date(now).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(stamp) || start >= end) return 'unavailable';
  if (stamp < start) return 'unpublished';
  return stamp >= end ? 'expired' : 'current';
}
export function scenarioRecord(state) {
  if (state === 'missing' || state === 'unavailable') return null;
  const result = structuredClone(demoRecord);
  if (state === 'unpublished') result.published = false;
  if (state === 'expired') result.validity.endsAt = '2026-12-27T00:00:00Z';
  if (['suspended', 'withdrawn', 'superseded'].includes(state)) result.status = state;
  return result;
}
// Explicit public projection, never spread a private database record into public props.
export function publicProjection(record) {
  if (!record?.published) return null;
  const { product, recognition, evaluation, validity } = record;
  const result = {
    schemaVersion: record.schemaVersion, demo: record.demo === true,
    verificationId: record.verificationId, publicationVersion: record.publicationVersion,
    status: record.status, product: { brand: product.brand, name: product.name, variant: product.variant, sku: product.sku, formulaVersion: product.formulaVersion, market: product.market, category: product.category },
    recognition: { tier: recognition.tier, criteriaVersion: recognition.criteriaVersion },
    evaluation: { evaluatedAt: evaluation.evaluatedAt, scope: evaluation.scope, basis: { quantity: evaluation.basis.quantity, unit: evaluation.basis.unit, material: evaluation.basis.material } },
    validity: { startsAt: validity.startsAt, endsAt: validity.endsAt, updatedAt: validity.updatedAt },
    findings: null,
  };
  if (record.disclosure?.findings) result.findings = {
    totalAminoAcidsGrams: record.findings.totalAminoAcidsGrams,
    labeledProteinGrams: record.findings.labeledProteinGrams,
    eaaGrams: record.findings.eaaGrams, bcaaGrams: record.findings.bcaaGrams, leucineGrams: record.findings.leucineGrams,
    profile: record.findings.profile.map(({abbr,name,mg,tail}) => ({abbr,name,mg,tail})),
    metals: record.disclosure.metals ? record.findings.metals.map(({name,micrograms})=>({name,micrograms})) : null,
  };
  return result;
}
export const publicationGates = [
  ['eligibility', 'Documented qualifying decision and awarded tier'],
  ['identity', 'Exact SKU, variant and formulation matched to evaluation'],
  ['criteria', 'Criteria version and validity period confirmed'],
  ['permission', 'Authorized partner approved this exact public revision'],
  ['science', 'Andy approved findings, units, scope and public wording'],
  ['packaging', 'SEAL reviewed the QR print proof and placement'],
];
export function canSimulatePublication(gates) { return publicationGates.every(([key])=>gates[key] === true); }
