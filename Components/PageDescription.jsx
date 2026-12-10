"use client";

import { motion } from "framer-motion";

export default function PageDescription({
  description,
  stats = [],
}) {
  const ease = [0.22, 1, 0.36, 1];

  return (
    <section className="bg-white max-w-[1440px] mx-auto py-6 px-5 lg:px-10 xl:px-20">
      <div className="flex flex-col items-center">
        {description && (
          <motion.p
            initial={{ opacity: 0, x: -180 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 1,
              ease,
            }}
            className="max-w-[80rem] text-[#2B2B2B] text-sm md:text-xl leading-[32px] md:leading-[48px]"
          >
            {description}
          </motion.p>
        )}

        {stats.length > 0 && (
          <div className="mt-10 w-full">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10">
              {stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 180 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.2,
                    ease,
                  }}
                  className="text-center"
                >
                  <h3 className="font-goudy text-[42px] sm:text-[52px] md:text-[64px] lg:text-7xl leading-none text-[#2B2B2B]">
                    {item.value}
                  </h3>

                  <p className="mt-3 text-sm md:text-base text-[#767676]">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}