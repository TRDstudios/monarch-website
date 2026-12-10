"use client";

import { motion } from "framer-motion";

export default function PageBanner({
    title,
    badge,
    // Was "/home/hero1.png" -- that file doesn't exist anywhere in the repo
    // (only hero1.webp does), so every caller that relied on this default
    // (LegalPageLayout -> /privacy, /terms, /cookies, /helpcenter) was
    // getting a broken/404 banner image in production. Restored to the
    // real file.
    bgImage = "/home/hero1.webp",
    // Optional smaller source for below-lg viewports, where this banner's
    // own container (max 380px tall) never needs the full-width master --
    // see herob-mobile.webp's comment in Hero.jsx for why this needs a real
    // <picture><source> rather than a next/image `sizes` hint: `unoptimized:
    // true` in next.config.mjs means next/image never generates its own
    // responsive srcset for an already-optimized file like this one.
    // Defaults to null so any caller that doesn't pass one keeps the exact
    // previous single-image behavior.
    bgImageMobile = null,
    titleFromStart = false,
}) {
    return (
        <motion.section
            initial={{
                opacity: 0,
                y: -250,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-23"
        >
            <div className="w-full">
                <div className="relative h-[260px] w-full overflow-hidden md:h-[380px] lg:h-[520px]">
                    {bgImageMobile ? (
                        <picture>
                            <source media="(max-width: 1023px)" srcSet={bgImageMobile} />
                            <img
                                src={bgImage}
                                alt=""
                                fetchPriority="high"
                                loading="eager"
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        </picture>
                    ) : (
                        <img
                            src={bgImage}
                            alt=""
                            fetchPriority="high"
                            loading="eager"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/45" />

                    {/* Content */}
                    <div className="relative z-10 flex h-full flex-col items-start justify-end lg:py-10">

                        {/* Title */}
                        <h1
                            className={`hero-heading hero-heading--start w-full whitespace-pre-line text-white ${
                                titleFromStart
                                    ? "px-5 sm:px-6 md:px-8 lg:px-10 xl:px-20"
                                    : "mx-auto max-w-[1440px] px-5 lg:px-10 xl:px-20"
                            }`}
                        >
                            {title}
                        </h1>

                    </div>
                </div>
            </div>
        </motion.section>
    );
}