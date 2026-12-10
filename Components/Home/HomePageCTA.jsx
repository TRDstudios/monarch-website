"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ContactModal, RequestCallForm } from "@/Components/Forms/ContactForms";


// Client component that handles the homepage CTA interactions:
// - "Schedule Site View" button -> router.push to /contactus?tab=siteVisit
// - "Request Callback" button -> opens ContactModal
// Extracted from app/page.js so the homepage can be a server component.
export default function HomePageCTA() {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
   
      <ContactModal open={openModal} onClose={() => setOpenModal(false)}>
        <RequestCallForm onClose={() => setOpenModal(false)} />
      </ContactModal>
    </>
  );
}
