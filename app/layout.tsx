import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';
import FloatingNav from '@/components/FloatingNav';
import { siteConfig } from '@/data/content';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://ofentsebatlang.netlify.app'
  ),
  title: {
    default: `${siteConfig.fullName} — Advanced Diploma in ICT Student & Full-Stack Developer`,
    template: `%s | ${siteConfig.fullName}`,
  },
  description: siteConfig.heroIntro,
  keywords: [
    'Ofentse Batlang',
    'Advanced Diploma in ICT',
    'Sol Plaatje University',
    'Full-Stack Developer',
    'Python',
    'Java',
    'JavaScript',
    'HTML',
    'CSS',
    'Django',
    'React',
    'Visual Basic',
    'Android',
    'MySQL',
    'Cisco Packet Tracer',
    'South Africa',
  ],
  authors: [{ name: siteConfig.fullName }],
  openGraph: {
    type: 'website',
    title: `${siteConfig.fullName} — Advanced Diploma in ICT Student & Full-Stack Developer`,
    description: siteConfig.heroIntro,
    images: [{ url: siteConfig.avatar, alt: siteConfig.fullName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.fullName} — Advanced Diploma in ICT Student & Full-Stack Developer`,
    description: siteConfig.heroIntro,
    images: [siteConfig.avatar],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="font-sans bg-canvas text-ink antialiased selection:bg-accent-sky/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-pill focus:bg-black focus:text-white focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <FloatingNav />

        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
