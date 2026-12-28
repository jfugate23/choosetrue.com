import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Section, ServiceForm } from '@/components/UI';
import ServiceContactActions from '@/components/ServiceContactActions';
import OvenPhotoNote from '@/components/OvenPhotoNote';
import { MARKET_NJ } from '@/lib/data';
import { SITE_URL, withPageMetadata } from '@/lib/search-metadata';

const path = '/services/turbochef-oven-repair';
const heading = 'TurboChef rapid cook oven repair in NYC';
const description = 'TurboChef CiBO+ stuck in preheat or showing a fault? See the door switch and heater driver board repair at Chelsea Market in Manhattan and request service.';

export const metadata: Metadata = withPageMetadata({
  title: 'TurboChef Oven Repair NYC | CiBO+ Service in Manhattan',
  description,
  alternates: { canonical: path },
  robots: { index: true, follow: true },
});

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: heading,
  description,
  url: SITE_URL + path,
  provider: { '@id': MARKET_NJ.schemaId },
  areaServed: 'New York City',
};

// Keep the job anonymous. The original service record and photos are in
// src/lib/field-notes.ts under cooking-equipment.
const photos = [
  { file: 'element-test-failing', alt: 'TurboChef CiBO+ test screen showing three failed element checks', caption: 'The element test before repair.' },
  { file: 'driver-boards-close-up', alt: 'Heater driver boards on the CiBO+ control board', caption: 'The driver boards in this oven.' },
  { file: 'ready-screen', alt: 'CiBO+ display reading READY at 500 degrees', caption: 'The oven back at temperature after service.' },
];

const observations = [
  ['Stuck in preheat', 'What temperature did the display reach, and how long had the oven been warming up? Include any message that appeared before the oven stopped.'],
  ['Ready, but food comes out cold', 'Tell us whether this happened with one menu item or several. Include the program name and whether the cycle finished normally.'],
  ['Stops when the door closes', 'Describe the last message you saw and whether the cycle ever started. Leave the oven out of use if the door or latch is damaged.'],
];

export default function TurboChefRepair() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />
    <Section className="!py-10 lg:!py-16">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-slate-300 mb-6">
        <Link href="/" className="hover:underline">Home</Link> /
        <Link href="/services/cooking-equipment" className="hover:underline">Cooking equipment repair</Link> /
        <span aria-current="page">TurboChef</span>
      </nav>
      <div className="grid lg:grid-cols-[1.35fr_1fr] gap-8 items-center">
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-balance">{heading}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">If your TurboChef won’t reach READY or stops during a cook cycle, call True Commercial Service with the model and the message on the display. We review the equipment and confirm coverage before dispatch.</p>
          <ServiceContactActions requestHref="#request-service" requestLabel="Request oven service" showPhoneNumber />
          <p className="mt-4 text-sm text-slate-400">Commercial kitchens only. For a warranty request, confirm the service assignment with your dealer or manufacturer first.</p>
        </div>
        <figure>
          <div className="relative h-64 lg:h-80 bg-white/[0.03] rounded-xl overflow-hidden">
            <Image src="/images/jobs/turbochef-cibo-plus-oven-chelsea.jpg" alt="TurboChef CiBO+ rapid cook oven at Chelsea Market in Manhattan" fill priority sizes="(min-width: 1024px) 440px, 95vw" className="object-contain" />
          </div>
          <figcaption className="mt-3 text-sm text-slate-400">The CiBO+ we serviced at Chelsea Market, Manhattan.</figcaption>
        </figure>
      </div>
    </Section>
    <Section className="!py-10 bg-white/[0.02]">
      <h2 className="text-3xl font-bold">Three failed element checks on a Chelsea Market CiBO+</h2>
      <p className="mt-4 max-w-3xl text-slate-300 leading-relaxed">The test screen showed a failure for all three heating elements. Did the oven need three new elements? On this visit, our technician found a shorted door switch and a faulty heater driver board. Replacing the switch and board brought the oven back to READY at 500°F.</p>
      <div className="grid sm:grid-cols-3 gap-6 mt-6">
        {photos.map(photo => <figure key={photo.file}>
          <div className="relative aspect-[4/3] bg-white/[0.03] rounded-xl overflow-hidden">
            <Image src={`/images/jobs/turbochef-cibo-plus-${photo.file}.jpg`} alt={photo.alt} fill sizes="(min-width: 640px) 30vw, 95vw" className="object-contain" />
          </div>
          <figcaption className="mt-3 text-sm text-slate-400">{photo.caption}</figcaption>
        </figure>)}
      </div>
    </Section>
    <Section id="request-service" className="!py-12 scroll-mt-28">
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold">What happened on the last cycle?</h2>
          <p className="mt-4 text-slate-300">Use what the kitchen crew already observed. Leave covers in place and skip any additional tests.</p>
          {observations.map(([title, detail]) => <div key={title} className="mt-5">
            <h3 className="font-semibold text-amber-300">{title}</h3>
            <p className="mt-1 text-slate-300 leading-relaxed">{detail}</p>
          </div>)}
          <p className="mt-5 text-sm text-slate-400">For food halls, include the stall name, building entrance and any vendor check-in hours.</p>
        </div>
        <div className="glass-card rounded-2xl p-5 lg:p-8">
          <OvenPhotoNote className="mb-6" />
          <ServiceForm equipment="oven" defaultService="cooking-repair" defaultManufacturer="TurboChef" />
        </div>
      </div>
    </Section>
  </>;
}
