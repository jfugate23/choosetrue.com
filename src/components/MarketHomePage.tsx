import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { ChevronRight, Fan, Gauge, Phone, Settings2, ShieldCheck, Wind, Wrench } from 'lucide-react';
import { ServiceForm } from '@/components/UI';
import CredentialsBlock from '@/components/CredentialsBlock';
import { BUSINESS_HOURS } from '@/lib/data';

export interface MarketHomePageMarket {
  name: string;
  phone: string;
  phoneHref: string;
  emergencyPhone: string;
  emergencyPhoneHref: string;
  heroLabel: string;
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
  };
}

interface ServiceLink {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
}

// Ventilation leads because it is the specialty. Each description opens with
// the symptom a kitchen operator would recognize.
const ventilationServices: ServiceLink[] = [
  {
    href: '/services/exhaust-fan-repair',
    icon: <Fan className="w-5 h-5" aria-hidden="true" />,
    title: 'Exhaust Fan Repair',
    description: 'Fan will not run, moves too little air, vibrates, squeals, throws belt dust, or keeps tripping.',
  },
  {
    href: '/services/makeup-air-unit-repair',
    icon: <Wind className="w-5 h-5" aria-hidden="true" />,
    title: 'Makeup Air Unit Repair',
    description: 'Makeup air blowing cold, heat not working, freeze-protection faults, or a kitchen that runs hot, cold, or drafty.',
  },
  {
    href: '/services/kitchen-air-balancing',
    icon: <Gauge className="w-5 h-5" aria-hidden="true" />,
    title: 'Hood Airflow & Air Balancing',
    description: 'Smoke or heat escaping the hood, doors that slam or are hard to open. Measured readings, adjustments, and written findings.',
  },
  {
    href: '/services/ventilation-controls',
    icon: <Settings2 className="w-5 h-5" aria-hidden="true" />,
    title: 'VFD, DCV & Controls',
    description: 'Hood controls or a VFD showing a fault. Sensors, starters, relays, contactors, interlocks, and sequence-of-operation problems.',
  },
];

const equipmentServices: ServiceLink[] = [
  {
    href: '/services/cooking-equipment',
    icon: <Wrench className="w-5 h-5" aria-hidden="true" />,
    title: 'Cooking Equipment Repair',
    description: 'Troubleshooting and repair for commercial ovens, ranges, griddles, and other cooking equipment.',
  },
  {
    href: '/services/hvac',
    icon: <Wind className="w-5 h-5" aria-hidden="true" />,
    title: 'Commercial HVAC Service',
    description: 'Commercial heating, cooling, and maintenance service, including HVAC filter changes.',
  },
  {
    href: '/manufacturer-service/lainox',
    icon: <Wrench className="w-5 h-5" aria-hidden="true" />,
    title: 'Lainox combi oven repair',
    description: 'Error codes, heating, steam, controls, and cleaning-cycle problems.',
  },
  {
    href: '/manufacturer-service/cuppone',
    icon: <Wrench className="w-5 h-5" aria-hidden="true" />,
    title: 'Cuppone pizza oven repair',
    description: 'Power, heating, temperature, controls, and rotating-deck faults.',
  },
];

const heroProof = ['Veteran-owned (USAF)', 'TAB certified', 'Gaylord factory authorized', 'Insured, COI on request'];

const approach = [
  { title: 'Airflow readings', text: 'Exhaust, supply, pressure, and capture conditions are checked against the actual complaint.' },
  { title: 'Mechanical and electrical diagnosis', text: 'Fans, motors, belts, bearings, starters, disconnects, VFDs, sensors, and interlocks are checked as one system.' },
  { title: 'Clear findings', text: 'You get the measured condition, work performed, and practical next steps, not a vague “it should be better.”' },
];

// Job photos already published elsewhere on the site, captioned with where
// the work was done when that is known.
const fieldPhotos = [
  {
    src: '/images/projects/jfk-terminal-1/gaylord-control-cabinet.jpg',
    alt: 'Open Gaylord hood control cabinet photographed during the JFK Terminal 1 commissioning visit',
    caption: 'Gaylord control cabinet, JFK Terminal 1',
  },
  {
    src: '/images/captiveaire-ec-motor-fan.jpg',
    alt: 'Direct-drive EC motor fan in a commercial ventilation unit',
    caption: 'Direct-drive EC motor fan',
  },
  {
    src: '/images/vfd-drives-kitchen-ventilation-controls.jpg',
    alt: 'Variable frequency drives for kitchen ventilation controls',
    caption: 'Variable frequency drives for hood fans',
  },
  {
    src: '/images/projects/cuppone-brooklyn-queens/cuppone-pizzaform-base-wiring.jpg',
    alt: 'Cuppone Pizzaform base opened showing contactors and wiring',
    caption: 'Cuppone Pizzaform base panel, Queens',
  },
];

function ServiceGroup({ label, items, note }: { label: string; items: ServiceLink[]; note?: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-slate-300 pb-3 border-b border-white/15">{label}</p>
      <ul>
        {items.map((service) => (
          <li key={service.href} className="border-b border-white/10">
            <Link href={service.href} className="group flex items-start gap-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 rounded-sm">
              <span className="mt-1 text-amber-400 shrink-0">{service.icon}</span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white group-hover:text-amber-300 transition-colors">{service.title}</h3>
                <p className="mt-1 text-sm text-slate-300 leading-relaxed">{service.description}</p>
              </div>
              <ChevronRight className="mt-1.5 w-5 h-5 text-slate-400 group-hover:text-amber-300 transition-colors shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      {note && <p className="mt-4 text-xs text-slate-400 leading-relaxed">{note}</p>}
    </div>
  );
}

export default function MarketHomePage({ market }: { market: MarketHomePageMarket }) {
  return (
    <>
      {/* Hero: the question an operator is asking, the number to call, and a real job photo. */}
      <section className="bg-navy-300">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 lg:pt-14 pb-12 lg:pb-20">
          <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-5 lg:gap-16 lg:items-center">
            <figure className="order-first lg:order-last -mx-4 lg:mx-0">
              <div className="relative h-44 sm:h-64 lg:h-auto lg:aspect-[5/6] overflow-hidden lg:rounded-xl">
                <Image
                  src="/images/projects/jfk-terminal-1/gaylord-eliminator-hoods.jpg"
                  alt="Gaylord Eliminator commercial kitchen hoods at JFK Airport New Terminal 1 in Queens"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[32%_45%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-300 lg:hidden" aria-hidden="true" />
              </div>
              <figcaption className="px-4 lg:px-0 mt-2 lg:mt-3 text-xs lg:text-sm text-slate-400">
                Gaylord Eliminator hood commissioning at JFK’s new Terminal 1.{' '}
                <Link href="/manufacturer-service/gaylord" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">See the project</Link>
              </figcaption>
            </figure>

            <div>
              <p className="text-sm font-medium text-slate-300">Commercial kitchen ventilation repair in NYC and New Jersey</p>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-balance">
                Kitchen exhaust fan down?{' '}
                <span className="block mt-2 lg:mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-slate-200">We fix restaurant ventilation.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Exhaust fans, make-up air units, hood control panels, belts, motors, and VFDs repaired across NYC and New Jersey. Owner-operated, with emergency after-hours response nights and weekends.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
                <a href={market.phoneHref} data-call-placement="homepage-hero" aria-label="Call Now — True Commercial Service" className="inline-flex min-h-14 items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 text-navy-300 font-bold text-lg px-7 py-4 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Call {market.phone}</span>
                </a>
                <a href="#request-service" className="inline-flex min-h-14 items-center justify-center border border-white/25 hover:border-white/50 text-slate-100 hover:text-white font-medium px-7 py-4 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
                  Request Service
                </a>
              </div>

              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-200" aria-label="Credentials">
                {heroProof.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-slate-400 leading-relaxed max-w-2xl">Commercial kitchen equipment, cooking equipment repair, and light commercial HVAC too. {BUSINESS_HOURS.label}; emergency calls answered after hours. We repair ventilation equipment. We don&apos;t clean hoods or ducts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services: one compact list, ventilation first. */}
      <section className="border-t border-white/5 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Start with the symptom.</h2>
          <p className="mt-3 text-lg text-slate-300 leading-relaxed max-w-2xl">Pick the closest match for what the equipment is doing.</p>
          <div className="mt-10 grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <ServiceGroup label="Kitchen ventilation" items={ventilationServices} />
            <ServiceGroup
              label="Cooking equipment and HVAC"
              items={equipmentServices}
              note="Oven service: NYC, Hudson County, and Union County. Model, scope, scheduling, and any warranty assignment are confirmed before dispatch."
            />
          </div>
        </div>
      </section>

      {/* How the work is done, and who does it. The hero carries a four-item proof row; the full credential list lives here. */}
      <section className="bg-white/[0.02] border-t border-white/5 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Measure first. Repair the cause.</h2>
              <p className="mt-3 text-lg text-slate-300 leading-relaxed">Kitchen ventilation problems cross mechanical, electrical, controls, and airflow. TCS looks at the complete sequence instead of swapping parts until something changes.</p>
              <dl className="mt-8 space-y-6">
                {approach.map((item) => (
                  <div key={item.title} className="border-l-2 border-amber-500/60 pl-5">
                    <dt className="font-semibold text-white">{item.title}</dt>
                    <dd className="mt-1 text-sm text-slate-300 leading-relaxed">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <CredentialsBlock />
              <p className="mt-4 text-sm text-slate-300">
                <Link href="/manufacturer-service/gaylord" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">Gaylord factory-authorized service</Link>
                {' '}for hoods, controls, and pollution-control units.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Field photos with plain captions. */}
      <section className="border-t border-white/5 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Work in the field.</h2>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-6 lg:gap-x-5">
            {fieldPhotos.map((photo) => (
              <figure key={photo.src}>
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-navy-50">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-sm text-slate-300 leading-snug">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Request service: phone first for a down system, short form for everything else. */}
      <section id="request-service" className="bg-white/[0.02] border-t border-white/5 py-14 lg:py-20 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Tell us what the equipment is doing.</h2>
              <p className="mt-3 text-lg text-slate-300 leading-relaxed">Send the equipment brand, symptoms, ZIP code, and any fault code. You will hear directly from the technician doing the work.</p>
              <p className="mt-6 text-sm text-slate-300">For a down exhaust fan or active smoke-capture problem, call directly.</p>
              <a href={market.phoneHref} data-call-placement="homepage-request" className="mt-2 inline-flex items-center gap-3 text-2xl lg:text-3xl font-bold text-amber-400 hover:text-amber-300 transition-colors">
                <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span>{market.phone}</span>
              </a>
              <p className="mt-4 text-sm text-slate-400">{BUSINESS_HOURS.short}. {BUSINESS_HOURS.emergency}.</p>
            </div>
            <div className="glass-card rounded-2xl p-5 lg:p-8">
              <ServiceForm equipment="general" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
