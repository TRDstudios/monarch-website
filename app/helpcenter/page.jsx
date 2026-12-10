import LegalPageLayout from "@/Components/LegalPageLayout";

export const metadata = {
  title: "Help Center",
  description: "Answers to common questions about Monarch by Madhu Group, plus how to reach our sales team.",
  alternates: { canonical: "https://madhuigroup.com/helpcenter" },
  openGraph: {
    type: "website",
    url: "https://madhuigroup.com/helpcenter",
    title: "Help Center | Monarch by Madhu Group",
    description: "Answers to common questions about Monarch by Madhu Group, plus how to reach our sales team.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch by Madhu Group" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help Center | Monarch by Madhu Group",
    description: "Answers to common questions about Monarch by Madhu Group, plus how to reach our sales team.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

const faqs = [
  {
    q: "How do I schedule a site visit?",
    a: "You can schedule a site visit by using the \u201cSchedule Site Visit\u201d option on our website, calling our sales team, or visiting us directly at the project site. Our team will confirm a convenient time and guide you through the property.",
  },
  {
    q: "What documents will I need to book a unit?",
    a: "Typically, you will need a government-issued photo ID (such as Aadhaar or passport), PAN card, and address proof. Our sales team will share the complete list of documents required for booking and, separately, for home loan processing if applicable.",
  },
  {
    q: "Is Monarch by Madhu Group RERA registered?",
    a: "Yes. RERA registration details for the Project are displayed on our website and marketing materials. You can independently verify the registration and project status on the relevant State RERA authority's website using the registration number provided.",
  },
  {
    q: "Can I get help with a home loan?",
    a: "Yes, our sales team can connect you with our banking partners to help you understand loan eligibility, documentation, and the application process. The final loan approval and terms are determined solely by the lending institution.",
  },
  {
    q: "What is the payment schedule for booking a unit?",
    a: "Payment schedules are typically linked to construction milestones and will be shared in detail by our sales team at the time of booking, and set out formally in your Agreement for Sale.",
  },
  {
    q: "Do the floor plans and images on the website reflect the final product exactly?",
    a: "Floor plans, renders, and images on our website are indicative and intended to give a general sense of the Project. Please see our Terms & Conditions for details, and confirm final specifications with our sales team before booking.",
  },
  {
    q: "How can I request a brochure or price list?",
    a: "You can request a brochure or the latest price list through our website's enquiry form, or by contacting our sales team directly using the details below.",
  },
  {
    q: "How do I get in touch with a complaint or after-sales query?",
    a: "For any complaint, service request, or after-sales query, please write to us at sales@madhuigroup.com or call our sales team during business hours. We aim to acknowledge all queries promptly and resolve them as quickly as possible.",
  },
];

export default function HelpCenterPage() {
  return (
    <LegalPageLayout title="Help Center" badge="Support">
      <h2>Frequently Asked Questions</h2>
      <div className="space-y-8 not-prose">
        {faqs.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p className="text-[#2B2B2B] text-base leading-[28px]">{item.a}</p>
          </div>
        ))}
      </div>

      <h2>Still Need Help?</h2>
      <p>Our sales team is happy to help with anything not covered above.</p>
      <p>
        Madhu Group<br />
        Monarch by Madhu Group<br />
        NH-16, Opp. Happy Resorts, Atmakur, Mangalagiri, Andhra Pradesh<br />
        Email: <a href="mailto:sales@madhuigroup.com">sales@madhuigroup.com</a><br />
        Hours: Mon&ndash;Sat, 9:00&ndash;18:00 IST
      </p>

      <h2>Related Pages</h2>
      <ul>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms & Conditions</a></li>
        <li><a href="/cookies">Cookie Policy</a></li>
      </ul>
    </LegalPageLayout>
  );
}
