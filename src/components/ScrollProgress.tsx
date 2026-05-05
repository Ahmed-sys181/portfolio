"use client";

import { useEffect, useState } from "react";

type SectionMarker = {
  id: string;
  label: string;
};

const sections: SectionMarker[] = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "clients", label: "Clients" },
  { id: "contact", label: "Contact" },
];

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState(sections[0].label);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = maxScroll > 0 ? scrollTop / maxScroll : 0;
      setProgress(nextProgress);

      const offset = window.innerHeight * 0.42;
      const activeSection = sections
        .map((section) => {
          const element = document.getElementById(section.id);
          if (!element) return null;
          return {
            label: section.label,
            distance: Math.abs(element.getBoundingClientRect().top - offset),
          };
        })
        .filter((item): item is { label: string; distance: number } => Boolean(item))
        .sort((left, right) => left.distance - right.distance)[0];

      if (activeSection) {
        setActiveLabel(activeSection.label);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
        <div className="flex h-64 w-2 items-start overflow-hidden rounded-full border border-white/10 bg-white/5">
          <div
            className="scroll-rail w-full origin-top rounded-full"
            style={{ transform: `scaleY(${Math.max(progress, 0.04)})` }}
          />
        </div>
        <div className="rounded-full border border-white/10 bg-black/70 px-3 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-white/80 backdrop-blur">
          {activeLabel}
        </div>
      </div>
      <div className="fixed inset-x-4 bottom-4 z-40 lg:hidden">
        <div className="rounded-full border border-white/10 bg-black/70 p-1 backdrop-blur">
          <div className="h-1 rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-150"
              style={{ width: `${Math.max(progress * 100, 8)}%` }}
            />
          </div>
        </div>
      </div>
    </>
  );
}