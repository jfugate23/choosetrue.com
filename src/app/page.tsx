import { withPageMetadata } from '@/lib/search-metadata';
import type { Metadata } from 'next';
import MarketHomePage from '@/components/MarketHomePage';
import { MARKET_NJ } from '@/lib/data';

export const metadata: Metadata = withPageMetadata({
  title: {
    absolute: 'Electric Pizza Oven & Kitchen Ventilation Repair NYC & NJ | TCS',
  },
  description: 'Electric pizza ovens, cooking equipment, exhaust fans, and make-up air repaired across NYC and New Jersey. Veteran-owned. Emergency after-hours response. Call (646) 942-9394.',
  alternates: {
    canonical: 'https://choosetrue.com/',
  },
  openGraph: {
    title: 'Electric Pizza Oven & Kitchen Ventilation Repair NYC & NJ | TCS',
    description: 'Commercial kitchen equipment, ventilation, and HVAC service across NYC and New Jersey.',
    url: 'https://choosetrue.com/',
    siteName: 'True Commercial Service',
    type: 'website',
  },
});

export default function HomePage() {
  return <MarketHomePage market={MARKET_NJ} />;
}
