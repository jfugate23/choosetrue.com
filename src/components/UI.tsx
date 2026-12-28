'use client';

import { useEffect, useRef, useState, FormEvent, ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { track } from '@vercel/analytics';
import { COMPANY } from '@/lib/data';
import { getDiscoverySource } from '@/lib/discovery-source';
import { getAttribution, sourceLabel } from '@/lib/attribution';
import ServiceContactActions from '@/components/ServiceContactActions';

// Scroll reveal wrapper
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

// Section wrapper
export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-20 lg:py-28 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {children}
      </div>
    </section>
  );
}

// Section heading
export function SectionHeading({ eyebrow, title, description, center = true }: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-12 lg:mb-16 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider mb-3">{eyebrow}</p>
      )}
      <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-balance leading-tight">{title}</h2>
      {description && (
        <p className={`mt-4 text-lg text-slate-400 leading-relaxed ${center ? 'max-w-2xl mx-auto' : 'max-w-3xl'}`}>{description}</p>
      )}
    </Reveal>
  );
}

// Primary CTA button
export function CTAButton({ href = '/schedule-service', children = 'Schedule Service', large = false, className = '' }: {
  href?: string;
  children?: ReactNode;
  large?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-navy-300 font-bold rounded-lg cta-glow transition-all group ${large ? 'text-base px-8 py-4' : 'text-sm px-6 py-3'} ${className}`}
    >
      {children}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
}

// Secondary (outline) button
export function OutlineButton({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-medium text-sm px-6 py-3 rounded-lg transition-all hover:bg-white/5 group ${className}`}
    >
      {children}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </Link>
  );
}

// Phone CTA
export function PhoneCTA({ className = '' }: { className?: string }) {
  return (
    <a
      href={COMPANY.phoneHref}
      className={`inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors ${className}`}
    >
      <Phone className="w-4 h-4 text-amber-400" />
      <span className="font-medium">{COMPANY.phone}</span>
    </a>
  );
}

// Page hero
export function PageHero({ eyebrow, title, description, showCTA = true, callFirst = false }: {
  eyebrow?: string;
  title: string;
  description: string;
  showCTA?: boolean;
  callFirst?: boolean;
}) {
  return (
    <div className="relative pt-10 lg:pt-14 pb-16 lg:pb-20">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 grid-bg" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-6">
        {eyebrow && (
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider mb-4 animate-fade-in">{eyebrow}</p>
        )}
        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold max-w-4xl text-balance leading-tight animate-fade-up">{title}</h1>
        {showCTA && callFirst && <ServiceContactActions />}
        <p className="mt-6 text-lg lg:text-xl text-slate-400 max-w-2xl leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>{description}</p>
        {showCTA && !callFirst && (
          <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <CTAButton large />
            <PhoneCTA />
          </div>
        )}
      </div>
    </div>
  );
}

// Service request form
// Five required fields: who, where, and what is happening. The page supplies
// the service category and manufacturer as hidden context so a visitor is not
// asked to classify their own problem.
const URGENCY_OPTIONS = [
  { value: 'down', label: 'Down now' },
  { value: 'operating', label: 'Still running' },
  { value: 'planning', label: 'Planning' },
] as const;

export function ServiceForm({ compact = false, defaultService = '', equipment = 'ventilation', defaultManufacturer = '' }: { compact?: boolean; defaultService?: string; equipment?: 'ventilation' | 'oven' | 'general'; defaultManufacturer?: string }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  // 16px text keeps iOS from zooming the page when a field takes focus.
  const fieldClass = 'mt-1.5 w-full min-h-12 bg-white/5 border border-white/15 rounded-lg px-4 py-3 text-base text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/30 transition-colors';
  const labelClass = 'block text-sm font-medium text-slate-200';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus('submitting');
    setMessage('');

    try {
      const discoverySource = getDiscoverySource();
      const attribution = getAttribution();
      const leadSource = sourceLabel(attribution);
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: window.location.pathname,
          name: data.get('name'),
          business: data.get('business'),
          phone: data.get('phone'),
          website: data.get('website'),
          meta: {
            zip: data.get('zip'),
            serviceType: data.get('serviceType') || '',
            urgency: data.get('urgency') || '',
            manufacturer: data.get('manufacturer') || '',
            details: data.get('details'),
            discoverySource,
            attribution,
          },
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Request could not be sent.');

      track('Lead Submitted', {
        page: window.location.pathname,
        service: String(data.get('serviceType') || 'not-selected'),
        urgency: String(data.get('urgency') || 'not-selected'),
        discovery_source: discoverySource,
        lead_source: leadSource,
      });
      const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-18373298705';
      const leadLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;
      const analyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
      const gtag = (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag;
      if (gtag && analyticsId) {
        gtag('event', 'generate_lead', {
          send_to: analyticsId,
          service: String(data.get('serviceType') || 'not-selected'),
          page_path: window.location.pathname,
          discovery_source: discoverySource,
          lead_source: leadSource,
        });
      }
      if (gtag && adsId && leadLabel) {
        gtag('event', 'conversion', { send_to: `${adsId}/${leadLabel}` });
      }

      form.reset();
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'The form could not be sent. Please call (646) 942-9394.');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-6">
        <p className="flex items-center gap-2 text-lg font-semibold text-emerald-200">
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          Request sent
        </p>
        <p className="mt-2 text-sm text-slate-200 leading-relaxed">TCS has your request and will call the number you gave. If the equipment is down right now, calling is faster.</p>
        {equipment === 'oven' && <p className="mt-2 text-sm text-slate-200 leading-relaxed">Have a photo of the data plate? Email it to <a href={`mailto:${COMPANY.email}`} className="underline font-semibold">{COMPANY.email}</a> with your business name and ZIP code.</p>}
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <a href={COMPANY.phoneHref} data-call-placement="form-success" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 font-bold text-navy-300 hover:bg-amber-400 transition-colors">
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{COMPANY.phone}</span>
          </a>
          <button type="button" onClick={() => setStatus('idle')} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-5 py-3 text-sm font-medium text-slate-200 hover:border-white/40 transition-colors">Send another request</button>
        </div>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} onInput={() => { if (status === 'error') setStatus('idle'); }}>
      <div className="absolute -left-[10000px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="serviceType" defaultValue={defaultService} />
      <input type="hidden" name="manufacturer" defaultValue={defaultManufacturer} />

      <div className={`grid ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'} gap-4`}>
        <label className={labelClass}>Your name<input name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" className={fieldClass} /></label>
        <label className={labelClass}>Business name<input name="business" type="text" required minLength={2} maxLength={150} autoComplete="organization" className={fieldClass} /></label>
      </div>
      <div className="grid grid-cols-5 gap-3 sm:gap-4">
        <label className={`${labelClass} col-span-3`}>Phone<input name="phone" type="tel" required minLength={10} maxLength={25} autoComplete="tel" className={fieldClass} /></label>
        <label className={`${labelClass} col-span-2`}>Service ZIP<input name="zip" type="text" required inputMode="numeric" minLength={5} maxLength={10} pattern="[0-9]{5}(?:-[0-9]{4})?" title="Enter a valid 5-digit ZIP code." autoComplete="postal-code" className={fieldClass} /></label>
      </div>

      <fieldset>
        <legend className={labelClass}>How urgent is it? <span className="font-normal text-slate-400">Optional</span></legend>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {URGENCY_OPTIONS.map((option) => (
            <label key={option.value} className="flex-auto cursor-pointer">
              <input type="radio" name="urgency" value={option.value} className="peer sr-only" />
              <span className="flex min-h-12 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-2 text-center text-sm font-medium whitespace-nowrap text-slate-200 transition-colors peer-checked:border-amber-400 peer-checked:bg-amber-500 peer-checked:text-navy-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber-400">{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={labelClass}>{equipment === 'oven' ? 'What is the oven doing?' : 'What is the system doing?'}
        <textarea name="details" required minLength={10} maxLength={2000} placeholder={equipment === 'oven' ? 'Model, fault code, symptoms, and when it started' : 'Brand, symptoms, any fault code, and when it started'} rows={compact ? 3 : 4} className={`${fieldClass} resize-none`} />
      </label>

      {status === 'error' && message && (
        <p role="alert" className="text-sm rounded-lg px-4 py-3 bg-red-500/10 text-red-200 border border-red-500/25">
          {message} <a href="tel:+16469429394" className="underline font-semibold">Call TCS now.</a>
        </p>
      )}
      <button type="submit" disabled={status === 'submitting'} className="w-full min-h-12 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-wait text-navy-300 font-bold py-3.5 rounded-lg transition-colors text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400">
        {status === 'submitting' ? 'Sending…' : equipment === 'oven' ? 'Request Oven Service' : 'Request Service'}
      </button>
      <p className="text-xs text-slate-400 leading-relaxed">
        {equipment === 'oven' ? 'Commercial cooking equipment only, not residential appliances.' : 'Commercial kitchens and facilities only. TCS does not provide hood or duct cleaning, fire-suppression service, or residential appliance repair.'}
      </p>
    </form>
  );
}
