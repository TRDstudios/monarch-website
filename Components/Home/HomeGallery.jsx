"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";

export const galleryData = [
    {
        title: "Entrance Area",
        description: "A welcoming arrival, every time you're home",
        image: "/home/rd1.webp",
    },
    {
        title: "Living Room",
        description: "Spacious Living designed for comfort",
        image: "/home/rd2.webp",
    },
    {
        title: "Kitchen Area",
        description:
            "Premium Finishes, Smart Layout, Future Ready Services",
        image: "/home/rd3.webp",
    },
    {
        title: "Dining Area",
        description:
            "Where Every Meal Becomes a Cherished Memory",
        image: "/home/rd4.webp",
    },
    {
        title: "Bed Room 1",
        description: "Elegant master bedroom.",
        image: "/home/rgnn.webp",
    },
    {
        title: "Bed Room 2",
        description:
            "A serene retreat with plush bedding, soft lighting, and a calming palette for restful nights",
        image: "/home/rd6.webp",
    },
    {
        title: "Bed Room 3",
        description:
            "A serene retreat with plush bedding, soft lighting, and a calming palette for restful nights",
        image: "/home/rd7.webp",
    },
    {
        title: "Bed Room 4",
        description:
            "A serene retreat with plush bedding, soft lighting, and a calming palette for restful nights",
        image: "/home/rd8.webp",
    },
];

export default function HomeGallery() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [swiperInstance, setSwiperInstance] = useState(null);

    return (
        <section
            className="
                mx-auto
                overflow-hidden
                bg-white
                px-5
                py-10
                sm:px-6
                md:px-8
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
                    amount: 0.15,
                }}
                transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="text-left"
            >
                <h2
                    className="
                        text-[26px]
                        font-medium
                        leading-[1.15]
                        tracking-[-0.03em]
                        text-[#2B2B2B]
                        sm:text-[30px]
                        md:text-[36px]
                        lg:text-[42px]
                    "
                >
                    Adaptive homes for life.
                </h2>

                <p
                    className="
                        mt-2
                        max-w-4xl
                        text-[10px]
                        font-normal
                        leading-[1.5]
                        text-[#444444]
                        sm:text-[12px]
                        md:mt-3
                        md:text-[13px]
                        lg:mt-4
                        lg:text-[18px]
                    "
                >
                    Available in 2, 3, and 4 BHK, each residence focuses on
                    comfort and natural light.
                </p>
            </motion.div>

            {/* =====================================================
                TABS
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
                    amount: 0.15,
                }}
                transition={{
                    duration: 1,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="
                    mt-4
                    flex
                    flex-wrap
                    items-center
                    justify-start
                    gap-1
                    sm:gap-1.5
                    md:mt-7
                    md:gap-2
                    lg:mt-8
                "
            >
                {galleryData.map((item, index) => (
                    <button
                        key={item.title}
                        type="button"
                        onClick={() => {
                            swiperInstance?.slideToLoop(index);
                        }}
                        className={`
                            rounded-[6px]
                            px-2
                            py-1.5
                            text-[8px]
                            font-medium
                            leading-none
                            transition-all
                            duration-300

                            sm:px-2.5
                            sm:py-2
                            sm:text-[12px]

                            md:px-3
                            md:py-2
                            md:text-[14px]

                            lg:px-5.5
                            lg:py-3.5
                            lg:text-[18px]

                            ${
                                currentSlide === index
                                    ? "bg-[#CCCCCC]/24 text-[#2B2B2B]"
                                    : "text-[#2B2B2B] hover:bg-[#CCCCCC]/14"
                            }
                        `}
                    >
                        {item.title}
                    </button>
                ))}
            </motion.div>

            {/* =====================================================
                SLIDER
            ====================================================== */}

            <div
                className="
                    group
                    relative
                    mt-5
                    w-full
                    min-w-0
                    sm:mt-7
                    md:mt-8
                    lg:mt-10
                "
            >
                <Swiper
                    className="w-full isolate [backface-visibility:hidden] [transform:translateZ(0)]"
                    modules={[Autoplay]}
                    centeredSlides={true}
                    slidesPerView={1}
                    spaceBetween={12}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    onSwiper={(swiper) => {
                        setSwiperInstance(swiper);
                    }}
                    onSlideChange={(swiper) => {
                        setCurrentSlide(swiper.realIndex);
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
                >
                    {galleryData.map((item, index) => (
                        <SwiperSlide key={item.title}>
                            <div
                                className="
                                    relative
                                    h-[220px]
                                    w-full
                                    overflow-hidden
                                    rounded-lg
                                    bg-white
                                    isolate
                                    [backface-visibility:hidden]
                                    sm:h-[280px]
                                    md:h-[380px]
                                    md:rounded-[12px]
                                    lg:h-[550px]
                                "
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    loading={
                                        index === 0
                                            ? "eager"
                                            : "lazy"
                                    }
                                    fetchPriority={
                                        index === 0
                                            ? "high"
                                            : "auto"
                                    }
                                    sizes="
                                        (max-width: 640px) 100vw,
                                        (max-width: 1024px) 100vw,
                                        1280px
                                    "
                                    className="object-cover"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* =====================================================
                    PREVIOUS BUTTON
                ====================================================== */}

                <button
                    type="button"
                    aria-label="Previous gallery image"
                    onClick={() => {
                        swiperInstance?.slidePrev();
                    }}
                    className="
                        absolute
                        left-3
                        top-1/2
                        z-10
                        flex
                        h-9
                        w-9
                        -translate-y-1/2
                        items-center
                        justify-center
                        rounded-lg
                        border
                        border-white/80
                        bg-white/10
                        text-white
                        backdrop-blur-sm
                        opacity-0
                        transition-opacity
                        duration-200
                        group-hover:opacity-100
                        focus-visible:opacity-100
                        hover:bg-white/25
                        md:left-8
                        md:h-10
                        md:w-10
                    "
                >
                    <ChevronLeft size={20} />
                </button>

                {/* =====================================================
                    NEXT BUTTON
                ====================================================== */}

                <button
                    type="button"
                    aria-label="Next gallery image"
                    onClick={() => {
                        swiperInstance?.slideNext();
                    }}
                    className="
                        absolute
                        right-3
                        top-1/2
                        z-10
                        flex
                        h-9
                        w-9
                        -translate-y-1/2
                        items-center
                        justify-center
                        rounded-lg
                        border
                        border-white/80
                        bg-white/10
                        text-white
                        backdrop-blur-sm
                        opacity-0
                        transition-opacity
                        duration-200
                        group-hover:opacity-100
                        focus-visible:opacity-100
                        hover:bg-white/25
                        md:right-8
                        md:h-10
                        md:w-10
                    "
                >
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* =====================================================
                COUNTER + DOTS
                ALWAYS VISIBLE
            ====================================================== */}

            <div
                className="
                    mt-4
                    flex
                    items-center
                    justify-center
                    gap-3
                    sm:mt-5
                    sm:gap-4
                    md:mt-6
                "
            >
                {/* =================================================
                    COUNTER
                ================================================== */}

                <div
                    className="
                        flex
                        shrink-0
                        items-center
                        justify-center
                        rounded-[8px]
                        bg-[#CCCCCC]/24
                        px-3
                        py-1.5
                        sm:px-3.5
                        sm:py-2
                        md:px-4
                        md:py-2
                    "
                >
                    <span
                        className="
                            text-[10px]
                            font-medium
                            leading-none
                            text-[#2B2B2B]
                            sm:text-[11px]
                            md:text-[13px]
                            lg:text-[14px]
                        "
                    >
                        {currentSlide + 1}/{galleryData.length}
                    </span>
                </div>

                {/* =================================================
                    DOTS
                ================================================== */}

                {/* <div className="flex items-center gap-1.5 sm:gap-2">
                    {galleryData.map((item, index) => {
                        const isActive =
                            currentSlide === index;

                        return (
                            <button
                                key={item.title}
                                type="button"
                                aria-label={`Go to ${item.title}`}
                                aria-current={
                                    isActive
                                        ? "true"
                                        : undefined
                                }
                                onClick={() => {
                                    swiperInstance?.slideToLoop(
                                        index
                                    );
                                }}
                                className="
                                    flex
                                    h-4
                                    w-4
                                    items-center
                                    justify-center
                                    rounded-full
                                    p-0
                                    focus:outline-none
                                "
                            >
                                <span
                                    className={`
                                        block
                                        rounded-full
                                        transition-all
                                        duration-300

                                        ${
                                            isActive
                                                ? "h-[8px] w-[8px] bg-[#111827]"
                                                : "h-[7px] w-[7px] bg-[#D1D1D1] hover:bg-[#999999]"
                                        }
                                    `}
                                />
                            </button>
                        );
                    })}
                </div> */}
            </div>
        </section>
    );
}
