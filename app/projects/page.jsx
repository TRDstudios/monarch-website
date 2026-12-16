import ProjectsClientPage from "./Clientpage";

// Page keeps the /projects URL (unchanged, per the user's request --
// only the display label changes) but the title/OG/Twitter text now
// reads "Amenities" to match the nav item, which already links here
// under that label.
export const metadata = {
  title: "Amenities",
  description: "567 luxury apartments across 4 towers and 4.9 acres in Mangalagiri, Andhra Pradesh — explore floor plans, tower details, and location advantages of Monarch.",
  alternates: { canonical: "https://livingatmonarch.com/projects" },
  openGraph: {
    type: "website",
    url: "https://livingatmonarch.com/projects",
    title: "Amenities | Monarch",
    description: "567 luxury apartments across 4 towers and 4.9 acres in Mangalagiri, Andhra Pradesh — explore floor plans, tower details, and location advantages of Monarch.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amenities | Monarch",
    description: "567 luxury apartments across 4 towers and 4.9 acres in Mangalagiri, Andhra Pradesh — explore floor plans, tower details, and location advantages of Monarch.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://livingatmonarch.com" },
    { "@type": "ListItem", position: 2, name: "Amenities", item: "https://livingatmonarch.com/projects" },
  ],
};

export default function Projects() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProjectsClientPage />
    </>
  );
}

