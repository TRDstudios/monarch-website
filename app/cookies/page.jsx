import LegalPageLayout from "@/Components/LegalPageLayout";

export const metadata = {
  title: "Cookie Policy",
  description: "How Madhu Group uses cookies and similar technologies on the Monarch by Madhu Group website.",
  alternates: { canonical: "https://madhuigroup.com/cookies" },
  openGraph: {
    type: "website",
    url: "https://madhuigroup.com/cookies",
    title: "Cookie Policy | Monarch by Madhu Group",
    description: "How Madhu Group uses cookies and similar technologies on the Monarch by Madhu Group website.",
    images: [{ url: "/home/madhu-group-entrance-hero.webp", width: 1200, height: 630, alt: "Monarch by Madhu Group" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | Monarch by Madhu Group",
    description: "How Madhu Group uses cookies and similar technologies on the Monarch by Madhu Group website.",
    images: ["/home/madhu-group-entrance-hero.webp"],
  },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Cookie Policy" badge="Legal" lastUpdated="24 August 2026">
      <p>
        This Cookie Policy explains how Madhu Group (&quot;Madhu Group&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) uses cookies and similar
        technologies on the Monarch by Madhu Group website (the &quot;Website&quot;). It should be read together with our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files that a website places on your device when you visit it. They allow a website to
        recognise your device and remember certain information about your visit, such as your preferences or
        actions. Similar technologies include local storage and pixels, which we refer to collectively as &quot;cookies&quot;
        in this Policy.
      </p>

      <h2>2. How We Use Cookies</h2>
      <p>
        We use a limited set of cookies, categorised as follows:
      </p>
      <ul>
        <li><strong>Strictly necessary cookies:</strong> required for the Website to function correctly, such as
          cookies that enable core navigation, remember your progress through an enquiry or site-visit form, and
          maintain the security of the Website. These cannot be switched off, as the Website would not work properly
          without them.</li>
        <li><strong>Functional cookies:</strong> used to remember choices you make on the Website (for example,
          which project section or floor plan you were last viewing) to improve your experience on a return visit.</li>
      </ul>
      <p>
        We do not currently use cookies for third-party analytics or advertising purposes. If we introduce analytics,
        marketing, or advertising cookies in the future (for example, to understand how visitors use our Website or
        to measure the performance of our marketing campaigns), we will update this Policy accordingly and, where
        required by applicable law, seek your consent before such cookies are set.
      </p>

      <h2>3. Third-Party Content</h2>
      <p>
        Certain pages on the Website embed third-party content, such as a Google Maps location for the Project or
        embedded videos. These third parties may set their own cookies when you interact with such embedded content,
        in accordance with their own privacy and cookie policies, which we encourage you to review.
      </p>

      <h2>4. Managing Cookies</h2>
      <p>
        Most web browsers allow you to control cookies through their settings, including blocking or deleting
        cookies. Please note that if you disable strictly necessary cookies, some parts of the Website (such as
        enquiry forms) may not function correctly. You can find instructions for managing cookies in the help section
        of your browser.
      </p>

      <h2>5. Changes to This Policy</h2>
      <p>
        We may update this Cookie Policy from time to time to reflect changes in the cookies we use or for other
        operational, legal, or regulatory reasons. The updated Policy will be posted on this page with a revised
        &quot;Last updated&quot; date.
      </p>

      <h2>6. Contact Us</h2>
      <p>
        If you have questions about our use of cookies, please contact us at:
      </p>
      <p>
        Madhu Group<br />
        Monarch by Madhu Group<br />
        NH-16, Opp. Happy Resorts, Atmakur, Mangalagiri, Andhra Pradesh<br />
        Email: <a href="mailto:sales@madhuigroup.com">sales@madhuigroup.com</a>
      </p>
    </LegalPageLayout>
  );
}
