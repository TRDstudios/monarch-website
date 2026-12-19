import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { RiFacebookBoxLine } from "react-icons/ri";
import { FiInstagram } from "react-icons/fi";
// Single source of truth for the four footer columns -- previously this
// existed as two near-duplicate Bootstrap-style blocks (one for mobile
// via w-N/12 fractions + a -mx/px gutter hack, one for desktop with
// separate hardcoded widths), which had drifted out of sync: the two
// blocks showed different addresses and different phone numbers
// (mobile had a placeholder "+91 0123456789"). One real, correct set of
// content now, laid out with a plain Tailwind responsive grid instead.
const footerLinks = {
  "Important Links": [
    { href: "/", label: "Home" },
    { href: "/ourstory", label: "Our Story" },
    { href: "/projects", label: "Amenities" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contactus", label: "Contact us" },
  ],
  "Let us help": [
    { href: "/cookies", label: "Cookies" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/helpcenter", label: "Help Center" },
  ],
};


const socialLinks = [
  { href: "https://www.facebook.com/living8Monarch", icon: RiFacebookBoxLine, label: "Facebook" },
  { href: "https://www.instagram.com/livingatmonarch/", icon: FiInstagram, label: "Instagram" },

];
export default function Footer() {

  return (
    <footer className="w-full bg-primary pt-10 pb-6 overflow-hidden font-goudy border-t border-gray-200">
      <div className=" mx-auto px-5 lg:px-10 xl:px-20">

        {/* Four columns: logo/about, Important Links, Let us help, Contact us --
            one grid, one set of content, at every breakpoint. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mt-8 pb-6">
          <div>
            <div className="w-[250px] mb-4">
              <Image
                src="/footerlogon.png"
                alt="Monarch Logo"
                width={1510}
                height={400}
                className="w-full h-auto"
              />
            </div>
            <p className="text-[15px] lg:text-[16px] md:max-w-[250px] leading-[1.6] text-white">
    A good home gives you space. A great community gives you more.

    Set against green hills in Mangalagiri, Monarch brings the comforts of a private home and the warmth of a shared neighbourhood together.

    There is space for a child’s next game, a grandparent’s quiet moment and a family’s everyday rituals. With open grounds and a clubhouse at its heart, life extends well beyond your front door.            </p>
              </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white text-[16px] lg:text-[16px]  mb-2">{heading}</p>
              <div className="flex flex-col gap-1.5 text-[15px] lg:text-[16px] leading-[1.8] text-white">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} prefetch={false} className="hover:text-white/70 transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="text-white  text-[16px] lg:text-[16px]  mb-2">Contact us</p>
            <div className="flex flex-col gap-2 text-[15px] lg:text-base leading-[1.6] text-white">
              <p className="mb-3">
                Monarch<br />
                Opposite Happy Resorts<br />
                NH-16, Vijayawada–Guntur Highway<br />
                Atmakur, Mangalagiri, Andhra Pradesh
              </p>
              <div className="flex items-center gap-3">
                  <Image src="/footericons/mail.png" alt="" width={24} height={24} />
                  <div>
                  <p>sales1@livingatmonarch.com</p>
                  <p>sales2@livingatmonarch.com</p>
                  </div>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/footericons/phone.png" alt="" width={24} height={24} />
                 <div>
                  <p>+91- 871 271 7222</p>
                  <p>+91- 871 271 7333</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/footericons/clock.png" alt="" width={24} height={24} />
                <p>Mon–Sat, 10:00AM–6:00PM IST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social + newsletter */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-4">
          <div className="flex items-center justify-start gap-3">
            <p className="text-white">Follow us on:</p>
            
            {
            
            socialLinks.map((social) => {
              const SocialIcon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-8 w-8 shrink-0 items-center justify-center text-white transition-opacity hover:opacity-70"
                >
                  <SocialIcon
                    aria-hidden="true"
                    className={social.label === "Facebook" ? "h-7 w-7" : "h-[22px] w-[22px]"}
                  />
                </a>
              );
            })}
          </div>

          <div className="flex w-full flex-col items-start md:w-auto">
            <p className="mb-2 text-left text-[15px] text-white">
              Stay Connected by Subscribe Newsletter
            </p>
            <div className="flex h-[52px] w-full overflow-hidden rounded-md bg-white">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 min-w-0 px-4 text-[15px] text-[#6B6B6B] outline-none"
              />
              <button
                type="button"
                aria-label="Subscribe to newsletter"
                className="m-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary cursor-pointer transition hover:opacity-90"
              >
                <Image src="/footericons/arrow.png" alt="" width={18} height={18} />
              </button>
            </div>
          </div>
        </div>

        <hr className="border-white/30 pt-5" />
        <div className="flex flex-col md:flex-row gap-2 text-center justify-between md:py-5 text-xs md:text-sm lg:text-[20px] text-white">
          <p className="text-left text-white md:text-left">
         © 2026 Monarch RERA Registered. All Rights Reserved.
          </p>
          <p className="text-white">
         Crafted by TRD Studios
          </p>
        </div>

      </div>
    </footer>
  );
}
