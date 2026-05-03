import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from 'sonner';
import { Providers } from '@/components/providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Pelates — Premium Pilates & Rehabilitation Clinic, Lebanon',
    template: '%s | Pelates',
  },
  description:
    'Pelates is Lebanon\'s premier Pilates and rehabilitation clinic. Expert trainers, reformer sessions, private coaching, and specialised rehab programs in Beirut.',
  keywords: ['Pilates', 'Rehabilitation', 'Lebanon', 'Beirut', 'Reformer', 'Fitness', 'Clinic'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pelates.com',
    siteName: 'Pelates',
    title: 'Pelates — Premium Pilates & Rehabilitation Clinic',
    description: 'Transform your body and health with expert-led Pilates and rehabilitation programs.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <Providers>
          {children}
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  );
}
