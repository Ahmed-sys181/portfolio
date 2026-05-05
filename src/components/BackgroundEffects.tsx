"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePathname } from "next/navigation";

export default function BackgroundEffects() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    if (!rootRef.current || !isHomePage) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(".glow-cyan", {
        opacity: 0.7,
        scale: 1.08,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".glow-indigo", {
        opacity: 0.6,
        scale: 1.12,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });
    }, rootRef);

    return () => ctx.revert();
  }, [isHomePage]);

  if (!isHomePage) {
    return (
      <div ref={rootRef} className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-16" />
        <div className="absolute -top-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/8 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 rounded-full bg-white/6 blur-[130px]" />
      </div>
    );
  }

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-grid opacity-28" />
      <div className="glow-cyan absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/14 blur-[140px]" />
      <div className="glow-indigo absolute bottom-0 right-0 h-96 w-96 translate-x-1/3 rounded-full bg-white/10 blur-[160px]" />
      <div className="noise absolute inset-0 opacity-[0.18] mix-blend-screen" />
    </div>
  );
}
