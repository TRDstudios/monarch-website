"use client";

import { motion } from "framer-motion";
import { MapPinned } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

export default function GoogleMap() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 180,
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
        ease,
      }}
      className="relative mt-10 w-full"
    >
      <iframe
        title="Google Map"
        src="https://www.google.com/maps?q=NH-16%2C%20Opp.%20Happy%20Resorts%2C%20Atmakur%2C%20Mangalagiri%2C%20Andhra%20Pradesh&output=embed"
        width="100%"
        height="600"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <motion.a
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
          amount: 0.1,
        }}
        transition={{
          duration: 0.7,
          delay: 0.3,
          ease,
        }}
        href="https://www.google.com/maps/search/?api=1&query=NH-16%2C%20Opp.%20Happy%20Resorts%2C%20Atmakur%2C%20Mangalagiri%2C%20Andhra%20Pradesh"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-5 left-5 flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-white"
      >
        
        Get Directions
      </motion.a>
    </motion.section>
  );
}