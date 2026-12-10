"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const stats = [
    {
        value: "150+",
        label: "Families Already Call It Home",
    },
    {
        value: "12,000",
        label: "Happy Residences",
    },
];

const images = [
    "/lifestyle/prn1_webp.webp",
    "/lifestyle/pr7.webp",
    "/lifestyle/pr8n_webp.webp",
];

const ease = [0.22, 1, 0.36, 1];

/* =================================================
   NUMBER COUNTER
================================================= */

function CountUpNumber({ value }) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);

    const target = parseInt(value.replace(/,/g, ""), 10);

    const suffix = value.replace(/[0-9,]/g, "");

    useEffect(() => {
        if (!started) return;

        let startTime;
        const duration = 1800;

        const animate = (currentTime) => {
            if (!startTime) {
                startTime = currentTime;
            }

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            // Smooth ease-out
            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(
                easedProgress * target
            );

            setCount(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCount(target);
            }
        };

        requestAnimationFrame(animate);
    }, [started, target]);

    return (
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
                duration: 0.9,
                ease,
            }}
            onViewportEnter={() => {
                setStarted(true);
            }}
        >
            <h3 className="font-goudy text-center text-[30px] leading-none text-[#2B2B2B] sm:text-[34px] md:text-[38px] lg:text-[62px]">
                {count.toLocaleString()}
                {suffix}
            </h3>
        </motion.div>
    );
}

export default function ClubHouse() {
    return (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-16 lg:px-10 lg:py-[62px] xl:px-20">

            <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">

                {/* =================================================
                    LEFT CONTENT
                ================================================= */}

                <div className="flex w-full flex-col gap-10 lg:w-[50%]">

                    {/* HEADING + DESCRIPTION */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            x: -180,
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
                            duration: 1,
                            ease,
                        }}
                    >
                        <h2 className="max-w-lg text-[30px] font-bold leading-tight text-[#2B2B2B] md:text-[30px] lg:text-[42px]">
                            Spaces that become part of your routine.
                        </h2>

                        <p className="mt-8 text-base leading-8 text-[#555] lg:text-lg lg:leading-10">
                            The Imperial Clubhouse is designed for moments that
                            become part of everyday life.
                        </p>
                    </motion.div>

                    {/* =================================================
                        STATS
                    ================================================= */}

                    <div className="grid w-full grid-cols-2 gap-4 lg:gap-5">

                        {stats.map((item, index) => (
                            <motion.div
                                key={item.label}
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
                                    amount: 0.05,
                                }}
                                transition={{
                                    duration: 0.9,
                                    delay: index * 0.2,
                                    ease,
                                }}
                                className="flex min-h-[125px] flex-col justify-center rounded-sm border border-[#E5E5E5] bg-[#F5F5F5] p-4 sm:p-5 lg:min-h-[170px] lg:p-8"
                            >

                                {/* NUMBER COUNT */}

                                <CountUpNumber
                                    value={item.value}
                                />

                                {/* LABEL */}

                                <p className="mt-3 text-center text-[12px] tracking-wide sm:text-sm lg:mt-6 lg:text-[18px]">
                                    {item.label}
                                </p>

                            </motion.div>
                        ))}

                    </div>
                </div>

                {/* =================================================
                    MOBILE IMAGES
                ================================================= */}

                <div className="grid w-full grid-cols-3 gap-2 lg:hidden">

                    {images.map((src, index) => (
                        <motion.div
                            key={src}
                            initial={{
                                opacity: 0,
                                y: 40,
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
                                delay: index * 0.15,
                                ease,
                            }}
                            className="w-full overflow-hidden rounded-lg"
                        >
                            <img
                                src={src}
                                alt={`Clubhouse view ${index + 1}`}
                                loading="lazy"
                                className="block aspect-square h-auto w-full object-cover"
                            />
                        </motion.div>
                    ))}

                </div>

                {/* =================================================
                    DESKTOP IMAGES
                ================================================= */}

                <div className="hidden w-full lg:block lg:w-[50%]">

                    <div className="flex w-full gap-3 sm:gap-5">

                        {/* =================================================
                            LEFT IMAGE COLUMN
                        ================================================= */}

                        <div className="flex min-w-0 flex-[1.38] flex-col items-end gap-3 sm:gap-5">

                            {/* IMAGE 1 */}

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
                                    delay: 0.1,
                                    ease,
                                }}
                                className="w-[75%] overflow-hidden rounded-lg"
                            >
                                <img
                                    src={images[0]}
                                    alt="Clubhouse"
                                    className="block h-auto w-full object-cover transition duration-500 hover:scale-105"
                                />
                            </motion.div>

                            {/* IMAGE 2 */}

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
                                    delay: 0.35,
                                    ease,
                                }}
                                className="w-full overflow-hidden rounded-lg"
                            >
                                <img
                                    src={images[1]}
                                    alt="Clubhouse"
                                    className="block h-auto w-full object-cover transition duration-500 hover:scale-105"
                                />
                            </motion.div>

                        </div>

                        {/* =================================================
                            LAST IMAGE
                        ================================================= */}

                        <div className="flex min-w-0 flex-1 items-end">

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
                                    amount: 0.01,
                                }}
                                transition={{
                                    duration: 0.9,
                                    delay: 0.6,
                                    ease,
                                }}
                                className="w-full overflow-hidden rounded-lg"
                            >
                                <img
                                    src={images[2]}
                                    alt="Clubhouse"
                                    className="block h-auto w-full object-cover transition duration-500 hover:scale-105"
                                />
                            </motion.div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}