"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: "/ourstory/fi1.png",
      title: "Design Excellence",
      description: "Plan with quality materials and detail.",
    },
    {
      id: 2,
      icon: "/ourstory/fi2.png",
      title: "Community Living",
      description: "Open spaces for families and friendships to grow.",
    },
    {
      id: 3,
      icon: "/ourstory/fi3.png",
      title: "Premium Amenities",
      description: "20,000 sq.ft clubhouse with wellness experiences.",
    },
    {
      id: 4,
      icon: "/ourstory/fi4.png",
      title: "Prime Location",
      description: "On NH-5, near Vijayawada, Guntur, and the airport.",
    },
  ];

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 lg:px-10 lg:py-[62px] xl:px-20">

      {/* Heading */}
      <motion.h2
        initial={{
          opacity: 0,
          x: -150,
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
        className="section-heading"
      >
        Built around what matters most
      </motion.h2>

      {/* Cards */}
      <div className="mt-5 grid grid-cols-2 gap-3 md:mt-8 md:gap-6 lg:grid-cols-4">
        {features.map((item, index) => (
          <motion.div
            key={item.id}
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
              amount: 0.1,
            }}
            transition={{
              duration: 0.9,
              delay: index * 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              flex
              min-h-[185px]
              flex-col
              rounded-[9px]
              border
              border-[#E5E5E5]
              bg-[#F9F9F9]
              p-4

              sm:min-h-[200px]
              sm:p-5

              md:min-h-[230px]
              md:p-7

              lg:min-h-[260px]
              lg:p-8
            "
          >
            {/* Icon */}
            <div
              className="
                flex
                h-8
                w-8
                shrink-0
                items-center
                justify-center
                rounded-[9px]
                bg-white

                sm:h-9
                sm:w-9

                md:h-11
                md:w-11

                lg:h-[62px]
                lg:w-[62px]
              "
            >
              <Image
                src={item.icon}
                alt=""
                width={24}
                height={24}
                className="
                  h-4
                  w-4

                  sm:h-[18px]
                  sm:w-[18px]

                  md:h-5
                  md:w-5

                  lg:h-7
                  lg:w-7
                "
              />
            </div>

            {/* Content */}
            <div className="mt-6 sm:mt-7 md:mt-9 lg:mt-8">
              <h3
                className="
                  text-[13px]
                  font-medium
                  leading-tight
                  text-[#2B2B2B]

                  sm:text-[14px]

                  md:text-[17px]

                  lg:text-2xl
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-2
                  text-[11px]
                  leading-[1.55]
                  text-[#555555]

                  sm:mt-2.5
                  sm:text-xs

                  md:mt-3
                  md:text-sm
                  md:leading-6

                  lg:mt-4
                  lg:text-base
                "
              >
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}