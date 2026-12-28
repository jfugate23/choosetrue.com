import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Section, ServiceForm } from '@/components/UI';
import ServiceContactActions from '@/components/ServiceContactActions';
import { COMPANY, MARKET_NJ } from '@/lib/data';
import { SITE_URL, withPageMetadata } from '@/lib/search-metadata';

const path = '/services/cuppone-pizzaform-repair';
const title = 'Cuppone Pizzaform pizza press repair in NYC and NJ';
const description = 'Commercial dough press service for Cuppone Pizzaform heating, control and cycle problems in NYC and nearby NJ. See a Queens repair and request service.';

export const metadata: Metadata = withPageMetadata({
  title: 'Cuppone Pizzaform Pizza Press Repair | NYC & NJ',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
});

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: title,
  description,
  url: SITE_URL + path,
  provider: { '@id': MARKET_NJ.schemaId },
  areaServed: ['New York City', 'Hudson County, NJ', 'Union County, NJ'],
};

const issues = [
  ['One plate stays cold', 'Which plate is affected, upper or lower? If the display showed a temperature, include the reading and the setting for that plate.'],
  ['The press stops mid-cycle', 'Tell us where the last cycle stopped. Did the plates move together, pause or fail to open again? Include any message on the panel.'],
  ['The dough comes out uneven', 'Describe the difference between the center and the edge. Let us know if the same dough batch worked on another press or if the problem followed a recipe change.'],
];

export default function PizzaformRepair() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
    <Section className="!py-12 lg:!py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-300 flex flex-wrap gap-2 mb-6">
        <Link href="/" className="hover:underline">Home</Link> /
        <Link href="/services/cooking-equipment" className="hover:underline">Cooking equipment repair</Link> /
        <span aria-current="page">Cuppone Pizzaform</span>
      </nav>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">{title}</h1>
          <p className="mt-5 text-lg text-slate-300 leading-relaxed">If your Pizzaform stops pressing dough, loses heat on one plate or shows a control fault, call True Commercial Service. We service commercial pizza presses in the five boroughs, Hudson County and Union County.</p>
          <ServiceContactActions requestHref="#request-service" requestLabel="Request press service" showPhoneNumber />
          <p className="mt-5 text-sm text-slate-400">For a Donatello, Michelangelo or Alpha, see <Link className="text-amber-400 underline" href="/manufacturer-service/cuppone">Cuppone pizza oven repair</Link>.</p>
        </div>
        <figure>
          <div className="relative h-64 lg:h-80 overflow-hidden rounded-xl bg-white/[0.03]">
            <Image src="/images/projects/cuppone-brooklyn-queens/cuppone-pizzaform-pizza-press-queens.jpg" alt="Cuppone Pizzaform press and control panel at a Queens pizzeria" fill priority sizes="(min-width: 1024px) 440px, 95vw" className="object-contain" />
          </div>
          <figcaption className="mt-3 text-sm text-slate-400">The Pizzaform we serviced at a Queens pizzeria.</figcaption>
        </figure>
      </div>
    </Section>
    <Section className="!py-10 bg-white/[0.02]">
      <h2 className="text-3xl font-bold">What happened on the last batch?</h2>
      <p className="mt-3 text-slate-300">Share what you already observed. Leave a malfunctioning press out of use and keep clear of the plates.</p>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {issues.map(([heading, detail]) => <div key={heading} className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold">{heading}</h3>
          <p className="text-slate-300 leading-relaxed mt-3">{detail}</p>
        </div>)}
      </div>
    </Section>
    <Section id="request-service" className="!py-12 scroll-mt-28">
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold">Request a Pizzaform repair</h2>
          <p className="mt-4 text-slate-300 leading-relaxed">Include your service ZIP code, model and serial number if available. If you have a photo of the data plate or display, email it to <a href={`mailto:${COMPANY.email}`} className="text-amber-400 underline break-words">{COMPANY.email}</a> with your business name and ZIP. You can send the request before you have photos.</p>
          <h3 className="text-xl font-semibold mt-8">A control board replacement in Queens</h3>
          <p className="mt-3 text-slate-300 leading-relaxed">At this Queens pizzeria, TCS replaced the Pizzaform control board and returned the press to service. A heating complaint alone doesn’t tell us which part to order. That’s why we ask what each plate and the control panel were doing.</p>
          <Link className="inline-block mt-4 text-amber-400 underline" href="/manufacturer-service/cuppone#cuppone-repairs">See the press, control board and wiring photos</Link>
        </div>
        <div className="glass-card rounded-2xl p-5 lg:p-8">
          <ServiceForm equipment="general" defaultService="cooking-repair" defaultManufacturer="Cuppone" />
        </div>
      </div>
    </Section>
  </>;
}
