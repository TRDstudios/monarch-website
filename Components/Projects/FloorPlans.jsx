"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { LayoutPanelLeft, Ruler } from "lucide-react";
import { BrochureForm, ContactModal } from "@/Components/Forms/ContactForms";

const compactHomeDescription =
  "Smartly planned compact homes with efficient layouts, modern finishes, and sun-filled living spaces";

const familyHomeDescription =
  "Spacious family residences offering generous living areas, dedicated utility space, and elegant interiors";

const luxuryHomeDescription =
  "Ultra-luxurious residences with expansive layouts, panoramic city views, and premium lifestyle amenities";

const ease = [0.22, 1, 0.36, 1];

const floorPlans = {
  "Satavahana + Pallava": [
    {
      id: "satavahana-2bhk",
      bhk: "2BHK",
      image: "/projects/S1.webp",
      description: compactHomeDescription,
      carpetArea: "676.84 – 813.33 sq. ft.",
      balconyArea: "67.92 – 173.19 sq. ft.",
      superBuiltUpArea: "1072 – 1344 sq. ft.",
      entrances: ["East Facing", "West Facing"],
    },
    {
      id: "pallava-3bhk",
      bhk: "3BHK",
      image: "/projects/S2.webp",
      description: familyHomeDescription,
      carpetArea: "1050.46 – 1134.10 sq. ft.",
      balconyArea: "125.51 – 263.18 sq. ft.",
      superBuiltUpArea: "1645 – 1954 sq. ft.",
      entrances: ["West Facing"],
    },
  ],

  Chola: [
    {
      id: "chola-2bhk",
      bhk: "2BHK",
      image: "/projects/C1.webp",
      description: compactHomeDescription,
      carpetArea: "689.00 – 771.89 sq. ft.",
      balconyArea: "74.70 – 175.78 sq. ft.",
      superBuiltUpArea: "1070 – 1344 sq. ft.",
      entrances: ["East Facing", "West Facing"],
    },
    {
      id: "chola-3bhk",
      bhk: "3BHK",
      image: "/projects/C2.webp",
      description: familyHomeDescription,
      carpetArea: "1018.27 – 1151.53 sq. ft.",
      balconyArea: "89.23 – 213.67 sq. ft.",
      superBuiltUpArea: "1567 – 1853 sq. ft.",
      entrances: ["East Facing", "West Facing"],
    },
  ],

  Vijaya: [
    {
      id: "vijaya-2bhk",
      bhk: "2BHK",
      image: "/projects/V1.webp",
      description: compactHomeDescription,
      carpetArea: "687.50 – 767.04 sq. ft.",
      balconyArea: "74.70 – 175.78 sq. ft.",
      superBuiltUpArea: "1070 – 1276 sq. ft.",
      entrances: ["East Facing", "West Facing"],
    },
    {
      id: "vijaya-3bhk",
      bhk: "3BHK",
      image: "/projects/V2.webp",
      description: familyHomeDescription,
      carpetArea: "1029.47 – 1151.32 sq. ft.",
      balconyArea: "88.37 – 213.67 sq. ft.",
      superBuiltUpArea: "1567 – 1853 sq. ft.",
      entrances: ["East Facing", "West Facing"],
    },
  ],

  Vishnu: [
    {
      id: "vishnu-3bhk",
      bhk: "3BHK",
      image: "/projects/VI.webp",
      description: familyHomeDescription,
      carpetArea: "N/A",
      balconyArea: "N/A",
      superBuiltUpArea: "1884 – 2156 sq. ft.",
      entrances: ["East Facing", "West Facing"],
    },
    {
      id: "vishnu-4bhk",
      bhk: "4BHK",
      image: "/projects/VI2.webp",
      description: luxuryHomeDescription,
      carpetArea: "N/A",
      balconyArea: "N/A",
      superBuiltUpArea: "2512 – 2724 sq. ft.",
      entrances: ["West Facing"],
    },
  ],
};

const unitSpecs = {
  Satavahana: {
    groundFirst: {
      label: "Ground & First Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10 (only first floor)"],
      type: [
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
      ],
      carpet: [
        "696.11",
        "697.18",
        "733.35",
        "695.25",
        "697.08",
        "1134.10",
        "1075.46",
        "677.81",
        "695.14",
        "695.14",
      ],
      balcony: [
        "67.92",
        "67.92",
        "74.59",
        "67.92",
        "67.92",
        "127.66",
        "74.01",
        "74.81",
        "72.44",
        "71.80",
      ],
      superBuiltUp: [
        "1075",
        "1075",
        "1147",
        "1075",
        "1075",
        "1755",
        "1075",
        "1075",
        "1075",
        "1075",
      ],
    },

    typical: {
      label: "Typical Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
      type: [
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
      ],
      carpet: [
        "765.32",
        "766.40",
        "813.33",
        "767.37",
        "763.49",
        "1130.33",
        "737.98",
        "716.88",
        "737.76",
        "736.26",
      ],
      balcony: [
        "140.47",
        "140.47",
        "152.20",
        "140.47",
        "213.47",
        "140.47",
        "138.51",
        "166.52",
        "172.12",
        "172.87",
      ],
      superBuiltUp: [
        "1258",
        "1258",
        "1344",
        "1258",
        "1258",
        "1954",
        "1258",
        "1239",
        "1258",
        "1258",
      ],
    },
  },

  Pallava: {
    groundFirst: {
      label: "Ground & First Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
      ],
      carpet: [
        "695.25",
        "695.35",
        "676.84",
        "1050.46",
        "696.43",
        "733.24",
        "697.40",
        "696.86",
      ],
      balcony: [
        "72.12",
        "71.90",
        "74.81",
        "125.51",
        "67.92",
        "73.95",
        "68.03",
        "68.03",
      ],
      superBuiltUp: [
        "1075",
        "1075",
        "1072",
        "1645",
        "1075",
        "1147",
        "1075",
        "1075",
      ],
    },

    typical: {
      label: "Typical Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
        "2 BHK",
      ],
      carpet: [
        "736.58",
        "736.47",
        "715.70",
        "1053.04",
        "766.61",
        "809.13",
        "767.47",
        "767.47",
      ],
      balcony: [
        "173.19",
        "172.98",
        "166.63",
        "263.18",
        "140.47",
        "152.10",
        "140.47",
        "140.47",
      ],
      superBuiltUp: [
        "1258",
        "1258",
        "1239",
        "1823",
        "1258",
        "1344",
        "1258",
        "1258",
      ],
    },
  },

  Chola: {
    groundFirst: {
      label: "Ground & First Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
      ],
      carpet: [
        "689.22",
        "704.72",
        "1102.34",
        "690.30",
        "691.69",
        "1071.66",
        "1018.27",
        "689.00",
      ],
      balcony: [
        "75.56",
        "75.56",
        "89.23",
        "84.39",
        "79.76",
        "104.84",
        "98.81",
        "74.70",
      ],
      superBuiltUp: [
        "1070",
        "1095",
        "1663",
        "1080",
        "1080",
        "1636",
        "1567",
        "1070",
      ],
    },

    typical: {
      label: "Typical Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
      ],
      carpet: [
        "767.37",
        "771.89",
        "1151.53",
        "730.34",
        "730.88",
        "1122.15",
        "1133.88",
        "765.32",
      ],
      balcony: [
        "158.77",
        "158.77",
        "186.65",
        "175.78",
        "171.90",
        "213.67",
        "138.75",
        "158.77",
      ],
      superBuiltUp: [
        "1276",
        "1301",
        "1853",
        "1250",
        "1250",
        "1845",
        "1760",
        "1276",
      ],
    },
  },

  Vijaya: {
    groundFirst: {
      label: "Ground & First Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
      ],
      carpet: [
        "687.93",
        "1042.39",
        "1101.37",
        "689.76",
        "691.80",
        "1071.56",
        "1029.47",
        "687.50",
      ],
      balcony: [
        "75.56",
        "88.37",
        "89.23",
        "84.39",
        "79.76",
        "104.84",
        "98.81",
        "74.70",
      ],
      superBuiltUp: [
        "1070",
        "1574",
        "1663",
        "1080",
        "1080",
        "1636",
        "1567",
        "1070",
      ],
    },

    typical: {
      label: "Typical Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
      ],
      carpet: [
        "767.04",
        "1139.15",
        "1151.32",
        "731.20",
        "731.95",
        "1125.38",
        "1133.77",
        "765.86",
      ],
      balcony: [
        "158.77",
        "199.13",
        "186.65",
        "175.78",
        "171.90",
        "213.67",
        "138.75",
        "158.77",
      ],
      superBuiltUp: [
        "1276",
        "1836",
        "1853",
        "1250",
        "1250",
        "1845",
        "1760",
        "1276",
      ],
    },
  },

  Vishnu: {
    groundFirst: {
      label: "Ground & First Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
      ],
      carpet: [
        "687.93",
        "1042.39",
        "1101.37",
        "689.76",
        "691.80",
        "1071.56",
        "1029.47",
        "687.50",
      ],
      balcony: [
        "75.56",
        "88.37",
        "89.23",
        "84.39",
        "79.76",
        "104.84",
        "98.81",
        "74.70",
      ],
      superBuiltUp: [
        "1070",
        "1574",
        "1663",
        "1080",
        "1080",
        "1636",
        "1567",
        "1070",
      ],
    },

    typical: {
      label: "Typical Floor",
      flats: ["1", "2", "3", "4", "5", "6", "7", "8"],
      type: [
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
        "2 BHK",
        "3 BHK",
        "3 BHK",
        "2 BHK",
      ],
      carpet: [
        "767.04",
        "1139.15",
        "1151.32",
        "731.20",
        "731.95",
        "1125.38",
        "1133.77",
        "765.86",
      ],
      balcony: [
        "158.77",
        "199.13",
        "186.65",
        "175.78",
        "171.90",
        "213.67",
        "138.75",
        "158.77",
      ],
      superBuiltUp: [
        "1276",
        "1836",
        "1853",
        "1250",
        "1250",
        "1845",
        "1760",
        "1276",
      ],
    },
  },
};

const towerListImages = {
  "Satavahana + Pallava": [
    { src: "/lifestyle/st1.webp", width: 2172, height: 724 },
    { src: "/lifestyle/st2.webp", width: 2117, height: 743 },
    { src: "/lifestyle/st3.webp", width: 2072, height: 759 },
    { src: "/lifestyle/pv2.webp", width: 2030, height: 775 },
  ],

  Chola: [
    { src: "/lifestyle/ch1.webp", width: 2171, height: 724 },
    { src: "/lifestyle/ch2.webp", width: 2171, height: 724 },
  ],

  Vijaya: [
    { src: "/lifestyle/vg1.webp", width: 2171, height: 724 },
    { src: "/lifestyle/vg2.webp", width: 2171, height: 724 },
  ],

  Vishnu: [
    { src: "/lifestyle/vj3.webp", width: 2171, height: 724 },
  ],
};

export default function FloorPlans({ data = floorPlans }) {
  const tabs = Object.keys(data);

  const [activeTower, setActiveTower] = useState(tabs[0]);
  const [viewMode, setViewMode] = useState("grid");
  const [brochureOpen, setBrochureOpen] = useState(false);

  const plans = useMemo(
    () => data[activeTower],
    [activeTower, data]
  );

  return (
    <section className="mx-auto w-full max-w-[1440px] py-5 px-5 lg:px-10 lg:py-[62px] xl:px-20">
      <div>

        {/* ================================
            HEADING
        ================================= */}
        <motion.h2
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.9,
            ease,
          }}
          className="section-heading mt-6"
        >
          Homes that fit the way you live.
        </motion.h2>

        {/* ================================
            DESCRIPTION
        ================================= */}
        <motion.p
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease,
          }}
          className="max-w-5xl my-4 md:my-6 section-subtext"
        >
          Whether you&apos;re looking for your first family home or more room
          to grow, every layout is designed around comfort, functionality and
          natural light.
        </motion.p>

        {/* ================================
            TABS + VIEW TOGGLE
        ================================= */}
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.9,
            delay: 0.25,
            ease,
          }}
          className="flex items-center gap-2 md:gap-4 mb-8 md:mb-10"
        >
          {/* Tabs */}
          <div className="flex-1 min-w-0 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="inline-flex min-w-max items-center gap-2 rounded-lg border border-[#CCCCCC8A] bg-[#F8F8F8] p-1 md:gap-5">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTower(tab)}
                  className={`
                    px-3 md:px-6
                    py-2 md:py-3
                    rounded-md
                    text-xs md:text-xl
                    font-medium
                    whitespace-nowrap
                    cursor-pointer
                    transition-all duration-300
                    ${
                      activeTower === tab
                        ? "bg-primary text-white"
                        : "text-primary"
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex shrink-0 items-center gap-2 rounded-lg border border-[#CCCCCC8A] bg-[#F8F8F8] p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`flex h-9 w-9 items-center justify-center rounded-md transition-all duration-300 cursor-pointer md:h-11 md:w-11 ${
                viewMode === "grid"
                  ? "bg-primary text-white"
                  : "text-primary"
              }`}
            >
              <LayoutPanelLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => setViewMode("measure")}
              aria-label="Spec table view"
              aria-pressed={viewMode === "measure"}
              className={`flex h-9 w-9 items-center justify-center rounded-md transition-all duration-300 cursor-pointer md:h-11 md:w-11 ${
                viewMode === "measure"
                  ? "bg-primary text-white"
                  : "text-primary"
              }`}
            >
              <Ruler size={18} />
            </button>
          </div>
        </motion.div>

        {/* ================================
            GRID VIEW
        ================================= */}
        {viewMode === "grid" ? (
          <div className="grid gap-6 md:grid-cols-2">
            {plans.map((home, index) => (
              <motion.div
                key={home.id}
                initial={{ opacity: 0, y: 180 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.2,
                  ease,
                }}
                className="overflow-hidden rounded-[9px] border border-[#E3E3E3] bg-white"
              >
                {/* Image */}
                <div className="relative aspect-[737/435] w-full overflow-hidden">
                  <Image
                    src={home.image}
                    alt={`${home.bhk} floor plan`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                {/* Content */}
                <div className="p-2.5 sm:p-3 md:p-4 lg:p-[10px] xl:p-2.5">
                  <h3 className="text-[18px] font-medium leading-none text-[#2B2B2B] sm:text-[18px] md:text-[24px] lg:text-[32px]">
                    {home.bhk}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-[12px] leading-[1.5] text-[#444444] sm:text-[12px] md:mt-3 md:text-[12px] lg:text-[18px] xl:text-[18px]">
                    {home.description}
                  </p>

                  <div className="mt-3 md:mt-4">
                    <div className="flex items-center justify-between border-b border-[#DCDCDC] pb-2 md:pb-2.5">
                      <span className="text-[12px] text-[#2B2B2B] sm:text-[11px] md:text-[11px] lg:text-[16px]">
                        Carpet Area
                      </span>

                      <span className="text-[12px] font-medium text-[#2B2B2B] sm:text-[11px] md:text-[11px] lg:text-[18px]">
                        {home.carpetArea}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-[#DCDCDC] py-2 md:py-2.5">
                      <span className="text-[12px] text-[#2B2B2B] sm:text-[11px] md:text-[11px] lg:text-[16px]">
                        Balcony + Utility Area
                      </span>

                      <span className="text-[12px] font-medium text-[#2B2B2B] sm:text-[12px] md:text-[11px] lg:text-[18px]">
                        {home.balconyArea}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-b border-[#DCDCDC] py-2 md:py-2.5">
                      <span className="text-[12px] text-[#2B2B2B] sm:text-[11px] md:text-[11px] lg:text-[16px]">
                        Super Built-up Area
                      </span>

                      <span className="text-[12px] font-medium text-[#2B2B2B] sm:text-[12px] md:text-[11px] lg:text-[18px]">
                        {home.superBuiltUpArea}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 md:pt-2.5">
                      <span className="shrink-0 text-[12px] text-[#2B2B2B] sm:text-[11px] md:text-[11px] lg:text-[16px]">
                        Flat Main Entrance
                      </span>

                      <div className="flex flex-wrap justify-end gap-1">
                        {home.entrances.map((entrance) => (
                          <span
                            key={entrance}
                            className="whitespace-nowrap rounded-full bg-[#47AD69]/10 px-2 py-1 text-[9px] font-medium leading-none text-[#1F7A3E] sm:text-[10px] md:text-[10px] lg:text-[12px]"
                          >
                            {entrance}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBrochureOpen(true)}
                    className="mt-3 w-full rounded-[7px] bg-[#F0F0F2] px-2 py-2.5 text-[14px] font-medium text-primary transition hover:bg-[#E8E8EA] sm:py-3 sm:text-[14px] md:mt-4 md:py-3.5 md:text-[14px] lg:text-[18px]"
                  >
                    Download Brochure
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* ================================
             MEASURE VIEW
          ================================= */
          <div className="space-y-4">
            {towerListImages[activeTower] &&
              towerListImages[activeTower].map((image, index) => (
                <motion.div
                  key={image.src}
                  initial={{ opacity: 0, y: 180 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.15,
                    ease,
                  }}
                  className="overflow-hidden rounded-md border border-[#E5E5E5] bg-[#0E1035]"
                >
                  <Image
                    src={image.src}
                    alt={`${activeTower} tower list, panel ${
                      index + 1
                    } — flat-wise carpet, balcony and super built-up areas`}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="h-auto w-full"
                  />
                </motion.div>
              ))}

            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease,
              }}
              className="text-xs text-[#767676] italic"
            >
              All areas in sq. ft. Areas and unit counts are indicative and
              subject to final RERA-approved plans.
            </motion.p>
          </div>
        )}
      </div>

      {/* ================================
          BROCHURE MODAL
      ================================= */}
      <ContactModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      >
        <BrochureForm onClose={() => setBrochureOpen(false)} />
      </ContactModal>
    </section>
  );
}