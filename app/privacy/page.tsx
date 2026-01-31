import Link from 'next/link';
import { FiArrowLeft, FiLock, FiShield } from 'react-icons/fi';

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

export default function PrivacyPage() {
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
            <FiShield className="w-4 h-4 text-amber-300" />
            <span className="text-sm font-semibold text-amber-300">Privacy</span>
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-slate-50">Privacy Policy</h1>
          <p className="mt-3 text-slate-300">
            This policy explains what data we collect and how we use it. This is a starter template—customize before launch.
          </p>
        </div>

        <div className="space-y-6">
          <Section title="1. Data we collect">
            <p>
              We may collect account identifiers (email), usage events (credits usage), and content you upload to generate results.
            </p>
          </Section>

          <Section title="2. How we use data">
            <p>
              We use data to provide the service, process payments, prevent abuse, and improve product quality.
            </p>
          </Section>

          <Section title="3. Uploaded images & generated outputs">
            <p className="flex items-start gap-2">
              <FiLock className="w-4 h-4 mt-1 text-amber-300 flex-shrink-0" />
              <span>
                Your uploads are used only to generate your outputs. You control what you upload.
              </span>
            </p>
            <p>
              If you integrate external AI providers, their policies may also apply.
            </p>
          </Section>

          <Section title="4. Payments">
            <p>
              Payments are processed by Stripe. We do not store full card details on our servers.
            </p>
          </Section>

          <Section title="5. Contact">
            <p>
              Questions or requests? Email{' '}
              <a className="text-amber-400 hover:text-amber-300 font-semibold" href="mailto:support@visionstudio.ai">
                support@visionstudio.ai
              </a>
              .
            </p>
          </Section>
        </div>
      </main>
    </div>
  );
}

