"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import CommonButton from "../CommonButton";

const spaces = [
  { title: "Cycling Track", image: "/lifestyle/outdoor2.webp" },
  { title: "Jogging Track", image: "/lifestyle/outdoor3.webp" },
  { title: "Badminton Court", image: "/lifestyle/outdoor4.webp" },
  { title: "Multipurpose Hall", image: "/lifestyle/indoor2.webp" },
];

export default function ProjectAmenitiesPreview() {
  const router = useRouter();

  return (
    <section className="max-w-[1440px] mx-auto py-10 lg:py-[62px] px-5 lg:px-10 xl:px-20">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-12">
        <h2 className="common-heading">Spaces that bring people together.</h2>
        <div className="flex justify-end">
          <CommonButton
            lable="Explore Amenities"
            onclick={() => router.push("/gallery")}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
        {spaces.map((item) => (
          <div key={item.title}>
            <div className="relative aspect-square rounded-tl-[14px] rounded-tr-[14px] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-goudy text-lg text-[#2B2B2B]">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
