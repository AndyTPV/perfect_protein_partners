import styles from './ProductCategories.module.css';
const categories = [
  { name: 'Nutraceutical', threshold: '50% or more', description: 'Protein by product weight.', examples: 'Protein powders, isolates and concentrates can fall into this group when their protein concentration meets this level.' },
  { name: 'Food', threshold: 'Under 50%', description: 'Protein by product weight.', examples: 'Bars, cookies, snacks and ready-to-drink products can fall into this group when their protein concentration is below this level.' },
];
const sources = [
  { name: 'Animal', examples: 'Dairy, egg and beef-derived protein.' },
  { name: 'Plant', examples: 'Pea, soy, rice, nuts and grains.' },
  { name: 'Cultured', examples: 'Fermentation and cell-cultured protein.' },
];
export default function ProductCategories() {
  return <div className={styles.context}>
    <div className={styles.categories}>{categories.map(category => <div className={styles.category} key={category.name}><h3>{category.name}</h3><p className={styles.threshold}>{category.threshold}</p><p className={styles.definition}>{category.description}</p><p>{category.examples}</p></div>)}</div>
    <h3 className={styles.sourceTitle}>Then consider the protein source.</h3>
    <p>Within either category, PPP distinguishes three source groups.</p>
    <div className={styles.sources}>{sources.map(source => <div key={source.name}><h4>{source.name}</h4><p>{source.examples}</p></div>)}</div>
    <p className={styles.note}>PPP confirms the product’s category and source group during evaluation, including how a blended-source product should be considered. Qualification and star level are assessed in that context.</p>
  </div>;
}
