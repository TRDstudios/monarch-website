"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [



  {
    id: 2,
    name: "Keerthika Modukuri",
    designation: "Home Buyer",
    avatarColor: "#416A68",
    image: null,
    testimonial:
      "Excellent connectivity with ample ventilation and thoughtfully designed homes for all age groups, from children to adults and senior citizens. With high security and a peaceful environment, it offers comfortable and secure living for the entire family.",
    rating: 5,
    type: "review",
  },

  {
    id: 3,
    name: "Ravi Kumar",
    designation: "Home Buyer",
    avatarColor: "#4C3B60",
    image: null,
    testimonial:
      "Really good experience with the team at Monarch, marketed by Madhu Group. They provided clear information about the project and answered all my questions patiently. The project looks promising for real estate investment in Vijayawada. Overall, a positive experience.",
    rating: 5,
    type: "review",
  },

  {
    id: 4,
    name: "Anuj Pachava",
    designation: "Home Buyer",
    avatarColor: "#416B63",
    image: null,
    testimonial:
      "Really good experience with Monarch by Madhu Group. Everything was nice and well managed, and the staff were friendly and helpful too. Overall, I'm happy with the experience and would definitely recommend it.",
    rating: 5,
    type: "review",
  },



  {
    id: 6,
    name: "Pulya Jarpula",
    designation: "Home Buyer",
    avatarColor: "#3F694B",
    image: null,
    testimonial:
      "Really liked the concept of Monarch Marketed By Madhu Group. The apartments have a modern feel, and the living spaces are designed with comfort in mind. The team was friendly, professional, and answered all my queries patiently.",
    rating: 5,
    type: "review",
  },

  {
    id: 7,
    name: "Sridevi J",
    designation: "Resident",
    avatarColor: "#704A4A",
    image: null,
    testimonial:
      "I've had a wonderful experience at Manjeera Monarch Living. The property offers a perfect blend of comfort, cleanliness, security, and a peaceful living environment. Well-maintained common areas and the overall ambience make it a very pleasant place to live.",
    rating: 5,
    type: "review",
  },
    {
    id: 5,
    name: "Naveen Yadav",
    designation: "Home Buyer",
    avatarColor: "#5A4769",
    image: null,
    testimonial:
      "I appreciate the professionalism of Monarch Marketed By Madhu Group. They delivered exactly what they promised. The gated community, quality construction, and peaceful surroundings make it a wonderful place to live.",
    rating: 5,
    type: "review",
  },
    {
    id: 1,
    name: "Kumar Sai",
    designation: "Home Buyer",
    avatarColor: "#3E5F6A",
    image: null,
    testimonial:
      "Very good experience with Monarch Marketed By Madhu Group. The flats are beautiful, the neighborhood is peaceful, and the construction quality is excellent. I would definitely recommend this project to anyone looking for a new home in Amaravati or Guntur.",
    rating: 5,
    type: "review",
  },
];

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const totalSlides = testimonials.length;

  /* =====================================================
     NEXT SLIDE
  ====================================================== */
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  /* =====================================================
     PREVIOUS SLIDE
  ====================================================== */
  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + totalSlides) % totalSlides
    );
  };

  /* =====================================================
     AUTO PLAY
  ====================================================== */
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(timer);
  }, [paused, totalSlides]);

  /* =====================================================
     TOUCH START
  ====================================================== */
  const handleTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };

  /* =====================================================
     TOUCH MOVE
  ====================================================== */
  const handleTouchMove = (e) => {
    touchEnd.current = e.touches[0].clientX;
  };

  /* =====================================================
     TOUCH END
  ====================================================== */
  const handleTouchEnd = () => {
    const distance = touchStart.current - touchEnd.current;

    if (Math.abs(distance) < 50) return;

    if (distance > 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  };

  /* =====================================================
     INFINITE INDEX
  ====================================================== */
  const getIndex = (offset) => {
    return (
      (currentSlide + offset + totalSlides) %
      totalSlides
    );
  };

  const leftCard = testimonials[getIndex(-1)];
  const centerCard = testimonials[getIndex(0)];
  const rightCard = testimonials[getIndex(1)];

  return (
    <section
      className="
        mx-auto
        max-w-[1440px]
        bg-white
        px-5
        py-10
        sm:px-6
        md:px-8
        md:py-12
        lg:px-10
        lg:py-[62px]
        xl:px-20
      "
    >
      {/* =====================================================
          HEADER
      ====================================================== */}
      <motion.div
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
          amount: 0.1,
        }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mb-3 flex items-center justify-between gap-4 md:mb-8"
      >
        <h2 className="section-heading">
          Trust begins with the people who call it home
        </h2>
      </motion.div>

      {/* =====================================================
          DESKTOP CAROUSEL
          BOTTOM → TOP
      ====================================================== */}
      <motion.div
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
          amount: 0.05,
        }}
        transition={{
          duration: 1.1,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          group
          relative
          hidden
          md:grid
          md:grid-cols-3
          md:gap-4
          lg:gap-4
        "
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* LEFT CARD */}
        <TestimonialCard testimonial={leftCard} />

        {/* CENTER CARD */}
        <TestimonialCard
          testimonial={centerCard}
          center
        />

        {/* RIGHT CARD */}
        <TestimonialCard testimonial={rightCard} />

        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={previousSlide}
          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[6px] border border-white/80 bg-black/10 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/25 lg:left-5"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[6px] border border-white/80 bg-black/10 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/25 lg:right-5"
        >
          <ChevronRight size={20} />
        </button>
      </motion.div>

      {/* =====================================================
          MOBILE CAROUSEL
          BOTTOM → TOP
      ====================================================== */}
      <motion.div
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
          amount: 0.05,
        }}
        transition={{
          duration: 1.1,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative
          overflow-hidden
          md:hidden
        "
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="w-full overflow-hidden">
          <TestimonialCard
            testimonial={centerCard}
            mobile
          />
        </div>
      </motion.div>

      {/* =====================================================
          CONTROLS
      ====================================================== */}
      <motion.div
        initial={{
          opacity: 0,
          y: 200,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.05,
        }}
        transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          mt-5
          flex
          items-center
          justify-center
          gap-3
          md:mt-6
        "
      >
        <div className="flex h-[34px] min-w-[54px] items-center justify-center rounded-[9px] bg-[#F3F3F3] px-3">
          <span className="text-[12px] font-medium text-[#2B2B2B]">
            {currentSlide + 1}/{totalSlides}
          </span>
        </div>
      </motion.div>
    </section>
  );
}

/* ============================================================
   TESTIMONIAL CARD
============================================================ */

function TestimonialCard({
  testimonial,
  center = false,
  mobile = false,
}) {
  if (!testimonial) return null;

  /* =====================================================
     VIDEO CARD
  ====================================================== */

  if (testimonial.type === "video") {
    return (
      <div
        className={`
          relative
          overflow-hidden
          rounded-[9px]
          bg-[#222]
          ${mobile ? "h-auto w-full" : "h-auto w-full"}
        `}
      >
        {testimonial.image && (
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            sizes="
              (max-width: 768px) 100vw,
              33vw
            "
            className="object-cover"
          />
        )}

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/10" />

        {/* PLAY BUTTON */}
        <button
          type="button"
          aria-label="Play testimonial video"
          className="
            absolute
            left-1/2
            top-1/2
            z-10
            flex
            h-11
            w-11
            -translate-x-1/2
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            bg-white/35
            backdrop-blur-sm
            transition
            hover:bg-white/50
          "
        >
          <Play
            size={19}
            fill="white"
            strokeWidth={0}
            className="ml-0.5 text-white"
          />
        </button>

        {/* BOTTOM INFORMATION */}
        <div
          className="
            absolute
            bottom-5
            left-4
            right-4
            z-10
          "
        >
          <h3 className="text-[14px] font-medium text-white">
            {testimonial.name}
          </h3>

          <div className="mt-1 flex gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className="
                  text-[20px]
                  leading-none
                  text-[#FFC400]
                "
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* =====================================================
     NORMAL REVIEW CARD
  ====================================================== */

  return (
    <div
      className={`
        flex
        flex-col
        overflow-hidden
        rounded-[9px]
        border
        border-[#E5E5E5]
        bg-[#FAFAFA]
        p-4
        ${
          mobile
            ? "min-h-auto w-full p-5"
            : "h-auto w-full"
        }
      `}
    >
      {/* USER */}
      <div className="flex items-center gap-3">
        <div
          className="
            flex
            h-[42px]
            w-[42px]
            shrink-0
            items-center
            justify-center
            rounded-full
            text-[20px]
            font-medium
            text-white
          "
          style={{
            backgroundColor: testimonial.avatarColor,
          }}
        >
          {testimonial.name.charAt(0)}
        </div>

        {/* NAME */}
        <div>
          <h3
            className="
              text-[20px]
              font-medium
              leading-tight
              text-[#2B2B2B]
            "
          >
            {testimonial.name}
          </h3>

          {/* STARS */}
          <div className="mt-1 flex gap-[1px]">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={`
                  text-[20px]
                  leading-none
                  ${
                    index < testimonial.rating
                      ? "text-[#FFC400]"
                      : "text-[#D2D2D2]"
                  }
                `}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* TESTIMONIAL */}
      <p
        className="
          mt-5
          text-[12px]
          font-normal
          italic
          leading-[1.9]
          text-[#2B2B2B]
          md:text-[12px]
          lg:text-[18px]
        "
      >
        {testimonial.testimonial}
      </p>
    </div>
  );
}
