"use client";

import { useState, Suspense } from "react";
import { motion } from "framer-motion";

import {
  BrochureForm,
  ContactInfo,
  ContactModal,
} from "@/Components/Forms/ContactForms";

import TabAwareContactForm from "@/Components/Forms/contact/TabAwareContactForm";
import GoogleMap from "@/Components/Gallery/GoogleMap";
import FaqSection from "@/Components/Gallery/FaqSection";

const ease = [0.22, 1, 0.36, 1];

export default function ClientPage() {
  const [brochureOpen, setBrochureOpen] = useState(false);

  return (
    <main className="pt-[104px]">

      {/* CONTACT SECTION */}
      <section className="mx-auto max-w-[1200px] px-5 py-8 lg:px-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-start lg:gap-10">

          {/* LEFT CONTENT - FIRST */}
          <motion.div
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
              amount: 0.15,
            }}
            transition={{
              duration: 1,
              delay: 0,
              ease,
            }}
          >
            <h1 className="max-w-[460px] text-[34px] font-medium leading-[1.2] tracking-[-0.035em] text-[#2B2B2B] md:text-[42px]">
              Every journey begins with a conversation
            </h1>

            <p className="mt-3 max-w-[460px] text-base leading-7 text-[#5C5C5C] md:text-[18px]">
              Our team is here to answer questions and help you find the right
              home.
            </p>

            <ContactInfo
              onBrochure={() => setBrochureOpen(true)}
            />
          </motion.div>

          {/* RIGHT FORM - SECOND */}
          <motion.div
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
              amount: 0.15,
            }}
            transition={{
              duration: 1,
              delay: 0.3,
              ease,
            }}
          >
            <Suspense fallback={<ContactFormSkeleton />}>
              <TabAwareContactForm />
            </Suspense>
          </motion.div>

        </div>
      </section>

      {/* GOOGLE MAP */}
      <GoogleMap />

      {/* FAQ */}
      <FaqSection />

      {/* BROCHURE MODAL */}
      <ContactModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      >
        <BrochureForm
          onClose={() => setBrochureOpen(false)}
        />
      </ContactModal>

    </main>
  );
}

// FORM LOADING SKELETON
function ContactFormSkeleton() {
  return (
    <div
      className="h-[420px] w-full animate-pulse rounded-md bg-[#F5F5F5]"
      aria-hidden="true"
    />
  );
}