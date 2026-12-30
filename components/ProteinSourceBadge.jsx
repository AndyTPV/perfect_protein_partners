import { proteinSourcePalette, unassignedSourcePalette, sourceColorVariables } from '@/lib/protein-source-palette.mjs';
import styles from './ProteinSourceBadge.module.css';
export default function ProteinSourceBadge({ source }) {
  const palette = proteinSourcePalette[source] ?? unassignedSourcePalette;
  return <span className={styles.badge} style={sourceColorVariables(source)}>{palette.label}</span>;
}
