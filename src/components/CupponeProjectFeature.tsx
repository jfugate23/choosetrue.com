import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/UI';

const DIR = '/images/projects/cuppone-brooklyn-queens';

// Owner-confirmed job details (Dec 2026). Keep both restaurants anonymous.
// Do not add symptoms, error codes, part numbers, or readings without records.
const jobs = [
  {
    id: 'cuppone-pizzaform-queens',
    label: 'Completed repair · Queens, NY',
    title: 'Cuppone Pizzaform control board replacement',
    link: { href: '/services/cuppone-pizzaform-repair', label: 'Cuppone Pizzaform press repair' },
    text: 'TCS replaced the control board on a Cuppone Pizzaform pizza press at a Queens pizzeria and returned the press to service.',
    photos: [
      { src: `${DIR}/cuppone-pizzaform-pizza-press-queens.jpg`, alt: 'Cuppone Pizzaform pizza press with control panel at a Queens pizzeria', caption: 'The Pizzaform press on site in Queens.' },
      { src: `${DIR}/cuppone-pizzaform-control-board.jpg`, alt: 'Cuppone Pizzaform control board removed during replacement', caption: 'Control board removed from the press.' },
      { src: `${DIR}/cuppone-pizzaform-base-wiring.jpg`, alt: 'Cuppone Pizzaform base opened showing contactors and wiring', caption: 'Base panel open: contactors and wiring.' },
    ],
  },
  {
    id: 'cuppone-donatello-brooklyn',
    label: 'Completed repair · Brooklyn, NY',
    title: 'Cuppone Donatello oven wire replacement',
    text: 'TCS replaced heat-damaged wiring on a Cuppone Donatello pizza oven at a Brooklyn restaurant.',
    link: { href: '/services/electric-pizza-oven-repair/brooklyn-ny', label: 'Electric pizza oven repair in Brooklyn' },
    photos: [
      { src: `${DIR}/cuppone-donatello-pizza-oven-brooklyn.jpg`, alt: 'Cuppone Donatello pizza oven badge at a Brooklyn restaurant', caption: 'Cuppone Donatello oven in Brooklyn.' },
      { src: `${DIR}/cuppone-donatello-heat-damaged-wire.jpg`, alt: 'Heat-damaged wire insulation found inside a Cuppone Donatello pizza oven', caption: 'Heat-damaged wire found during service.' },
    ],
  },
];

export default function CupponeProjectFeature({ showBlogLink = true }: { showBlogLink?: boolean }) {
  return (
    <Section id="cuppone-repairs" className="bg-white/[0.02] scroll-mt-28">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-3">Recent Cuppone work</p>
        <h2 className="text-2xl lg:text-3xl font-bold leading-tight">Cuppone repairs in Queens and Brooklyn</h2>
        {jobs.map(job => (
          <div key={job.id} id={job.id} className="mt-10 scroll-mt-28">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{job.label}</p>
            <h3 className="text-xl font-semibold">{job.title}</h3>
            <p className="mt-3 text-slate-300 leading-relaxed max-w-3xl">{job.text}</p>
            {'link' in job && job.link && <Link href={job.link.href} className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-amber-400 hover:text-amber-300">{job.link.label} <ArrowRight className="w-4 h-4" /></Link>}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
              {job.photos.map(photo => (
                <figure key={photo.src}>
                  <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full photo: ${photo.alt}`} className="relative block aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-navy-400">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 320px" className="object-contain" />
                  </a>
                  <figcaption className="mt-3 text-xs text-slate-400 leading-relaxed">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
        {showBlogLink && <Link href="/blog/cuppone-pizzaform-and-donatello-repairs-queens-brooklyn" className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-amber-400 hover:text-amber-300">Read the job notes <ArrowRight className="w-4 h-4" /></Link>}
      </div>
    </Section>
  );
}
