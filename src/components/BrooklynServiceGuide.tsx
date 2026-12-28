import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section, SectionHeading } from '@/components/UI';

const complaints = [
  {
    title: 'Exhaust fan stopped, noisy, or weak',
    text: 'Record when the problem started, whether the fan starts from the normal kitchen control, and any displayed fault. Tell us whether the complaint affects one hood or the whole kitchen. A running fan does not by itself establish that the hood is capturing correctly.',
    href: '/services/exhaust-fan-repair',
    label: 'Exhaust fan troubleshooting and repair',
  },
  {
    title: 'Fan runs, but smoke escapes the hood',
    text: 'Describe which appliances are operating when smoke escapes and whether the problem followed an equipment move, renovation, or ventilation change. Hood capture, exhaust airflow, makeup air, and drafts need to be considered together before recommending a fan-speed change or replacement.',
    href: '/services/kitchen-air-balancing',
    label: 'Hood airflow and capture diagnosis',
  },
  {
    title: 'Makeup air or hood controls show a fault',
    text: 'Photograph the exact display message and identify which fan or unit it belongs to. Tell us which equipment starts and which stays off. Keep the original fault information for the service handoff; a generic reset or a guessed replacement part can leave the underlying problem unresolved.',
    href: '/services/ventilation-controls',
    label: 'VFD, DCV, and ventilation controls service',
  },
];

const equipmentLinks = [
  { href: '/services/electric-pizza-oven-repair/brooklyn-ny', title: 'Electric pizza oven repair in Brooklyn', text: 'For a deck oven that will not heat, recovers slowly or bakes unevenly, see Brooklyn oven service and send the oven model and symptoms.' },
  { href: '/services/cooking-equipment', title: 'Commercial oven and cooking equipment repair', text: 'For an oven that will not heat, a stopped conveyor or fan, or another cooking-equipment fault, send the appliance model and symptoms.' },
  { href: '/services/hvac', title: 'Commercial HVAC service', text: 'For dining-room heating, cooling, or supply-air complaints, describe the affected space and whether conditions change when the kitchen hood runs.' },
  { href: '/services/refrigeration', title: 'Refrigeration and walk-in repair', text: 'Repair inquiries are welcome for walk-ins, reach-ins, and prep tables. Include the equipment labels, symptoms, and service address for individual review.' },
  { href: '/services/ice-machines', title: 'Commercial ice machine repair', text: 'Repair inquiries are welcome. Include the machine model, production change, displayed alarm, and location so TCS can confirm scope and scheduling.' },
];

const faqs = [
  { question: 'Can I request commercial exhaust fan repair in Brooklyn?', answer: 'Yes. Send the business address, fan or control model if available, symptoms, and site-access details. TCS confirms the equipment, repair scope, parts requirements, and schedule before accepting the visit.' },
  { question: 'What if several restaurants share the roof?', answer: 'Ask the building manager for the fan ID on the roof plan or a previous service ticket. For example, a request for the rear cookline fan marked EF-2 gives the technician a starting point. TCS verifies which fan serves the hood before quoting a motor or belt. You can still request service without a fan ID.' },
  { question: 'What access information helps prepare a Brooklyn service visit?', answer: 'Tell TCS who can authorize access, where the fan and makeup air unit are located, whether roof access requires building approval, and when the kitchen can release equipment for testing. Include loading or parking instructions if the site has them.' },
  { question: 'Can I include an oven, cooler, or ice machine problem in the same inquiry?', answer: 'Yes. List each unit separately with its manufacturer, model, symptoms, and urgency. TCS reviews each equipment scope individually and confirms what can be included in the visit before scheduling.' },
];

export default function BrooklynServiceGuide() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Section id="brooklyn-service-guide" className="scroll-mt-28">
        <SectionHeading eyebrow="Brooklyn service preparation" title="Describe the fan problem before choosing a repair." description="Give TCS the operating complaint and equipment details so the visit can be scoped around the problem you actually have." />
        <div className="grid lg:grid-cols-3 gap-6">
          {complaints.map(item => <div key={item.href} className="glass-card rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-semibold mb-4">{item.title}</h2>
            <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
            <Link href={item.href} className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 mt-5">{item.label}<ArrowRight className="w-4 h-4 shrink-0" /></Link>
          </div>)}
        </div>
        <div className="glass-card rounded-2xl p-6 lg:p-8 mt-8">
          <h2 className="text-xl font-semibold mb-4">Prepare the equipment and building-access handoff</h2>
          <ul className="list-disc pl-5 space-y-3 text-sm text-slate-300 leading-relaxed">
            <li>Send the service address, ZIP code, site contact, and photos of accessible equipment labels and fault displays.</li>
            <li>Identify the fan, hood, makeup air unit, and controls involved. Share recent service reports or drawings if available.</li>
            <li>Confirm roof, mechanical-room, and building access with the person who controls it. Mention appointment requirements and available loading arrangements.</li>
            <li>Explain when the kitchen can release equipment for testing and whether the issue appears only during busy service.</li>
          </ul>
          <p className="text-sm text-slate-400 leading-relaxed mt-5">If the makeup air unit is not running or is blowing cold, include that in the same description. <Link href="/services/makeup-air-unit-repair" className="text-amber-400 underline underline-offset-4">See makeup air unit service details.</Link></p>
          <p className="text-sm text-slate-400 leading-relaxed mt-5">Need written findings for a landlord or repair decision? <Link href="/blog/brooklyn-kitchen-hood-performance-test-report" className="text-amber-400 underline underline-offset-4">See what to ask for in a hood performance report.</Link></p>
          <Link href="#brooklyn-service-request" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 mt-5">Send a Brooklyn service inquiry<ArrowRight className="w-4 h-4 shrink-0" /></Link>
        </div>
      </Section>
      <Section id="brooklyn-after-repair" className="bg-white/[0.02] scroll-mt-28">
        <SectionHeading title="Fan repaired, but the Brooklyn kitchen still has a problem?" description="Tell TCS what improved and what remains. A repair that restores fan operation and a test of hood capture answer different questions." />
        <div className="max-w-4xl mx-auto space-y-6 text-base text-slate-300 leading-relaxed">
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Separate a returning fault from a remaining capture complaint</h3>
            <p>If the fan stops again or the same alarm returns, identify the unit, exact message, and when it reappeared. If the fan now runs but smoke still escapes, describe the affected appliances and the conditions when it happens. Neither description alone establishes that another motor or a larger fan is the next repair.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Keep the repair and operating records together</h3>
            <ul className="list-disc pl-5 space-y-3">
              <li>Share the repair date, service report, parts replaced, and any documented control or speed changes. Identify which fan and hood the work involved.</li>
              <li>Record what staff observed afterward: cooking appliances in use, exhaust and makeup air operation, and any room HVAC or door conditions noted during normal service.</li>
              <li>Include available before-and-after airflow reports with their units, measurement locations, and operating conditions. A fan-running check is different from a measured airflow or capture check.</li>
            </ul>
          </div>
          <p>Ask which follow-up can address the remaining complaint and what the visit will document. If operating conditions differ from an earlier test, ask the technician to record that limitation. Follow the equipment instructions; do not bypass safeties, change fan speed, or turn systems off as an experiment during cooking.</p>
          <p>For a capture complaint after repair, <Link href="/services/kitchen-hood-performance-testing#project-request" className="text-amber-400 underline underline-offset-4">request hood performance testing</Link> and describe the earlier work. That form identifies performance testing automatically. TCS confirms equipment, access, testing scope, and schedule before a visit. For another fault, use the <Link href="#brooklyn-service-request" className="text-amber-400 underline underline-offset-4">Brooklyn service inquiry</Link>.</p>
        </div>
      </Section>
      <Section id="brooklyn-equipment-service" className="bg-white/[0.02] scroll-mt-28">
        <SectionHeading eyebrow="Other equipment needs" title="Have a separate kitchen equipment problem?" description="Use the relevant service details below. TCS reviews equipment, scope, access, and scheduling before confirming a visit in Brooklyn." />
        <div className="grid md:grid-cols-2 gap-6">{equipmentLinks.map(item => <Link key={item.href} href={item.href} className="glass-card rounded-2xl p-6 lg:p-8 block hover:border-amber-500/25">
          <h2 className="text-xl font-semibold mb-3">{item.title}</h2>
          <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
          <span className="inline-flex items-center gap-2 text-sm text-amber-400 font-semibold mt-5">Service details and inquiry<ArrowRight className="w-4 h-4 shrink-0" /></span>
        </Link>)}</div>
        <Link href="/services/commercial-kitchen-maintenance" className="inline-flex items-center gap-2 text-sm text-amber-400 font-semibold mt-6">Plan commercial kitchen preventive maintenance<ArrowRight className="w-4 h-4 shrink-0" /></Link>
      </Section>
      <Section>
        <SectionHeading title="Brooklyn service questions" />
        <div className="max-w-3xl mx-auto space-y-6">{faqs.map(item => <div key={item.question}>
          <h3 className="font-semibold text-amber-300 mb-2">{item.question}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{item.answer}</p>
        </div>)}</div>
      </Section>
    </>
  );
}
