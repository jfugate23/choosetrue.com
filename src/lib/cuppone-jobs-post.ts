import type { BlogPost } from '@/lib/blog-data';

// Owner-confirmed job details. Keep both restaurants anonymous and do not add
// symptoms, error codes, part numbers, or readings without service records.
export const CUPPONE_JOBS_POST: BlogPost = {
  slug: 'cuppone-pizzaform-and-donatello-repairs-queens-brooklyn',
  title: 'Two Cuppone Repairs in One Day: A Pizzaform in Queens and a Donatello in Brooklyn',
  description: 'Job notes from a Cuppone Pizzaform control board replacement in Queens and a Cuppone Donatello oven wire replacement in Brooklyn, with what to send when you need Cuppone service.',
  date: '2026-12-01',
  updated: '2026-12-28',
  category: 'Cooking Equipment',
  readTime: '3 min',
  content: `TCS completed two Cuppone repairs on December 1: a control board replacement on a Pizzaform pizza press in Queens and a wiring repair on a Donatello pizza oven in Brooklyn. Both restaurants are kept anonymous. Photos from both jobs are on the [Cuppone service page](/manufacturer-service/cuppone#cuppone-repairs).

## Queens: Cuppone Pizzaform control board

The [Cuppone Pizzaform](/services/cuppone-pizzaform-repair) is a heated pizza press. The front panel sets platen temperature and press time. A control board runs those settings, with contactors and the main wiring in the base.

On this visit TCS replaced the control board and returned the press to service. The base panel was opened during the work, which is where the contactors and main wiring sit.

## Brooklyn: Cuppone Donatello oven wiring

The Donatello is a Cuppone electric pizza oven. On this visit TCS found heat-damaged wiring inside the oven and replaced the damaged wires. More on [electric pizza oven repair in Brooklyn](/services/electric-pizza-oven-repair/brooklyn-ny).

Wiring near heating elements runs hot for its whole life. Over years of service, insulation can harden, crack, or wear through. Damaged insulation should be replaced with wire rated for the location, not taped over.

## What to send when you need Cuppone service

- The model name from the front panel or badge (for example Pizzaform or Donatello)
- The serial number from the data plate
- What the unit is doing, and when it started
- Any error shown on the display
- The service address and the best time for access

Send the request through the [Cuppone service page](/manufacturer-service/cuppone#request-service) or call (646) 942-9394. TCS services commercial cooking equipment in all five NYC boroughs and New Jersey.`,
  faqs: [
    { question: 'Does TCS repair Cuppone pizza presses and ovens in NYC?', answer: 'Yes. TCS services Cuppone pizza presses and electric pizza ovens in all five boroughs and New Jersey. Warranty coverage is confirmed before work begins.' },
    { question: 'Should heat-damaged wiring in a pizza oven be taped?', answer: 'No. Damaged insulation near heat should be replaced with wire rated for that location. Turn the oven off and call for service if you see exposed conductors or burnt insulation.' },
  ],
};
