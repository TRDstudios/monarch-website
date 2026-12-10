"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const galleryImages = [
  {
    id: 1,
    src: "/home/gl1n_webp.webp",
    alt: "Exterior",
  },
  {
    id: 2,
    src: "/home/gl2n_webp.webp",
    alt: "Bedroom",
  },
  {
    id: 3,
    src: "/home/gl3n_webp.webp",
    alt: "Living Room",
  },
  {
    id: 4,
    src: "/home/gl4n_webp.webp",
    alt: "Bathroom",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function GallerySection() {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push("/gallery");
  };

  return (
    <section
      className="
        mx-auto
        w-full
        px-5
        py-10
        lg:px-10
        lg:py-[62px]
        xl:px-20
      "
    >
      <div className="mx-auto w-full">

        {/* =================================================
            HEADER
        ================================================== */}

        <motion.div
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
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease,
          }}
          className="
            mb-3
            flex
            items-center
            justify-between
            gap-4
            md:mb-8
          "
        >
          <h2 className="section-heading">
            See the community for yourself
          </h2>

          <button
            type="button"
            onClick={handleButtonClick}
            className="pill-btn shrink-0"
          >
            View Gallery
          </button>
        </motion.div>

        {/* =================================================
            GALLERY
        ================================================== */}

        <div className="grid grid-cols-7 gap-4">

          {/* =================================================
              IMAGE 1
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 250,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.9,
              delay: 0,
              ease,
            }}
            className="
              group
              relative
              col-span-7
              h-[260px]
              min-w-0
              overflow-hidden
              rounded-lg
              md:col-span-4
              md:h-[540px]
            "
          >
            <Image
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              fill
              sizes="
                (max-width: 768px) 100vw,
                57vw
              "
              className="
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />
          </motion.div>

          {/* =================================================
              RIGHT SIDE
          ================================================== */}

          <div
            className="
              col-span-7
              flex
              min-w-0
              flex-col
              gap-4
              md:col-span-3
            "
          >

            {/* =================================================
                IMAGE 2
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                x: 250,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease,
              }}
              className="
                group
                relative
                h-[260px]
                min-w-0
                overflow-hidden
                rounded-lg
                md:h-[312px]
              "
            >
              <Image
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                fill
                sizes="
                  (max-width: 768px) 100vw,
                  43vw
                "
                className="
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />
            </motion.div>

            {/* =================================================
                BOTTOM TWO IMAGES
            ================================================== */}

            <div
              className="
                grid
                w-full
                min-w-0
                grid-cols-2
                gap-4
                md:grid-cols-5
              "
            >

              {/* =================================================
                  IMAGE 3
              ================================================== */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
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
                  delay: 0.25,
                  ease,
                }}
                className="
                  group
                  relative
                  col-span-1
                  h-[180px]
                  min-w-0
                  overflow-hidden
                  rounded-lg
                  md:col-span-3
                  md:h-[212px]
                "
              >
                <Image
                  src={galleryImages[2].src}
                  alt={galleryImages[2].alt}
                  fill
                  sizes="
                    (max-width: 768px) 50vw,
                    26vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />
              </motion.div>

              {/* =================================================
                  IMAGE 4
              ================================================== */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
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
                  delay: 0.4,
                  ease,
                }}
                className="
                  group
                  relative
                  col-span-1
                  h-[180px]
                  min-w-0
                  overflow-hidden
                  rounded-lg
                  md:col-span-2
                  md:h-[212px]
                "
              >
                <Image
                  src={galleryImages[3].src}
                  alt={galleryImages[3].alt}
                  fill
                  sizes="
                    (max-width: 768px) 50vw,
                    17vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                />
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}