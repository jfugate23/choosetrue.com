import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Phone } from 'lucide-react';
import { ServiceForm } from '@/components/UI';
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
  title: string;
  description: string;
}

// Cooking equipment leads, with electric pizza ovens first. Each line is the
// symptom a kitchen operator would recognize; the detail lives on the service page.
const ventilationServices: ServiceLink[] = [
  { href: '/services/exhaust-fan-repair', title: 'Exhaust Fan Repair', description: 'Will not run, weak airflow, noise, vibration, or tripping.' },
  { href: '/services/makeup-air-unit-repair', title: 'Makeup Air Unit Repair', description: 'Blowing cold, no heat, or freeze-protection faults.' },
  { href: '/services/kitchen-air-balancing', title: 'Hood Airflow & Air Balancing', description: 'Smoke escaping the hood, drafts, or doors that slam.' },
  { href: '/services/ventilation-controls', title: 'VFD, DCV & Controls', description: 'Fault codes, sensors, interlocks, and sequence problems.' },
  { href: '/services/hvac', title: 'Commercial HVAC Service', description: 'Heating, cooling, and maintenance.' },
];

const equipmentServices: ServiceLink[] = [
  { href: '/services/electric-pizza-oven-repair', title: 'Electric Pizza Oven Repair', description: 'Cuppone, PizzaMaster, and other electric deck ovens.' },
  { href: '/manufacturer-service/cuppone', title: 'Cuppone pizza oven repair', description: 'Power, heating, temperature, and controls.' },
  { href: '/manufacturer-service/lainox', title: 'Lainox combi oven repair', description: 'Error codes, heating, steam, and controls.' },
  { href: '/services/cooking-equipment', title: 'Cooking Equipment Repair', description: 'Commercial ovens, ranges, and griddles.' },
];

const approach = [
  'Ovens: incoming power, heating circuits, temperature sensing, and controls checked against the fault.',
  'Ventilation: fans, motors, belts, VFDs, sensors, and interlocks checked as one system, with airflow readings where the complaint calls for them.',
  'Written findings: measured condition, work performed, and next steps.',
];

// Job photos, captioned with where the work was done only when that is known.
const fieldPhotos: {src: string; alt: string; caption: string; href: string}[] = [
  {
    src: '/images/projects/cuppone-brooklyn-queens/cuppone-pizzaform-base-wiring.jpg',
    alt: 'Cuppone Pizzaform base opened showing contactors and wiring',
    caption: 'Cuppone Pizzaform base panel, Queens',
    href: '/services/cuppone-pizzaform-repair',
  },
  {
    src: '/images/fan-speed-tachometer-reading.jpg',
    alt: 'Laser tachometer reading 1,267 RPM on a makeup air unit fan sheave during an air balance in Jersey City',
    caption: 'Fan speed check during an air balance, Jersey City',
    href: '/services/kitchen-air-balancing',
  },
  {
    src: '/images/projects/jfk-airport/gaylord-control-cabinet.jpg',
    alt: 'Open Gaylord hood control cabinet photographed during the JFK Airport commissioning visit',
    caption: 'Gaylord control cabinet, JFK Airport',
    href: '/resources/commercial-kitchen-ventilation-startup-checklist',
  },
  {
    src: '/images/rooftop-exhaust-fan-city.jpg',
    alt: 'Weathered utility set exhaust fan on a Harlem rooftop with apartment buildings behind it',
    caption: 'Exhaust fan on a Harlem rooftop',
    href: '/services/kitchen-ventilation/manhattan-ny',
  },
];

function ServiceGroup({ label, items, note }: { label: string; items: ServiceLink[]; note?: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-slate-400 pb-3 border-b border-white/15">{label}</p>
      <ul>
        {items.map((service) => (
          <li key={service.href} className="border-b border-white/10">
            <Link href={service.href} className="group flex items-center gap-4 py-4 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white group-hover:text-amber-300 transition-colors">{service.title}</h3>
                <p className="mt-0.5 text-sm text-slate-400 leading-relaxed">{service.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-amber-300 transition-colors shrink-0" aria-hidden="true" />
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
      {/* Hero: one question, one photo, one number to call. */}
      <section className="bg-navy-300">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 lg:pt-16 pb-12 lg:pb-24">
          <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-6 lg:gap-16 lg:items-center">
            <figure className="order-first lg:order-last -mx-4 lg:mx-0">
              <div className="relative h-44 sm:h-64 lg:h-auto lg:aspect-[5/6] overflow-hidden lg:rounded-xl">
                <Image
                  src="/images/pizzamaster-three-deck-electric-oven.jpg"
                  alt="Three-deck PizzaMaster electric pizza oven under a kitchen exhaust hood"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-[43%_45%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-300 lg:hidden" aria-hidden="true" />
              </div>
              <figcaption className="px-4 lg:px-0 mt-2 lg:mt-3 text-xs lg:text-sm text-slate-400">Three-deck electric pizza oven</figcaption>
            </figure>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-balance">
                Oven down?{' '}
                <span className="block mt-2 lg:mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-slate-200">We repair electric pizza ovens, combi ovens, and kitchen ventilation.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Service for deck ovens, combi ovens, and other cooking equipment, plus exhaust fans, make-up air units, and hood controls across NYC and New Jersey. {BUSINESS_HOURS.emergency}.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <a href={market.phoneHref} data-call-placement="homepage-hero" aria-label="Call Now — True Commercial Service" className="inline-flex min-h-14 items-center justify-center gap-3 bg-amber-500 hover:bg-amber-400 text-navy-300 font-bold text-lg px-7 py-4 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Call {market.phone}</span>
                </a>
                <a href="#request-service" className="hidden sm:inline text-center text-base font-medium text-slate-200 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
                  Request service online
                </a>
              </div>

              <p className="mt-8 text-sm text-slate-400 leading-relaxed">Veteran-owned. TAB certified. Insured.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services: one plain list, cooking equipment first. */}
      <section className="border-t border-white/5 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight">What we fix.</h2>
          <p className="mt-3 text-lg text-slate-300 leading-relaxed">We repair cooking equipment and kitchen ventilation. We don&apos;t clean hoods or ducts.</p>
          <div className="mt-10 grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <ServiceGroup
              label="Cooking equipment"
              items={equipmentServices}
              note="Oven service: NYC, Hudson County, and Union County. Model, scope, scheduling, and any warranty assignment are confirmed before dispatch."
            />
            <ServiceGroup label="Kitchen ventilation and HVAC" items={ventilationServices} />
          </div>
        </div>
      </section>

      {/* How the work is done, and who does it. */}
      <section className="bg-white/[0.02] border-t border-white/5 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Measure first. Repair the cause.</h2>
              <p className="mt-3 text-lg text-slate-300 leading-relaxed">Oven and ventilation problems cross mechanical, electrical, controls, and airflow. TCS looks at the complete sequence instead of swapping parts until something changes.</p>
              <ul className="mt-6 space-y-3 text-slate-300">
                {approach.map((item) => (
                  <li key={item} className="border-l-2 border-amber-500/60 pl-4 leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Veteran-owned</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">EPA 608 Universal, OSHA 30, TAB certified. Insured, COI on request. Gaylord Authorized Service Agency.</p>
              <p className="mt-4">
                <Link href="/about" className="text-slate-200 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">About TCS</Link>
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
                <figcaption className="mt-2 text-sm text-slate-400 leading-snug"><Link href={photo.href} className="underline decoration-white/30 underline-offset-4 hover:text-white">{photo.caption}</Link></figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-slate-300">
            More NYC service work{' · '}
            <Link className="text-amber-400 hover:underline" href="/services/kitchen-ventilation/brooklyn-ny">Brooklyn commercial exhaust fan repair</Link>
            {' · '}
            <Link className="text-amber-400 hover:underline" href="/services/electric-pizza-oven-repair/brooklyn-ny">Brooklyn pizza oven repair</Link>
            {' · '}<Link className="text-amber-400 hover:underline" href="/services/turbochef-oven-repair">Chelsea Market TurboChef repair</Link>
          </p>
        </div>
      </section>

      {/* Request service: phone first for a down system, short form for everything else. */}
      <section id="request-service" className="bg-white/[0.02] border-t border-white/5 py-14 lg:py-20 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">Tell us what the equipment is doing.</h2>
              <p className="mt-3 text-lg text-slate-300 leading-relaxed">A technician reviews every request and calls you back. If the system is down, call.</p>
              <a href={market.phoneHref} data-call-placement="homepage-request" className="mt-6 inline-flex items-center gap-3 text-2xl lg:text-3xl font-bold text-amber-400 hover:text-amber-300 transition-colors">
                <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span>{market.phone}</span>
              </a>
              <p className="mt-3 text-sm text-slate-400">{BUSINESS_HOURS.short}. {BUSINESS_HOURS.emergency}.</p>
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
