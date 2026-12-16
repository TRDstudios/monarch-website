import PageBanner from "@/Components/PageBanner";
import Category from "@/Components/Gallery/Category"

export const metadata = {
  title: "Gallery",
  description: "Explore photos of Monarch interiors, clubhouse, and amenities — 567 luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh.",
  alternates: { canonical: "https://livingatmonarch.com/gallery" },
  openGraph: {
    type: "website",
    url: "https://livingatmonarch.com/gallery",
    title: "Gallery | Monarch",
    description: "Explore photos of Monarch interiors, clubhouse, and amenities — 567 luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Monarch",
    description: "Explore photos of Monarch interiors, clubhouse, and amenities — 567 luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://livingatmonarch.com" },
    { "@type": "ListItem", position: 2, name: "Gallery", item: "https://livingatmonarch.com/gallery" },
  ],
};

export default function Gallery() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageBanner
        title="Every image tells part of the story"
        bgImage="/home/hero1.webp"
        bgImageMobile="/home/hero1-mobile.webp"
        titleFromStart
      />
      <Category />
    </>
  );
}
