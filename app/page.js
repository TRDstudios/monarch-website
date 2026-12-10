import dynamic from "next/dynamic";
import AboutSection from "@/Components/Home/About";
import GallerySection from "@/Components/Home/GallerySection";
import Hero from "@/Components/Home/Hero";
import ProjectHighlights from "@/Components/Home/ProjectHighlights";
import HomeTypesSection from "@/Components/Home/HomeTypesSection";
import HeroStats from "@/Components/Home/HeroStats";

// Below-the-fold, interactive client components (carousels, forms,
// animations) -- code-split into their own chunks, separate from the
// critical initial bundle needed for the hero/above-the-fold content.
// SSR stays enabled (no ssr: false) since these are real content
// sections that still need to render server-side for SEO; this only
// changes how their JS is bundled, not when their content appears.
const HomeGallery = dynamic(() => import("@/Components/Home/HomeGallery"));
const FourTowersSection = dynamic(() => import("@/Components/Home/FourTowersSection"));
const TestimonialsSection = dynamic(() => import("@/Components/Home/TestimonalSection"));
const GetInTouchSection = dynamic(() => import("@/Components/Home/GetInTouchSection"));
const HomePageCTA = dynamic(() => import("@/Components/Home/HomePageCTA"));
export const metadata = {
  title: "Monarch by Madhu Group — Luxury Apartments in Mangalagiri",
  description:
    "567 Vaastu-friendly luxury apartments across 4.9 acres in Mangalagiri, Andhra Pradesh. Four towers, 75% open spaces, 20,000 sq. ft. clubhouse. Schedule your site visit today.",
  alternates: { canonical: "https://madhuigroup.com" },
};

// Server component — enables SSR, streaming, and proper SEO indexing.
// Modal state (ContactModal) moved to HomePageCTA client component.
export default function Home() {
  return (
    <main className="bg-white">
      {/* h1 is visually hidden but present for SEO — the hero h2 is the visual heading */}
      <h1 className="sr-only">
        Monarch by Madhu Group — Luxury Apartments in Mangalagiri
      </h1>
      <Hero />
       <HeroStats />
      <AboutSection />
      <ProjectHighlights />
      <HomeTypesSection />
      <HomeGallery />
      <FourTowersSection />
      <GallerySection />
      <TestimonialsSection />
      <GetInTouchSection />

      {/* HomePageCTA handles router.push and modal state — client component */}
      <HomePageCTA />
    </main>
  );
}