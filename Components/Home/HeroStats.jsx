"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "150+", label: "Families Already Call It Home" },
  { value: "567", label: "Residences" },
  { value: "4.96", label: "Acres" },
  { value: "75%", label: "Open Space" },
  { value: "20,000", label: "sq.ft Clubhouse" },
];

export default function HeroStats() {
  const statsRef = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const element = statsRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={statsRef}
      className="
        mx-auto
        grid
        grid-cols-2
        gap-x-4
        gap-y-8
        px-5
        py-8
        sm:grid-cols-2
        sm:gap-x-6
        sm:px-6
        sm:py-10
        md:grid-cols-5
        md:gap-x-3
        md:gap-y-0
        md:py-11
        lg:px-10
        lg:py-12
        xl:px-14
        xl:py-14
      "
    >
      {stats.map((item) => (
        <StatCounter
          key={item.label}
          value={item.value}
          label={item.label}
          shouldAnimate={hasEnteredView}
        />
      ))}
    </div>
  );
}

function StatCounter({ value, label, shouldAnimate }) {
  const [count, setCount] = useState(0);

  const number = parseFloat(value.replace(/,/g, ""));
  const decimals = (value.split(".")[1] || "").replace(/\D/g, "").length;
  const suffix = value.replace(/[0-9,.]/g, "");

  useEffect(() => {
    if (!shouldAnimate) return;

    let startTime = null;
    let animationFrame;

    const duration = 2000;

    const animate = (currentTime) => {
      if (startTime === null) {
        startTime = currentTime;
      }

      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const factor = 10 ** decimals;
      const currentNumber = Math.floor(number * easeOut * factor) / factor;

      setCount(currentNumber);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(number);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [number, decimals, shouldAnimate]);

  return (
    <div className="text-center">
      <h3
        className="
          text-[26px]
          font-medium
          leading-none
          tracking-[-0.035em]
          text-[#2B2B2B]
          sm:text-[36px]
          md:text-[44px]
          lg:text-[56px]
          xl:text-[62px]
        "
      >
        {count.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        {suffix}
      </h3>

      <p
        className="
          mt-2
          text-[9px]
          leading-tight
          text-[#2B2B2B]
          sm:text-[11px]
          md:text-[16px]
          lg:text-[20px]
          xl:text-[24px]
        "
      >
        {label}
      </p>
    </div>
  );
}