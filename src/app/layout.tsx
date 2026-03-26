import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlackBlade Barbershop - Barbershop Terbaik di Jakarta",
  description: "Barbershop premium dengan hasil potongan presisi dan stylish. Booking sekarang via WhatsApp.",
  keywords: "barbershop jakarta, potong rambut pria, cukur rambut keren, premium barbershop",
  authors: [{ name: "BlackBlade Barbershop" }],
  openGraph: {
    title: "BlackBlade Barbershop - Barbershop Terbaik di Jakarta",
    description: "Barbershop premium dengan hasil potongan presisi dan stylish.",
    url: "https://blackbladebarbershop.com", // Dummy URL
    siteName: "BlackBlade Barbershop",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BlackBlade Barbershop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BlackBlade Barbershop",
    description: "Barbershop premium dengan hasil potongan presisi dan stylish.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "BlackBlade Barbershop",
    "image": "https://blackbladebarbershop.com/logo.png",
    "@id": "https://blackbladebarbershop.com",
    "url": "https://blackbladebarbershop.com",
    "telephone": "+628983908836",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jakarta Selatan",
      "addressLocality": "Jakarta",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12000",
      "addressCountry": "ID"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -6.2088,
      "longitude": 106.8456
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "10:00",
        "closes": "21:00"
      }
    ],
    "sameAs": [
      "https://www.instagram.com/blackbladebarber",
      "https://wa.me/628983908836"
    ]
  };

  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body 
        className="min-h-screen bg-[#020202] text-foreground selection:bg-primary/30"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
