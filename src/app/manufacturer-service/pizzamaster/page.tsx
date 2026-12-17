import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, ServiceForm } from '@/components/UI';
import ServiceContactActions from '@/components/ServiceContactActions';
import { withPageMetadata } from '@/lib/search-metadata';

const description = 'PizzaMaster electric pizza oven repair in NYC and nearby New Jersey. Troubleshooting for heating, temperature, power and control problems. Contact TCS for service.';

export const metadata: Metadata = withPageMetadata({
  title: 'PizzaMaster Oven Repair | NYC & NJ',
  description,
  alternates: { canonical: '/manufacturer-service/pizzamaster' },
  robots: { index: true, follow: true },
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'PizzaMaster oven repair in NYC and nearby New Jersey',
  description,
  url: 'https://choosetrue.com/manufacturer-service/pizzamaster',
  serviceType: 'Electric pizza oven repair',
  provider: { '@type': 'LocalBusiness', '@id': 'https://choosetrue.com/#localbusiness', name: 'True Commercial Service LLC' },
  areaServed: ['New York City', 'Hudson County, New Jersey', 'Union County, New Jersey'],
};

// Plain answers only. No training, authorization or warranty-agent claim
// belongs here until it is in place and the manufacturer's wording is confirmed.
const faqs = [
  { question: 'Who repairs PizzaMaster ovens in NYC?', answer: 'True Commercial Service (TCS) repairs PizzaMaster electric deck ovens in Manhattan, Brooklyn, Queens, the Bronx and Staten Island, and in Hudson and Union counties in New Jersey. Call (646) 942-9394 with the model, serial number and symptoms.' },
  { question: 'Why is my PizzaMaster oven slow to heat or recover between pizzas?', answer: 'Slow heat-up or recovery usually means part of the heating capacity is out. A failed element, a contactor that is not closing, a blown fuse or a lost phase on the supply can each cause it. The supply and each heating circuit need to be measured before parts are ordered.' },
  { question: 'Is my PizzaMaster repair covered by warranty?', answer: 'Warranty coverage is decided by the dealer or the U.S. distributor, not by TCS. If the oven may be under warranty, send the work order or dealer contact and TCS will confirm the assignment before the visit.' },
  { question: 'Which PizzaMaster ovens do you work on?', answer: 'Requests are reviewed by model, including countertop and multi-deck ovens. Send a photo of the data plate so the model, voltage and deck configuration are confirmed before the visit.' },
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

export default function PizzaMasterPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Section className="!py-10 lg:!py-14">
      <div className="max-w-3xl">
        <h1 className="text-3xl lg:text-4xl font-bold leading-tight">PizzaMaster oven repair in NYC and nearby New Jersey</h1>
        <p className="text-slate-300 text-lg leading-relaxed mt-5">True Commercial Service repairs PizzaMaster electric pizza ovens for pizzerias, restaurants and commercial kitchens. Contact us for heating, temperature, power and control problems, or to arrange preventive maintenance.</p>
        <ServiceContactActions requestHref="#request-service" />
        <p className="text-sm text-slate-400 mt-4">Serving Manhattan, Brooklyn, Queens, the Bronx and Staten Island, plus Hudson and Union counties in New Jersey. Scope and scheduling confirmed before dispatch.</p>
      </div>
    </Section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <div className="max-w-3xl space-y-8">
        <div>
          <h2 className="text-2xl font-semibold">Heating, temperature and electrical problems</h2>
          <p className="text-slate-300 leading-relaxed mt-3">If the oven will not turn on, takes longer to recover between pizzas, heats unevenly or will not hold the set temperature, tell us what changed and which decks are affected. We check the incoming power, heating circuits, temperature sensing and controls against the reported fault before recommending repairs.</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Planned maintenance</h2>
          <p className="text-slate-300 leading-relaxed mt-3">Arrange a maintenance visit around your kitchen's operating hours. Send the model, number of decks, service history and any recurring issues so we can agree on the inspection and operating checks for your oven. Parts and additional repair work are quoted separately.</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Before the visit</h2>
          <p className="text-slate-300 leading-relaxed mt-3">A photo of the data plate, the model and serial number, any displayed fault and your service address help us prepare. Tell us whether the oven is down or still operating. We confirm the repair scope, parts requirements and appointment with you. For warranty requests, include the dealer or manufacturer work order so coverage and assignment can be confirmed.</p>
        </div>
      </div>
    </Section>
    <Section className="!py-10 lg:!py-12">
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
    <Section id="request-service" className="bg-white/[0.02] !py-10 lg:!py-14">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">Request PizzaMaster service</h2>
        <p className="text-slate-400 leading-relaxed mt-3 mb-6">Describe the problem and include the oven model if you have it. TCS will call you to discuss service.</p>
        <ServiceForm equipment="oven" defaultManufacturer="PizzaMaster" defaultService="cooking-repair" />
        <Link href="/services/electric-pizza-oven-repair" className="inline-block text-sm text-amber-400 hover:text-amber-300 mt-6">Electric pizza oven repair</Link>
      </div>
    </Section>
  </>;
}
