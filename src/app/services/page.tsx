import { withPageMetadata } from '@/lib/search-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Wrench, ClipboardCheck, Fan, FileCheck2, Gauge, Settings2, Wind } from 'lucide-react';
import { PageHero, Reveal, Section, SectionHeading } from '@/components/UI';

export const metadata: Metadata = withPageMetadata({
  title: 'Equipment, Ventilation & HVAC',
  description: 'Commercial cooking equipment repair, kitchen ventilation, and HVAC service in NYC and New Jersey. Request TCS troubleshooting, repair, or maintenance.',
  alternates: { canonical: '/services' },
});

const services = [
  { href: '/services/electric-pizza-oven-repair', title: 'Electric Pizza Oven Repair', description: 'Deck and rotating-deck ovens that will not heat, recover slowly, bake unevenly, or trip a breaker. Cuppone, PizzaMaster, and other electric pizza ovens.', icon: <Wrench className="w-7 h-7" /> },
  { href: '/services/commercial-kitchen-maintenance', title: 'Kitchen Preventive Maintenance', description: 'Planned oven, cooking equipment, ventilation, and related maintenance for commercial kitchens in Manhattan, Brooklyn, Queens, and New Jersey.', icon: <ClipboardCheck className="w-7 h-7" /> },
  { href: '/services/cooking-equipment', title: 'Cooking Equipment Repair', description: 'Commercial ovens, ranges, fryers, griddles, and other cooking equipment. Send the model and symptoms to request service.', icon: <Wrench className="w-7 h-7" /> },
  { href: '/services/hvac', title: 'Commercial HVAC Service', description: 'Heating, cooling, and maintenance for commercial facilities, including HVAC filter changes.', icon: <Wind className="w-7 h-7" /> },
  { href: '/services/kitchen-air-balancing', title: 'Hood Airflow & Air Balancing', description: 'Measured exhaust and supply readings, capture testing, pressure diagnosis, adjustments, and written findings.', icon: <Gauge className="w-7 h-7" /> },
  { href: '/services/exhaust-fan-repair', title: 'Exhaust Fan Repair', description: 'Motors, belts, sheaves, bearings, fan wheels, starters, disconnects, VFDs, controls, and airflow verification.', icon: <Fan className="w-7 h-7" /> },
  { href: '/services/makeup-air-unit-repair', title: 'Makeup Air Unit Repair', description: 'Makeup air blowing cold or heat not working, plus fan, motor, belt, filter, damper, airflow, and interlock faults.', icon: <Wind className="w-7 h-7" /> },
  { href: '/services/ventilation-controls', title: 'VFD, DCV & Ventilation Controls', description: 'Drive faults, sensors, control boards, relays, starters, interlocks, and sequence-of-operation troubleshooting.', icon: <Settings2 className="w-7 h-7" /> },
  { href: '/services/kitchen-ventilation-startup-commissioning', title: 'Startup & Commissioning', description: 'Equipment checkout, fan and control sequencing, airflow verification, punch-list findings, and project closeout.', icon: <ClipboardCheck className="w-7 h-7" /> },
  { href: '/services/kitchen-hood-performance-testing', title: 'Hood Performance Testing', description: 'Exhaust and supply readings, capture observations, pressure diagnosis, field adjustments, and written findings.', icon: <FileCheck2 className="w-7 h-7" /> },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="Commercial kitchen equipment, ventilation & HVAC service." description="Troubleshooting, repair, and maintenance for commercial kitchens and facilities, with specialized expertise in electric pizza ovens and kitchen ventilation." />
      <Section>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Reveal key={service.href} delay={index * 70}>
              <Link href={service.href} className="group block glass-card rounded-2xl p-8 h-full hover:border-amber-500/25 transition-colors">
                <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 mb-5">{service.icon}</div>
                <h2 className="text-xl font-semibold mb-3 group-hover:text-amber-400 transition-colors">{service.title}</h2>
                <p className="text-sm text-slate-400 leading-relaxed">{service.description}</p>
                <span className="inline-flex items-center gap-1 text-sm text-amber-400 mt-5">View service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-white/[0.02]">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeading eyebrow="Also Relevant" title="Pollution control and full-system diagnosis." description="ESP and ecology-unit operating problems often involve power supplies, controls, interlocks, fan operation, pressure, and airflow." center={false} />
            <Link href="/services/pollution-control" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">Pollution-control service details <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-4">Commercial oven repair</h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">Restaurant owners can request Lainox combi oven, Cuppone pizza oven and PizzaMaster electric oven service directly. Send the model, serial number, symptoms, and ZIP code so TCS can confirm the scope before dispatch.</p>
            <div className="flex flex-col gap-3 mb-6">
              <Link href="/manufacturer-service/lainox" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">Lainox combi oven repair <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/manufacturer-service/cuppone" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">Cuppone pizza oven repair <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/services/cuppone-pizzaform-repair" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">Cuppone Pizzaform press repair <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/services/turbochef-oven-repair" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">TurboChef rapid cook oven repair <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/services/high-speed-oven-repair" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">High-speed oven repair <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/manufacturer-service/pizzamaster" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">PizzaMaster oven repair <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <Link href="/services/cooking-equipment" className="inline-flex items-center gap-2 text-amber-400 font-semibold hover:text-amber-300">Cooking equipment service <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Additional services" title="Commercial refrigeration and ice machine repair" description="Send the manufacturer, model, symptoms, and location. TCS reviews each repair request individually and confirms scope and scheduling before a visit." />
        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/services/refrigeration" className="glass-card rounded-2xl p-6 block hover:border-amber-500/25">
            <h3 className="text-xl font-semibold mb-3">Commercial refrigeration and walk-in repair</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Equipment identification, temperature complaints, operating history, and a clear contractor handoff.</p>
            <span className="text-sm text-amber-400 inline-flex items-center gap-2 mt-4">View service and request repair <ArrowRight className="w-4 h-4" /></span>
          </Link>
          <Link href="/services/ice-machines" className="glass-card rounded-2xl p-6 block hover:border-amber-500/25">
            <h3 className="text-xl font-semibold mb-3">Commercial ice machine repair</h3>
            <p className="text-sm text-slate-400 leading-relaxed">Production problems, fault codes, model details, and maintenance or repair inquiries.</p>
            <span className="text-sm text-amber-400 inline-flex items-center gap-2 mt-4">View service and request repair <ArrowRight className="w-4 h-4" /></span>
          </Link>
        </div>
        <Link href="/blog" className="inline-flex items-center gap-2 text-amber-400 font-semibold mt-6">Equipment and ventilation guides <ArrowRight className="w-4 h-4" /></Link>
      </Section>
    </>
  );
}

