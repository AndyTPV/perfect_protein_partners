import { notFound } from 'next/navigation';
import ConsumerSummary from './consumer';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Product verification — design preview', robots: { index: false, follow: false } };
export default async function PrototypePage({ searchParams }) {
  if (process.env.VERCEL_ENV === 'production') notFound();
  const params = await searchParams;
  const initialScenario = typeof params.state === 'string' ? params.state : 'current';
  return <ConsumerSummary scenario={initialScenario} />;
}
