import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section, ServiceForm } from '@/components/UI';
import ServiceContactActions from '@/components/ServiceContactActions';
import OvenPhotoNote from '@/components/OvenPhotoNote';
import { withPageMetadata } from '@/lib/search-metadata';

const description = 'Electric pizza oven repair in NYC and nearby New Jersey. Service for deck ovens that will not heat, recover slowly, bake unevenly or trip breakers.';

export const metadata: Metadata = withPageMetadata({
  title: 'Electric Pizza Oven Repair | NYC & NJ',
  description,
  alternates: { canonical: '/services/electric-pizza-oven-repair' },
  robots: { index: true, follow: true },
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Electric pizza oven repair in NYC and nearby New Jersey',
  description,
  url: 'https://choosetrue.com/services/electric-pizza-oven-repair',
  serviceType: 'Electric pizza oven repair',
  provider: { '@type': 'LocalBusiness', '@id': 'https://choosetrue.com/#localbusiness', name: 'True Commercial Service LLC' },
  areaServed: ['New York City', 'Hudson County, New Jersey', 'Union County, New Jersey'],
};

// What a kitchen reports, and what gets checked. Keep these general: no
// measured values or job claims without a service record behind them.
const problems = [
  { title: 'Slow heat-up or slow recovery', text: 'Start with the settings. Top heat set too low, or the wrong vent position, will slow recovery on its own. If the settings are right, the oven may be running on part of its heating capacity: partial loss of supply power, a contactor that no longer closes or a failed element. We measure the supply and each heating circuit before recommending parts.' },
  { title: 'Uneven bake', text: 'Many deck ovens set top, bottom and sometimes front heat separately, so a dark top or a dark bottom is often a settings issue. When the settings are right and one area still bakes differently, the contactor and heating circuit for that zone are checked. Tell us which deck is affected and what the pizza looks like.' },
  { title: 'No power, or a breaker that trips', text: 'Incoming power, fuses, terminals, wiring and control power are checked against the fault. Heat-damaged wiring and loose terminals are corrected before the oven goes back into service.' },
  { title: 'Temperature and control faults', text: 'Temperature sensing, high-limit devices, controls and displays are checked when the oven overshoots, will not hold the set temperature or shows a fault.' },
  { title: 'Rotating decks', text: 'On rotating-deck models, the motor, drive and speed control are checked against the complaint.' },
];

const faqs = [
  { question: 'Who repairs electric pizza ovens in NYC?', answer: 'True Commercial Service (TCS) repairs commercial electric pizza ovens in Manhattan, Brooklyn, Queens, the Bronx and Staten Island, and in Hudson and Union counties in New Jersey. Call (646) 942-9394 with the brand, model and symptoms.' },
  { question: 'Which electric pizza oven brands do you service?', answer: 'TCS is an authorized service agent for Cuppone and also repairs PizzaMaster electric deck ovens. Other commercial electric pizza ovens are reviewed by model before a visit is scheduled. Warranty coverage is confirmed with the dealer or manufacturer.' },
  { question: 'Why is my electric pizza oven slow to heat or recover?', answer: 'Check the settings first. Top heat set too low, or the wrong vent position, will slow recovery on its own. If the settings are right, the oven may be running on less than its full heating capacity because of partial loss of supply power, a contactor that is not closing or a failed element. The supply and each heating circuit are measured before parts are ordered.' },
  { question: 'What should I send before a service call?', answer: 'A photo of the data plate, the model and serial number, the fault shown on the display, which decks are affected and the service address. Tell us whether the oven is down or still operating.' },
  { question: 'Do you also repair gas pizza ovens?', answer: 'Gas pizza ovens are handled through cooking equipment service and reviewed by model. Gas piping and other regulated work are confirmed separately before the job is accepted.' },
  { question: 'Do you answer after hours?', answer: 'Regular hours are Monday to Friday, 8 a.m. to 5 p.m. TCS provides emergency after-hours response nights and weekends for a kitchen with an oven down.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const linkClass = 'inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300';

export default function ElectricPizzaOvenRepairPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Section className="!py-10 lg:!py-14">
      <div className="max-w-3xl">
        <h1 className="text-3xl lg:text-4xl font-bold leading-tight">Electric pizza oven repair in NYC and nearby New Jersey</h1>
        <p className="text-slate-300 text-lg leading-relaxed mt-5">True Commercial Service repairs commercial electric pizza ovens for pizzerias, restaurants and bakeries. We work on deck ovens and rotating-deck ovens that will not heat, recover slowly between pizzas, bake unevenly or trip a breaker.</p>
        <ServiceContactActions requestHref="#request-service" />
        <p className="text-sm text-slate-400 mt-4">Serving Manhattan, Brooklyn, Queens, the Bronx and Staten Island, plus Hudson and Union counties in New Jersey. Commercial equipment only. Scope and scheduling confirmed before dispatch.</p>
      </div>
    </Section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">What we check</h2>
        <div className="mt-6 space-y-7">
          {problems.map((item) => (
            <div key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-slate-300 leading-relaxed mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
    <Section className="!py-10 lg:!py-12">
      <div className="max-w-3xl space-y-8">
        <div>
          <h2 className="text-2xl font-semibold">Brands</h2>
          <p className="text-slate-300 leading-relaxed mt-3">TCS is an authorized service agent for Cuppone. PizzaMaster and other electric pizza ovens are serviced by model. For warranty work, include the dealer or manufacturer work order so coverage can be confirmed before the visit.</p>
          <div className="flex flex-col gap-3 mt-5">
            <Link href="/manufacturer-service/cuppone" className={linkClass}>Cuppone pizza oven repair <ArrowRight className="w-4 h-4" /></Link>
            <Link href="/manufacturer-service/pizzamaster" className={linkClass}>PizzaMaster oven repair <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Recent work</h2>
          <p className="text-slate-300 leading-relaxed mt-3">Two Cuppone calls in one day, one in Queens and one in Brooklyn, are written up with photos.</p>
          <div className="mt-5">
            <Link href="/blog/cuppone-pizzaform-and-donatello-repairs-queens-brooklyn" className={linkClass}>Cuppone repairs in Queens and Brooklyn <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="mt-3">
            <Link href="/services/electric-pizza-oven-repair/brooklyn-ny" className={linkClass}>Electric pizza oven repair in Brooklyn <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Before the visit</h2>
          <p className="text-slate-300 leading-relaxed mt-3">Send a photo of the data plate, the model and serial number, any fault on the display and which decks are affected. Tell us whether the oven is down or still operating. We confirm the repair scope, parts requirements and appointment with you before dispatch.</p>
        </div>
      </div>
    </Section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">Common questions</h2>
        <div className="mt-6 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-semibold text-amber-300">{faq.question}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mt-2">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
    <Section id="request-service" className="!py-10 lg:!py-14">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">Request electric pizza oven service</h2>
        <p className="text-slate-400 leading-relaxed mt-3 mb-5">Describe the problem and include the oven brand and model if you have them. TCS will call you to discuss service.</p>
        <OvenPhotoNote className="mb-6" />
        <ServiceForm equipment="oven" defaultService="cooking-repair" />
        <Link href="/services/cooking-equipment" className="inline-block text-sm text-amber-400 hover:text-amber-300 mt-6">Commercial cooking equipment service</Link>
      </div>
    </Section>
  </>;
}
