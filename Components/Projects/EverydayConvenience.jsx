"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

const conveniences = [
  {
    title: "Air Conditioned Multipurpose Hall",
    image: "/lifestyle/ev1.webp",
  },
  {
    title: "Cafeteria",
    image: "/lifestyle/ev2.webp",
  },
  {
    title: "Clinic",
    image: "/lifestyle/ev3.webp",
  },
  {
    title: "Creche",
    image: "/lifestyle/el4.png",
  },
  {
    title: "Department Store",
    image: "/lifestyle/el5.png",
  },
  {
    title: "Fully Equipped GYM",
    image: "/lifestyle/el6.png",
  },
  {
    title: "Guest Room",
    image: "/lifestyle/ev7.webp",
  },
  {
    title: "Home Theater",
    image: "/lifestyle/el8.png",
  },
  {
    title: "Indoor Games",
    image: "/lifestyle/el9.png",
  },
  {
    title: "Library",
    image: "/lifestyle/el10.png",
  },
  {
    title: "Meeting Kitty Rooms",
    image: "/lifestyle/ev11.webp",
  },
  {
    title: "Pre - Function Area",
    image: "/lifestyle/ev12.webp",
  },
  {
    title: "Saloon Men & Women",
    image: "/lifestyle/ev13.webp",
  },
  {
    title: "Spa",
    image: "/lifestyle/ev14.webp",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function EverydayConvenience() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);

  return (
    <section className="w-full overflow-hidden px-5 py-10 sm:px-6 md:px-8 lg:px-10 lg:py-[62px] xl:px-20">

      {/* =====================================
          HEADING
      ====================================== */}
      <motion.h2
        initial={{ opacity: 0, y: 150 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.9,
          ease,
        }}
        className="section-heading"
      >
        Everyday convenience, thoughtfully planned.
      </motion.h2>

      {/* =====================================
          DESCRIPTION
      ====================================== */}
      <motion.p
        initial={{ opacity: 0, y: 150 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.9,
          delay: 0.15,
          ease,
        }}
        className="mt-2 text-[12px] leading-[1.5] text-[#444444] md:mt-3 md:text-[13px] lg:mt-4 lg:text-[18px]"
      >
        From smart storage solutions to seamless daily routines, every detail
        is designed to simplify the way you live.
      </motion.p>

      {/* =====================================
          SLIDER
      ====================================== */}
      <motion.div
        initial={{ opacity: 0, y: 180 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 1,
          delay: 0.25,
          ease,
        }}
        className="group relative mt-5 sm:mt-7 md:mt-8 lg:mt-10"
      >
        <Swiper
          modules={[Autoplay]}
          centeredSlides
          slidesPerView={1.08}
          spaceBetween={12}
          loop
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.08,
              spaceBetween: 14,
            },
            768: {
              slidesPerView: 1.2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 1.2,
              spaceBetween: 24,
            },
          }}
          onSwiper={(swiper) => setSwiperInstance(swiper)}
          onSlideChange={(swiper) => {
            setCurrentSlide(swiper.realIndex);
          }}
        >
          {conveniences.map((item, index) => (
            <SwiperSlide key={item.title}>
              <div className="relative h-[220px] w-full overflow-hidden rounded-lg sm:h-[280px] md:h-[380px] md:rounded-[12px] lg:h-[550px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1280px"
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* =====================================
            PREVIOUS BUTTON
        ====================================== */}
        <button
          type="button"
          aria-label="Previous convenience"
          onClick={() => swiperInstance?.slidePrev()}
          className="
            absolute
            left-3
            top-1/2
            z-10
            flex
            h-10
            w-10
            -translate-y-1/2
            items-center
            justify-center
            rounded-[8px]
            border
            border-white/70
            bg-black/10
            text-white
            backdrop-blur-sm
            opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/25
            sm:left-4
            sm:h-11
            sm:w-11
            md:left-5
            md:h-12
            md:w-12
          "
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>

        {/* =====================================
            NEXT BUTTON
        ====================================== */}
        <button
          type="button"
          aria-label="Next convenience"
          onClick={() => swiperInstance?.slideNext()}
          className="
            absolute
            right-3
            top-1/2
            z-10
            flex
            h-10
            w-10
            -translate-y-1/2
            items-center
            justify-center
            rounded-[8px]
            border
            border-white/70
            bg-black/10
            text-white
            backdrop-blur-sm
            opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/25
            sm:right-4
            sm:h-11
            sm:w-11
            md:right-5
            md:h-12
            md:w-12
          "
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </motion.div>

      {/* =====================================
          COUNTER + DOTS
          ALWAYS VISIBLE
      ====================================== */}
      <div className="mt-4 flex items-center justify-center gap-3 sm:mt-5 sm:gap-4 md:mt-6">

        {/* Counter */}
        <div className="flex items-center justify-center rounded-[8px] bg-[#CCCCCC]/24 px-3 py-1.5 sm:px-3.5 sm:py-2 md:px-4 md:py-2.5">
          <span className="whitespace-nowrap text-[10px] font-medium leading-none text-[#2B2B2B] sm:text-[11px] md:text-[13px] lg:text-[14px]">
            {currentSlide + 1}/{conveniences.length}{" "}
            {conveniences[currentSlide].title.toUpperCase()}
          </span>
        </div>

        {/* Dots */}
        {/* <div className="flex items-center gap-1.5 md:gap-2">
          {conveniences.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Go to ${item.title}`}
              onClick={() => swiperInstance?.slideToLoop(index)}
              className="flex cursor-pointer items-center justify-center p-0.5"
            >
              <span
                className={`
                  block
                  rounded-full
                  transition-all
                  duration-300

                  ${
                    currentSlide === index
                      ? "h-[7px] w-[7px] bg-primary sm:h-[8px] sm:w-[8px]"
                      : "h-[6px] w-[6px] bg-[#D1D5DB] sm:h-[7px] sm:w-[7px]"
                  }
                `}
              />
            </button>
          ))}
        </div> */}
      </div>
    </section>
  );
}