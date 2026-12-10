
import ClientPage from "./Clientpage";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with Monarch by Madhu Group — schedule a site visit, request a callback, or ask about our 567 luxury apartments in Mangalagiri, Andhra Pradesh.",
  alternates: { canonical: "https://madhuigroup.com/contactus" },
  openGraph: {
    type: "website",
    url: "https://madhuigroup.com/contactus",
    title: "Contact Us | Monarch by Madhu Group",
    description: "Get in touch with Monarch by Madhu Group — schedule a site visit, request a callback, or ask about our 567 luxury apartments in Mangalagiri, Andhra Pradesh.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch by Madhu Group" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Monarch by Madhu Group",
    description: "Get in touch with Monarch by Madhu Group — schedule a site visit, request a callback, or ask about our 567 luxury apartments in Mangalagiri, Andhra Pradesh.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://madhuigroup.com" },
    { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://madhuigroup.com/contactus" },
  ],
};

// Kept in exact sync with Components/Gallery/FaqSection.jsx's faqs array --
// verify both match if either is edited.
const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I schedule a site visit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can schedule a site visit by calling our sales team, filling out the enquiry form on this page, or booking directly through the Contact Us page. Our team will coordinate a time that works for you and guide you through the property in person.",
      },
    },
    {
      "@type": "Question",
      name: "Can I view different floor plans?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Monarch by Madhu Group offers a range of floor plans across its four towers. Explore the available layouts, carpet areas, and configurations on our Amenities page, or contact our team and they'll walk you through the options.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get information about pricing and availability?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Pricing and unit availability vary by tower, floor, and configuration. Contact our sales team for current availability and the latest pricing details based on your preferences.",
      },
    },
    {
      "@type": "Question",
      name: "Who can I contact for further assistance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our team is happy to help by phone, email, or in person during office hours. You'll find our contact details on the Contact Us page. Reach out with questions about the project, amenities, floor plans, or anything else related to Monarch by Madhu Group.",
      },
    },
    {
      "@type": "Question",
      name: "Is Monarch by Madhu Group RERA registered?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Monarch by Madhu Group is developed by Madhu Group, a developer with 30 years of legacy in Andhra Pradesh and Telangana. RERA registration details are displayed on this website and can be independently verified on the relevant State RERA authority's website.",
      },
    },
  ],
};

export default function ContactUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />
      <ClientPage />
    </>
  );
}
