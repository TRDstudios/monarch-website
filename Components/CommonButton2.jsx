"use client";

export default function CommonButton2({
    lable,
    onclick
}) {
    return (
        <button
            className="inline-flex items-center justify-center text-center bg-primary text-white px-4 sm:px-8 min-h-10 sm:min-h-14 py-2 rounded-xl sm:text-sm md:text-[18px] lg:text-[18px] leading-snug font-medium transition hover:opacity-90 cursor-pointer"
            onClick={onclick}
        >
            {lable}
        </button>
    );
}