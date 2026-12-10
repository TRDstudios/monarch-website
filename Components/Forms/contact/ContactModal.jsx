"use client";

import useBodyScrollLock from "@/Components/useBodyScrollLock";

export default function ContactModal({ open, onClose, children, maxWidth = "560px" }) {
  useBodyScrollLock(open);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[220] flex items-center justify-center bg-black/30 px-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full" style={{ maxWidth }}>
        {children}
      </div>
    </div>
  );
}