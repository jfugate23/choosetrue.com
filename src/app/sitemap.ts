import { MetadataRoute } from 'next';
import { LOCATIONS, VERTICALS, VENTILATION_CITIES } from '@/lib/data';
import { getIndexablePosts } from '@/lib/blog-data';
import { MANUFACTURERS } from '@/lib/manufacturer-data';
import { GROWTH_SERVICES } from '@/lib/growth-services';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://choosetrue.com';
  const updated = new Date('2026-08-30');
  const serviceEvidenceUpdated = new Date('2026-10-20');
  const jfkProjectUpdated = new Date('2026-10-24');
  const hoodReportUpdated = new Date('2026-11-16');
  const growthUpdated = new Date('2026-10-24');
  
  const staticPages = [
    { url: `${base}/services/cuppone-pizzaform-repair`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/services/turbochef-oven-repair`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/services/high-speed-oven-repair`, lastModified: new Date('2026-12-30'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: base, lastModified: new Date('2026-12-28'), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${base}/services`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${base}/services/electric-pizza-oven-repair`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${base}/services/electric-pizza-oven-repair/brooklyn-ny`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${base}/services/kitchen-ventilation`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${base}/services/kitchen-air-balancing`, lastModified: serviceEvidenceUpdated, changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${base}/services/exhaust-fan-repair`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${base}/services/makeup-air-unit-repair`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${base}/services/ventilation-controls`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${base}/services/pollution-control`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/services/kitchen-ventilation-startup-commissioning`, lastModified: jfkProjectUpdated, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${base}/services/kitchen-hood-performance-testing`, lastModified: hoodReportUpdated, changeFrequency: 'monthly' as const, priority: 0.9 },
    { url: `${base}/manufacturer-service`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/manufacturer-service/cuppone`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/manufacturer-service/lainox`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/manufacturer-service/pizzamaster`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.85 },
    { url: `${base}/resources/commercial-kitchen-ventilation-startup-checklist`, lastModified: new Date('2026-12-28'), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${base}/locations`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${base}/who-we-serve`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.6 },
    { url: `${base}/about`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${base}/contact`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${base}/schedule-service`, lastModified: growthUpdated, changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${base}/tools/energy-calculator`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.65 },
    { url: `${base}/resources`, lastModified: updated, changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${base}/blog`, lastModified: new Date('2026-12-28'), changeFrequency: 'weekly' as const, priority: 0.7 },
  ];

  const ventilationCitySlugs = new Set(VENTILATION_CITIES.map((city) => city.slug));

  const manufacturerPages = MANUFACTURERS.map((manufacturer) => ({
    url: `${base}/manufacturer-service/${manufacturer.slug}`,
    lastModified: manufacturer.slug === 'gaylord' ? jfkProjectUpdated : updated,
    changeFrequency: 'monthly' as const,
    priority: manufacturer.slug === 'gaylord' ? 0.95 : 0.85,
  }));
  const locationPages = LOCATIONS.filter((location) => !ventilationCitySlugs.has(location.slug) && location.slug !== 'union-county-nj').map((l) => ({
    url: `${base}/locations/${l.slug}`,
    lastModified: updated,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const verticalPages = VERTICALS.map((v) => ({
    url: `${base}/who-we-serve/${v.slug}`,
    lastModified: updated,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogPages = getIndexablePosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updated || p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const ventilationCityUpdates: Record<string, Date> = {
    'manhattan-ny': new Date('2026-12-21'),
    'brooklyn-ny': new Date('2026-12-28'),
    'queens-ny': new Date('2026-12-28'),
  };

  const ventilationCityPages = VENTILATION_CITIES.map((c) => ({
    url: `${base}/services/kitchen-ventilation/${c.slug}`,
    lastModified: ventilationCityUpdates[c.slug] ?? updated,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const growthPages = Object.values(GROWTH_SERVICES).map(service => ({
    url: `${base}/services/${service.slug}`,
    lastModified: ['cooking-equipment', 'commercial-kitchen-maintenance'].includes(service.slug) ? new Date('2026-12-28') : service.slug === 'hvac' ? new Date('2026-12-21') : growthUpdated,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [...staticPages, ...growthPages, ...manufacturerPages, ...locationPages, ...verticalPages, ...blogPages, ...ventilationCityPages];
}
