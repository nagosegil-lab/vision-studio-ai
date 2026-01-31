// Backwards-compatible alias: some Stripe dashboards may point to /api/webhooks/stripe.
// Keep the canonical implementation in /api/stripe/webhook.
export { POST } from '@/app/api/stripe/webhook/route';
