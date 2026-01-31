import Link from 'next/link';
import { FiArrowLeft, FiShield, FiFileText } from 'react-icons/fi';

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

export default function TermsPage() {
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
            <FiFileText className="w-4 h-4 text-amber-300" />
            <span className="text-sm font-semibold text-amber-300">Legal</span>
          </div>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold text-slate-50">
            Terms of Service
          </h1>
          <p className="mt-3 text-slate-300">
            These terms describe how you can use Vision Studio AI. This is a starter template—update it with your legal counsel before launch.
          </p>
        </div>

        <div className="space-y-6">
          <Section title="1. Overview">
            <p>
              Vision Studio AI provides an AI-assisted workflow for enhancing product photos and generating backgrounds.
              By using the service, you agree to comply with these terms and applicable laws.
            </p>
          </Section>

          <Section title="2. Accounts">
            <p>
              If authentication is enabled, you are responsible for maintaining the confidentiality of your account and for activities under your account.
            </p>
          </Section>

          <Section title="3. Credits & Billing">
            <p>
              Some features require credits. Purchases are processed through Stripe. Credits are non-refundable unless required by law or explicitly stated in the Refund Policy.
            </p>
            <p>
              If a generation fails due to a service error, we may restore credits where appropriate.
            </p>
          </Section>

          <Section title="4. Content & Ownership">
            <p>
              You retain rights to your original uploads. For generated outputs, the intent of this product is that you can use your outputs for commercial use.
              Your usage must comply with the policies of underlying providers (e.g., Stability AI).
            </p>
          </Section>

          <Section title="5. Prohibited Use">
            <p>
              Do not use the service for unlawful, harmful, or abusive content. Do not attempt to exploit, reverse engineer, or disrupt the service.
            </p>
          </Section>

          <Section title="6. Privacy">
            <p className="flex items-start gap-2">
              <FiShield className="w-4 h-4 mt-1 text-amber-300 flex-shrink-0" />
              <span>
                Our data practices are described in the Privacy Policy. Please review it carefully.
              </span>
            </p>
            <p>
              <Link href="/privacy" className="text-amber-400 hover:text-amber-300 font-semibold">
                Read the Privacy Policy
              </Link>
            </p>
          </Section>

          <Section title="7. Disclaimer & Limitation of Liability">
            <p>
              The service is provided “as is” and “as available”. We do not guarantee uninterrupted service or that outputs will meet specific requirements.
            </p>
          </Section>

          <Section title="8. Contact">
            <p>
              Questions? Email{' '}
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

