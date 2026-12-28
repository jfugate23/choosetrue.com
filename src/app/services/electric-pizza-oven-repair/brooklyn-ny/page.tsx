import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section, ServiceForm } from '@/components/UI';
import ServiceContactActions from '@/components/ServiceContactActions';
import OvenPhotoNote from '@/components/OvenPhotoNote';
import { VENTILATION_CITIES } from '@/lib/data';
import { withPageMetadata } from '@/lib/search-metadata';

const PATH = '/services/electric-pizza-oven-repair/brooklyn-ny';
const FIELD_REPORT = '/blog/cuppone-pizzaform-and-donatello-repairs-queens-brooklyn';
const description = 'Electric pizza oven down in Brooklyn? TCS repairs commercial deck ovens that will not heat, recover slowly, bake unevenly, overheat or show a display fault.';

export const metadata: Metadata = withPageMetadata({
  title: 'Commercial Electric Pizza Oven Repair in Brooklyn, NY',
  description,
  alternates: { canonical: PATH },
  robots: { index: true, follow: true },
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Commercial electric pizza oven repair in Brooklyn, NY',
  description,
  url: `https://choosetrue.com${PATH}`,
  serviceType: 'Electric pizza oven repair',
  provider: { '@type': 'LocalBusiness', '@id': 'https://choosetrue.com/#localbusiness', name: 'True Commercial Service LLC' },
  areaServed: { '@type': 'Place', name: 'Brooklyn, NY' },
};

// Owner-confirmed job (Dec 2026). The restaurant stays anonymous. Do not add a
// neighborhood, symptom, part number, reading or outcome without a service record.
const DIR = '/images/projects/cuppone-brooklyn-queens';
const jobPhotos = [
  { src: `${DIR}/cuppone-donatello-pizza-oven-brooklyn.jpg`, alt: 'Cuppone Donatello pizza oven badge at a Brooklyn restaurant', caption: 'The Donatello oven in Brooklyn.' },
  { src: `${DIR}/cuppone-donatello-heat-damaged-wire.jpg`, alt: 'Heat-damaged wire insulation found inside a Cuppone Donatello pizza oven in Brooklyn', caption: 'Heat-damaged wire found during service.' },
];

const symptoms = [
  { title: 'No heat', text: 'The whole oven or one deck will not heat. Tell us whether the display and deck lights still come on, and whether a breaker has tripped.' },
  { title: 'Slow recovery during a rush', text: 'The oven heats but cannot keep up when it is busy. Settings and vent position are checked first. If those are right, the supply power, contactors and heating circuits are measured.' },
  { title: 'Uneven baking', text: 'Tops or bottoms come out too dark or too light, or one area of the deck bakes differently. Tell us which deck and what the pizza looks like.' },
  { title: 'Overheating', text: 'The oven runs hotter than the set temperature or shuts itself off. Leave it off and call. Do not keep restarting it.' },
  { title: 'Display faults', text: 'A blank display, an error code or buttons that do not respond. Write down exactly what the display shows before it is reset.' },
];

const report = [
  'Brand and model from the front of the oven',
  'A photo of the data plate',
  'Which deck is affected',
  'What the display shows',
  'Whether a breaker has tripped',
  'When it started and anything that changed, such as a power outage or new settings',
];

// No prices here. Rates are quoted by phone.
const costDrivers = [
  { title: 'Diagnosis', text: 'How long it takes to find the cause. A clear description and a data plate photo shorten it.' },
  { title: 'Access', text: 'Where the oven sits, how its panels come off and when the kitchen can give us room to work.' },
  { title: 'Parts', text: 'Whether the part is on hand or has to be ordered.' },
  { title: 'Return trips', text: 'An ordered part means a second visit to install it.' },
];

const faqs = [
  { question: 'Who repairs commercial electric pizza ovens in Brooklyn?', answer: 'True Commercial Service (TCS) repairs commercial electric pizza ovens throughout Brooklyn. Call (646) 942-9394 with the brand, model and symptoms.' },
  { question: 'Only one deck stopped working. What should I tell you?', answer: 'Tell us which deck, what its display shows and whether the other decks are heating normally. Each deck usually has its own controls, so one failed deck does not always stop the others. If there is a burning smell, visible damage or a breaker that keeps tripping, turn the oven off and call.' },
  { question: 'What should I send before a technician is dispatched?', answer: 'The brand and model, a photo of the data plate, the fault on the display, which decks are affected and the service address. Email photos to service@choosetrue.com with your business name and ZIP code. You can send the request first and the photo after.' },
  { question: 'Is the repair covered by warranty?', answer: 'Warranty coverage is decided by the dealer or manufacturer, not by TCS. TCS is an authorized service agent for Cuppone. For any brand, send the dealer or manufacturer work order and TCS confirms the assignment before the visit.' },
  { question: 'When can you come out?', answer: 'Regular hours are Monday to Friday, 8 a.m. to 5 p.m., with emergency after-hours response nights and weekends. Availability depends on the schedule that day, so call for the current opening.' },
  { question: 'Which oven brands do you work on?', answer: 'TCS is an authorized service agent for Cuppone and also repairs PizzaMaster electric deck ovens. Other commercial electric pizza ovens are reviewed by model before a visit is scheduled.' },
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

const neighborhoods = VENTILATION_CITIES.find((city) => city.slug === 'brooklyn-ny')?.neighborhoods ?? [];
const linkClass = 'inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300';

export default function BrooklynElectricPizzaOvenRepairPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Section className="!py-10 lg:!py-14">
      <div className="max-w-3xl">
        <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider mb-3">Brooklyn, NY</p>
        <h1 className="text-3xl lg:text-4xl font-bold leading-tight">Commercial electric pizza oven repair in Brooklyn, NY</h1>
        <p className="text-slate-300 text-lg leading-relaxed mt-5">Deck oven down, slow to recover or baking unevenly? True Commercial Service repairs commercial electric pizza ovens for Brooklyn pizzerias, restaurants and bakeries.</p>
        <ServiceContactActions requestHref="#request-service" requestLabel="Request Oven Service" />
        <p className="text-sm text-slate-400 mt-4">Serving all of Brooklyn. Commercial equipment only. Scope and scheduling are confirmed before dispatch.</p>
      </div>
    </Section>
    <Section id="brooklyn-oven-repair" className="bg-white/[0.02] !py-10 lg:!py-12 scroll-mt-28">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Completed repair · Brooklyn, NY</p>
        <h2 className="text-2xl font-semibold">Cuppone Donatello wiring repair</h2>
        <p className="text-slate-300 leading-relaxed mt-3">TCS replaced heat-damaged wiring on a Cuppone Donatello pizza oven at a Brooklyn restaurant. The restaurant is kept anonymous.</p>
        <div className="grid grid-cols-2 gap-4 mt-6 max-w-xl">
          {jobPhotos.map((photo) => (
            <figure key={photo.src}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-navy-400">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 50vw, 280px" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-slate-400 leading-relaxed">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6">
          <Link href={FIELD_REPORT} className={linkClass}>Read the field report <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </Section>
    <Section className="!py-10 lg:!py-12">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">What is the oven doing?</h2>
        <div className="mt-6 space-y-6">
          {symptoms.map((item) => (
            <div key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-slate-300 leading-relaxed mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <div className="max-w-3xl space-y-10">
        <div>
          <h2 className="text-2xl font-semibold">What you can tell us without opening the oven</h2>
          <ul className="mt-5 space-y-2 text-slate-300 leading-relaxed list-disc pl-5">
            {report.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="text-sm text-slate-400 mt-4">Leave the panels closed. Electrical checks are the technician&apos;s job.</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">What a repair costs</h2>
          <p className="text-slate-300 leading-relaxed mt-3">Service calls are billed as a flat trip charge plus hourly labor, with parts quoted separately. Four things move the total.</p>
          <dl className="mt-5 space-y-4">
            {costDrivers.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold">{item.title}</dt>
                <dd className="text-slate-300 leading-relaxed mt-1">{item.text}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-slate-400 mt-4">You get the findings and a parts quote before parts are ordered. Call for current rates.</p>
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
    <Section id="request-service" className="bg-white/[0.02] !py-10 lg:!py-14 scroll-mt-28">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">Request oven service in Brooklyn</h2>
        <p className="text-slate-400 leading-relaxed mt-3 mb-5">Describe the problem and include the oven brand and model if you have them. TCS will call you to discuss service.</p>
        <OvenPhotoNote className="mb-6" />
        <ServiceForm equipment="oven" defaultService="cooking-repair" />
        {neighborhoods.length > 0 && <p className="text-sm text-slate-400 mt-6">Serving all of Brooklyn, including {neighborhoods.join(', ')}.</p>}
        <div className="flex flex-col gap-3 mt-6">
          <Link href="/services/electric-pizza-oven-repair" className={linkClass}>Electric pizza oven repair across NYC and nearby New Jersey <ArrowRight className="w-4 h-4" /></Link>
          <Link href="/manufacturer-service/cuppone" className={linkClass}>Cuppone pizza oven repair <ArrowRight className="w-4 h-4" /></Link>
          <Link href="/services/kitchen-ventilation/brooklyn-ny" className={linkClass}>Kitchen ventilation service in Brooklyn <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </Section>
  </>;
}
