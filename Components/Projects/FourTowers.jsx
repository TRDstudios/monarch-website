"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const towers = [
  {
    id: 1,
    name: "Satavahana + Pallava Tower",
    image: "/projects/satavahana.webp",
    description: "Efficient layouts with everyday comfort.",
    offset: "lg:mt-0",
  },
  {
    id: 2,
    name: "Chola Tower",
    image: "/projects/chola.webp",
    description: "Bright, well-ventilated homes.",
    offset: "lg:mt-10",
  },
  {
    id: 3,
    name: "Vijaya Tower",
    image: "/projects/vijaya.webp",
    description: "Designed for comfortable family living.",
    offset: "lg:mt-0",
  },
  {
    id: 4,
    name: "Vishnu Tower",
    image: "/projects/vishnu.webp",
    description: "Generous residences with added flexibility.",
    offset: "lg:mt-10",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function FourTowers() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto py-10 lg:py-[62px] px-5 sm:px-6 lg:px-10 xl:px-20">

        {/* HEADING */}
        <div className="text-start">
          <h2 className="t-2 max-w-[900px]font-bold text-[28px]sm:text-[32px] md:text-[40px] lg:text-[42px]">
            Four towers. One shared vision.
          </h2>

          <p className="mt-4 md:mt-5 lg:mt-6 text-[#2B2B2B] text-[12px] sm:text-[13px] md:text-[15px] lg:text-[18px] leading-[1.7] md:leading-7">
            Spread across 4.9 acres in Mangalagiri, Monarch by Madhu Group
            brings together 567 residences across four thoughtfully planned
            towers, creating a community where homes and open spaces exist in
            balance.
          </p>
        </div>

        {/* =====================================================
            FIRST BIG TOWER — BOTTOM TO TOP
        ====================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 250 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 1,
            ease,
          }}
          className="mt-6 overflow-hidden rounded-[8px] border border-[#E5E5E5] bg-[#F7F7F7] md:mt-8 md:rounded-[10px]"
        >
          <div className="relative w-full overflow-hidden group bg-[#F7F7F7]">
            <Image
              src={towers[0].image}
              alt={towers[0].name}
              width={1440}
              height={555}
              priority
              className="
                w-full
                h-auto
                object-cover
                transition-transform
                duration-500
                group-hover:scale-105
              "
            />
          </div>

          <div className="px-2 py-3 md:px-3 md:py-4">
            <h3
              className="
                font-goudy
                text-[#2B2B2B]
                font-bold
                text-[20px]
                sm:text-[24px]
                md:text-[28px]
                lg:text-[32px]
                leading-tight
              "
            >
              {towers[0].name}
            </h3>

            <p
              className="
                mt-1
                md:mt-2
                text-[#2B2B2B]/80
                text-[11px]
                sm:text-[12px]
                md:text-[15px]
                lg:text-[17px]
                leading-6
                md:leading-7
              "
            >
              {towers[0].description}
            </p>
          </div>
        </motion.div>

        {/* =====================================================
            OTHER 3 TOWERS — DESKTOP
            ONE BY ONE FROM BOTTOM
        ====================================================== */}
        <div className="hidden lg:grid grid-cols-3 gap-8 mt-8">
          {towers.slice(1).map((tower, index) => (
            <motion.div
              key={tower.id}
              initial={{ opacity: 0, y: 250 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.9,
                delay: index * 0.2,
                ease,
              }}
              className={`${tower.offset} min-w-0 self-start overflow-hidden rounded-[8px] border border-[#E5E5E5] bg-[#F7F7F7]`}
            >
              {/* Image */}
              <div className="relative w-full overflow-hidden group bg-[#F7F7F7]">
                <Image
                  src={tower.image}
                  alt={tower.name}
                  width={406}
                  height={555}
                  className="
                    w-full
                    h-auto
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />
              </div>

              {/* Content */}
              <h3
                className="
                  font-goudy
                  text-[#2B2B2B]
                  px-2
                  pt-3
                  text-[24px]
                  lg:text-[30px]
                  font-bold
                  leading-tight
                "
              >
                {tower.name}
              </h3>

              <p
                className="
                  mt-2
                  px-2
                  pb-3
                  text-[#2B2B2B]/80
                  text-[14px]
                  lg:text-[15px]
                  leading-7
                "
              >
                {tower.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* =====================================================
            MOBILE / TABLET
            ONE BY ONE FROM BOTTOM
        ====================================================== */}
        <div className="lg:hidden mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
            {towers.slice(1).map((tower, index) => (
              <motion.div
                key={tower.id}
                initial={{ opacity: 0, y: 250 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.2,
                  ease,
                }}
                className="min-w-0 self-start overflow-hidden rounded-[8px] border border-[#E5E5E5] bg-[#F7F7F7]"
              >
                {/* Image */}
                <div className="relative w-full overflow-hidden group bg-[#F7F7F7]">
                  <Image
                    src={tower.image}
                    alt={tower.name}
                    width={406}
                    height={555}
                    className="
                      w-full
                      h-auto
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />
                </div>

                {/* Title */}
                <h3
                  className="
                    font-goudy
                    text-[#2B2B2B]
                    px-2
                    pt-3
                    text-[23px]
                    sm:text-[26px]
                    md:text-[28px]
                    leading-tight
                  "
                >
                  {tower.name}
                </h3>

                {/* Description */}
                <p
                  className="
                    mt-1.5
                    px-2
                    pb-3
                    text-[#2B2B2B]/80
                    text-[12px]
                    sm:text-[13px]
                    md:text-[14px]
                    leading-6
                  "
                >
                  {tower.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}