import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section, ServiceForm } from '@/components/UI';
import ServiceContactActions from '@/components/ServiceContactActions';
import OvenPhotoNote from '@/components/OvenPhotoNote';
import { BUSINESS_HOURS, COMPANY } from '@/lib/data';
import { SITE_URL, withPageMetadata } from '@/lib/search-metadata';

const path = '/services/high-speed-oven-repair';
const heading = 'High-speed oven repair in NYC and New Jersey';
const description = 'High-speed and rapid cook oven repair in NYC, Hudson County and Union County. Stuck in preheat, cold food, door faults. Call (646) 942-9394.';

export const metadata: Metadata = withPageMetadata({
  title: 'High-Speed Oven Repair NYC | Rapid Cook Oven Service',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: heading,
  description,
  url: SITE_URL + path,
  serviceType: 'High-speed oven repair',
  provider: { '@type': 'LocalBusiness', '@id': 'https://choosetrue.com/#localbusiness', name: 'True Commercial Service LLC' },
  areaServed: ['New York City', 'Hudson County, New Jersey', 'Union County, New Jersey'],
};

// What a kitchen reports. Keep these general: no measured values or job
// claims without a service record behind them.
const symptoms = [
  { title: 'Stuck in preheat', text: 'The oven never reaches set temperature, or takes far longer than it used to. The usual causes are a heating element, the board or relay that drives it, a temperature sensor, or a blower that is not moving air.' },
  { title: 'Ready, but food comes out cold', text: 'Hot outside and cold in the middle points to the microwave side. Pale and slow points to the hot-air side. We test both.' },
  { title: 'Stops when the door closes', text: 'These ovens will not run unless every door switch reads correctly. A worn switch, a bent latch or a loose connector ends the cycle.' },
  { title: 'Fault code on the screen', text: 'Write down the code and what the oven was doing. It tells us which circuit to check first.' },
];

const beforeYouCall = [
  'Write down the fault code, and the model and serial number from the data plate.',
  'Check the breaker and the plug.',
  'Clean the air filter if your oven has one. A clogged filter can cause overheating faults.',
  'Do not open the cabinet. The high-voltage capacitor can hold a lethal charge after the oven is unplugged.',
];

const steps = [
  'Call with the model, the fault code and what the oven was doing. We review the equipment and confirm coverage before dispatch.',
  'On site, we run the oven’s own test screens and check the circuits with a meter.',
  'We replace the failed part and run the oven to temperature before we leave.',
];

const faqs = [
  { question: 'High-speed, rapid cook or speed oven?', answer: 'Same kind of oven. Manufacturers use different names for ovens that cook with fast-moving hot air and microwave together.' },
  { question: 'Nights and weekends?', answer: `${BUSINESS_HOURS.emergency}. Call ${COMPANY.phone}.` },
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

export default function HighSpeedOvenRepairPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Section className="!py-10 lg:!py-14">
      <div className="max-w-3xl">
        <h1 className="text-3xl lg:text-4xl font-bold leading-tight">{heading}</h1>
        <p className="text-slate-300 text-lg leading-relaxed mt-5">Rapid cook ovens that will not preheat, send out cold food or stop when the door closes. We find the failed part, replace it and run the oven to temperature before we leave.</p>
        <ServiceContactActions requestHref="#request-service" requestLabel="Request oven service" showPhoneNumber />
        <p className="text-sm text-slate-400 mt-4">{BUSINESS_HOURS.short}. {BUSINESS_HOURS.emergency}.</p>
      </div>
    </Section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">What is the oven doing?</h2>
        <div className="mt-6 space-y-7">
          {symptoms.map((item) => (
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
          <h2 className="text-2xl font-semibold">Three failed element checks at Chelsea Market</h2>
          <p className="text-slate-300 leading-relaxed mt-3">A rapid cook oven at Chelsea Market failed its element test on all three heating elements. We found a shorted door switch and a faulty heater driver board, replaced both, and the oven returned to READY at 500°F.</p>
          <div className="mt-5">
            <Link href="/services/turbochef-oven-repair" className={linkClass}>Read the full Chelsea Market job <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Ovens we work on</h2>
          <p className="text-slate-300 leading-relaxed mt-3">We repair TurboChef and Merrychef high-speed ovens and other rapid cook and speed ovens. True Commercial Service is an independent repair company. If your oven is still under the manufacturer’s warranty, call the manufacturer first. Warranty repairs go through their own service network.</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Before you call</h2>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-slate-300 leading-relaxed">
            {beforeYouCall.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">How service works</h2>
          <ol className="list-decimal pl-5 mt-3 space-y-2 text-slate-300 leading-relaxed">
            {steps.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </div>
      </div>
    </Section>
    <Section className="bg-white/[0.02] !py-10 lg:!py-12">
      <div className="max-w-3xl space-y-8">
        <div>
          <h2 className="text-2xl font-semibold">Questions</h2>
          <div className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-amber-300">{faq.question}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mt-2">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Service area</h2>
          <p className="text-slate-300 leading-relaxed mt-3">NYC: Manhattan, Brooklyn, Queens, the Bronx and Staten Island. New Jersey: Hudson County and Union County.</p>
        </div>
      </div>
    </Section>
    <Section id="request-service" className="!py-10 lg:!py-14 scroll-mt-28">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-semibold">Request high-speed oven service</h2>
        <p className="text-slate-300 leading-relaxed mt-3">Oven down? Call <a href={COMPANY.phoneHref} data-call-placement="service-request" className="text-amber-400 underline underline-offset-4 hover:text-amber-300">{COMPANY.phone}</a>.</p>
        <p className="text-slate-400 leading-relaxed mt-3 mb-5">Or describe the problem and include the oven brand and model if you have them. TCS will call you to discuss service.</p>
        <OvenPhotoNote className="mb-6" />
        <ServiceForm equipment="oven" defaultService="cooking-repair" />
        <Link href="/services/cooking-equipment" className="inline-block text-sm text-amber-400 hover:text-amber-300 mt-6">Commercial cooking equipment service</Link>
      </div>
    </Section>
  </>;
}
