


"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const highlights = [
  {
    id: 1,
    title: "Fully Equipped Air Conditioned GYM",
    description: "A cool, modern gym for comfortable daily workouts.",
    image: "/lifestyle/lf1nn.webp",
  },
  {
    id: 2,
    title: "Clinic",
    description: "On-site healthcare support for everyday peace of mind.",
    image: "/lifestyle/lf2.webp",
  },
  {
    id: 3,
    title: "Indoor Games",
    description: "A lively indoor space for games, fun, and connection.",
    image: "/lifestyle/lf3n.png",
  },
  {
    id: 4,
    title: "Amphitheater",
    description: "An open-air stage for performances and gatherings.",
    image: "/lifestyle/lf4.webp",
  },
  {
    id: 5,
    title: "Badminton Court",
    description: "A dedicated court designed for energetic everyday play.",
    image: "/lifestyle/lf5.webp",
  },
  {
    id: 6,
    title: "Exquisite Landscape With Tot-Lot",
    description: "Landscaped greens with a safe, playful space for children.",
    image: "/lifestyle/lf4n.png",
  },
];
export default function ProjectHighlights() {
  const router = useRouter();

  return (
    <section className="w-full bg-white py-10 lg:py-[62px]">
      <div className="w-full px-5 lg:px-10 xl:px-20">

        {/* ================= HEADER ================= */}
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
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-6
            flex
            items-center
            justify-between
            gap-4
            md:mb-8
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
            What makes a home worth choosing?
          </h2>

          <button
            type="button"
            onClick={() => router.push("/projects")}
            className="
              pill-btn
              shrink-0
              whitespace-nowrap
              px-3
              py-2
              text-[12px]
              md:px-6
              md:py-3
              md:text-sm
            "
          >
            Explore Amenities
          </button>
        </motion.div>

        {/* ===================================================== */}
        {/* DESKTOP */}
        {/* 1 2 3 */}
        {/* 4 5 6 */}
        {/* ===================================================== */}

        <div className="hidden md:block">

          {/* FIRST ROW - 1, 2, 3 */}
          <motion.div
            initial={{
              opacity: 0,
              y: 350,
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
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              grid
              w-full
              grid-cols-3
              gap-5
            "
          >
            {highlights.slice(0, 3).map((item) => (
              <HighlightCard
                key={item.id}
                item={item}
              />
            ))}
          </motion.div>

          {/* SECOND ROW - 4, 5, 6 */}
          <motion.div
            initial={{
              opacity: 0,
              y: 350,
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
              delay: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-5
              grid
              w-full
              grid-cols-3
              gap-5
            "
          >
            {highlights.slice(3, 6).map((item) => (
              <HighlightCard
                key={item.id}
                item={item}
              />
            ))}
          </motion.div>

        </div>

        {/* ===================================================== */}
        {/* MOBILE */}
        {/* 1 2 */}
        {/* 3 4 */}
        {/* 5 6 */}
        {/* ===================================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-3
            md:hidden
          "
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.id}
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
                amount: 0.08,
              }}
              transition={{
                duration: 0.8,
                delay: Math.floor(index / 2) * 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <HighlightCard item={item} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ===================================================== */
/* CARD */
/* ===================================================== */

function HighlightCard({ item }) {
  return (
    <div
      className="
        group
        relative
        aspect-[1.18/1]
        overflow-hidden
        rounded-[10px]
      "
    >
      {/* IMAGE */}
      <Image
        src={item.image}
        alt={item.title}
        fill
        quality={90}
        sizes="
          (max-width: 768px) 50vw,
          33vw
        "
        className="
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-105
        "
      />

      {/* DARK OVERLAY */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/75
          via-black/30
          to-black/10
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* TEXT */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          translate-y-3
          p-2
          text-white
          opacity-0
          transition-all
          duration-500
          ease-out
          group-hover:translate-y-0
          group-hover:opacity-100
          sm:p-3
          md:p-4
        "
      >
        <h3
          className="
            text-[10px]
            font-medium
            leading-tight
            sm:text-[12px]
            md:text-[16px]
          "
        >
          {item.title}
        </h3>

        <p
          className="
            mt-1
            hidden
            text-[10px]
            leading-[1.4]
            text-white/95
            sm:block
            md:text-[14px]
          "
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}