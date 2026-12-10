"use client"
import React, { useState } from "react";
import PageBanner from "@/Components/PageBanner";
import PageDescription from "@/Components/PageDescription";
import CommonSiteVisit from "@/Components/CommonSiteVisit";
import FourTowers from "@/Components/Projects/FourTowers";
import FloorPlans from "@/Components/Projects/FloorPlans";
import ProjectAmenitiesPreview from "@/Components/Projects/ProjectAmenitiesPreview";
import EverydayConvenience from "@/Components/Projects/EverydayConvenience";
import LocationAdvantages from "@/Components/Projects/LocationAdvantages";
import { useRouter } from "next/navigation";
import { ContactModal,RequestCallForm } from "@/Components/Forms/ContactForms";
import Clubhouse from "@/Components/Projects/Clubhouse";
import Outdoor from "@/Components/Projects/Outdoor";
export default function ProjectsClientPage() {
  const router = useRouter()
  const [openModal, setOpenModal] = useState(false)

  const handlePrimarybuttonClick = () => {
    router.push("/contactus?tab=siteVisit");
  };

  const handleSecondarybuttonClick = () => {
    setOpenModal(true)
  }
  return (

    <>

      <PageBanner title="A home extends beyond its four walls" bgImage="/home/hero1.webp" bgImageMobile="/home/hero1-mobile.webp" />
     
      <PageDescription
        description="Spread across 4.9 acres in Mangalagiri, Monarch by Madhu Group brings together 567 residences across four thoughtfully planned towers, creating a community where homes and open spaces exist in balance."
      />
         <Clubhouse/>
      <FourTowers />
      <FloorPlans />
  
      <Outdoor/>
      <EverydayConvenience />
      <LocationAdvantages />
      {/* <CommonSiteVisit
        image="/home/commonsitevisit.webp"
        title={`Some decisions are better experienced than explained`}
        description="Visit Monarch and explore the community at your own pace. Our team will be happy to guide you through every step."
        primaryButtonText="Schedule Site view"
        secondaryButtonText="Request Callback"
        onPrimaryClick={handlePrimarybuttonClick}
        onSecondaryClick={handleSecondarybuttonClick}
      /> */}
      <div className="flex item-center justify-center">
        <ContactModal open={openModal} onClose={() => setOpenModal(false)}>
          <RequestCallForm onClose={() => setOpenModal(false)} />
        </ContactModal>
      </div>
    </>

  );
}
