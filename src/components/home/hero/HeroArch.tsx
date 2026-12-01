"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/** Three pilgrimage images that cross-fade one after another — plain image, no frame. */
const SLIDES: { src: string; alt: string }[] = [
  { src: "/images/home/hero-1.png", alt: "The Kaaba, Masjid al-Haram" },
  { src: "/images/home/hero-2.png", alt: "Masjid an-Nabawi, Madinah" },
  { src: "/images/home/hero-3.png", alt: "Jabal al-Nour, Makkah" },
];

export function HeroArch() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[560px] dt:h-[540px]">
      {SLIDES.map((s, i) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.alt}
          fill
          sizes="(max-width: 900px) 100vw, 560px"
          priority={i === 0}
          className="object-contain transition-opacity duration-[1500ms] ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
