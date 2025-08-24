"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomScrollbar() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const targetScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrollY = window.scrollY;
      targetScroll.current = (scrollY / totalHeight) * 100;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let raf: number;
    const animate = () => {
      // Smooth elastic interpolation
      setScrollPercent((prev) => {
        const diff = targetScroll.current - prev;
        return prev + diff * 0.15;
      });
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed right-0 top-0 h-full w-[5px] bg-transparent z-[49]">
      <div
        className="w-full rounded-full relative"
        style={{
          height: `${scrollPercent}%`,
          background: `linear-gradient(to bottom, white, var(--tw-color-primary, #ef543e))`,
          opacity: scrollPercent > 0 ? 1 : 0,
          maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 90%, transparent 100%)",
        }}
      >
        {/* Glow at the bottom tip */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
          style={{
            backgroundColor: "var(--tw-color-primary, #ef543e)",
            boxShadow: `0 0 ${6 + scrollPercent / 6}px ${
              2 + scrollPercent / 20
            }px rgba(239, 84, 62, 0.8)`,
            filter: "blur(2px)",
          }}
        />
      </div>
    </div>
  );
}
