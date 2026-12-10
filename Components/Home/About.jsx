"use client";

import { motion } from "framer-motion";
import InfiniteCarousel from "../InfiniteCarousal";
import CommonButton2 from "../CommonButton2";
import { useRouter } from "next/navigation";

const projects = [
  {
    id: 1,
    image: "/home/abln1.webp",
    title: "Experience based design for daily life.",
    description:
      "With 150+ families already calling our homes their own, Madhu Group excels in construction. Our quality and innovation set us apart. We focus on thoughtful planning and sustainable development. Trust us to build lasting spaces.",
  },
  {
    id: 2,
    image: "/home/ab2.webp",
    title: "Designed For Modern Living",
    description:
      "Thoughtfully designed homes crafted with comfort, greenery, and contemporary architecture for every family.",
  },
  {
    id: 3,
    image: "/home/ab3.webp",
    title: "Designed For Modern Living",
    description:
      "Thoughtfully designed homes crafted with comfort, greenery, and contemporary architecture for every family.",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function AboutSection() {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push("/ourstory");
  };

  return (
    <section className="bg-[#ffffff] py-10 lg:py-[62px]">
      <div className="mx-auto grid grid-cols-1 gap-10 ps-5 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-16 lg:ps-10 xl:gap-20 xl:ps-20">

        {/* =================================================
            LEFT CONTENT
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 100,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.9,
            delay: 0,
            ease,
          }}
          className="flex w-full flex-col"
        >
          <h2 className="text-[22px] font-medium leading-[1.15] tracking-[-0.03em] text-[#2B2B2B] sm:text-[34px] md:text-[42px] lg:text-[48px]">
            Experience based design
            <br />
            for daily life
          </h2>

          <p className="mt-5 text-[14px] leading-[1.5] text-[#2B2B2B] sm:mt-8 sm:text-[20px]">
            {projects[0].description}
          </p>

          {/* BUTTON */}

          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease,
            }}
            className="mt-8 sm:mt-10 lg:mt-12"
          >
            <CommonButton2
              lable="Learn About Madhu Group"
              onclick={handleButtonClick}
            />
          </motion.div>
        </motion.div>

        {/* =================================================
            RIGHT CAROUSEL
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: 120,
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
            duration: 1,
            delay: 0.15,
            ease,
          }}
          className="min-w-0 w-full"
        >
          <InfiniteCarousel
            items={projects}
          />
        </motion.div>

      </div>
    </section>
  );
}