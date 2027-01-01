import CategoryComparison from './CategoryComparison';
import ProteinSourceBadge from './ProteinSourceBadge';
import { sourceColorVariables } from '@/lib/protein-source-palette.mjs';
import styles from './ProductCategories.module.css';
const categories = [
  { name: 'Nutraceutical', threshold: '50% or more', examples: 'Powders, isolates and concentrates' },
  { name: 'Food', threshold: 'Under 50%', examples: 'Bars, cookies, snacks and ready-to-drink products' },
];
const sources = [
  { id: 'animal', examples: 'Dairy, egg, beef' },
  { id: 'plant', examples: 'Pea, soy, rice, nuts, grains' },
  { id: 'cultured', examples: 'Fermentation, cell-cultured' },
];
export default function ProductCategories() {
  return <div className={styles.context}>
    <table className={styles.categories}><caption className="sr-only">PPP categories by protein concentration</caption><thead><tr><th scope="col">Category</th><th scope="col">Protein by weight</th><th scope="col">Common product formats</th></tr></thead><tbody>{categories.map(category => <tr key={category.name}><th scope="row">{category.name}</th><td className={styles.threshold}>{category.threshold}</td><td>{category.examples}</td></tr>)}</tbody></table>
    <div className={styles.sourceHeading}><h3>Protein source</h3><span>Applies within either category</span></div>
    <div className={styles.sources}>{sources.map(source => <div className={styles.source} key={source.id} style={sourceColorVariables(source.id)}><ProteinSourceBadge source={source.id} /><p>{source.examples}</p></div>)}</div>
    <p className={styles.note}>Product format alone doesn’t determine the category. PPP confirms protein concentration and source classification, including blends, during evaluation.</p>
    <CategoryComparison />
  </div>;
}
