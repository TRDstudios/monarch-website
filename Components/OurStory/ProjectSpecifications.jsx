"use client";

import { useEffect, useRef, useState } from "react";
import { BrochureForm, ContactModal } from "@/Components/Forms/ContactForms";
import { FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const specs = [
  {
    title: "01 Construction",
    items: [
      {
        heading: "Structure",
        detail:
          "RCC Framed Structure Designed For Wind And Seismic Forces.",
      },
      {
        heading: "Block Masonry",
        detail:
          "Autoclaved Aerated Concrete (AAC) / Cellular Concrete Blocks / Clay Bricks.",
      },
      {
        heading: "Main Door",
        detail:
          "Polished Teak Wood Frame & Moulded Shutter With Ironmongery Of Reputed Make.",
      },
      {
        heading: "Internal Doors",
        detail:
          "Painted Hard Wood Frame & Flush Shutters.",
      },
      {
        heading: "Windows",
        detail:
          "Sliding UPVC Windows.",
      },
      {
        heading: "Ventilators",
        detail:
          "UPVC / Aluminum For Toilets.",
      },
      {
        heading: "Wall Finishes",
        detail:
          "Internal: Plastic Emulsion Paint For Internal Walls And Ceiling On The Plastered Surface. External: Combination Of Textured And Non-Textured Surfaces With Exterior Weather-Proof Acrylic Emulsion Paint On Plastered Surfaces.",
      },
    ],
  },

  {
    title: "02 Flooring & Fitness",
    panelTitle: "02 FLOORING & FINISHES",
    items: [
      {
        heading: "Flooring",
        detail:
          "Living, Dining, Bedrooms & Kitchen: Vitrified Tiles Of Reputed Make.\nBalconies, Bath Room & Wash Area: Anti - Skid Ceramic Tiles.\nCorridors: Vitrified Tiles.\nStair Cases: Granite / Marble.",
      },
      {
        heading: "Dadoing",
        detail:
          "Kitchen: Ceramic Tiles For Dadoing Up To 2 Feet Height Above The Counter.\nBath Rooms: Glazed Ceramic Tiles Dadoing Up To 7 Feet Height.\nWash Area: Glazed Ceramic Tile Dadoing Up To 3 Feet Height.\nLift Wall Fascia: Granite / Marble Cladding.",
      },
    ],
  },

  {
    title: "03 Kitchen & Architecture",
    items: [
      {
        heading: "Kitchen",
        detail:
          "Polished Granite With SS Sink. Provision For Chimney And Exhaust Fan.",
      },
      {
        heading: "Grills",
        detail:
          "Ground & First Floor - Enamel Painted MS Grills For Balconies And Windows.",
      },
      {
        heading: "Railing",
        detail:
          "Enamel Painted M.S. Railing With MS Top Rail For Balconies.",
      },
      {
        heading: "Lifts For Each Block",
        detail:
          "Automatic Elevators Per Block Catering To Residents As Well As Goods.",
      },
    ],
  },

  {
    title: "04 Electrical & Connectivity",
    items: [
      {
        heading: "Electrical",
        detail:
          "a) One A.C. Point In The Master Bedroom And Conduit Provision For A.C. In All Other Bedrooms And Living Rooms.\nb) Geyser Point In Toilets.\nc) Points For Aqua Guard, Chimney, Exhaust, Mixer, And Grinder In Kitchen.\nd) PVC Insulated Fire Retardant Wires Of Standard Make.\ne) Modular Electrical Switches Of Reputed Make.\nf) Lightening Protection System.\ng) Provision For Washing Machine In Wash Area.",
      },
      {
        heading: "TV & Telecom",
        detail:
          "Provision For Cable TV / DTH And Telephone In The Master Bedroom And Living Room.",
      },
      {
        heading: "Intercom",
        detail:
          "Intercom Connection Facility To Security From All The Flats.",
      },
      {
        heading: "Internet",
        detail:
          "Provision For Internet Point In Living Room.",
      },
    ],
  },

  {
    title: "05 Plumbing & Utilities",
    items: [
      {
        heading: "Plumbing & Sanitary",
        detail:
          "a) Wall Mounted White Color EWC With Flush Tank In All Toilets.\nb) Shower Cubicle, Hot And Cold Mixer With Concealed Diverter In Master Bedroom.\nc) Treated Water Supply Through Overhead Tank (OHT).\nd) 3 In 1 Wall Mixer In Other Bedrooms.",
      },
      {
        heading: "Cooking Gas",
        detail:
          "Reticulated Gas Supply With Metering Facility.",
      },
    ],
  },

  {
    title: "06 Safety & Parking",
    items: [
      {
        heading: "Fire Fighting and protection",
        detail:
          "Fire Tanks, Automatic Sprinklers In Basements, Hose Boxes, Fire Alarms Etc. As Per DGFS Norms.",
      },
      {
        heading: "Parking areas",
        detail:
          "Vitrified Tiles Flooring for Lift Lobbies.\nGranite / Marble Cladding For Lift Wall Fascia.\nIPS flooring for parking and drive ways.",
      },
    ],
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function ProjectSpecifications() {
  const [activeTab, setActiveTab] = useState(0);
  const [brochureOpen, setBrochureOpen] = useState(false);

  // First-time scroll sequence
  const [scrollLocked, setScrollLocked] = useState(false);
  const [sequenceCompleted, setSequenceCompleted] = useState(false);

  const sectionRef = useRef(null);
  const wheelLock = useRef(false);
  const touchStartY = useRef(0);

  /*
  ============================================================
  START SEQUENCE WHEN COMPONENT ENTERS VIEW
  ============================================================
  */

  useEffect(() => {
    if (sequenceCompleted) return;

    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScrollLocked(true);
        }
      },
      {
        threshold: 0.65,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [sequenceCompleted]);

  /*
  ============================================================
  MOUSE WHEEL
  ============================================================
  */

  useEffect(() => {
    const handleWheel = (event) => {
      /*
      After completing 06,
      never run this sequence again.
      */

      if (!scrollLocked || sequenceCompleted) {
        return;
      }

      /*
      Prevent rapid multiple wheel events
      */

      if (wheelLock.current) {
        event.preventDefault();
        return;
      }

      /*
      ==============================
      SCROLL DOWN
      ==============================
      */

      if (event.deltaY > 0) {
        /*
        01 → 02
        02 → 03
        03 → 04
        04 → 05
        05 → 06
        */

        if (activeTab < specs.length - 1) {
          event.preventDefault();

          wheelLock.current = true;

          setActiveTab((prev) => prev + 1);

          setTimeout(() => {
            wheelLock.current = false;
          }, 750);
        } else {
          /*
          06 is completed.

          Next scroll is normal.
          */

          setSequenceCompleted(true);
          setScrollLocked(false);

          wheelLock.current = false;
        }
      }

      /*
      ==============================
      SCROLL UP
      ==============================
      */

      if (event.deltaY < 0) {
        /*
        Before sequence completion,
        allow reverse sequence.
        */

        if (activeTab > 0) {
          event.preventDefault();

          wheelLock.current = true;

          setActiveTab((prev) => prev - 1);

          setTimeout(() => {
            wheelLock.current = false;
          }, 750);
        } else {
          /*
          Already at 01.
          Allow normal page scroll.
          */

          setScrollLocked(false);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [
    activeTab,
    scrollLocked,
    sequenceCompleted,
  ]);

  /*
  ============================================================
  TOUCH START
  ============================================================
  */

  const handleTouchStart = (event) => {
    if (sequenceCompleted) return;

    touchStartY.current =
      event.touches[0].clientY;
  };

  /*
  ============================================================
  TOUCH END
  ============================================================
  */

  const handleTouchEnd = (event) => {
    if (!scrollLocked || sequenceCompleted) {
      return;
    }

    const touchEndY =
      event.changedTouches[0].clientY;

    const difference =
      touchStartY.current - touchEndY;

    /*
    Ignore small swipe
    */

    if (Math.abs(difference) < 50) {
      return;
    }

    /*
    ==============================
    SWIPE UP
    ==============================
    */

    if (difference > 0) {
      if (activeTab < specs.length - 1) {
        setActiveTab((prev) => prev + 1);
      } else {
        /*
        06 completed.
        Normal scrolling from now.
        */

        setSequenceCompleted(true);
        setScrollLocked(false);
      }
    }

    /*
    ==============================
    SWIPE DOWN
    ==============================
    */

    if (difference < 0) {
      if (activeTab > 0) {
        setActiveTab((prev) => prev - 1);
      } else {
        /*
        At 01.
        Allow normal scrolling.
        */

        setScrollLocked(false);
      }
    }
  };

  /*
  ============================================================
  ACTIVE CONTENT
  ============================================================
  */

  const active = specs[activeTab];

  /*
  ============================================================
  RETURN
  ============================================================
  */

  return (
    <section
      ref={sectionRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="
        relative
        mx-auto
        min-h-screen
        max-w-[1440px]
        px-5
        py-10
        lg:px-10
        lg:py-[62px]
        xl:px-20
      "
    >

      {/* =====================================================
          STICKY CONTENT
      ====================================================== */}

      <div className="sticky top-0 flex min-h-screen flex-col justify-center">

        {/* =================================================
            HEADING
        ================================================== */}

        <motion.h2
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
            duration: 0.8,
            ease,
          }}
          className="section-heading"
        >
          Specifications of Project
        </motion.h2>

        {/* =================================================
            DESCRIPTION
        ================================================== */}

        <motion.p
          initial={{
            opacity: 0,
            y: 60,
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
            duration: 0.8,
            delay: 0.1,
            ease,
          }}
          className="
            section-subtext
            mt-2
            text-[rgba(43,43,43,0.74)]
            md:mt-4
          "
        >
          Every detail is carefully planned — from premium
          materials and modern finishes to optimized layouts
          and energy-efficient systems — ensuring each home
          meets the highest standards of quality and comfort.
        </motion.p>

        {/* =================================================
            MAIN CONTENT
        ================================================== */}

        <div
          className="
            mt-6
            grid
            grid-cols-1
            gap-4
            md:mt-10
            md:gap-8
            lg:grid-cols-[1fr_1.4fr]
          "
        >

          {/* =================================================
              LEFT SIDE TABS
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -100,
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
              duration: 0.8,
              delay: 0.15,
              ease,
            }}
            className="
              h-fit
              overflow-hidden
              rounded-lg
              border
              border-[rgba(204,204,204,0.54)]
              md:rounded-[14px]
            "
          >
            {specs.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  setActiveTab(index);

                  /*
                  If sequence hasn't completed,
                  clicking keeps sequence active.
                  */

                  if (!sequenceCompleted) {
                    setScrollLocked(true);
                  }
                }}
                className={`
                  flex
                  w-full
                  items-center
                  justify-between
                  border-b
                  border-[rgba(204,204,204,0.54)]
                  px-4
                  py-4
                  text-left
                  text-[14px]
                  transition-all
                  duration-300
                  last:border-b-0

                  sm:px-5
                  sm:py-5
                  sm:text-[15px]

                  md:px-5
                  md:py-5
                  md:text-base

                  lg:text-[24px]

                  ${
                    activeTab === index
                      ? "bg-[rgba(204,204,204,0.14)] font-medium text-[#2B2B2B]"
                      : "bg-white text-[#767676] hover:bg-[#F8F8F8]"
                  }
                `}
              >
                <span>
                  {item.title}
                </span>

                <span
                  className={`
                    text-lg
                    transition-transform
                    duration-300
                    sm:text-xl
                    md:text-xl

                    ${
                      activeTab === index
                        ? "translate-x-1"
                        : ""
                    }
                  `}
                >
                  <FaArrowRight />
                </span>
              </button>
            ))}
          </motion.div>

          {/* =================================================
              RIGHT SIDE CONTENT
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 100,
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
              duration: 0.8,
              delay: 0.2,
              ease,
            }}
            className="
              rounded-lg
              border
              border-[rgba(204,204,204,0.54)]
              bg-[rgba(204,204,204,0.14)]
              p-5
              sm:p-6
              md:rounded-[14px]
              md:p-6
              lg:p-7
            "
          >

            {/* =================================================
                ACTIVE CONTENT
            ================================================== */}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  x: 60,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -60,
                }}
                transition={{
                  duration: 0.5,
                  ease,
                }}
              >

                {/* PANEL TITLE */}

                <h3
                  className="
                    mb-5
                    text-[19px]
                    font-bold
                    text-primary
                    sm:text-[21px]
                    md:mb-6
                    md:text-2xl
                    lg:text-[28px]
                  "
                >
                  {active.panelTitle ||
                    active.title.toUpperCase()}
                </h3>

                {/* SPECIFICATION ITEMS */}

                <div className="space-y-4 md:space-y-5">

                  {active.items.map(
                    (item, index) => (
                      <motion.div
                        key={`${active.title}-${item.heading}`}
                        initial={{
                          opacity: 0,
                          y: 30,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.45,
                          delay: index * 0.08,
                          ease,
                        }}
                      >

                        <h4
                          className="
                            mb-2
                            text-[15px]
                            font-semibold
                            text-[#2B2B2B]
                            sm:text-[16px]
                            md:text-lg
                            lg:text-[24px]
                          "
                        >
                          {item.heading}
                        </h4>

                        <p
                          className="
                            whitespace-pre-line
                            text-[13px]
                            leading-[1.65]
                            text-[#2B2B2B]
                            sm:text-[14px]
                            md:text-[13px]
                            md:leading-[1.8]
                            lg:text-[14px]
                          "
                        >
                          {item.detail}
                        </p>

                        {index <
                          active.items.length - 1 && (
                          <hr className="mt-4 border-[#CCCCCC]/60 md:mt-5" />
                        )}

                      </motion.div>
                    )
                  )}

                </div>
              </motion.div>
            </AnimatePresence>

            {/* =================================================
                BROCHURE BUTTON
            ================================================== */}

            <motion.button
              type="button"
              onClick={() =>
                setBrochureOpen(true)
              }
              initial={{
                opacity: 0,
                y: 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.25,
                ease,
              }}
              className="
                mt-6
                w-full
                rounded-lg
                bg-primary
                py-3
                text-[14px]
                font-medium
                text-white
                transition
                hover:opacity-90
                sm:py-3.5
                sm:text-[15px]
                md:mt-8
                md:rounded-[14px]
                md:py-4
                md:text-lg
              "
            >
              Download Brochure
            </motion.button>

          </motion.div>
        </div>

      </div>

      {/* =====================================================
          BROCHURE MODAL
      ====================================================== */}

      <ContactModal
        open={brochureOpen}
        onClose={() =>
          setBrochureOpen(false)
        }
      >
        <BrochureForm
          onClose={() =>
            setBrochureOpen(false)
          }
        />
      </ContactModal>

    </section>
  );
}