import Image from 'next/image';
import Link from 'next/link';
import SealArtwork from '@/components/SealArtwork';
import { publicProjection, resolveStatus, scenarioRecord, scenarioLabels } from '@/lib/qr-verification-prototype.mjs';
import styles from './consumer.module.css';
const stateTitles = { expired: 'Recognition expired', suspended: 'Recognition on hold', withdrawn: 'Recognition withdrawn', superseded: 'Record replaced' };
export default function ConsumerSummary({ scenario = 'current' }) {
  const selection = Object.hasOwn(scenarioLabels, scenario) ? scenario : 'current';
  const record = scenarioRecord(selection);
  const status = record ? resolveStatus(record, new Date('2026-12-28T12:00:00Z')) : selection;
  const data = publicProjection(record);
  const active = status === 'current';
  if (!data) return <div className={styles.page}><div className={styles.preview}>Design preview</div><div className={styles.empty}><h1>{status === 'unavailable' ? 'Please try again shortly.' : 'We couldn’t find this record.'}</h1><Link href="/contact?interest=transparency">Contact PPP</Link></div></div>;
  const findings = data.findings;
  return <div className={styles.page}>
    <div className={styles.preview}>Design preview</div>
    <article className={styles.summary}>
      <header className={styles.hero}>
        <div><p className={styles.kicker}>PPP product verification</p><span className={`${styles.status} ${!active ? styles.inactive : ''}`}>{active ? 'Current recognition' : stateTitles[status]}</span><h1>{data.product.name}</h1><p className={styles.brand}>{data.product.brand}</p></div>
        <div className={styles.product}>{active && <SealArtwork />}<Image src="/images/partner-protein-qr-bar.jpg" alt="Partner Protein vanilla bar packaging" width={1536} height={1024} sizes="(max-width:760px) 100vw, 380px" priority /></div>
      </header>
      {active && findings ? <>
        <section className={styles.findings} aria-labelledby="authorized-findings-title">
          <div className={styles.sectionHeading}><h2 id="authorized-findings-title">Authorized findings</h2><span>Per 100 g of product</span></div>
          <div className={styles.metrics}>{[[findings.totalAminoAcidsGrams.toFixed(1) + ' g', 'Total amino acids'], [findings.labeledProteinGrams + ' g', 'Label protein'], [findings.eaaGrams.toFixed(2) + ' g', 'Essential amino acids'], [findings.leucineGrams.toFixed(2) + ' g', 'Leucine']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        </section>
        <section className={styles.composition} aria-labelledby="amino-composition-title">
          <div className={styles.sectionHeading}><h2 id="amino-composition-title">Amino acid composition</h2><span>mg per 100 g of product</span></div>
          <dl className={styles.chart}>{findings.profile.map(aa => <div key={aa.abbr}><dt><abbr title={aa.name}>{aa.abbr}</abbr><span>{aa.name}</span></dt><dd><span className={styles.track} aria-hidden="true"><i className={aa.tail ? styles.tail : ''} style={{ width: `${aa.mg / 5000 * 100}%` }} /></span><strong>{aa.mg.toLocaleString('en-US')}</strong><span className="sr-only">milligrams</span></dd></div>)}</dl>
          <div className={styles.legend}><span><i />Amino acids</span><span><i />Lowest five</span></div>
        </section>
      </> : <section className={styles.empty}><p>Current PPP recognition cannot be confirmed for this record.</p><Link href="/contact?interest=transparency">Contact PPP</Link></section>}
    </article>
  </div>;
}
