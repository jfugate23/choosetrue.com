import { withPageMetadata } from '@/lib/search-metadata';
import type { Metadata } from 'next';
import OvenBrandPage from '@/components/OvenBrandPage';

export const metadata: Metadata = withPageMetadata({
  title: 'PizzaMaster Electric Deck Oven Repair | NYC & NJ',
  description: 'One deck slow to recover, uneven baking or a red Service light? Request PizzaMaster oven repair in NYC, Hudson County or Union County.',
  alternates: { canonical: '/manufacturer-service/pizzamaster' },
});
export default function PizzaMasterPage() { return <OvenBrandPage brand="pizzamaster" />; }
