"use client";

import { useEffect, useRef } from "react";
import ImageWithFallback from "./ImageWithFallback";

type WorkItem = {
  title: string;
  src: string;
  tag: string;
};

type LightboxProps = {
  items: WorkItem[];
  index: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function Lightbox({
  items,
  index,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
      if (event.key === "ArrowRight") {
        onNext();
      }
      if (event.key === "ArrowLeft") {
        onPrev();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || items.length === 0) {
    return null;
  }

  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Work lightbox"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur"
      onClick={onClose}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStartX.current = touch.clientX;
        touchStartY.current = touch.clientY;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null || touchStartY.current === null) {
          return;
        }
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStartX.current;
        const deltaY = touch.clientY - touchStartY.current;
        touchStartX.current = null;
        touchStartY.current = null;
        if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX > 0) {
            onPrev();
          } else {
            onNext();
          }
        }
      }}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full">
          <ImageWithFallback
            src={item.src}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover"
            wrapperClassName="h-full w-full"
          />
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50">
              {item.tag}
            </div>
            <div className="text-lg font-semibold text-white">{item.title}</div>
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
            {index + 1} / {items.length}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-sm text-white transition hover:border-white/50"
          aria-label="Close"
        >
          ✕
        </button>
        <button
          type="button"
          onClick={onPrev}
          className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-sm text-white transition hover:border-white/50"
          aria-label="Previous"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={onNext}
          className="absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-sm text-white transition hover:border-white/50"
          aria-label="Next"
        >
          ›
        </button>
      </div>
    </div>
  );
}
