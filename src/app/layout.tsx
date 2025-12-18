import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://macmacexcavators.com.au"),
  title: {
    template: "%s | MacMac Excavators Australia",
    default: "MacMac Excavators | Compact & Reliable Earthmoving Equipment",
  },
  description: "High-quality mini excavators for the Australian market. MacMac 1.2 and 1.8 models arriving soon. Built tough for local conditions.",
  keywords: ["mini excavator", "excavator australia", "MacMac excavators", "1.2t excavator", "1.8t excavator", "earthmoving equipment"],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://macmacexcavators.com.au",
    siteName: "MacMac Excavators",
    images: [
      {
        url: "/assets/MacMac Excavators.png",
        width: 1200,
        height: 630,
        alt: "MacMac Excavators Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Global Organization & LocalBusiness Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://macmacexcavators.com.au/#organization',
        name: 'MacMac Excavators',
        url: 'https://macmacexcavators.com.au',
        logo: {
          '@type': 'ImageObject',
          url: 'https://macmacexcavators.com.au/assets/MacMac%20Excavators.png',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '1300000000',
          contactType: 'sales',
          areaServed: 'AU',
          availableLanguage: 'English',
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://macmacexcavators.com.au/#localbusiness',
        name: 'MacMac Excavators',
        image: 'https://macmacexcavators.com.au/assets/MacMac%20Excavators.png',
        url: 'https://macmacexcavators.com.au',
        telephone: '1300000000',
        email: 'sales@macmacexcavators.com.au',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Macclesfield',
          addressRegion: 'SA',
          postalCode: '5153',
          addressCountry: 'AU',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -35.1833, // Approximate Macclesfield SA coordinates
          longitude: 138.8333,
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
          ],
          opens: '08:00',
          closes: '17:00',
        },
        priceRange: '$$$',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://macmacexcavators.com.au/#website',
        url: 'https://macmacexcavators.com.au',
        name: 'MacMac Excavators',
        description: 'High-quality mini excavators for the Australian market.',
        publisher: {
          '@id': 'https://macmacexcavators.com.au/#organization',
        },
      }
    ]
  };

  return (
    <html lang="en-AU">
      <body className={`${inter.className} min-h-screen flex flex-col bg-slate-50`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
