"use client";

import TestimonialCarousel from "./CircularTestimonal";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const stats = [
  {
    value: "150+",
    label: "Families Already Call It Home",
  },
  {
    value: "567",
    label: "Residences",
  },
  {
    value: "4.96",
    label: "Acres",
  },
  {
    value: "75%",
    label: "Open Space",
  },
  {
    value: "20,000",
    label: "sq.ft Clubhouse",
  },
];
export default function MadhuGroupLegacy() {
  return (
    <section
      className="
        w-full
        overflow-hidden
        bg-white
        py-10
        md:py-14
        lg:py-[62px]" >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10 xl:px-20">
        <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[40%_60%] lg:items-stretch lg:gap-0">
          {/* =================================================
              LEFT SIDE
          ================================================== */}

          <div
            className="
              flex
              h-full
              w-full
              max-w-[600px]
              flex-col
              justify-center
              lg:pr-8
              xl:pr-12
            "
          >
            {/* TITLE */}

            {/* <motion.h2
              initial={{
                opacity: 0,
                x: -180,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-[500px] text-[28px] font-medium leading-[1.15]tracking-[-0.03em] text-[#2B2B2B] sm:text-[32px]md:text-[36px] lg:text-[38px] xl:text-[38px]">
A good home gives you space. A great community gives you more.
              {/* <br className="hidden sm:block" /> */}
{/* Set against green hills in Mangalagiri, Monarch brings the comforts of a private home and the warmth of a shared neighbourhood together.
There is space for a child’s next game, a grandparent’s quiet moment and a family’s everyday rituals. With open grounds and a clubhouse at its heart, life extends well beyond your front door.
            </motion.h2> */} 

            {/* DESCRIPTION */}

            <motion.p
              initial={{
                opacity: 0,
                y: 180,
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
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                mt-4
                max-w-[520px]
                text-[13px]
                leading-[1.65]
                text-[#444444]

                sm:text-[14px]

                md:mt-5
                md:text-[15px]
                md:leading-[1.7]
                lg:mt-6
                lg:pb-[50px]
                lg:text-[18px]
                lg:leading-[1.65]
                xl:text-[18px]
              "
            >
              A good home gives you space. A great community gives you more.

Set against green hills in Mangalagiri, Monarch brings the comforts of a private home and the warmth of a shared neighbourhood together.

There is space for a child’s next game, a grandparent’s quiet moment and a family’s everyday rituals. With open grounds and a clubhouse at its heart, life extends well beyond your front door.
              {/* Monarch has developed residential, commercial, and
              hospitality projects across South India, focusing on planning,
              execution, and relationships. */}
            </motion.p>

            {/* =================================================
                STATS
            ================================================== */}

            <div
              className="
                mt-7
                grid
                max-w-[500px]
                grid-cols-2
                gap-3

                sm:mt-8
                sm:gap-4

                md:mt-9

                lg:mt-10
              "
            >
              {stats.map((item, index) =>
  item.value === "4.96" ? (
    <div
      key={item.label}
      className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-[#fafafa] px-6 py-8 text-center"
    >
      <h3 class="text-[38px] font-medium leading-none tracking-[-0.03em] text-[#2B2B2B]  sm:text-[42px] md:text-[48px] lg:text-[62px] xl:text-[62px]">
        {item.value}
      </h3>
      <p class=" mt-2 text-center text-[12px] font-medium leading-tight text-[#2B2B2B]  sm:text-[13px] md:text-[15px] lg:text-[18px] xl:text-[18px] ">{item.label}</p>
    </div>
  ) : (
    <StatCounter
      key={item.label}
      value={item.value}
      label={item.label}
      delay={index * 150}
    />
  )
)}
              {/* {stats.map((item, index) => (
                <StatCounter
                  key={item.label}
                  value={item.value}
                  label={item.label}
                  delay={index * 150}
                />
              ))} */}
            </div>
          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 220,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 1.15,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              h-full
              min-w-0
              w-full
              lg:pl-4
              xl:pl-6
            "
          >
            <div className="h-full w-full">
              <TestimonialCarousel />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* =================================================
   COUNT UP
================================================= */

function StatCounter({ value, label, delay = 0 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = parseInt(
      value.replace(/,/g, ""),
      10
    );

    let animationFrame;
    let startTime = null;

    const duration = 1800;

    const animate = (currentTime) => {
      if (startTime === null) {
        startTime = currentTime;
      }

      const elapsed =
        currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(
        target * easedProgress
      );

      setCount(currentValue);

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    const timer = setTimeout(() => {
      animationFrame =
        requestAnimationFrame(animate);
    }, delay);

    return () => {
      clearTimeout(timer);

      if (animationFrame) {
        cancelAnimationFrame(
          animationFrame
        );
      }
    };
  }, [value, delay]);

  const suffix = value.replace(
    /[0-9,]/g,
    ""
  );

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 80,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        flex
        min-h-[100px]
        flex-col
        items-center
        justify-center
        rounded-[9px]
        border
        border-[#E3E3E3]
        bg-[#FAFAFA]
        px-2
        py-4

        sm:min-h-[110px]
        md:min-h-[125px]
        lg:min-h-[135px]
        xl:min-h-[145px]
      "
    >
      <h3
        className="
          text-[38px]
          font-medium
          leading-none
          tracking-[-0.03em]
          text-[#2B2B2B]

          sm:text-[42px]
          md:text-[48px]
          lg:text-[62px]
          xl:text-[62px]
        "
      >
        {count.toLocaleString()}
        {suffix}
      </h3>

      <p
        className="
          mt-2
          text-center
          text-[12px]
          font-medium
          leading-tight
          text-[#2B2B2B]

          sm:text-[13px]
          md:text-[15px]
          lg:text-[18px]
          xl:text-[18px]
        "
      >
        {label}
      </p>
    </motion.div>
  );
}