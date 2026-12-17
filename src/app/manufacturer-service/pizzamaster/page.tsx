import { withPageMetadata } from '@/lib/search-metadata';
import type { Metadata } from 'next';
import OvenBrandPage from '@/components/OvenBrandPage';

export const metadata: Metadata = withPageMetadata({
  title: 'PizzaMaster Oven Repair | NYC & NJ',
  description: 'PizzaMaster electric deck oven repair in NYC, Hudson County and Union County. Power, heating, temperature and control faults. Request TCS service.',
  alternates: { canonical: '/manufacturer-service/pizzamaster' },
});
export default function PizzaMasterPage() { return <OvenBrandPage brand="pizzamaster" />; }
