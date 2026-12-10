"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import GalleryLightbox from "./GalleryLightbox";

const categories = [
  "All",
  "House Interiors",
  "Indoor Amenities",
  "Outdoor Amenities",
];

const imageTitles = {
  "gl1.webp": "Entry Foyer",
  "gl2.webp": "Children’s Bedroom",
  "gl3.webp": "Master Bedroom",
  "gl4.webp": "Bedroom Suite",
  "gl5.webp": "Modern Kitchen",
  "gl6.webp": "Dining Room",
  "gl7.webp": "Living Room",
  "gl8.webp": "Modern Kitchen",
  "gl9.webp": "Reception Lobby",
  "gl10.webp": "Residents’ Lounge",
  "gl11.webp": "Café Lounge",
  "gln2.png": "Convenience Store",
  "gln4.png": "Indoor Dining Area",
  "int1.webp": "Contemporary Living Room",
  "int2.webp": "Bedroom",
  "int3.webp": "Master Bedroom",
  "int4.webp": "Bedroom",
  "int5.webp": "Bedroom Suite",
  "int6.webp": "Modern Kitchen",
  "int7.webp": "Dining Room",
  "int8.webp": "Living Room",
  "int9.webp": "Modern Kitchen",
  "int10.webp": "Living Room",
  "int11.webp": "Dining Room",
  "int12.webp": "Dining Area",
  "int13.webp": "Bedroom",
  "int14.webp": "Bedroom Suite",
  "ind1.webp": "Residents’ Lounge",
  "ind2.webp": "Dining Lounge",
  "gln1.png": "Children’s Playroom",
  "ind4.webp": "Reception Lounge",
  "ind6.webp": "Fitness Centre",
  "ind7.webp": "Guest Suite",
  "gln5.png": "Private Theatre",
  "gln3.png": "Billiards Room",
  "ind10.webp": "Reading Room",
  "ind11.webp": "Residents’ Lounge",
  "ind12.webp": "Residents’ Lounge",
  "ind13.webp": "Dining Room",
  "ind14.webp": "Wellness Room",
  "out1.webp": "Jogging Track",
  "gln6.png": "Outdoor Sports Courts",
  "out3.webp": "Outdoor Badminton Court",
  "out4.webp": "Cycling Track",
  "out5.webp": "Outdoor Dining Pavilion",
  "out6.webp": "Children’s Playground",
  "out7.webp": "Garden Walkway",
  "out8.webp": "Basketball Court",
  "out9.webp": "Hopscotch Play Area",
  "out10.webp": "Outdoor Sports Courts",
  "out11.webp": "Landscaped Garden",
  "out12.webp": "Pickleball Courts",
  "out13.webp": "Beach Volleyball Court",
  "out14.webp": "Garden Gazebo",
  "out15.webp": "Swimming Pool",
  "out16.webp": "Tennis Court",
  "out17.webp": "Outdoor Dining Terrace",
  "out18.webp": "Jogging Track",
  "out19.webp": "Outdoor Fitness Area",
  "gln7.png": "Children’s Playground",
  "gln8.png": "Swimming Pool",
};

const glGalleryData = [
  {
    category: "House Interiors",
    assets: [
      "gl1.webp",
      "gl2.webp",
      "gl3.webp",
      "gl4.webp",
      "gl5.webp",
      "gl6.webp",
      "gl7.webp",
      "gl8.webp",
      "gl9.webp",
      "gl10.webp",
      "gl11.webp",
     
      "gln2.png",
      "int1.webp",
      "int2.webp",
      "int3.webp",
      "gln4.png",
      "int4.webp",
      "int5.webp",
      "int6.webp",
      "int7.webp",
      "int8.webp",
      "int9.webp",
      "int10.webp",
      "int11.webp",
      "int12.webp",
      "int13.webp",
      "int14.webp",
    ],
  },
  {
    category: "Indoor Amenities",
    assets: [
      "ind1.webp",
      "ind2.webp",
        "gln1.png",
      "ind4.webp",
      "ind6.webp",
      "ind7.webp",
      "gln5.png",
       "gln3.png",
      "ind10.webp",
      "ind11.webp",
      "ind12.webp",
      "ind13.webp",
      "ind14.webp",
    ],
  },
  {
    category: "Outdoor Amenities",
    assets: [
      "out1.webp",
      "gln6.png",
      "out3.webp",
      "out4.webp",
      "out5.webp",
      "out6.webp",
      "out7.webp",
      "out8.webp",
      "out9.webp",
      "gln7.png",
          "gln8.png",
      "out10.webp",
      "out11.webp",
      "out12.webp",
      "out13.webp",
      "out14.webp",
      "out15.webp",
      "out16.webp",
      "out17.webp",
      "out18.webp",
      "out19.webp",
    ],
  },
].flatMap(({ category, assets }) =>
  assets.map((asset, index) => ({
    id: `gl-${asset}`,
    category,
    title: imageTitles[asset] ?? asset,
    date: "14/03/2026",
    image: `/gallery/${asset}`,
  }))
);

const galleryData = glGalleryData;

const galleryLayouts = [
  "col-span-2 row-span-2 md:col-span-6 md:row-span-4",
  "col-span-1 row-span-1 md:col-span-3 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-3 md:row-span-2",
  "col-span-2 row-span-2 md:col-span-6 md:row-span-4",
  "col-span-1 row-span-1 md:col-span-3 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-3 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-3 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-3 md:row-span-2",
];

const ease = [0.22, 1, 0.36, 1];

export default function CategoryGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const galleryGridRef = useRef(null);

  const filteredData =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter(
          (item) => item.category === activeCategory
        );

  const handleImageClick = (id) => {
    const idx = filteredData.findIndex(
      (item) => item.id === id
    );

    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  return (
    <section className="mx-auto w-full px-5 py-10 sm:px-6 md:px-8 lg:px-10 lg:py-[62px] xl:px-20">
      <div className="mx-auto w-full">

        {/* =================================================
            HEADER
        ================================================== */}
        <motion.h2 initial={{
            opacity: 0,
            y: 80,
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
            duration: 0.8,
            ease,
          }}
          className="text-[30px] font-medium leading-none tracking-[-0.03em] text-[#2B2B2B] md:text-[42px]">
          The Gallery
        </motion.h2>

        <motion.p initial={{
            opacity: 0,
            y: 80,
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
            duration: 0.8,
            delay: 0.1,
            ease,
          }}
          className="mt-3 text-[13px] leading-6 text-[rgba(43,43,43,0.74)] md:mt-4 md:text-[18px]">    
                Step inside a world of refined craftsmanship — every corner
          designed to inspire, every detail chosen to elevate the way you
          live.
        </motion.p>

        {/* =================================================
            STICKY CATEGORY BAR
        ================================================== */}

        <div className="sticky top-[93px] z-40 mb-5 mt-5 bg-white/95 py-3 backdrop-blur-md md:mb-7  md:mt-7">
          <motion.div initial={{
              opacity: 0,
              y: 60,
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
              duration: 0.7,
              delay: 0.2,
              ease,
            }}
          >
            {/* Horizontal scroll on mobile */}

            <div className="max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-width:none]">
              <div className="inline-flex min-w-max items-center rounded-md border border-[#E5E5E5] bg-[#F8F8F8] p-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                      requestAnimationFrame(() => {
                        galleryGridRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      });
                    }}
                    className={`
                      cursor-pointer
                      whitespace-nowrap
                      rounded-md
                      px-3
                      py-2
                      text-[12px]
                      font-medium
                      transition-all
                      duration-300
                      md:px-5
                      md:py-2.5
                      md:text-[20px]

                      ${
                        activeCategory === category
                          ? "bg-primary text-white"
                          : "text-primary"
                      }
                    `}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* =================================================
            GALLERY
        ================================================== */}

        <div ref={galleryGridRef} className="scroll-mt-[165px] grid grid-flow-dense grid-cols-2 auto-rows-[120px] gap-2 sm:auto-rows-[160px] sm:gap-3 md:grid-cols-12 md:auto-rows-[82px] md:gap-3 lg:auto-rows-[105px]">
          {filteredData.map((item, index) => {
            const spanClass =
              galleryLayouts[
                index % galleryLayouts.length
              ];

            return (
              <motion.button
                type="button"
                key={item.id}
                onClick={() =>
                  handleImageClick(item.id)
                }
                aria-label={`View ${item.title}`}
                initial={{
                  opacity: 0,
                  y: 250,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.08,
                }}
                transition={{
                  duration: 0.8,
                  delay: (index % 8) * 0.12,
                  ease,
                }}
                className={`
                  group
                  relative
                  cursor-pointer
                  overflow-hidden
                  rounded-[8px]
                  text-left
                  ${spanClass}
                `}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="
                    (max-width: 768px) 50vw,
                    (max-width: 1024px) 33vw,
                    50vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />
              </motion.button>
            );
          })}
        </div>

        {/* =================================================
            LIGHTBOX
        ================================================== */}

        <GalleryLightbox
          images={filteredData}
          index={lightboxIndex}
          onClose={() =>
            setLightboxIndex(null)
          }
          onNavigate={setLightboxIndex}
        />

      </div>
    </section>
  );
}