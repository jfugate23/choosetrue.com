import { withPageMetadata } from '@/lib/search-metadata';
import type { Metadata } from 'next';
import OvenBrandPage from '@/components/OvenBrandPage';

export const metadata: Metadata = withPageMetadata({
  title: 'Lainox Naboo Combi Oven Repair & Startup | NYC & NJ',
  description: 'Lainox Naboo and Naboo 5.0 combi oven service in NYC and nearby NJ. Request startup or repair for steam, preheat and wash cycle faults. See a Queens repair.',
  alternates: { canonical: '/manufacturer-service/lainox' },
});
export default function LainoxPage() { return <OvenBrandPage brand="lainox" />; }
