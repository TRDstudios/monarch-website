"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import {
  BrochureForm,
  ContactModal,
} from "@/Components/Forms/ContactForms";

const homeTypes = [
  {
    id: 1,
    bhk: "2BHK",
    image: "/projects/S1.webp",
    description:
      "Smartly planned compact homes with efficient layouts, modern finishes, and sun-filled living spaces",
    specs: [
      { label: "Carpet Area", value: "676.84 – 813.33 sq. ft." },
      { label: "Balcony + Utility Area", value: "67.92 – 173.19 sq. ft." },
      { label: "Super Built-up Area", value: "1072 – 1344 sq. ft." },
    ],
    entrances: ["East Facing", "West Facing"],
  },
  {
    id: 2,
    bhk: "3BHK",
    image: "/projects/S2.webp",
    description:
      "Spacious family residences offering generous living areas, dedicated utility space, and elegant interiors",
    specs: [
      { label: "Carpet Area", value: "1050.46 – 1134.10 sq. ft." },
      { label: "Balcony + Utility Area", value: "125.51 – 263.18 sq. ft." },
      { label: "Super Built-up Area", value: "1645 – 1954 sq. ft." },
    ],
    entrances: ["West Facing"],
  },
];

export default function HomeTypesSection() {
  const router = useRouter();
  const [brochureOpen, setBrochureOpen] = useState(false);

  const handleExploreFloorPlans = () => {
    router.push("/projects");
  };

  const handleOpenBrochure = () => {
    setBrochureOpen(true);
  };

  const handleCloseBrochure = () => {
    setBrochureOpen(false);
  };

  return (
    <section
      className="
        mx-auto
        px-5
        pb-10
        pt-14
        sm:px-6
        md:px-8
        lg:px-10
        lg:py-[62px]
        xl:px-20
      "
    >
      {/* =====================================================
          HEADER
      ====================================================== */}
      <div
        className="
          mb-6
          flex
          items-center
          justify-between
          gap-4
          md:mb-10
          lg:mb-8
        "
      >
        <h2
          className="
            section-heading
            text-[24px]
            text-[#2B2B2B]
            md:text-[36px]
            lg:text-[42px]
          "
        >
          Homes that fit the way you live.
        </h2>

        <button
          type="button"
          onClick={handleExploreFloorPlans}
          className="
            pill-btn
            shrink-0
            whitespace-nowrap
            px-3
            py-2
            text-[12px]
            md:px-9
            md:py-[18px]
            md:text-[20px]
          "
        >
          Explore Floor Plans
        </button>
      </div>

      {/* =====================================================
          HOME CARDS
          Animation starts when scrolling to this section
      ====================================================== */}
      <motion.div
        initial={{
          opacity: 0,
          y: 300,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          grid
          grid-cols-1
          gap-5
          md:grid-cols-2
          md:gap-6
        "
      >
        {homeTypes.map((home) => (
          <div
            key={home.id}
            className="
              overflow-hidden
              rounded-[9px]
              border
              border-[#E3E3E3]
              bg-white
            "
          >
            {/* =================================================
                IMAGE
            ================================================== */}
            <div className="relative aspect-[737/435] w-full overflow-hidden">
              <Image
                src={home.image}
                alt={`${home.bhk} floor plan`}
                fill
                quality={90}
                sizes="
                  (max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw,
                  50vw
                "
                className="
                  object-cover
                  transition-transform
                  duration-500
                  hover:scale-[1.02]
                "
              />
            </div>

            {/* =================================================
                CONTENT
            ================================================== */}
            <div
              className="
                p-2.5
                sm:p-3
                md:p-4
                lg:p-[10px]
                xl:p-2.5
              "
            >
              {/* BHK */}
              <h3
                className="
                  text-[18px]
                  font-medium
                  leading-none
                  text-[#2B2B2B]
                  sm:text-[18px]
                  md:text-[24px]
                  lg:text-[32px]
                "
              >
                {home.bhk}
              </h3>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-3
                  line-clamp-2
                  text-[12px]
                  leading-[1.5]
                  text-[#444444]
                  sm:text-[12px]
                  md:mt-3
                  md:text-[12px]
                  lg:text-[18px]
                  xl:text-[18px]
                "
              >
                {home.description}
              </p>

              {/* =================================================
                  PROPERTY DETAILS
              ================================================== */}
              <div className="mt-3 md:mt-4">
                {home.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="
                      flex
                      items-center
                      justify-between
                      border-b
                      border-[#DCDCDC]
                      py-2
                      first:pt-0
                      md:py-2.5
                    "
                  >
                    <span
                      className="
                        text-[12px]
                        text-[#2B2B2B]
                        sm:text-[11px]
                        md:text-[11px]
                        lg:text-[16px]
                      "
                    >
                      {spec.label}
                    </span>

                    <span
                      className="
                        text-[12px]
                        font-medium
                        text-[#2B2B2B]
                        sm:text-[11px]
                        md:text-[11px]
                        lg:text-[18px]
                      "
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}

                {/* FLAT MAIN ENTRANCE */}
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-3
                    pt-2
                    md:pt-2.5
                  "
                >
                  <span
                    className="
                      shrink-0
                      text-[12px]
                      text-[#2B2B2B]
                      sm:text-[11px]
                      md:text-[11px]
                      lg:text-[16px]
                    "
                  >
                    Flat Main Entrance
                  </span>

                  <div className="flex flex-wrap justify-end gap-1">
                    {home.entrances.map((entrance) => (
                      <span
                        key={entrance}
                        className="
                          whitespace-nowrap
                          rounded-full
                          bg-[#47AD69]/10
                          px-2
                          py-1
                          text-[9px]
                          font-medium
                          leading-none
                          text-[#47AD69]
                          sm:text-[10px]
                          md:text-[10px]
                          lg:text-[12px]
                        "
                      >
                        {entrance}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* =================================================
                  DOWNLOAD BROCHURE
              ================================================== */}
              <button
                type="button"
                onClick={handleOpenBrochure}
                className="
                  mt-3
                  w-full
                  rounded-[7px]
                  bg-[#F0F0F2]
                  px-2
                  py-2.5
                  text-[14px]
                  font-medium
                  text-[#0F1238]
                  transition
                  hover:bg-[#E8E8EA]
                  sm:py-3
                  sm:text-[14px]
                  md:mt-4
                  md:py-3.5
                  md:text-[14px]
                  lg:text-[18px]
                "
              >
                Download Brochure
              </button>
            </div>
          </div>
        ))}
      </motion.div>

      {/* =====================================================
          BROCHURE MODAL
      ====================================================== */}
      <ContactModal
        open={brochureOpen}
        onClose={handleCloseBrochure}
      >
        <BrochureForm onClose={handleCloseBrochure} />
      </ContactModal>
    </section>
  );
}