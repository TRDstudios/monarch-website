"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import CommonButton from "../CommonButton";
import CommonButton2 from "../CommonButton2";
import { useRouter } from "next/navigation";
import { BrochureForm, ContactModal } from "../Forms/ContactForms";

export default function Hero() {
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);

  const handlePrimarybuttonClick = () => {
    router.push("/projects");
  };

  const handleSecondarybuttonClick = () => {
    setOpenModal(true);
  };

  return (
    <>
    <section className="bg-white overflow-hidden">
  <div className="mx-auto mt-15">
    <div className="flex flex-col w-full">

      {/* ==========================================
          TOP CONTENT (normal flow, never overlaps image)
      =========================================== */}
      <div
        className="
          relative
          z-10
          flex
          flex-col
          items-center
          text-center
          px-5
          pt-10
          pb-8
          sm:pt-12
          sm:pb-10
          md:pt-12
          md:pb-10
          lg:pt-12
          lg:pb-12
          xl:pt-14
        "
      >
        <h2
          className="hero-headline-in max-w-[1150px] text-[#2B2B2B] text-[25px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[34px] md:text-[40px] lg:text-[54px] xl:text-[58px]"
        >
          <span className="block">
            Some homes are built for today. Others
          </span>
          <span className="block">
            continue to feel right for years to come
          </span>
        </h2>

        {/* BUTTONS */}
        <motion.div
          className="
            mt-7
            flex
            flex-row
            items-center
            justify-center
            gap-2
            sm:mt-8
            sm:gap-3
            md:mt-9
            md:gap-3
            lg:mt-8
          "
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <CommonButton2
            lable="Explore Amenities"
            onclick={handlePrimarybuttonClick}
          />

          <CommonButton
            lable="Download Brochure"
            onclick={handleSecondarybuttonClick}
            hoverClassName="hover:bg-[#ECECEF] hover:text-primary"
          />
        </motion.div>
      </div>

      {/* ==========================================
          HERO IMAGE (sits cleanly BELOW the buttons)
      =========================================== */}
      <motion.div
        className="relative w-full aspect-[1535/1068] max-h-[820px] overflow-hidden"
        initial={{
          opacity: 0,
          scale: 1.08,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 2.2,
          delay: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image
          src="/home/homebanner1.webp"
          alt="Monarch luxury residential complex"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-top"
        />
      </motion.div>

    </div>
  </div>
</section>

      <ContactModal
        open={openModal}
        onClose={() => setOpenModal(false)}
      >
        <BrochureForm onClose={() => setOpenModal(false)} />
      </ContactModal>
    </>
  );
}