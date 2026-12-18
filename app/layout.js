import { Host_Grotesk, Poppins, Tinos } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import localFont from "next/font/local";
import { PT_Mono } from "next/font/google";
import Providers from "./providers";
import Script from "next/script";
import monarchSchema from "./monarch-schema.json";

const GA_ID = "G-6HKWVWGFFC";

const goudy = localFont({
  src: "../fonts/GOUDOS.ttf",
  variable: "--font-goudy",
  display: "swap",
});

const ptMono = PT_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pt-mono",
  display: "swap",
});

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const tinos = Tinos({
  variable: "--font-tinos",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

// JSON-LD structured data — helps search engines and AI-powered
// answer/overview features understand the site's content
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://livingatmonarch.com/#org",
      name: "Monarch",
      alternateName: "Monarch",
      url: "https://livingatmonarch.com",
      logo: {
        "@type": "ImageObject",
        url: "https://livingatmonarch.com/madhu-group-logo-navbar.webp",
      },
      description:
        "Monarch by Madhu Group is a luxury residential development — 567 Vaastu-friendly apartments across 4.9 acres in Mangalagiri, Andhra Pradesh with 75% open spaces and a 20,000 sq. ft. clubhouse.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "NH-16, Opp. Happy Resorts, Atmakur",
        addressLocality: "Mangalagiri",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        url: "https://livingatmonarch.com/contactus",
      },
    },
    {
      "@type": "ApartmentComplex",
      name: "Monarch by Madhu Group",
      description:
        "567 Vaastu-friendly luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh. Four towers, 15 floors each, 75% open spaces, 20,000 sq. ft. clubhouse. A Madhu Group development.",
      numberOfRooms: 567,
      address: {
        "@type": "PostalAddress",
        streetAddress: "NH-16, Opp. Happy Resorts, Atmakur",
        addressLocality: "Mangalagiri",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
      url: "https://livingatmonarch.com",
      image: "https://livingatmonarch.com/home/madhu-group-entrance-hero.webp",
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "Clubhouse", value: "20,000 sq. ft." },
        { "@type": "LocationFeatureSpecification", name: "Open Spaces", value: "75% of estate" },
        { "@type": "LocationFeatureSpecification", name: "Vaastu Compliant", value: true },
        { "@type": "LocationFeatureSpecification", name: "Towers", value: 4 },
        { "@type": "LocationFeatureSpecification", name: "Total Apartments", value: 567 },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://livingatmonarch.com/#website",
      name: "Monarch by Madhu Group",
      publisher: { "@id": "https://livingatmonarch.com/#org" },
      inLanguage: "en-IN",
    },
  ],
};

export const metadata = {
  metadataBase: new URL("https://livingatmonarch.com"),
  title: {
    default: "Monarch by Madhu Group — Luxury Apartments in Mangalagiri",
    template: "%s | Monarch by Madhu Group",
  },
  description:
    "567 Vaastu-friendly luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh. Four towers, 75% open spaces, 20,000 sq. ft. clubhouse. A Madhu Group development. Schedule your site visit today.",
  keywords: [
    "luxury apartments Mangalagiri",
    "Monarch by Madhu Group",
    "Madhu Group",
    "Vaastu apartments Andhra Pradesh",
    "gated community Mangalagiri",
    "residential apartments Andhra Pradesh",
    "4.9 acre gated community",
    "567 apartments Mangalagiri",
  ],
  authors: [{ name: "Madhu Group" }],
  creator: "Madhu Group",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://livingatmonarch.com",
    siteName: "Monarch by Madhu Group",
    title: "Monarch by Madhu Group — Luxury Apartments in Mangalagiri",
    description:
      "567 Vaastu-friendly luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh. Four towers, 75% open spaces, 20,000 sq. ft. clubhouse.",
    images: [
      {
        url: "/home/madhu-group-entrance-hero.webp",
        width: 1200,
        height: 630,
        alt: "Monarch by Madhu Group — Luxury Apartments in Mangalagiri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monarch by Madhu Group — Luxury Apartments in Mangalagiri",
    description:
      "567 Vaastu-friendly luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh. Schedule your site visit today.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://livingatmonarch.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${goudy.variable} ${hostGrotesk.variable} ${poppins.variable} ${ptMono.variable} ${tinos.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Monarch project schema (Organization, ApartmentComplex, FAQPage, ...) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(monarchSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers>
          <Navbar />
          {children}
        </Providers>
        <Footer />
        {/* Google tag (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
