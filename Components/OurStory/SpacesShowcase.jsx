"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const spaces = [
  {
    title: "Swimming Pool",
    description: "Enjoy stunning skyline views from our rooftop pool.",
    image: "/lifestyle/am1.webp",
  },
  {
    title: "Cycling Track",
    description: "Ride on cycling paths for fitness and leisure.",
    image: "/lifestyle/am2.webp",
  },
  {
    title: "Jogging Track",
    description:
      "Start your morning with a refreshing run on scenic trails.",
    image: "/lifestyle/am3.webp",
  },
  {
    title: "Badminton Court",
    description:
      "Rally with friends on our courts for casual or competitive games.",
    image: "/lifestyle/ann_webp.webp",
  },
];

export default function SpacesShowcase() {
  const router = useRouter();

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-10 lg:px-10 lg:py-[62px] xl:px-20">

      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between gap-3 md:mb-8">

        <h2 className="section-heading">
          Spaces that bring people together.
        </h2>

        <motion.button
          type="button"
          onClick={() => router.push("/projects")}
          initial={{
            opacity: 0,
            y: 60,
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
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            shrink-0
            rounded-lg
            bg-[#EEEEF2]
            font-medium
            text-[#11143A]
            transition
            hover:bg-[#E4E4E9]
            px-3
            py-2
            text-[11px]
            sm:px-4
            sm:py-2.5
            sm:text-xs
            md:px-6
            md:py-3
            md:text-sm
          "
        >
          Explore Amenities
        </motion.button>
      </div>

      {/* SPACES GRID */}
      <div
        className="
          grid
          grid-cols-2
          gap-x-3
          sm:gap-x-4
          md:grid-cols-4
          md:gap-x-5
        "
      >
        {spaces.map((item, index) => {
          const isOdd = index % 2 === 0;

          return (
            <motion.div
              key={item.title}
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
                amount: 0.12,
              }}
              transition={{
                duration: 0.9,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex min-w-0 flex-col"
            >

              {/* IMAGE */}
              <div
                className={`
                  relative
                  w-full
                  overflow-hidden
                  rounded-md
                  md:rounded-[10px]

                  ${
                    isOdd
                      ? "aspect-[1.5/1]"
                      : "aspect-[1/1.15]"
                  }

                  ${
                    isOdd
                      ? "md:aspect-[1.55/1]"
                      : "md:aspect-[1/1.2]"
                  }
                `}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 767px) 50vw, 25vw"
                  className="
                    object-cover
                    transition-transform
                    duration-500
                    hover:scale-105
                  "
                />
              </div>

              {/* TITLE */}
              <p
                className="
                  mt-2
                  font-semibold
                  leading-[1.2]
                  text-[#2B2B2B]
                  text-[14px]
                  sm:mt-2.5
                  sm:text-[15px]
                  md:mt-3
                  md:text-base
                  lg:text-[20px]
                "
              >
                {item.title}
              </p>

              {/* DESCRIPTION */}
              <p
                className="
                  mt-1.5
                  max-w-[300px]
                  leading-[1.5]
                  text-[#555555]
                  text-[12px]
                  sm:mt-2
                  sm:text-[13px]
                  md:mt-2.5
                  md:text-[13px]
                  lg:text-[18px]
                "
              >
                {item.description}
              </p>

            </motion.div>
          );
        })}
      </div>
    </section>
  );
}