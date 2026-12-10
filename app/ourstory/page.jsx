import LegacyIntro from "@/Components/OurStory/LegacyIntro";
import ProjectSpecifications from "@/Components/OurStory/ProjectSpecifications";
import MissionVision from "@/Components/OurStory/MissionVision";
import SpacesShowcase from "@/Components/OurStory/SpacesShowcase";
import WhyChoose from "@/Components/OurStory/WhyChoose";
import PageBanner from "@/Components/PageBanner";
import TestimonialsSection from "@/Components/Home/TestimonalSection";
export const metadata = {
  title: "Our Story",
  description:
    "Learn about the Madhu Group legacy, mission, vision, and values behind Monarch.",
  alternates: { canonical: "https://madhuigroup.com/ourstory" },
  openGraph: {
    type: "website",
    url: "https://madhuigroup.com/ourstory",
    title: "Our Story | Monarch by Madhu Group",
    description: "Learn about the Madhu Group legacy, mission, vision, and values behind Monarch.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch by Madhu Group" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | Monarch by Madhu Group",
    description: "Learn about the Madhu Group legacy, mission, vision, and values behind Monarch.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://madhuigroup.com" },
    { "@type": "ListItem", position: 2, name: "Our Story", item: "https://madhuigroup.com/ourstory" },
  ],
};

export default function OurStory() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageBanner title="Every home begins with the people behind it" bgImage="/home/hero1.webp" bgImageMobile="/home/hero1-mobile.webp" />
      <LegacyIntro />
      <ProjectSpecifications />
      <MissionVision />
      <SpacesShowcase />
      <WhyChoose/>
      <TestimonialsSection />
    </main>
  );
}
