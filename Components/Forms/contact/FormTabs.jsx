"use client";

const tabs = [
  ["enquiry", "Enquire New Home"],
  ["siteVisit", "Site Visit"],
];

export default function FormTabs({ active, onChange }) {
  return (
    <div className="mb-4 flex w-full rounded-2xl border border-[#E0E0E0] bg-[#FAFAFA] p-1.5">
      {tabs.map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`h-12 flex-1 whitespace-nowrap rounded-xl px-2 text-[14px] font-semibold transition md:px-5 md:text-[18px] ${
            active === key ? "bg-primary text-white" : "text-[#767676]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
