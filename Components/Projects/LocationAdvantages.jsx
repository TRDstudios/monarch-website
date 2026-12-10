"use client";

import { useState } from "react";
import useBodyScrollLock from "@/Components/useBodyScrollLock";
import Modal from "react-modal";
import { motion } from "framer-motion";
import LocationCard from "../LocationCard";
import { BrochureForm } from "../Forms/ContactForms";
import "swiper/css";

if (typeof window !== "undefined") {
  Modal.setAppElement("body");
}

const locations = [
  {
    id: 1,
    image: "/projects/la1.webp",
    imageWidth: 727,
    imageHeight: 545,
    title: "Vijayawada Airport",
    description: "30 min drive - 11 km",
  },
  {
    id: 2,
    image: "/projects/la2.webp",
    imageWidth: 537,
    imageHeight: 358,
    title: "PVP Mall",
    description: "15 min drive - 9.5 km",
  },
  {
    id: 3,
    image: "/projects/la3.webp",
    imageWidth: 537,
    imageHeight: 358,
    title: "The Gateway Hotel",
    description: "15 min drive - 9.5 km",
  },
  {
    id: 4,
    image: "/projects/la4.webp",
    imageWidth: 727,
    imageHeight: 545,
    title: "K.L University",
    description: "10 min drive - 6 km",
  },
  {
    id: 5,
    image: "/projects/la5.webp",
    imageWidth: 592,
    imageHeight: 740,
    title: "Kanaka Durga Temple",
    description: "45 min drive - 14 km",
  },
  {
    id: 6,
    image: "/projects/la6.webp",
    imageWidth: 727,
    imageHeight: 545,
    title: "Hailand Resorts",
    description: "12 mins - 7 kms",
  },
  {
    id: 7,
    image: "/projects/la7.webp",
    imageWidth: 537,
    imageHeight: 358,
    title: "Kanaka Durga Varadhi",
    description: "15 min drive - 7.7 km",
  },
  {
    id: 8,
    image: "/projects/la8.webp",
    imageWidth: 537,
    imageHeight: 358,
    title: "AIIMS",
    description: "5 min drive - 3 km",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function LocationAdvantages() {
  const [openModal, setOpenModal] = useState(false);
  useBodyScrollLock(openModal);

  const handleSecondarybuttonClick = () => {
    setOpenModal(true);
  };

  return (
    // IMPORTANT: removed overflow-hidden from this section
    <section className="py-10 lg:py-[62px]">
      <div>

        {/* ================================
            HEADING
        ================================= */}
        <div className="mx-auto  px-5 text-left lg:px-10 xl:px-20">
          <motion.h2
            initial={{ opacity: 0, y: 120 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.9,
              ease,
            }}
            className="common-heading mt-6"
          >
            Connected to everything that matters.
          </motion.h2>
        </div>

        {/* ================================
            LOCATION IMAGES
        ================================= */}
        <div className="mt-14 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 180 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{
              duration: 1,
              delay: 0.15,
              ease,
            }}
            className="marquee-track"
          >
            {[1, 2].map((_, index) => (
              <div
                key={index}
                className="marquee-group items-center"
              >
                <LocationCard image={locations[0]} />

                <div className="flex flex-col gap-5">
                  <LocationCard image={locations[1]} />
                  <LocationCard image={locations[2]} />
                </div>

                <LocationCard image={locations[3]} />

                <LocationCard image={locations[4]} />
                <LocationCard image={locations[5]} />

                <div className="flex flex-col gap-5">
                  <LocationCard image={locations[6]} />
                  <LocationCard image={locations[7]} />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ================================
            DESCRIPTION + BUTTON
        ================================= */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease,
          }}
          className="
            mx-auto
            mt-16
            flex
            max-w-[1440px]
            flex-col
            gap-8
            px-5
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:px-10
            xl:px-20
          "
        >
          {/* TEXT */}
          <p className="max-w-3xl text-[#444] leading-10">
            Situated on the Vijayawada to Guntur Highway, Monarch keeps
            schools, healthcare, workplaces and everyday conveniences within
            easy reach.
          </p>

          {/* BUTTON */}
          <button
            type="button"
            onClick={handleSecondarybuttonClick}
            className="
              w-full
              shrink-0
              rounded-[9px]
              bg-primary
              px-6
              py-3
              text-[20px]
              font-medium
              text-white
              transition-opacity
              hover:opacity-90
              sm:w-auto
            "
          >
            Download Floor Plan
          </button>
        </motion.div>

        {/* ================================
            MODAL
        ================================= */}
        <Modal
          isOpen={openModal}
          onRequestClose={() => setOpenModal(false)}
          shouldCloseOnOverlayClick={true}
          shouldCloseOnEsc={true}
          className="
            mx-auto
            w-[90%]
            max-w-lg
            rounded-2xl
            shadow-2xl
            outline-none
          "
          overlayClassName="
            fixed
            inset-0
            z-[9999]
            flex
            items-center
            justify-center
            bg-black/60
          "
        >
          <BrochureForm
            onClose={() => setOpenModal(false)}
          />
        </Modal>
      </div>
    </section>
  );
}