import Link from 'next/link';
import { FiArrowLeft, FiRefreshCw, FiDollarSign } from 'react-icons/fi';

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-slate-900/40 backdrop-blur-sm border border-amber-500/20 rounded-2xl p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-bold text-slate-50 mb-3">{title}</h2>
      <div className="text-sm md:text-base text-slate-300 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />

      <main className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-semibold transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mt-8 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30 backdrop-blur-sm">
            <FiRefreshCw className="w-4 h-4 text-amber-300" />
            <span className="text-sm font-semibold text-amber-300">Billing</span>
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-slate-50">Refund Policy</h1>
          <p className="mt-3 text-slate-300">
            This is a starter template—adjust to your jurisdiction and business rules before launch.
          </p>
        </div>

        <div className="space-y-6">
          <Section title="1. Credit purchases">
            <p className="flex items-start gap-2">
              <FiDollarSign className="w-4 h-4 mt-1 text-amber-300 flex-shrink-0" />
              <span>
                Credit purchases are generally non-refundable once delivered, unless required by law.
              </span>
            </p>
          </Section>

          <Section title="2. Service errors">
            <p>
              If an image generation fails due to a service error, we may restore the consumed credit(s) or provide equivalent compensation.
            </p>
          </Section>

          <Section title="3. Chargebacks">
            <p>
              If you have a billing dispute, contact support before initiating a chargeback so we can resolve it quickly.
            </p>
          </Section>

          <Section title="4. Contact">
            <p>
              Email{' '}
              <a className="text-amber-400 hover:text-amber-300 font-semibold" href="mailto:support@visionstudio.ai">
                support@visionstudio.ai
              </a>{' '}
              with your order/session details.
            </p>
          </Section>
        </div>
      </main>
    </div>
  );
}

