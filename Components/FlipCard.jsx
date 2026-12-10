"use client";
import { useState } from "react";
import Image from "next/image";

export default function FlipCard({ testimonial }) {
    const hasVideo = !!testimonial.video;
    const [isFlipped, setIsFlipped] = useState(false);
    const handleClick = (e) => {
        e.stopPropagation();

        if (!hasVideo) return;

        if (window.innerWidth < 991) {
            setIsFlipped((prev) => !prev);
        }
    };
    return (
        <div
            onClick={handleClick}
            className={`group perspective h-[613px] ${hasVideo ? "cursor-pointer" : "pointer-events-none"
                }`}
        >
            <div
                className={`relative h-full w-full transition-transform duration-700 transform-style-preserve-3d ${hasVideo
                    ? isFlipped
                        ? "rotate-y-180"
                        : "md:group-hover:rotate-y-180"
                    : ""
                    }`}
            >
                {/* FRONT */}

                <div className="absolute inset-0 backface-hidden rounded bg-[#F7F7F7] p-8">

                    {testimonial.image ? (
                        <>
                            <Image
                                src={testimonial.image}
                                alt={`${testimonial.name}, video testimonial`}
                                fill
                                className="object-cover rounded"
                            />

                            <div className="absolute inset-0 bg-black/35 rounded" />

                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur flex items-center justify-center">
                                    ▶
                                </div>
                            </div>

                            <div className="absolute bottom-8 left-8 text-white">
                                <h3>{testimonial.name}</h3>

                                <p className="text-sm opacity-80">
                                    {testimonial.designation}
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <Image
                                src={testimonial.avatar}
                                alt={testimonial.name}
                                width={56}
                                height={56}
                                className="w-14 h-14 rounded-full"
                            />

                            <p className="italic mt-8 leading-9 text-lg text-black/70 whitespace-pre-line">
                                &ldquo;{testimonial.testimonial}&rdquo;
                            </p>

                            <div className="absolute bottom-8">
                                <h3 className="font-light font-ptMono">
                                    {testimonial.name}
                                </h3>

                                <p className="text-gray-500">
                                    {testimonial.designation}
                                </p>
                            </div>
                        </>
                    )}
                </div>

                {/* BACK */}

                {hasVideo && (
                    <div className="absolute inset-0 rotate-y-180 backface-hidden rounded overflow-hidden">
                        <iframe
                            src={testimonial.video}
                            title={`${testimonial.name} video testimonial`}
                            className="h-full w-full"
                            allowFullScreen
                        />
                    </div>
                )}
            </div>
        </div>
    );
}