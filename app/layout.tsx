import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';

export const metadata: Metadata = {
  metadataBase: new URL('https://vision-studio.com'),
  title: {
    default: 'Vision Studio AI - Professional Product Photography',
    template: '%s — Vision Studio AI',
  },
  description: 'Transform your product photos with AI-powered backgrounds and studio-quality lighting.',
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    type: 'website',
    title: 'Vision Studio AI - Professional Product Photography',
    description: 'Transform your product photos with AI-powered backgrounds and studio-quality lighting.',
    url: 'https://vision-studio.com',
    siteName: 'Vision Studio AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vision Studio AI - Professional Product Photography',
    description: 'Transform your product photos with AI-powered backgrounds and studio-quality lighting.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
