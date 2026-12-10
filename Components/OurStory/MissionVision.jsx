"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const blocks = [
  {
    label: "Mission",
    heading:
      "Proudly call it home. Designed with care, built with purpose. Every detail reflects you.",
    description:
      "Every decision is guided by one simple idea to create homes that feel comfortable, functional and thoughtfully designed for everyday living.",
    image: "/ourstory/mission.webp",
    alt: "Mission teamwork at Monarch",
  },
  {
    label: "Vision",
    heading:
      "Building communities that stand the test of time",
    description:
      "Places where families feel connected, children grow up and every home continues to hold its value for years to come.",
    image: "/ourstory/vision.webp",
    alt: "Vision planning at Monarch",
  },
];

export default function MissionVision() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 md:py-14 lg:px-10 lg:py-[62px] xl:px-20">
      
      <div className="space-y-8 md:space-y-12 lg:space-y-[26px]">

        {blocks.map((block, index) => (
          <motion.div
            key={block.label}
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
              amount: 0.08,
            }}
            transition={{
              duration: 1.1,
              delay: index * 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              grid
              grid-cols-1
              items-start
              gap-5
              lg:grid-cols-[1fr_1fr]
              lg:gap-5
            "
          >

            {/* =========================
                LEFT IMAGE + DESCRIPTION
            ========================== */}

            <div className="w-full">

              <div
                className="
                  relative
                  aspect-[1.66/1]
                  w-full
                  overflow-hidden
                  rounded-[8px]
                  md:rounded-[9px]
                "
              >
                <Image
                  src={block.image}
                  alt={block.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <p
                className="
                  mt-2
                  max-w-[650px]
                  text-[12px]
                  leading-[1.65]
                  text-[#444444]
                  sm:text-[13px]
                  md:mt-3
                  md:text-[14px]
                  lg:text-[20px]
                "
              >
                {block.description}
              </p>

            </div>

            {/* =========================
                RIGHT CONTENT
            ========================== */}

            <div
              className="
                flex
                flex-col
                justify-start
                pt-0
                lg:pt-0
              "
            >

              <span
                className="
                  text-[12px]
                  font-medium
                  leading-none
                  text-primary
                  sm:text-[13px]
                  md:text-[14px]
                  lg:text-[24px]
                "
              >
                {block.label}
              </span>

              <h2
                className="
                  mt-3
                  max-w-[650px]
                  text-[24px]
                  font-medium
                  leading-[1.18]
                  tracking-[-0.025em]
                  text-[#2B2B2B]
                  sm:text-[28px]
                  md:mt-4
                  md:text-[32px]
                  lg:text-[42px]
                  xl:text-[42px]
                "
              >
                {block.heading}
              </h2>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}