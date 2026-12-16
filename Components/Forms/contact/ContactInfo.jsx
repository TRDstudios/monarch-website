"use client";
import { Building2, Clock3, Mail, Phone } from "lucide-react";

// Card pattern matches Components/Home/GetInTouchSection.jsx's
// contactCards -- same visual language reused here instead of a
// bespoke design, per the site's reusable-classes convention.
function InfoCard({ icon: Icon, label, children, href, onClick, clickable }) {
  const Wrapper = href ? "a" : clickable ? "button" : "div";
  return (
    <Wrapper
      href={href}
      type={clickable && !href ? "button" : undefined}
      onClick={onClick}
      className={`min-w-0 w-full rounded-md border border-[#E5E5E5] bg-[#FAFAF8] p-4 text-left transition md:p-5 ${
        clickable || href ? "hover:bg-[#F0EEEA] cursor-pointer" : ""
      }`}
    >
      <div className={`flex items-center ${Icon ? "gap-2.5 md:gap-3" : ""}`}>
        {Icon && (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white md:h-10 md:w-10">
            <Icon size={18} className="text-primary md:h-5 md:w-5" />
          </span>
        )}
        <div className="whitespace-nowrap text-[15px] font-semibold leading-tight text-[#2B2B2B] md:text-[20px]">
          {label}
        </div>
      </div>
      <div className="mt-8 break-words text-[16px] leading-6 text-[#2B2B2B] md:text-[18px] md:leading-7">
        {children}
      </div>
    </Wrapper>
  );
}

export default function ContactInfo({ onBrochure }) {
  return (
    <div className="mt-6 space-y-3 md:mt-7 md:space-y-4">
      <InfoCard icon={Building2} label="Head office">
        Monarch
        <br />
        Opposite Happy Resorts
        <br />
        NH-16, Vijayawada–Guntur Highway
        <br />
        Atmakur, Mangalagiri, Andhra Pradesh
      </InfoCard>

      <div className="grid grid-cols-2 gap-2.5 md:gap-4">
              <InfoCard icon={Mail} label="Email">
        <div className="flex flex-col gap-1">
          <a
            href="mailto:sales1@livingatmonarch.com"
            className="hover:underline"
          >
            sales1@livingatmonarch.com
          </a>
          <a
            href="mailto:sales2@livingatmonarch.com"
            className="hover:underline"
          >
            sales2@livingatmonarch.com
          </a>
        </div>
      </InfoCard>
        <InfoCard icon={Clock3} label="Working Hours">
          Mon–Sat, 10:00AM–6:00PM IST
        </InfoCard>
         <InfoCard icon={Phone} label="Call Center">
        <div className="flex flex-wrap items-center gap-2">
          <a href="tel:+918712717222" className="hover:underline">
            +91- 871 271 7222
          </a>
          <span>/</span>
          <a href="tel:+918712717333" className="hover:underline">
            +91- 871 271 7333
          </a>
        </div>
      </InfoCard>
        <InfoCard label="Download Brochure" clickable onClick={onBrochure}>
          Get the full details
        </InfoCard>
      </div>
    </div>
  );
}
