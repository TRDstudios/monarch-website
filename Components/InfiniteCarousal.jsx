"use client";

import { useEffect, useRef, useState } from "react";
import CarouselCard from "./CarousalCard";

export default function InfiniteCarousel({
  items = [],
  onHover,
  speed = 0.6,
}) {
  const containerRef = useRef(null);
  const animationRef = useRef(null);
  const xRef = useRef(0);

  const [paused, setPaused] = useState(false);

  // Remove invalid items
  const validItems = items.filter(
    (item) => item && item.image
  );

  // Duplicate for infinite scrolling
  const duplicated = [...validItems, ...validItems];

  useEffect(() => {
    const container = containerRef.current;

    if (!container || validItems.length === 0) {
      return;
    }

    let x = xRef.current;

    const animate = () => {
      if (!paused) {
        x -= speed;

        const singleWidth = container.scrollWidth / 2;

        if (Math.abs(x) >= singleWidth) {
          x = 0;
        }

        xRef.current = x;

        container.style.transform = `translate3d(${x}px, 0, 0)`;
      }

      animationRef.current =
        requestAnimationFrame(animate);
    };

    animationRef.current =
      requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [paused, speed, validItems.length]);

  if (!validItems.length) {
    return null;
  }

  return (
    <div
      className="w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={containerRef}
        className="flex w-max gap-5 sm:gap-6 lg:gap-8"
      >
        {duplicated.map((item, index) => (
          <CarouselCard
            key={`${item.id}-${index}`}
            item={item}
            index={index}
            onHover={() => onHover?.(item)}
          />
        ))}
      </div>
    </div>
  );
}