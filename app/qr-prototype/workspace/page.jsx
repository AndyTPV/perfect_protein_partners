import { notFound } from 'next/navigation';
import QrPrototype from '../prototype';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'QR service workflow prototype', robots: { index: false, follow: false } };
export default async function WorkspacePage({ searchParams }) {
  if (process.env.VERCEL_ENV === 'production') notFound();
  const params = await searchParams;
  const initialScenario = typeof params.state === 'string' ? params.state : 'current';
  return <QrPrototype initialScenario={initialScenario} />;
}
