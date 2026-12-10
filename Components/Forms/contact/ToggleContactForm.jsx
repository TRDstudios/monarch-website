"use client";

import { useState } from "react";
import EnquiryForm from "./EnquiryForm";
import FormCard from "./FormCard";
import FormTabs from "./FormTabs";
import SiteVisitForm from "./SiteVisitForm";

export default function ToggleContactForm({ defaultTab = "enquiry" }) {
  const [active, setActive] = useState(defaultTab);

  return (
    <FormCard>
      <FormTabs active={active} onChange={setActive} />
      {active === "enquiry" ? <EnquiryForm showTabs={false} /> : <SiteVisitForm showTabs={false} />}
    </FormCard>
  );
}

