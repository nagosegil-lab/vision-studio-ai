# Vision Studio AI

Professional AI-powered product photography tool built with Next.js, TypeScript, Tailwind CSS, and Stability AI.

## Features

- 🎨 **AI-Powered Background Replacement** - Transform product photos with AI-generated backgrounds
- 🖼️ **Multiple Style Options** - Choose from Luxury, Nature, and Minimalist backgrounds
- 📸 **Before/After Comparison** - Interactive slider to compare original and processed images
- 🚀 **High-Quality Upscale** - Enlarge images to ultra-high resolution
- 💳 **Pay-Per-Credit System** - Stripe integration for flexible pricing
- ⚡ **Fast Processing** - Powered by Stability AI's Image-to-Image API

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: Stability AI (Image-to-Image)
- **Payments**: Stripe
- **Database**: Prisma + PostgreSQL/Supabase (optional)

## Development Tools

This project includes all essential development tools:

- ✅ **ESLint** - Find and fix code errors in real-time
- ✅ **Prettier** - Auto-format code for consistency
- ✅ **Tailwind CSS IntelliSense** - Autocomplete for Tailwind classes (recommended VS Code extension)
- ✅ **Prisma** - Database schema management (optional but recommended)

### Recommended VS Code Extensions

The project includes `.vscode/extensions.json` which will automatically recommend:
- ESLint
- Prettier - Code formatter
- Tailwind CSS IntelliSense (critical for design)
- Prisma

VS Code will prompt you to install these when you open the project.

## Quick Start

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Basic Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   
   Create a `.env.local` file with:
   - `STABILITY_AI_API_KEY` - Get from [platform.stability.ai](https://platform.stability.ai)
   - `STRIPE_SECRET_KEY` - Get from [dashboard.stripe.com](https://dashboard.stripe.com)
   - `STRIPE_PUBLISHABLE_KEY` - Get from Stripe dashboard
   - `DATABASE_URL` - (Optional) For Prisma if using Supabase/PostgreSQL

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
npm run type-check   # Type check with TypeScript

# Database (if using Prisma)
npx prisma generate  # Generate Prisma Client
npx prisma studio    # Open Prisma Studio
npx prisma migrate   # Run migrations
```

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
│   ├── api.ts               # API client functions
│   └── prisma.ts            # Prisma client instance
├── prisma/
│   └── schema.prisma        # Database schema
└── store/
    └── creditsStore.ts      # Zustand store for credits management
```

## Usage

1. **Landing Page**: Visit the homepage to learn about the service
2. **Dashboard**: Upload a product image and select a background style
3. **Process**: Click "Transform Image" to generate the new background
4. **Compare**: Use the before/after slider to see the transformation
5. **Upscale**: Click "Enlarge to High Quality" for higher resolution
6. **Download**: Save your enhanced product photo

## Pricing

- Each image transformation costs 1 credit
- Each upscale operation costs 1 credit
- Credits can be purchased through Stripe checkout

## Database Schema (Prisma)

The project includes a Prisma schema for:
- **User** - Customer accounts and credits
- **Transaction** - Stripe payment records
- **Image** - Processed image history

To use the database:
1. Set up PostgreSQL (Supabase recommended)
2. Add `DATABASE_URL` to `.env.local`
3. Run `npx prisma migrate dev` to create tables

## License

MIT
