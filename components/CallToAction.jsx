import Link from "next/link";
export default function CallToAction({
  interest, heading = ["Could your product", "earn the distinction?"],
  description, showNote = true,
}) {
  const href = interest ? `/contact?interest=${interest}` : "/contact";
  return <section className="wrap section call-to-action"><p className="eyebrow">Let’s talk</p><h2>{heading[0]}<br />{heading[1]}</h2><p className="lead">{description || <>Let’s talk about your product,<br />its protein profile and the PPP seal.</>}</p><Link className="button" href={href}>Start a chat</Link>{showNote && <p className="fine-print">Findings apply to the sample tested; qualification is conditional.<br />Every applicant receives a comprehensive objective report.</p>}</section>;
}
