"use client";

import { useState } from "react";
import Image from "next/image";

export default function LocationCard({
  image,
  className = "",
}) {
  const [active, setActive] = useState(false);

  const toggleCard = () => {
    setActive((prev) => !prev);
  };

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-sm group cursor-pointer ${className}`}
      onClick={toggleCard}
    >
      <Image
        src={image.image}
        alt={image.title}
        width={image.imageWidth}
        height={image.imageHeight}  
        sizes="(max-width: 767px) 78vw, 727px"
        className={`
          block
          w-[78vw]
          h-auto
          max-w-none
          md:w-auto
          transition-all
          duration-700
          ${
            active
              ? "grayscale-0 scale-105"
              : "grayscale group-hover:grayscale-0 group-hover:scale-105"
          }
        `}
      />

      <div
        className={`
          absolute
          inset-0
          bg-gradient-to-t
          from-black/80
          via-black/20
          to-transparent
          transition-all
          duration-500
          ${
            active
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100"
          }
        `}
      />

      <div
        className={`
          absolute
          bottom-4
          left-4
          right-4
          transition-all
          duration-500
          ${
            active
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0"
          }
        `}
      >
        <h3 className="font-goudy text-[16px] font-medium leading-tight text-white md:text-[20px]">
          {image.title}
        </h3>

        <p className="mt-1 text-[12px] leading-5 text-white/80 md:text-[14px] md:leading-6">
          {image.description}
        </p>
      </div>
    </div>
  );
}
