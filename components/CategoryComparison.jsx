import ProteinSourceBadge from './ProteinSourceBadge';
import { sourceColorVariables } from '@/lib/protein-source-palette.mjs';
import { categoryExamples } from '@/lib/category-example.mjs';
import styles from './CategoryComparison.module.css';

export default function CategoryComparison() {
  return <figure className={styles.comparison} aria-labelledby="bar-comparison-title">
    <div className={styles.heading}>
      <h3 id="bar-comparison-title">Same protein claim. Different product profiles.</h3>
      <p>Three fictional bars, each listing 20 g of protein.</p>
    </div>
    <div className={styles.bars}>
      {categoryExamples.map(bar => {
        const percent = Number(bar.concentration.toFixed(1));
        return <div className={styles.bar} key={bar.name} style={sourceColorVariables(bar.source)}>
          <div className={styles.wrapper} aria-hidden="true"><span className={styles.wrapperName}>{bar.name}</span><span className={styles.wrapperClaim}>20 g <small>PROTEIN</small></span></div>
          <div className={styles.info}>
            <strong className={styles.name}>{bar.name}</strong>
            <span className={styles.basis}>{bar.protein} g protein / {bar.weight} g bar</span>
            <div className={styles.metric}><strong>{percent}%</strong><span>Protein by weight</span></div>
            <div className={styles.track} aria-hidden="true"><span style={{width: percent + '%'}} /></div>
            <div className={styles.classification}><ProteinSourceBadge source={bar.source} /><strong>{bar.category}</strong></div>
          </div>
        </div>;
      })}
    </div>
    <figcaption><strong>Same grams of protein. Different evaluation context.</strong> Fictional values and source examples only; no seal ratings or laboratory findings are represented.</figcaption>
  </figure>;
}
