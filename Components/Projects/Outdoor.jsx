"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const experiences = [
  {
    id: 1,
    title: "Amphitheater",
    image: "/lifestyle/otd1.webp",
    description:
      "Enjoy memorable shows in a beautiful outdoor amphitheater.",
  },
  {
    id: 2,
    title: "Badminton Court",
    image: "/lifestyle/ot2n_webp.webp",
    description:
      "Enjoy spirited rallies on a beautifully appointed badminton court.",
    imageShape: "large",
  },
  {
    id: 3,
    title: "Cricket Court",
    image: "/lifestyle/otd3.webp",
    description:
      "Refine every stroke and delivery in a dedicated cricket practice area.",
  },
  {
    id: 4,
    title: "Cycling Track",
    image: "/lifestyle/otd4.webp",
    imageShape: "large",
    description:
      "Glide along a scenic cycling track designed for leisure and training.",
  },
  {
    id: 5,
    title: "Dedicated Wi-Fi Zone",
    image: "/lifestyle/otd5.webp",
    description: "Stay connected in a dedicated Wi-Fi zone.",
  },
  {
    id: 6,
    title: "Exquisite Landscape With Tot-Lot",
    image: "/lifestyle/ot6n_webp.webp",
    description:
      "Unwind amid lush landscaping while little ones enjoy an elegant tot-lot.",
    imageShape: "large",
  },
  {
    id: 7,
    title: "Giant Chess",
    image: "/lifestyle/otd7.webp",
    description:
      "Indulge in timeless strategy with an impressive outdoor giant chess set.",
  },
  {
    id: 8,
    title: "Half Basketball Court",
    image: "/lifestyle/otd8.webp",
    imageShape: "large",
    description:
      "Enjoy energetic play on a refined, purpose-built half basketball court.",
  },
  {
    id: 9,
    title: "Hop Scotch Jump",
    image: "/lifestyle/otd9.webp",
    description:
      "A charming hopscotch space invites playful moments and active fun.",
  },
  {
    id: 10,
    title: "Party Lawn",
    image: "/lifestyle/otd10.webp",
    description:
      "Host elegant celebrations on a lush, beautifully landscaped party lawn.",
    imageShape: "large",
  },
  {
    id: 11,
    title: "Sand Volleyball Court",
    image: "/lifestyle/otd11.webp",
    description:
      "Serve and rally on a pristine sand volleyball court designed for leisure.",
  },
  {
    id: 12,
    title: "Seating Pavilions",
    image: "/lifestyle/otd12.webp",
    imageShape: "large",
    description:
      "Retreat to shaded seating pavilions crafted for effortless relaxation.",
  },
  {
    id: 13,
    title: "Terrace Party Area",
    image: "/lifestyle/otd13.webp",
    description:
      "Celebrate beneath the open sky in an elevated terrace party setting.",
  },
  {
    id: 14,
    title: "Tennis Court",
    image: "/lifestyle/otd14.webp",
    description:
      "Enjoy singles and doubles play on a well-kept court.",
    imageShape: "large",
  },
  {
    id: 15,
    title: "Skating Rink",
    image: "/lifestyle/ot15n_webp.webp",
    description:
      "Glide with ease across a smooth rink created for graceful recreation.",
  },
  {
    id: 16,
    title: "Pickle Ball Court",
    image: "/lifestyle/otd17.webp",
    imageShape: "large",
    description:
      "Enjoy lively rallies and relaxed social play on a dedicated pickleball court.",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function OutdoorExperiences() {
  return (
    <section className="max-w-[1440px] mx-auto px-5 lg:px-10 xl:px-20 py-16 lg:py-[62px]">

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 120 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.9,
          ease,
        }}
        className="common-heading mt-6 max-w-4xl"
      >
        Spaces that bring people together.
      </motion.h2>

      {/* Experiences */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 mt-12">
        {experiences.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 180 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.8,
              delay: index * 0.12,
              ease,
            }}
            className="group"
          >
            {/* Image */}
            <div
              className={`relative overflow-hidden rounded-[10px] ${
                item.imageShape !== "large"
                  ? "aspect-[1.85/1]"
                  : "aspect-square"
              }`}
            >
              <Image
                src={item.image}
                alt={`${item.title} at Monarch by Madhu Group`}
                fill
                sizes="(min-width: 768px) 260px, 220px"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>

            {/* Title */}
            <h3 className="mt-4 text-xl text-[#2B2B2B] font-bold">
              {item.title}
            </h3>

            {/* Description */}
            <p className="mt-3 text-[#2B2B2B] leading-8">
              “{item.description}”
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}