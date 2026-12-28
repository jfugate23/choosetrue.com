import ServiceContactActions from '@/components/ServiceContactActions';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Phone, Settings2, Thermometer, Wrench } from 'lucide-react';
import { COMPANY } from '@/lib/data';
import { Section, ServiceForm } from '@/components/UI';
import CupponeProjectFeature from '@/components/CupponeProjectFeature';
import FieldNotes from '@/components/FieldNotes';
import OvenPhotoNote from '@/components/OvenPhotoNote';

export const OVEN_BRANDS = {
  cuppone: {
    name: 'Cuppone',
    title: 'Cuppone pizza oven repair in NYC and New Jersey.',
    description: 'TCS repairs Cuppone Donatello and Michelangelo electric deck ovens and Alpha rotating ovens. Tell us which deck is down and whether the problem affects heat, rotation or the display.',
    equipment: 'Electric deck ovens and Alpha rotating-deck ovens',
    symptoms: ['Oven will not power on', 'Oven is not heating properly', 'Intermittent lights or controls', 'Rotating deck is not turning'],
    checks: [
      { title: 'Power & electrical faults', text: 'Incoming power, fuse connections, contactors, wiring and control power checked against the fault.' },
      { title: 'Heat & temperature', text: 'Heating elements, temperature sensing and control operation checked when the oven will not reach or hold temperature.' },
      { title: 'Rotation & controls', text: 'On rotating-deck models, motor, drive, direction and speed-control operation checked against the complaint.' },
    ],
    note: 'For an Alpha, tell us whether the deck stopped turning, stopped heating or both. For a stacked oven, count the decks from the top and identify which one is affected.',
    faqs: [
      { question: 'Why does one Cuppone Donatello deck keep heating above the setpoint?', answer: 'A display reading and a hot bake alone cannot identify the failed part. TCS compares the temperature reading with an independent measurement and checks the probe, wiring, controller output and switching components. For the service request, include the affected deck, the setpoint and the highest reading already observed.' },
      { question: 'Does a Donatello heating problem mean the control board needs replacing?', answer: 'The repair depends on what failed. At one Brooklyn restaurant we replaced heat-damaged wiring. On a separate triple-deck Donatello in New York City we replaced a damaged control board. Share the displayed temperature, setpoint and affected deck if you have them.' },
      { question: 'What should I send for an intermittent Alpha rotation problem?', answer: 'Send the exact message from the display and describe when the deck stopped moving. A photo of the screen at the time of the fault is especially useful if the message has since cleared.' },
    ],
    authorized: true,
  },
  lainox: {
    name: 'Lainox',
    title: 'Lainox combi oven repair in NYC and New Jersey.',
    description: 'TCS services Lainox Naboo and Naboo 5.0 combi ovens. Tell us whether the oven stopped during preheat, steam cooking, convection or a wash cycle, and include the displayed alarm.',
    equipment: 'Naboo and Naboo 5.0 combi ovens and Neo blast chiller/cookers',
    symptoms: ['Oven stops with an error code', 'Poor heating or uneven cooking', 'Steam cycle is not working', 'Cleaning cycle will not finish'],
    checks: [
      { title: 'Heating & cooking faults', text: 'Temperature sensing, fan operation and heating commands checked against the reported cooking problem.' },
      { title: 'Steam & cleaning cycles', text: 'Water supply, cycle operation and reported alarms reviewed to identify the next service step.' },
      { title: 'Controls & startup', text: 'Fault codes, control operation and operational checks reviewed with the equipment model and assignment details.' },
    ],
    note: 'For a repair, send the exact model, serial number and displayed error code. For startup or warranty requests, include the dealer or manufacturer work order.',
    faqs: [
      { question: 'Can I request startup for a newly installed Lainox Naboo?', answer: 'Yes. Include the installation address, model, site contact and dealer assignment if available. TCS reviews the startup scope and scheduling with you. The photos below show a Naboo 5.0 startup in a test kitchen.' },
      { question: 'What if the combi oven works in convection but stops in steam mode?', answer: 'Identify the working mode as well as the one that failed. Include the program, the stage where it stopped and the alarm as displayed. For a cleaning fault, tell us whether the cycle started and where it stopped.' },
    ],
    authorized: true,
  },
  // No training, authorization or warranty-agent claim until it is in place
  // and the manufacturer's own wording is confirmed.
  pizzamaster: {
    name: 'PizzaMaster',
    title: 'PizzaMaster oven repair in NYC and New Jersey.',
    description: 'Troubleshooting and repair for PizzaMaster electric deck ovens. Send the model and symptoms so TCS can confirm the service scope before dispatch.',
    equipment: 'Countertop and multi-deck electric deck ovens',
    symptoms: ['Oven or one deck will not start', 'Slow to heat or recover between pizzas', 'Top, bottom or front bakes too dark or too light', 'Red Service light is on'],
    checks: [
      { title: 'Power & electrical faults', text: 'Incoming power, breakers, contactors, wiring and control boards checked against the fault before parts are ordered.' },
      { title: 'Heat & temperature', text: 'Top, bottom and front heat settings, vent position, supply power and contactors checked when a deck is slow to recover or bakes unevenly.' },
      { title: 'Controls & display', text: 'Timer mode, control settings and the Service light reviewed with the oven model and deck configuration.' },
    ],
    note: 'Include a photo of the data plate so the model, voltage and deck configuration are confirmed before the visit.',
    authorized: false,
    photo: { src: '/images/pizzamaster-three-deck-electric-oven.jpg', alt: 'Three-deck PizzaMaster electric deck oven with its control panels on the right', caption: 'Three-deck PizzaMaster electric deck oven' },
    faqs: [
      { question: 'What should I report when the red PizzaMaster Service light comes on?', answer: 'Identify the deck by counting from the top. Send a photo of the whole control panel and any message beside the light. Mention whether it appeared during preheat, between loads or after a timer cycle. The model and timing help us interpret the indicator before quoting parts.' },
      { question: 'Who repairs PizzaMaster ovens in NYC?', answer: 'True Commercial Service (TCS) repairs PizzaMaster electric deck ovens in Manhattan, Brooklyn, Queens, the Bronx and Staten Island, and in Hudson and Union counties in New Jersey. Call (646) 942-9394 with the model, serial number and symptoms.' },
      { question: 'Why is my PizzaMaster oven slow to heat or recover between pizzas?', answer: 'If the first pies bake normally but later ones come out pale, tell us how many loads went through before the change. Note whether it affects one deck or the whole stack and whether the top or base is pale. We compare the settings and vent position with the bake pattern, then check supply power and the heating circuits.' },
      { question: 'Is my PizzaMaster repair covered by warranty?', answer: 'Warranty coverage is decided by the dealer or the U.S. distributor, not by TCS. If the oven may be under warranty, send the work order or dealer contact and TCS will confirm the assignment before the visit.' },
    ],
  },
} satisfies Record<string, OvenBrand>;

type OvenBrand = {
  name: string;
  title: string;
  description: string;
  equipment: string;
  symptoms: string[];
  checks: { title: string; text: string }[];
  note: string;
  // True only when TCS is an authorized service agent for the brand.
  authorized: boolean;
  faqs?: { question: string; answer: string }[];
  photo?: { src: string; alt: string; caption: string };
};

export default function OvenBrandPage({ brand }: { brand: keyof typeof OVEN_BRANDS }) {
  const oven: OvenBrand = OVEN_BRANDS[brand];
  const schema = {
    '@context': 'https://schema.org', '@type': 'Service',
    name: `${oven.name} Commercial Oven Service`,
    description: oven.description,
    provider: { '@type': 'LocalBusiness', '@id': 'https://choosetrue.com/#localbusiness', name: 'True Commercial Service LLC' },
    areaServed: ['New York City', 'Hudson County, New Jersey', 'Union County, New Jersey'],
    serviceType: `${oven.name} commercial oven repair`,
  };
  const faqSchema = oven.faqs && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: oven.faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
    <section className="relative overflow-hidden pt-10 pb-12 lg:py-16">
      <div className="absolute inset-0 grid-bg" />
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6 grid lg:grid-cols-[1.2fr_.8fr] gap-8 lg:gap-12 items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-4">{oven.name} commercial oven service</p>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-balance">{oven.title}</h1>
          <ServiceContactActions requestHref="#request-service" />
          <p className="text-slate-300 text-lg leading-relaxed mt-5 max-w-2xl">{oven.description}</p>

          <p className="text-sm text-slate-400 mt-4">Commercial equipment only. NYC, Hudson County and Union County.</p>
        </div>
        <div className="glass-card rounded-2xl p-6 lg:p-8 border-amber-500/20">
          <Wrench className="text-amber-400 w-9 h-9 mb-5" />
          <h2 className="text-xl font-semibold">What is the oven doing?</h2>
          <div className="space-y-4 mt-5">{oven.symptoms.map((symptom) => <p key={symptom} className="flex items-start gap-3 text-slate-300"><CheckCircle2 className="w-4 h-4 mt-1 text-amber-400 shrink-0" />{symptom}</p>)}</div>
          <p className="text-xs text-slate-400 border-t border-white/10 pt-4 mt-6">{oven.equipment}</p>
        </div>
      </div>
    </section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <h2 className="text-2xl lg:text-3xl font-bold mb-6">Find the fault before replacing parts.</h2>
      <div className="grid md:grid-cols-3 gap-4">{oven.checks.map((check, index) => {
        const Icon = [Settings2, Thermometer, Wrench][index];
        return <div key={check.title} className="glass-card rounded-xl p-6"><Icon className="text-amber-400 w-6 h-6 mb-4" /><h3 className="font-semibold mb-2">{check.title}</h3><p className="text-sm text-slate-400 leading-relaxed">{check.text}</p></div>;
      })}</div>
      <p className="text-sm text-slate-400 mt-5 max-w-4xl">{oven.note}</p>
      {brand === 'pizzamaster' && (
        <p className="mt-4 text-sm text-slate-300">
          For a repeat issue, include the previous technician’s findings.{' '}
          <Link className="text-amber-400 underline" href="/blog/commercial-pizza-oven-repair-service-record">See what to keep in a deck oven service record.</Link>
        </p>
      )}
      {oven.photo && (
        <figure className="mt-8 max-w-2xl">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-navy-50">
            <Image src={oven.photo.src} alt={oven.photo.alt} fill sizes="(min-width: 1024px) 42rem, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-sm text-slate-400">{oven.photo.caption}</figcaption>
        </figure>
      )}
    </Section>
    {brand === 'cuppone' && (
      <Section className="!py-6">
        <Link className="text-amber-400 underline font-semibold" href="/services/cuppone-pizzaform-repair">Need service for a Pizzaform dough press?</Link>
        <p className="mt-2 text-slate-300">For an oven in Brooklyn, see our <Link className="text-amber-400 underline" href="/services/electric-pizza-oven-repair/brooklyn-ny">Brooklyn electric deck oven repair page</Link>.</p>
      </Section>
    )}
    {oven.faqs && (
      <Section className="!py-10 lg:!py-12">
        <h2 className="text-2xl lg:text-3xl font-bold mb-6">Common questions</h2>
        <div className="max-w-3xl space-y-6">{oven.faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold text-amber-300 mb-2">{faq.question}</h3><p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p></div>)}</div>
      </Section>
    )}
    {brand === 'cuppone' && <CupponeProjectFeature />}
    <FieldNotes page={brand} />
    <Section id="request-service" className="!py-12 lg:!py-16">
      <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-12">
        <div>
          <p className="text-sm text-amber-400 font-semibold mb-3">Request {oven.name} service</p>
          <h2 className="text-3xl font-bold leading-tight">Send the model and the problem.</h2>
          <p className="text-slate-400 mt-4 leading-relaxed">Include the serial number, error code and service ZIP code. TCS reviews the request, confirms the scope and discusses scheduling with you.</p>
          <a href={COMPANY.phoneHref} className="inline-flex items-center gap-2 text-amber-400 font-semibold mt-6"><Phone className="w-4 h-4" />{COMPANY.phone}</a>
          <p className="text-xs text-slate-400 leading-relaxed mt-6">{oven.authorized ? `TCS is an authorized service agent for ${oven.name}. Warranty coverage and assignments are confirmed before work begins.` : 'Warranty coverage is decided by the dealer or U.S. distributor and is confirmed before work begins.'}</p>
          {brand === 'pizzamaster'
            ? <Link href="/services/electric-pizza-oven-repair" className="inline-flex gap-2 items-center text-sm text-slate-400 hover:text-amber-400 mt-5">Electric pizza oven repair <ArrowRight className="w-4 h-4" /></Link>
            : <Link href={`/manufacturer-service/${brand === 'cuppone' ? 'lainox' : 'cuppone'}`} className="inline-flex gap-2 items-center text-sm text-slate-400 hover:text-amber-400 mt-5">{brand === 'cuppone' ? 'Lainox combi oven service' : 'Cuppone pizza oven service'} <ArrowRight className="w-4 h-4" /></Link>}
        </div>
        <div className="glass-card rounded-2xl p-5 lg:p-8"><OvenPhotoNote className="mb-6" /><ServiceForm equipment="oven" defaultManufacturer={oven.name} defaultService="cooking-repair" /></div>
      </div>
    </Section>
  </>;
}
