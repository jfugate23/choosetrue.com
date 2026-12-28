import { withPageMetadata } from '@/lib/search-metadata';
import type { Metadata } from 'next';
import OvenBrandPage from '@/components/OvenBrandPage';

export const metadata: Metadata = withPageMetadata({
  title: 'Cuppone Pizza Oven Repair | NYC & NJ',
  description: 'Cuppone Donatello, Michelangelo and Alpha oven repair in NYC and nearby NJ. See Brooklyn wiring repairs and request service for heat, control or rotation faults.',
  alternates: { canonical: '/manufacturer-service/cuppone' },
});
export default function CupponePage() { return <OvenBrandPage brand="cuppone" />; }
