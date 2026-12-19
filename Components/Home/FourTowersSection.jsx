"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function FourTowersSection() {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push("/projects");
  };

  return (
    <section
      className="
        mx-auto
        px-5
        py-10
        lg:px-10
        lg:py-[62px]
        xl:px-20
      "
    >
      {/* =====================================================
          ANIMATED CONTENT
      ====================================================== */}
      <motion.div
        initial={{
          opacity: 0,
          y: 250,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.05,
        }}
        transition={{
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* =====================================================
            HEADING + BUTTON
        ====================================================== */}
        <div
          className="
            mb-5
            md:mb-7
            lg:mb-8
          "
        >
          <div
            className="
              mb-3
              flex
              items-center
              justify-between
              gap-4
              md:mb-8
            "
          >
            <h2 className="section-heading">
              Five towers. One shared vision.
            </h2>

            <button
              type="button"
              onClick={handleButtonClick}
              className="pill-btn shrink-0"
            >
              See all towers
            </button>
          </div>
        </div>

        {/* =====================================================
            TOWER CARD
        ====================================================== */}
        <div
          className="
            overflow-hidden
            rounded-[8px]
            border
            border-[#E5E5E5]
            bg-[#F7F7F7]
            md:rounded-[9px]
          "
        >
          {/* =====================================================
              IMAGE
          ====================================================== */}
          <div
            className="
              relative
              aspect-[1280/555]
              w-full
            "
          >
            <Image
              src="/projects/satavahana.webp"
              alt="Satavahana Tower"
              fill
              sizes="
                (max-width: 640px) 100vw,
                (max-width: 1024px) 100vw,
                1280px
              "
              className="object-cover"
            />
          </div>

          {/* =====================================================
              CONTENT
          ====================================================== */}
          <div
            className="
              px-2.5
              py-3
              sm:px-4
              sm:py-4
              md:px-6
              md:py-5
              lg:px-7
              lg:py-5
            "
          >
            <h3
              className="
                font-goudy
                text-[18px]
                font-bold
                leading-[1.15]
                text-[#2B2B2B]
                sm:text-[20px]
                md:text-[26px]
                lg:text-[30px]
              "
            >
              Satavahana + Pallava Tower
            </h3>

            <p
              className="
                mt-1
                text-[11px]
                leading-[1.5]
                text-[#2B2B2B]/80
                sm:text-[12px]
                md:mt-2
                md:text-[14px]
                lg:text-[15px]
              "
            >
              Efficient layouts with everyday comfort.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}