"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function CarouselCard({
  item,
  index = 0,
  onHover,
}) {
  // Safety check
  if (!item || !item.image) {
    return null;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 180,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.05,
      }}
      transition={{
        duration: 0.9,
        delay: (index % 3) * 0.25,
        ease,
      }}
      onMouseEnter={onHover}
      className="
        group
        relative
        h-[420px]
        w-[300px]
        shrink-0
        cursor-pointer
        overflow-hidden
        rounded-sm

        sm:h-[520px]
        sm:w-[350px]

        lg:h-[622px]
        lg:w-[500px]
      "
    >
      <Image
        src={item.image}
        alt={item.title || ""}
        fill
        sizes="
          (max-width: 640px) 300px,
          (max-width: 1024px) 350px,
          500px
        "
        className="
          object-cover
          transition-transform
          duration-700
          ease-out
          group-hover:scale-105
        "
      />

      <div
        className="
          absolute
          inset-0
          bg-black/0
          transition-colors
          duration-500
          group-hover:bg-black/10
        "
      />
    </motion.div>
  );
}