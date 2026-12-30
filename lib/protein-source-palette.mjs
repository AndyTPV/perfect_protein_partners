// Proposed source identity palette, shared by website, report and QR components.
// These colors identify source groups; they never indicate tier or approval status.
export const proteinSourcePalette = {
  animal: { label: 'Animal', ink: '#A94320', tint: '#FBEEE7', border: '#E5BBAA' },
  plant: { label: 'Plant', ink: '#236E4E', tint: '#EAF4EE', border: '#AED0BC' },
  cultured: { label: 'Cultured', ink: '#6F40A9', tint: '#F1EBF8', border: '#CCB8E3' },
};
export const unassignedSourcePalette = { label: 'Source to confirm', ink: '#56677F', tint: '#EEF2F7', border: '#CAD4E1' };
export function sourceColorVariables(source) {
  const palette = proteinSourcePalette[source] ?? unassignedSourcePalette;
  return { '--source-ink': palette.ink, '--source-tint': palette.tint, '--source-border': palette.border };
}
