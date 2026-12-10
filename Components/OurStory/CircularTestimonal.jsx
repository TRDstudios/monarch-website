"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const testimonials = [
    {
        id: 1,
        image: "/ourstory/osn_webp.webp",
        name: "Tamar Mendelson",
        role: "Restaurant Critic",
        text: "I was impressed by the food! And I could really tell that they use high-quality ingredients.",
    },
    {
        id: 2,
        image: "/ourstory/os2.webp",
        name: "John Smith",
        role: "Food Blogger",
        text: "Amazing atmosphere and wonderful service.",
    },
    {
        id: 3,
        image: "/ourstory/os3.webp",
        name: "Sarah Lee",
        role: "Chef",
        text: "One of the best restaurants I've visited.",
    },
];

export default function TestimonialCarousel() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const imageAreaRef = useRef(null);

    const [positions, setPositions] = useState({
        cardWidth: 225,
        cardHeight: 242,
        sideOffset: 50,
    });

    /* ==========================================
       GET POSITION
    ========================================== */

    const getPosition = (index) => {
        const total = testimonials.length;

        const diff =
            (index - active + total) % total;

        if (diff === 0) return "center";
        if (diff === 1) return "right";
        if (diff === total - 1) return "left";

        return "hidden";
    };

    /* ==========================================
       RESPONSIVE SIZE
    ========================================== */

    useEffect(() => {
        const updatePositions = () => {
            const viewportWidth = window.innerWidth;

            let cardWidth;
            let cardHeight;
            let sideOffset;

            if (viewportWidth < 640) {
                cardWidth = Math.min(
                    225,
                    viewportWidth - 108
                );

                cardHeight =
                    cardWidth / 0.929;

                sideOffset = 50;
            } else if (viewportWidth < 768) {
                cardWidth = 300;
                cardHeight = 323;
                sideOffset = 60;
            } else if (viewportWidth < 1024) {
                cardWidth = 380;
                cardHeight = 409;
                sideOffset = 70;
            } else if (viewportWidth < 1280) {
                cardWidth = 440;
                cardHeight = 474;
                sideOffset = 82;
            } else {
                cardWidth = 518;
                cardHeight = 558;
                sideOffset = 94;
            }

            setPositions({
                cardWidth,
                cardHeight,
                sideOffset,
            });
        };

        updatePositions();

        window.addEventListener(
            "resize",
            updatePositions
        );

        return () => {
            window.removeEventListener(
                "resize",
                updatePositions
            );
        };
    }, []);

    useEffect(() => {
        const imageArea = imageAreaRef.current;
        if (!imageArea || typeof ResizeObserver === "undefined") return;

        const resizeObserver = new ResizeObserver(([entry]) => {
            if (window.innerWidth < 1024) return;

            const availableHeight = entry.contentRect.height;
            if (!availableHeight) return;

            const cardHeight = Math.min(558, availableHeight);
            const cardWidth = cardHeight * 0.929;

            setPositions((current) => {
                if (
                    Math.abs(current.cardHeight - cardHeight) < 1 &&
                    Math.abs(current.cardWidth - cardWidth) < 1
                ) {
                    return current;
                }

                return { ...current, cardWidth, cardHeight };
            });
        });

        resizeObserver.observe(imageArea);
        return () => resizeObserver.disconnect();
    }, []);

    /* ==========================================
       AUTO PLAY
    ========================================== */

    useEffect(() => {
        if (paused) return;

        const interval = setInterval(() => {
            setActive(
                (prev) =>
                    (prev + 1) %
                    testimonials.length
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [paused]);

    return (
        <div
            className="
                relative
                flex
                min-h-[320px]
                w-full
                items-center
                justify-center

                sm:min-h-[550px]
                md:min-h-[600px]
                lg:min-h-0
                lg:h-full
            "
            onMouseEnter={() =>
                setPaused(true)
            }
            onMouseLeave={() =>
                setPaused(false)
            }
        >
            {/* =====================================
                IMAGE AREA
            ===================================== */}

            <div
                ref={imageAreaRef}
                className="
                    relative
                    flex
                    h-[320px]
                    w-full
                    items-center
                    justify-center
                    overflow-visible

                    sm:h-[550px]
                    md:h-[600px]
                    lg:h-full
                "
            >
                {testimonials.map(
                    (item, index) => {
                        const position =
                            getPosition(index);
                        const layout = {
                            center: {
                                width: positions.cardWidth,
                                height: positions.cardHeight,
                                x: -6,
                                y: 20,
                                zIndex: 30,
                            },
                            left: {
                                width: positions.cardWidth * 0.9,
                                height: positions.cardHeight * 0.9,
                                x: -4 - positions.sideOffset,
                                y: -55,
                                zIndex: 20,
                            },
                            right: {
                                width: positions.cardWidth * 0.94,
                                height: positions.cardHeight * 0.94,
                                x: -2 + positions.sideOffset,
                                y: -15,
                                zIndex: 10,
                            },
                            hidden: {
                                width: positions.cardWidth * 0.6,
                                height: positions.cardHeight * 0.6,
                                x: 350,
                                y: 20,
                                zIndex: 0,
                            },
                        }[position];

                        return (
                            <motion.div
                                key={item.id}
                                animate={{
                                    opacity: position === "hidden" ? 0 : 1,
                                }}
                                transition={{
                                    duration: 0.25,
                                }}
                                className="
                                    absolute
                                    overflow-hidden
                                    rounded-[14px]
                                    bg-white
                                    shadow-2xl
                                "
                                style={{
                                    left: `calc(50% - ${layout.width / 2}px + ${layout.x}px)`,
                                    top: `calc(50% - ${layout.height / 2}px + ${layout.y}px)`,
                                    width: layout.width,
                                    height: layout.height,
                                    zIndex: layout.zIndex,
                                }}
                            >
                                <div className="relative h-full w-full">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        priority={
                                            index === 0
                                        }
                                        quality={100}
                                        sizes="
                                            (max-width: 640px) 225px,
                                            (max-width: 768px) 300px,
                                            (max-width: 1024px) 380px,
                                            (max-width: 1280px) 440px,
                                            518px
                                        "
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        );
                    }
                )}
            </div>
        </div>
    );
}
