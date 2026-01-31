import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';
import { marketingFaq, pricingTiers } from '@/lib/marketing';

export const metadata = {
  title: 'Pricing',
  description: 'Simple pricing to generate studio-quality product photos with AI.',
};

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function PricingPage() {
  const offers = pricingTiers
    .filter((t) => t.id !== 'free')
    .map((t) => ({
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: t.price.replace('$', ''),
      url: `https://vision-studio.com/pricing#pricing`,
      availability: 'https://schema.org/InStock',
    }));

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Vision Studio AI Subscription',
    description:
      'Monthly subscription plans that include credits to generate studio-quality product photos with AI-powered backgrounds and lighting.',
    brand: { '@type': 'Brand', name: 'Vision Studio AI' },
    offers,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: marketingFaq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <JsonLd data={productJsonLd} />
      <JsonLd data={faqJsonLd} />

      <Navbar />

      <section className="pt-32 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-50 tracking-tight">
            Pricing that scales with your{' '}
            <span className="luxury-gradient bg-clip-text text-transparent">store</span>
          </h1>
          <p className="mt-5 text-xl text-slate-300 leading-relaxed">
            Start free, then subscribe when you’re ready for watermark‑free downloads and monthly credits.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="luxury-gradient text-slate-950 px-8 py-4 rounded-full font-semibold hover:opacity-90 transition shadow-lg shadow-amber-500/20"
            >
              Start Free
            </Link>
            <Link
              href="/dashboard/billing"
              className="px-8 py-4 rounded-full font-semibold border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 transition"
            >
              Billing & Credits
            </Link>
          </div>
          <div className="mt-4 text-xs text-slate-500">
            Plans are monthly subscriptions. Cancel anytime. Unused credits roll over while active.
          </div>
        </div>
      </section>

      <PricingSection />
      <FaqSection title="Pricing FAQ" subtitle="Everything you need to decide fast." />

      <section className="py-16 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-amber-500/20 bg-slate-900/40 backdrop-blur-sm p-10 text-center">
            <h2 className="text-3xl font-bold text-slate-50">Ready to generate your first asset?</h2>
            <p className="mt-3 text-slate-300">
              Upload a product photo, pick a style, and download a studio-ready result.
            </p>
            <div className="mt-6">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center luxury-gradient text-slate-950 px-10 py-4 rounded-full font-semibold hover:opacity-90 transition shadow-lg shadow-amber-500/20"
              >
                Start Creating
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

