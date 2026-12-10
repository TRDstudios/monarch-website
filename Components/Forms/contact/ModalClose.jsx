"use client";

import { X } from "lucide-react";

export default function ModalClose({ onClose }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close"
      className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center text-[#767676] transition hover:text-primary"
    >
      <X size={16} />
    </button>
  );
}

