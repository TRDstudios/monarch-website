import LegalPageLayout from "@/Components/LegalPageLayout";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Monarch collects, uses, and protects your personal information when you interact with Monarch.",
  alternates: { canonical: "https://livingatmonarch.com/privacy" },
  openGraph: {
    type: "website",
    url: "https://livingatmonarch.com/privacy",
    title: "Privacy Policy | Monarch",
    description: "How Monarch collects, uses, and protects your personal information when you interact with Monarch.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Monarch",
    description: "How Monarch collects, uses, and protects your personal information when you interact with Monarch",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" badge="Legal" lastUpdated="24 August 2026">
      <p>
        This Privacy Policy explains how Monarch (&quot;Monarch&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), the developer of Monarch
        (&quot;Monarch&quot;, &quot;the Project&quot;), collects, uses, discloses, and safeguards personal information that you
        provide through our website, sales offices, site visits, telephone or WhatsApp enquiries, brochures, and any
        other channel through which we interact with you (together, the &quot;Services&quot;).
      </p>
      <p>
        By using the Services or otherwise providing us with your personal information, you agree to the collection and
        use of information in accordance with this Policy. If you do not agree with the terms of this Policy, please do
        not use the Services or share your information with us.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect the following categories of information:</p>
      <ul>
        <li><strong>Contact and identity information:</strong> name, mobile number, email address, postal address, and
          city/locality of residence, provided when you submit an enquiry form, request a brochure, register for a site
          visit, or contact our sales team.</li>
        <li><strong>Enquiry and preference information:</strong> details of the unit type, budget range, or floor plan
          you are interested in, and any preferences you share with our sales executives.</li>
        <li><strong>Transaction-related information:</strong> where you proceed with a booking, information required
          for KYC, payment processing, and execution of the Agreement for Sale, including PAN, Aadhaar, and bank
          account details, collected in accordance with applicable law and RERA requirements.</li>
        <li><strong>Technical information:</strong> IP address, browser type, device information, pages visited, and
          approximate location, collected automatically when you use our website (see our{" "}
          <a href="/cookies">Cookie Policy</a> for details).</li>
        <li><strong>Communications:</strong> records of calls, emails, WhatsApp messages, and site-visit interactions,
          which may be retained for quality, training, and dispute-resolution purposes.</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to your enquiries and schedule site visits or callbacks;</li>
        <li>Share project information, pricing, floor plans, and updates that you have requested;</li>
        <li>Process bookings, execute sale agreements, and communicate with you regarding your unit, payment
          schedule, and possession;</li>
        <li>Comply with our obligations under the Real Estate (Regulation and Development) Act, 2016 (&quot;RERA&quot;) and
          other applicable law, including maintaining records required to be maintained by a promoter;</li>
        <li>Improve our website, sales process, and customer service;</li>
        <li>Send you marketing communications about Monarch or other  Monarch developments, where you have
          consented to receive these, and in compliance with applicable telecom and data protection regulations. You
          may opt out of marketing communications at any time using the instructions in Section 6.</li>
      </ul>

      <h2>3. Legal Basis and Consent</h2>
      <p>
        We process your personal data on the basis of your consent (given when you submit a form, call us, or
        otherwise voluntarily provide your information to us), and, where applicable, to take steps at your request
        prior to entering into an agreement, to comply with a legal obligation (including obligations under RERA), or
        for our legitimate business interests, in each case in accordance with the Digital Personal Data Protection
        Act, 2023 and rules made thereunder.
      </p>

      <h2>4. Disclosure of Information</h2>
      <p>We do not sell your personal information. We may share your information with:</p>
      <ul>
        <li><strong>Channel partners, brokers, and referral associates</strong> who have referred your enquiry to us,
          solely to process that referral and any resulting transaction;</li>
        <li><strong>Service providers</strong> engaged to support our business, such as CRM and communication
          platforms, payment gateways, legal and financial advisors, and marketing agencies, who are bound by
          confidentiality and data-protection obligations;</li>
        <li><strong>Banks and financial institutions</strong> for the purpose of facilitating home loans, where you
          have requested such assistance;</li>
        <li><strong>Regulatory and government authorities</strong>, including RERA authorities, where required by
          law, regulation, court order, or to establish, exercise, or defend our legal rights; and</li>
        <li><strong>Successors</strong> in the event of a merger, acquisition, or sale of assets relating to the
          Project, subject to this Policy continuing to apply to your information.</li>
      </ul>

      <h2>5. Data Retention</h2>
      <p>
        We retain personal information for as long as necessary to fulfil the purposes described in this Policy,
        including to comply with statutory retention periods under RERA, tax, and other applicable law, and to
        establish, exercise, or defend legal claims. Enquiry information for prospects who do not proceed with a
        booking may be retained for a reasonable period for follow-up and record-keeping, after which it will be
        deleted or anonymised.
      </p>

      <h2>6. Your Rights and Choices</h2>
      <p>Subject to applicable law, you may:</p>
      <ul>
        <li>Request access to, or a copy of, the personal information we hold about you;</li>
        <li>Request correction of inaccurate or incomplete information;</li>
        <li>Withdraw consent to marketing communications by writing to us at{" "}
          <a href="mailto:sales1@livingatmonarch.com">sales1@livingatmonarch.com</a> ,<a href="mailto:sales2@livingatmonarch.com">sales2@livingatmonarch.com</a>or by using the unsubscribe/opt-out
          instructions in any marketing message we send you;</li>
        <li>Request erasure of your information, subject to our right to retain information we are legally required
          or entitled to keep (for example, records relating to a booking governed by RERA).</li>
      </ul>
      <p>
        We will respond to verified requests within the timelines prescribed under applicable law. We may decline a
        request where permitted or required by law, including where retention is necessary to comply with a legal
        obligation or to establish, exercise, or defend a legal claim.
      </p>

      <h2>7. Data Security</h2>
      <p>
        We implement reasonable technical and organisational safeguards designed to protect personal information
        against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over
        the internet or electronic storage is completely secure, and we cannot guarantee absolute security. You share
        information with us at your own risk, and are responsible for keeping any account credentials confidential.
      </p>

      <h2>8. Children&apos;s Information</h2>
      <p>
        Our Services are directed at adults seeking to purchase or enquire about residential property and are not
        intended for use by individuals under 18 years of age. We do not knowingly collect personal information from
        minors.
      </p>

      <h2>9. Third-Party Links</h2>
      <p>
        Our website may contain links to third-party websites, including social media platforms, payment gateways,
        and channel partner websites. This Policy does not apply to such third-party websites, and we are not
        responsible for their privacy practices. We encourage you to review the privacy policies of any third-party
        website you visit.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Policy from time to time to reflect changes in our practices, technology, or applicable
        law. The updated Policy will be posted on this page with a revised &quot;Last updated&quot; date. Your continued use of
        the Services after such changes constitutes your acknowledgement of the updated Policy.
      </p>

      <h2>11. Governing Law and Jurisdiction</h2>
      <p>
        This Policy is governed by the laws of India. Any disputes arising out of or in connection with this Policy
        shall be subject to the exclusive jurisdiction of the courts at Guntur, Andhra Pradesh.
      </p>

      <h2>12. Contact Us</h2>
      <p>
        If you have questions, concerns, or requests regarding this Privacy Policy or our handling of your personal
        information, please contact us at:
      </p>
      <p>
        Monarch<br />
        NH-16, Opp. Happy Resorts, Atmakur, Mangalagiri, Andhra Pradesh<br />
        Email: <a href="mailto:sales1@livingatmonarch.com">sales1@livingatmonarch.com</a>, <a href="mailto:sales2@livingatmonarch.com">sales2@livingatmonarch.com</a>
      </p>
    </LegalPageLayout>
  );
}
