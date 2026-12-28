import { withPageMetadata } from '@/lib/search-metadata';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getAllPosts, isIndexablePost } from '@/lib/blog-data';
import { GROWTH_SERVICES, type GrowthService } from '@/lib/growth-services';

const seoTitles: Record<string, string> = {
  'commercial-pizza-oven-repair-service-record': 'Pizza Oven Repair Service Records',
  'manhattan-commercial-hvac-maintenance-proposal': 'Manhattan Commercial HVAC Maintenance Proposals',
  'brooklyn-kitchen-hood-performance-test-report': 'Brooklyn Hood Performance Test Reports',
  'kitchen-ventilation-commissioning-maintenance-handoff': 'Kitchen Ventilation Handoff Checklist',
  'commercial-oven-not-heating-evenly': 'Commercial Oven Heating Problems',
  'restaurant-hvac-or-makeup-air-problem': 'Restaurant HVAC or Makeup Air?',
  'walk-in-cooler-not-cooling-troubleshooting-guide': 'Walk-In Cooler Not Cooling?',
  'commercial-ice-machine-not-making-ice': 'Commercial Ice Machine Not Making Ice?',
  'commercial-kitchen-ventilation-problems-signs': 'Kitchen Ventilation Warning Signs',
  'captiveaire-hood-maintenance-repair-guide': 'CaptiveAire Hood Maintenance & Repair Guide',
  'makeup-air-unit-not-working-restaurant': 'Makeup Air Unit Not Working?',
  'restaurant-kitchen-too-hot-air-balance': 'Why Restaurant Kitchens Stay Hot',
  'kitchen-negative-pressure-causes-costs-fix': 'Ventilation Repair Cost — NYC & NJ',
  'exhaust-fan-making-noise-causes': 'Noisy Kitchen Exhaust Fan',
  'dining-room-smells-like-kitchen-ventilation': 'Kitchen Odors in the Dining Room',
  'kitchen-hood-not-capturing-smoke': 'Kitchen Hood Not Capturing Smoke',
  'smoke-hog-not-working-troubleshooting': 'Smoke Hog Fault Troubleshooting',
};

function seoDescription(description: string) {
  if (description.length <= 160) return description;
  const shortened = description.slice(0, 157).replace(/\s+\S*$/, '');
  return `${shortened}…`;
}

export async function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Not Found' };

  const description = seoDescription(post.description);

  return withPageMetadata({
    title: seoTitles[post.slug] || post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
    },
    robots: isIndexablePost(post.slug)
      ? { index: true, follow: true }
      : { index: false, follow: true },
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedService = getRelatedService(post.slug);
  const growth = getGrowthService(post.slug);

  // Simple markdown-to-html (handles ##, ###, **, -, |, \n)
  const html = post.content
    .split('\n\n')
    .map(block => {
      if (block.startsWith('### ')) return `<h3 class="text-lg font-semibold text-white mt-6 mb-2">${block.slice(4)}</h3>`;
      if (block.startsWith('## ')) return `<h2 class="text-xl font-bold text-white mt-8 mb-3">${block.slice(3)}</h2>`;
      if (block.startsWith('| ')) {
        const rows = block.split('\n').filter(r => r.trim() && !r.startsWith('|---'));
        const headerCells = rows[0]?.split('|').filter(Boolean).map(c => `<th class="px-3 py-2 text-left text-xs font-medium text-gray-400">${c.trim()}</th>`).join('');
        const bodyRows = rows.slice(1).map(r => {
          const cells = r.split('|').filter(Boolean).map(c => `<td class="px-3 py-2 text-sm text-gray-300">${c.trim()}</td>`).join('');
          return `<tr class="border-t border-gray-700">${cells}</tr>`;
        }).join('');
        return `<table class="w-full my-4 border border-gray-700 rounded-lg overflow-hidden"><thead><tr class="bg-gray-800/50">${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table>`;
      }
      if (block.startsWith('- ')) {
        const items = block.split('\n').map(line => {
          const text = line.replace(/^- /, '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-amber-400 hover:text-amber-300 underline">$1</a>');
          return `<li class="text-gray-300 text-sm leading-relaxed">${text}</li>`;
        }).join('');
        return `<ul class="list-disc pl-5 space-y-1 my-3">${items}</ul>`;
      }
      const formatted = block
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-amber-400 hover:text-amber-300 underline">$1</a>')
        .replace(/\n/g, '<br/>');
      return `<p class="text-gray-300 text-sm leading-relaxed my-3">${formatted}</p>`;
    })
    .join('');

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { '@type': 'Organization', name: 'True Commercial Service' },
    publisher: { '@type': 'Organization', name: 'True Commercial Service', url: 'https://choosetrue.com' },
  };

  const faqSchema = post.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <Link href="/blog" className="text-gray-400 text-sm hover:text-amber-400 transition-colors">&larr; All Articles</Link>

      <div className="flex items-center gap-3 mt-6 mb-4">
        <span className="px-2 py-1 bg-amber-500/10 text-amber-400 rounded text-xs font-medium">{post.category}</span>
        <span className="text-xs text-gray-400">{post.readTime} read</span>
        <span className="text-xs text-gray-400">{post.updated ? 'Updated ' : ''}{new Date(post.updated || post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</span>
      </div>

      <h1 className="text-3xl font-bold text-white leading-tight mb-8">{post.title}</h1>

      <article dangerouslySetInnerHTML={{ __html: html }} />

      {post.faqs && post.faqs.length > 0 && (
        <div className="mt-12 border-t border-white/10 pt-8">
          <h2 className="text-xl font-bold text-white mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {post.faqs.map((faq, i) => (
              <div key={i}>
                <h3 className="text-sm font-semibold text-amber-400 mb-2">{faq.question}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 p-6 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
        <h3 className="text-lg font-semibold text-white mb-2">{growth ? 'Request commercial service' : 'Have a kitchen ventilation problem?'}</h3>
        <p className="text-gray-400 text-sm mb-4">{growth?.availability || 'TCS provides specialized hood airflow diagnostics, exhaust fan repair, makeup air service, and ventilation-controls troubleshooting across NYC and New Jersey.'}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={relatedService.href} className="inline-block px-5 py-2.5 border border-amber-500/30 hover:border-amber-400 text-amber-300 font-semibold rounded-lg text-sm transition-colors">
            {relatedService.label}
          </Link>
          {<Link href={growth ? `${relatedService.href}#availability` : '/schedule-service'} className="inline-block px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg text-sm transition-colors">{growth ? 'Request Service' : 'Request Ventilation Service'}</Link>}
        </div>
      </div>
    </div>
  );
}

function getRelatedService(slug: string): { href: string; label: string } {
  if (slug === 'captiveaire-hood-maintenance-repair-guide') return { href: '/manufacturer-service/captiveaire', label: 'CaptiveAire Hood Service' };
  if (slug === 'brooklyn-kitchen-hood-performance-test-report') return { href: '/services/kitchen-hood-performance-testing', label: 'Hood Performance Testing' };
  if (slug === 'kitchen-ventilation-commissioning-maintenance-handoff') return { href: '/services/kitchen-ventilation-startup-commissioning', label: 'Startup and Commissioning Service' };
  const growth = getGrowthService(slug);
  if (growth) return { href: `/services/${growth.slug}`, label: growth.slug === 'hvac' ? 'Commercial HVAC Service' : growth.slug === 'refrigeration' ? 'Refrigeration Repair' : growth.slug === 'ice-machines' ? 'Ice Machine Repair' : 'Cooking Equipment Repair' };
  if (slug.includes('makeup-air') || slug.includes('too-hot') || slug.includes('negative-pressure')) {
    return { href: '/services/makeup-air-unit-repair', label: 'Makeup Air Service' };
  }
  if (slug.includes('exhaust-fan')) {
    return { href: '/services/exhaust-fan-repair', label: 'Exhaust Fan Repair' };
  }
  if (slug.includes('smoke-hog')) {
    return { href: '/services/pollution-control', label: 'Pollution-Control Service' };
  }
  return { href: '/services/kitchen-air-balancing', label: 'Hood Airflow & Balancing' };
}

function getGrowthService(slug: string): GrowthService | undefined {
  const categories: Record<string, string> = {
    'commercial-pizza-oven-repair-service-record': 'cooking-equipment',
    'commercial-oven-not-heating-evenly': 'cooking-equipment',
    'cuppone-pizzaform-and-donatello-repairs-queens-brooklyn': 'cooking-equipment',
    'restaurant-hvac-or-makeup-air-problem': 'hvac',
    'manhattan-commercial-hvac-maintenance-proposal': 'hvac',
    'walk-in-cooler-not-cooling-troubleshooting-guide': 'refrigeration',
    'commercial-ice-machine-not-making-ice': 'ice-machines',
  };
  return GROWTH_SERVICES[categories[slug]];
}
