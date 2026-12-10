"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "Can I schedule a site visit?",
    answer:
      "Yes. You can schedule a site visit by calling our sales team, filling out the enquiry form on this page, or booking directly through the Contact Us page. Our team will coordinate a time that works for you and guide you through the property in person.",
  },
  {
    question: "Can I view different floor plans?",
    answer:
      "Yes. Monarch by Madhu Group offers a range of floor plans across its four towers. Explore the available layouts, carpet areas, and configurations on our Amenities page, or contact our team and they'll walk you through the options.",
  },
  {
    question: "Can I get information about pricing and availability?",
    answer:
      "Yes. Pricing and unit availability vary by tower, floor, and configuration. Contact our sales team for current availability and the latest pricing details based on your preferences.",
  },
  {
    question: "Who can I contact for further assistance?",
    answer:
      "Our team is happy to help by phone, email, or in person during office hours. You'll find our contact details on the Contact Us page. Reach out with questions about the project, amenities, floor plans, or anything else related to Monarch by Madhu Group.",
  },
  {
    question: "Is Monarch by Madhu Group RERA registered?",
    answer:
      "Yes. Monarch by Madhu Group is developed by Madhu Group, a developer with 30 years of legacy in Andhra Pradesh and Telangana. RERA registration details are displayed on this website and can be independently verified on the relevant State RERA authority's website.",
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 md:py-24 lg:py-[62px]">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10 xl:px-20">
        <div className="grid gap-12 lg:grid-cols-[420px_1fr]">

          {/* LEFT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              y: 150,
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
              duration: 1,
              ease,
            }}
          >
            <h2 className="section-heading">
              Frequently
              
              Asked
              <br />
              Questions
            </h2>
          </motion.div>

          {/* RIGHT SIDE */}
          <div className="space-y-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 100,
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
                    duration: 0.8,
                    delay: index * 0.15,
                    ease,
                  }}
                  className="rounded-[10px] border border-[#E3E3E3] bg-[#F7F7F7] px-5 py-5"
                >
                  <button
                    onClick={() =>
                      setOpenIndex(isOpen ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-5 text-left"
                  >
                    <span className="text-sm font-medium text-[#2B2B2B] lg:text-[20px]">
                      {faq.question}
                    </span>

                    <span className="shrink-0 text-primary">
                      {isOpen ? (
                        <Minus size={20} />
                      ) : (
                        <Plus size={20} />
                      )}
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "mt-4 max-h-40 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="max-w-xl text-sm leading-7 text-[#767676] lg:text-[20px]">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}