"use client";
import { useId, useRef, useState } from "react";
import ProfileChart from "@/components/ProfileChart";
import ReportBrand from "@/components/ReportBrand";
const tabs = [
 { name: "The profile", title: "Know what’s inside.", description: "See how individual amino acids contribute to the overall protein profile." },
 { name: "The interpretation", title: "Put the facts in context.", items: [
   ["PPP evaluation", "Understand how measured composition and calculated findings relate to the applicable evaluation criteria."],
   ["Amino acid distribution", "See how the individual amino acid amounts are distributed across the profile, including its five lowest amounts."],
   ["Measured versus calculated results", "Distinguish the laboratory measurements from PPP’s calculations and interpretation."]
 ] },
 { name: "The seal decision", title: "Understand the outcome.", items: [
   ["Product-specific evaluation", "The decision relates to the submitted product and agreed scope."],
   ["Applicable criteria", "Recognition depends on the findings meeting the criteria, not on payment."],
   ["Report for every applicant", "Receive the analytical findings and qualification outcome regardless of approval."],
   ["Authorized recognition", "Where a seal is awarded, its tier and use must accurately represent the evaluation."]
 ] },
];
export default function ResultsPreview() {
 const [active, setActive] = useState(0); const id = useId(); const buttons = useRef([]); const tab = tabs[active];
 function keydown(e) { if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return; e.preventDefault(); const n = e.key === "Home" ? 0 : e.key === "End" ? 2 : (active + (e.key === "ArrowRight" ? 1 : 2)) % 3; setActive(n); buttons.current[n]?.focus(); }
 return <div className="results-explorer"><div className="report-tabs" role="tablist" aria-label="Report contents" onKeyDown={keydown}>{tabs.map((t, i) => <button type="button" key={t.name} ref={el => { buttons.current[i] = el; }} role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel`} aria-selected={active === i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)}>{t.name}</button>)}</div><div className="report-paper report-review" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}><div className="report-header"><ReportBrand /><span>Results overview<br />Example layout</span></div><h3>{tab.title}</h3>{active === 0 ? <ProfileChart /> : <dl className={`report-points${active === 1 ? " report-points-spread" : ""}`}>{tab.items.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>}{tab.description && <p className="profile-chart-callout">{tab.description}</p>}</div></div>;
}
