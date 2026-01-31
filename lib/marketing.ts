export type PricingTier = {
  id: 'free' | 'starter' | 'pro';
  name: string;
  price: string;
  cadence: string;
  description: string;
  highlight?: boolean;
  badge?: string;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
};

export const pricingTiers: PricingTier[] = [
  {
    id: 'free',
    name: 'Free Trial',
    price: '$0',
    cadence: 'to start',
    description: 'Try the full workflow in minutes. No credit card required.',
    ctaLabel: 'Start Free',
    ctaHref: '/signup',
    features: [
      '50 credits included',
      'Luxury / Nature / Minimalist backgrounds',
      'Before/After preview',
      'Watermarked downloads on free trial',
      'Commercial-friendly outputs',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: '$19',
    cadence: '/month',
    description: 'For consistent weekly content with premium, watermark‑free exports.',
    badge: 'Most Popular',
    highlight: true,
    ctaLabel: 'Buy Now',
    ctaHref: '/checkout?plan=starter',
    features: [
      '200 credits / month',
      'Unused credits roll over',
      'Clean downloads (no watermark)',
      'High-quality upscale option',
      'Priority generation queue',
      'Email support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$49',
    cadence: '/month',
    description: 'High-volume monthly production with the fastest throughput.',
    ctaLabel: 'Buy Now',
    ctaHref: '/checkout?plan=pro',
    features: [
      '1000 credits / month',
      'Unused credits roll over',
      'Fastest queue + priority upscale',
      'Clean downloads (no watermark)',
      'Priority support',
    ],
  },
];

export type FaqItem = {
  q: string;
  a: string;
};

export const marketingFaq: FaqItem[] = [
  {
    q: 'How do credits work?',
    a: 'Each generation uses credits. Start with 50 free credits, then purchase more when you need them. Credits never expire.',
  },
  {
    q: 'Do I need professional photos?',
    a: 'No. The product is designed for clean mobile photos. The AI preserves your product and generates studio-quality backgrounds.',
  },
  {
    q: 'Are outputs safe for commercial use?',
    a: 'The intent of the product is commercial-friendly usage for your generated outputs. Your usage must comply with the policies of underlying providers.',
  },
  {
    q: 'Do you store my images?',
    a: 'We store your generated results so you can download them again. Storage rules may vary by plan and can be updated in the Privacy Policy.',
  },
  {
    q: 'What happens if a generation fails?',
    a: 'If a generation fails due to a service error, we may restore the consumed credits or provide equivalent compensation.',
  },
];

