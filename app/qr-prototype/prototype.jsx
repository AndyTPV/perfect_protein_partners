'use client';
import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QRCode from 'qrcode';
import SealArtwork from '@/components/SealArtwork';
import QrCode from '@/components/QrCode';
import { scenarioLabels, scenarioRecord, resolveStatus, publicProjection, publicationGates, canSimulatePublication } from '@/lib/qr-verification-prototype.mjs';
import styles from './prototype.module.css';
const subscribe = () => () => {};
const snapshot = () => window.location.href;
const serverSnapshot = () => '';
const messages = {
  current: ['Current recognition', 'This example shows how a qualifying product’s current authorization could be confirmed.'],
  expired: ['Authorization expired', 'The displayed period has ended. Current seal authorization is not confirmed.'],
  suspended: ['Authorization suspended', 'Seal authorization is on hold. Contact PPP for the current record.'],
  withdrawn: ['Authorization withdrawn', 'This record no longer authorizes use of the PPP seal.'],
  superseded: ['Historical record', 'This record has been replaced. The production service would identify a reviewed successor without silently transferring approval.'],
};
const date = value => new Date(value).toLocaleDateString('en-US', { timeZone:'UTC',year:'numeric', month:'short',day:'numeric' });
function saveFile(contents,name,type) {
  const link = document.createElement('a'), url = URL.createObjectURL(new Blob([contents],{type}));
  link.href=url; link.download=name; link.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function QrPrototype({ initialScenario = 'current' }) {
  const href = useSyncExternalStore(subscribe,snapshot,serverSnapshot);
  const requested = href ? new URL(href).searchParams.get('state') : initialScenario;
  const [chosen,setChosen]=useState(null), [workspace,setWorkspace]=useState(false), [gates,setGates]=useState({}), [simulated,setSimulated]=useState(false), [notice,setNotice]=useState('');
  const scenario=chosen || (Object.hasOwn(scenarioLabels,requested)?requested:'current');
  const record=scenarioRecord(scenario), status=record?resolveStatus(record,new Date('2026-12-28T12:00:00Z')):scenario;
  const data=publicProjection(record), active=status==='current', hidden=['unpublished','missing','unavailable'].includes(status);
  const link = href ? new URL('/qr-prototype?state=current',href).href : '';
  async function exportQr(type) {
    if (!link) return;
    try {
      if(type==='svg') saveFile(await QRCode.toString(link,{type:'svg',margin:4,errorCorrectionLevel:'M',color:{dark:'#061329ff',light:'#ffffffff'}}),'DEMO-NOT-FOR-PACKAGING-PPP-QR.svg','image/svg+xml');
      else { const a=document.createElement('a'); a.href=await QRCode.toDataURL(link,{width:1200,margin:4,errorCorrectionLevel:'M'});a.download='DEMO-NOT-FOR-PACKAGING-PPP-QR.png';a.click(); }
      setNotice('Demo QR exported. It points to this protected prototype; do not print it on real packaging.');
    } catch { setNotice('QR export failed. Please retry.'); }
  }
  return <div className={styles.shell}>
    <aside className={styles.banner}><strong>Prototype · fictional product and results</strong><span>No actual qualification, publication approval or partner record.</span></aside>
    <div className={styles.workspace}>
      <label>Preview a record state<select value={scenario} onChange={e=>setChosen(e.target.value)}>{Object.entries(scenarioLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
      <button type="button" aria-expanded={workspace} onClick={()=>setWorkspace(!workspace)}>{workspace?'Hide':'Open'} workflow simulation</button>
    </div>
    {workspace && <section className={styles.admin} aria-labelledby="workflow-title"><div><p className="eyebrow">Internal workflow concept</p><h2 id="workflow-title">Review before publication.</h2><p>These controls simulate recorded approvals using fictional data. Nothing is stored, sent or published; refreshing resets the simulation.</p></div><fieldset><legend>Simulated approval gates</legend>{publicationGates.map(([key,label])=><label key={key}><input type="checkbox" checked={gates[key]===true} onChange={e=>{setGates({...gates,[key]:e.target.checked});setSimulated(false);}} />{label}</label>)}</fieldset><button disabled={!canSimulatePublication(gates)} onClick={()=>setSimulated(true)} type="button">Simulate approved publication</button><p role="status">{simulated?'Simulation passed: a real implementation would create an immutable approved public snapshot and an audit event.':`${publicationGates.filter(([key])=>gates[key]).length} of ${publicationGates.length} simulated approvals recorded.`}</p><div className={styles.delivery}>{link && <div className={styles.qr}><QrCode value={link} /></div>}<div><strong>Sample partner delivery</strong><p>Demo link and QR exports use this preview host. Real packaging must use the permanent PPP domain after release approval.</p><div className={styles.buttons}><button onClick={()=>exportQr('svg')} disabled={!link}>Export demo SVG</button><button onClick={()=>exportQr('png')} disabled={!link}>Export demo PNG</button><button onClick={()=>saveFile(JSON.stringify(publicProjection(scenarioRecord('current')),null,2),'DEMO-PPP-public-snapshot.json','application/json')}>Export public data example</button></div></div></div><p role="status">{notice}</p></section>}
    {hidden ? <section className={styles.empty}><p className="eyebrow">Product verification</p><h1>{status==='unavailable'?'Verification temporarily unavailable':'No published record found'}</h1><p>{status==='unavailable'?'Please try again later. Current seal authorization cannot be confirmed.':'Check the address printed beside the QR code, or contact PPP. An unpublished or unknown ID does not establish that a product failed evaluation.'}</p><Link href="/contact?interest=transparency">Contact PPP</Link></section> : <article className={styles.record}>
      <header className={styles.hero}><div><p className={styles.kicker}>PPP product verification · demonstration</p><div className={`${styles.status} ${!active?styles.caution:''}`}><span aria-hidden="true">{active?'●':'!'}</span> {messages[status][0]}</div><h1>{data.product.name}</h1><p className={styles.brand}>{data.product.brand} · {data.product.variant}</p><p>{messages[status][1]}</p><p className={styles.code}>{data.verificationId} · Public summary v{data.publicationVersion}</p></div><div className={styles.visual}>{active?<SealArtwork />:<p className={styles.inactiveSeal}>Current seal artwork withheld</p>}<Image src="/images/partner-protein-qr-bar.jpg" alt="Fictional Partner Protein vanilla bar packaging, supplied for this demonstration" width={1536} height={1024} sizes="(max-width:760px) 100vw, 360px" /></div></header>
      <section className={styles.facts} aria-label="Evaluation and validity details">{[['Evaluation date',date(data.evaluation.evaluatedAt)],['Authorization period',`${date(data.validity.startsAt)} – ${date(data.validity.endsAt)}`],['Last record update',date(data.validity.updatedAt)],['Evaluated product',`${data.product.sku} · ${data.product.formulaVersion}`]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</section>
      <section className={styles.scope}><h2>What this record covers</h2><p>{data.evaluation.scope}</p><p><strong>{active?'Tier design: '+data.recognition.tier:'Historical tier is not shown as a current award.'}</strong> The example dates and tier are design placeholders, with no actual eligibility calculation.</p></section>
      {active && data.findings ? <><section className={styles.findings}><div className={styles.sectionTitle}><div><p className="eyebrow">Authorized findings · example</p><h2>The protein picture.</h2></div><span>Per 100 g of product</span></div><div className={styles.metrics}>{[[data.findings.totalAminoAcidsGrams.toFixed(1)+' g','Measured amino acid sum'],[data.findings.labeledProteinGrams+' g','Example label protein'],[data.findings.eaaGrams.toFixed(2)+' g','Essential amino acids'],[data.findings.leucineGrams.toFixed(2)+' g','Leucine']].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p className={styles.note}>The measured-to-label ratio is 96%. This mass comparison is separate from a PPP score or awarded tier. BCAAs: {data.findings.bcaaGrams.toFixed(2)} g per 100 g product.</p><h3>Amino acid composition</h3><p className={styles.note}>Fictional mg per 100 g product. The five lowest quantities are highlighted; this is not an SRT calculation.</p><dl className={styles.profile}>{data.findings.profile.map(aa=><div key={aa.abbr}><dt>{aa.abbr}<span>{aa.name}</span></dt><dd><span className={styles.track} aria-hidden="true"><i className={aa.tail?styles.tail:''} style={{width:`${aa.mg/5000*100}%`}} /></span><strong>{aa.mg.toLocaleString('en-US')} mg</strong></dd></div>)}</dl><p className={styles.note}>Blue: final five (Tyr, Met, His, Cys, Trp). Metals and raw laboratory documents are omitted in this proposed disclosure example.</p></section></> : <section className={styles.scope}><h2>Check the current authorization.</h2><p>Detailed findings and current seal artwork are withheld in this inactive-state concept. Historical disclosure and successor links require an approved policy.</p></section>}
      <footer className={styles.recordFooter}><p><strong>Independent evaluation, with a defined scope.</strong> The complete analytical report remains private. This QR record would confirm a stated evaluation and authorization; it would not authenticate an individual physical pack.</p><Link href="/contact?interest=transparency">Ask PPP about this record</Link><p>Prototype policy choices and public fields require Andy and partner approval. Nothing on this page is a real product endorsement.</p></footer>
    </article>}
  </div>;
}
