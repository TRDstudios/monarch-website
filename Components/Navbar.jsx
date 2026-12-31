"use client";

import { useState, useEffect, useRef, memo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { EnquiryForm } from "@/Components/Forms/ContactForms";
import { motion } from "framer-motion";
import useBodyScrollLock from "@/Components/useBodyScrollLock";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/ourstory" },
  { name: "Amenities", href: "/projects" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contactus" },
];

/* =========================
   Memoized Nav Link
========================= */

const NavLink = memo(({ link }) => {
  const pathname = usePathname();
  const isActive = pathname === link.href;

  return (
    <Link
      href={link.href}
      prefetch={false}
      className={`relative flex h-10 items-center rounded-[14px] px-3 py-2 text-[18px] transition-colors duration-300 ${
        isActive
          ? "bg-[#0F1238]/8 text-[#0F1238]"
          : "bg-white text-[#535352] hover:bg-[#0F1238]/8 hover:text-primary"
      }`}
    >
      {link.name}
    </Link>
  );
});

NavLink.displayName = "NavLink";

export default function Navbar() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showMedia, setShowMedia] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const modalRef = useRef(null);
  const router = useRouter();

  /* =========================
     Auto Toggle Media / Blogs
  ========================= */

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);

      const timeout = setTimeout(() => {
        setShowMedia((prev) => !prev);
        setIsAnimating(false);
      }, 250);

      return () => clearTimeout(timeout);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* =========================
     Scroll Shadow
  ========================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;

      setIsScrolled((prev) => {
        if (prev === scrolled) return prev;
        return scrolled;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================
     Modal Open Event
  ========================= */

  useEffect(() => {
    const handleEvent = () => {
      setIsModalOpen(true);
    };

    window.addEventListener("openEnquireModal", handleEvent);

    return () => {
      window.removeEventListener(
        "openEnquireModal",
        handleEvent
      );
    };
  }, []);

  /* =========================
     Backdrop Click
  ========================= */

  const handleBackdropClick = useCallback((e) => {
    if (
      modalRef.current &&
      !modalRef.current.contains(e.target)
    ) {
      setIsModalOpen(false);
    }
  }, []);

  useBodyScrollLock(isFormOpen || isOpen);

  /* =========================
     Contact Button
  ========================= */

  const handlePrimarybuttonClick = () => {
    setIsOpen(false);
    //router.push("/contactus");
    window.location.href = "https://enquiry.livingatmonarch.com/";
  };

  return (
    <>
      {/* =================================================
          NAVBAR
          FAST + SIMPLE TOP ANIMATION
      ================================================= */}

      <motion.nav
        initial={{
          opacity: 0,
          y: -40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
        className={`fixed top-0 z-[100] w-full border-b border-[#cccccc] py-4 font-sans antialiased transition-shadow duration-300 md:px-8 ${
          isScrolled || isOpen
            ? "bg-white shadow-sm"
            : "bg-white"
        }`}
      >
        <div className="relative z-[110] mx-auto flex h-[61px] items-center justify-between px-5 lg:px-10 xl:px-12">
          <div className="flex h-full w-full items-center justify-between">

            {/* =================================================
                LOGO
            ================================================= */}

            <Link
              href="/"
              prefetch={false}
              className="flex items-center"
            >
              <div className="relative h-[71px] w-[163px]">
                <Image
                  src="/monacrchlogo.png"
                  alt="Monarch Logo"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </Link>

            {/* =================================================
                DESKTOP MENU
            ================================================= */}

            <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center lg:flex">
              <div className="flex items-center gap-1 xl:gap-2">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.name}
                    link={link}
                  />
                ))}
              </div>
            </div>

            {/* =================================================
                DESKTOP CONTACT BUTTON
            ================================================= */}

            <button
              type="button"
              onClick={handlePrimarybuttonClick}
              className="hidden rounded-md bg-[var(--button)] px-5 py-3 text-[18px] text-white lg:block"
            >
             Festive Offer ✨
            </button>

            {/* =================================================
                MOBILE MENU BUTTON
            ================================================= */}

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={
                isOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={isOpen}
              className="flex flex-col gap-[5px] p-2 lg:hidden"
            >
              <span
                className={`block h-0.5 w-[22px] bg-black transition-transform duration-300 ${
                  isOpen
                    ? "translate-y-[7px] rotate-45"
                    : ""
                }`}
              />

              <span
                className={`block h-0.5 w-[22px] bg-black transition-opacity duration-200 ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />

              <span
                className={`block h-0.5 w-[22px] bg-black transition-transform duration-300 ${
                  isOpen
                    ? "-translate-y-[7px] -rotate-45"
                    : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* =================================================
          MOBILE MENU
      ================================================= */}

      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.25,
            ease: "easeOut",
          }}
          className="fixed inset-0 z-[90] h-[100dvh] overflow-y-auto bg-white px-6 pt-[100px] lg:hidden"
        >
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-[#222]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={handlePrimarybuttonClick}
            className="mt-8 w-full rounded-md bg-[var(--button)] py-3 text-white"
          >
           Festive Offer ✨
          </button>
        </motion.div>
      )}

      {/* =================================================
          ENQUIRY MODAL
      ================================================= */}

      {isFormOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsFormOpen(false);
            }
          }}
        >
          <div
            ref={modalRef}
            className="relative mx-4 w-full max-w-[520px] bg-white p-5 md:p-6"
          >
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center text-[#767676] transition hover:text-primary"
            >
              <X size={16} />
            </button>

            <EnquiryForm />
          </div>
        </div>
      )}
    </>
  );
}