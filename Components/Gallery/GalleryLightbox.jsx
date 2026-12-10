"use client";

import { useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import ContactModal from "@/Components/Forms/contact/ContactModal";
import ModalClose from "@/Components/Forms/contact/ModalClose";

// Reuses ContactModal's overlay/backdrop (wider maxWidth) and
// ModalClose instead of building bespoke modal chrome, per the site's
// reusable-component convention.
export default function GalleryLightbox({ images, index, onClose, onNavigate }) {
  const open = index !== null && index >= 0;
  const current = open ? images[index] : null;
  const indicatorRef = useRef(null);
  const activeDotRef = useRef(null);

  const goPrev = useCallback(() => {
    if (!open) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [open, index, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (!open) return;
    onNavigate((index + 1) % images.length);
  }, [open, index, images.length, onNavigate]);

  useEffect(() => {
    if (!open || !indicatorRef.current || !activeDotRef.current) return;

    const indicator = indicatorRef.current;
    const activeDot = activeDotRef.current;
    const dotPosition =
      activeDot.getBoundingClientRect().left -
      indicator.getBoundingClientRect().left +
      indicator.scrollLeft;
    const nextScrollLeft =
      dotPosition -
      (indicator.clientWidth - activeDot.clientWidth) / 2;

    indicator.scrollTo({
      left: Math.max(0, nextScrollLeft),
      behavior: "smooth",
    });
  }, [open, index]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose, goPrev, goNext]);

  return (
    <ContactModal open={open} onClose={onClose} maxWidth="900px">
      {current && (
        <div className="relative max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-[10px] bg-white p-4 shadow-lg md:rounded-[14px] md:p-6">
          <ModalClose onClose={onClose} />

          <h2 className="modal-heading">
            Browse the Gallery
          </h2>
          <p className="mt-1 md:mt-2 modal-subtext">
            Viewing stunning images in full screen. Click Next Image to enlarge and explore.
          </p>

          <div className="relative mt-3 md:mt-5 aspect-[16/10] max-h-[55dvh] w-full overflow-hidden rounded-lg md:rounded-[14px]">
            <Image
              src={current.image}
              alt={current.title}
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover"
              priority
            />
          </div>

          {/* Counter + dot pagination */}
          <div className="mt-3 md:mt-4 flex items-center justify-center gap-2">
            <span className="rounded-full bg-[#F0F0F0] px-2.5 py-1 text-[9px] sm:text-[11px] md:text-[13px] font-medium text-[#2B2B2B] whitespace-nowrap">
              {index + 1}/{images.length} – {current.title}
            </span>
            {/* <div
              ref={indicatorRef}
              role="group"
              aria-label="Gallery image indicators"
              className="flex max-w-[160px] items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {images.map((img, i) => (
                <button
                  key={img.id ?? i}
                  ref={i === index ? activeDotRef : null}
                  type="button"
                  onClick={() => onNavigate(i)}
                  aria-label={`Show image ${i + 1}: ${img.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="flex h-6 w-3 shrink-0 cursor-pointer items-center justify-center"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      i === index ? "bg-primary" : "bg-[#D9D9D9]"
                    }`}
                  />
                </button>
              ))}
            </div> */}
          </div>

          {/* Prev/Next */}
          <div className="mt-3 md:mt-5 grid grid-cols-2 gap-2 md:gap-3">
            <button
              type="button"
              onClick={goPrev}
              className="rounded-lg md:rounded-md bg-[#F0F0F0] py-2 md:py-3.5 text-[10px] sm:text-xs md:text-base font-semibold text-[#2B2B2B] transition hover:bg-[#E5E5E5]"
            >
              Previous Image
            </button>
            <button
              type="button"
              onClick={goNext}
              className="rounded-lg md:rounded-md bg-primary py-2 md:py-3.5 text-[10px] sm:text-xs md:text-base font-semibold text-white transition hover:opacity-90"
            >
              Next Image
            </button>
          </div>
        </div>
      )}
    </ContactModal>
  );
}
