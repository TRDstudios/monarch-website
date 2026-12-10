"use client";

export default function CommonButton({
    lable,
    onclick,
    hoverClassName = "hover:bg-primary hover:text-white",
}) {
    return (
        <button
            className={`inline-flex items-center justify-center text-center border border-primary text-primary px-4 sm:px-8 min-h-10 sm:min-h-14 py-2 rounded-md text-xs sm:text-sm md:text-base leading-snug font-medium transition cursor-pointer ${hoverClassName}`}
            onClick={onclick}
        >
            {lable}
        </button>
    );
}
