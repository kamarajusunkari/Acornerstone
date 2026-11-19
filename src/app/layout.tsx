import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#B83A20',
};

export const metadata: Metadata = {
  title: 'Cornerstone Constructions & Solutions | Complete Waterproofing & Construction Chemicals',
  description: 'Cornerstone Constructions & Solutions: Reliable waterproofing, construction chemical solutions, concrete repair, restoration, and protective treatment in Guntur, Andhra Pradesh.',
  keywords: [
    'Cornerstone Constructions',
    'Waterproofing Guntur',
    'Roof Waterproofing',
    'Terrace Waterproofing',
    'Bathroom Waterproofing',
    'Basement Waterproofing',
    'Concrete Repair',
    'Construction Chemicals',
    'Dr. Fixit',
    'Fosroc',
    'MYK Arment',
    'Leakage Treatment Andhra Pradesh'
  ],
  authors: [{ name: 'Cornerstone Constructions & Solutions' }],
  openGraph: {
    title: 'Cornerstone Constructions & Solutions | Build. Protect. Enhance.',
    description: 'Complete Waterproofing & Construction Chemical Solutions for residential, commercial, and industrial projects.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Cornerstone Constructions & Solutions',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans bg-white text-[#17181C] selection:bg-[#B83A20] selection:text-white">
        {children}
      </body>
    </html>
  );
}
