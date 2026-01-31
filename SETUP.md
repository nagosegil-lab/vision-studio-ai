# Setup Instructions - Vision Studio AI

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Prisma (Database)**
   ```bash
   # Initialize Prisma (if using database)
   npx prisma generate
   
   # Create your database and run migrations (when ready)
   # npx prisma migrate dev --name init
   ```

2. **Set Up Environment Variables**
   
   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # Supabase Configuration (REQUIRED for Authentication)
   # Get these from: https://app.supabase.com/project/_/settings/api
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

   # Stability AI API Key
   # Get your API key from: https://platform.stability.ai/account/keys
   STABILITY_AI_API_KEY=sk-your-api-key-here

   # Stripe Keys
   # Get these from: https://dashboard.stripe.com/apikeys
   STRIPE_SECRET_KEY=sk_test_your-secret-key
   STRIPE_PUBLISHABLE_KEY=pk_test_your-publishable-key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your-publishable-key

   # Stripe Webhook Secret (for production)
   # Get this from: https://dashboard.stripe.com/webhooks
   # For local testing, you can use Stripe CLI: stripe listen --forward-to localhost:3000/api/stripe/webhook
   STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

   # Database URL (for Prisma - REQUIRED)
   # If using Supabase: postgresql://user:password@host:port/database?schema=public
   # Get from: https://app.supabase.com/project/_/settings/database
   DATABASE_URL=postgresql://user:password@host:5432/database?schema=public

   # Admin Secret (for /admin routes)
   ADMIN_SECRET=change-me-in-production
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Getting API Keys

### Supabase (REQUIRED)
1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign up or log in
3. Create a new project (or use existing)
4. Go to Project Settings → API
5. Copy the following:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Go to Project Settings → Database
7. Copy the **Connection string** → `DATABASE_URL` (use the URI format)
8. Enable Email Auth in Authentication → Providers
9. (Optional) Enable Google OAuth in Authentication → Providers

### Stability AI
1. Go to [https://platform.stability.ai](https://platform.stability.ai)
2. Sign up or log in
3. Navigate to Account → API Keys
4. Create a new API key
5. Copy and paste into `.env.local`

### Stripe
1. Go to [https://dashboard.stripe.com](https://dashboard.stripe.com)
2. Sign up or log in
3. Make sure you're in Test Mode for development
4. Navigate to Developers → API Keys
5. Copy your Secret Key and Publishable Key
6. Paste into `.env.local`

### Stripe Webhook (For Production)
1. In Stripe Dashboard, go to Developers → Webhooks
2. Click "Add endpoint"
3. Set the URL to: `https://yourdomain.com/api/stripe/webhook`
4. Select events: `checkout.session.completed`
5. Copy the signing secret and add to `.env.local`

## Testing Stripe Locally

For local development, you can use Stripe CLI:

```bash
# Install Stripe CLI
# Windows: scoop install stripe
# Mac: brew install stripe/stripe-cli/stripe
# Linux: See https://stripe.com/docs/stripe-cli

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

This will give you a webhook secret starting with `whsec_` that you can use in your `.env.local`.

## Project Structure

```
vision-studio-ai/
├── app/
│   ├── api/
│   │   ├── stability-ai/    # Stability AI integration endpoint
│   │   └── stripe/          # Stripe payment endpoints
│   ├── dashboard/           # Main dashboard page
│   ├── layout.tsx
│   ├── page.tsx             # Landing page
│   └── globals.css
├── components/
│   ├── BeforeAfterSlider.tsx    # Before/after comparison slider
│   ├── BackgroundSelector.tsx   # Style selection component
│   ├── ImageUpload.tsx          # Image upload component
│   └── CreditPurchase.tsx       # Credit purchase component
├── lib/
│   └── api.ts               # API client functions
└── store/
    └── creditsStore.ts      # Zustand store for credits management
```

## Features

✅ AI-powered background replacement  
✅ Multiple style options (Luxury, Nature, Minimalist)  
✅ Before/After comparison slider  
✅ High-quality upscale  
✅ Pay-per-credit system  
✅ Stripe integration  

## Troubleshooting

### "Missing Supabase environment variables"
- **CRITICAL**: Make sure you've created `.env.local` in the root directory
- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set
- Restart your development server after adding environment variables
- Check that the Supabase project is active and not paused

### "Stability AI API key not configured"
- Make sure you've created `.env.local` in the root directory
- Verify the key is correct and starts with `sk-`
- Restart your development server after adding environment variables

### "Failed to process image with Stability AI"
- Check your API key has sufficient credits
- Verify the image format is supported (PNG, JPEG)
- Check the Stability AI API status

### Stripe checkout not working
- Verify all Stripe keys are set in `.env.local`
- Make sure you're using test keys in development
- Check browser console for errors

## Next Steps

1. Set up Supabase for user management (optional)
2. Configure production Stripe webhook
3. Deploy to Vercel or your preferred hosting
4. Customize styles and prompts for your use case
