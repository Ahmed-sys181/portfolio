"use client";

import { useEffect, useState } from "react";
import ImageWithFallback from "./ImageWithFallback";
import Reveal from "./Reveal";

type GalleryItem = {
  title: string;
  src: string;
  tag: string;
};

type GalleryEntry = {
  title: string;
  desc: string;
  gallery: GalleryItem[];
};

type GallerySectionProps = {
  eyebrow: string;
  title: string;
  items: GalleryEntry[];
};

export default function GallerySection({
  eyebrow,
  title,
  items,
}: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeEntry = activeIndex !== null ? items[activeIndex] : null;
  const activeGallery = activeEntry?.gallery ?? [];

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight") {
        setActiveImageIndex((current) => (current + 1) % activeGallery.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveImageIndex((current) =>
          (current - 1 + activeGallery.length) % activeGallery.length,
        );
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const openEntry = (index: number) => {
    setActiveImageIndex(0);
    setActiveIndex(index);
  };

  const closeModal = () => {
    setActiveIndex(null);
  };

  const entryPreview = items.map((item) => item.gallery[0]);

  return (
    <div className="space-y-8">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.35em] text-white/50">
          {eyebrow}
        </div>
        <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
          {title}
        </h2>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05}>
            <button
              type="button"
              onClick={() => openEntry(index)}
              className="group w-full text-left"
            >
              <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-3 transition duration-300 hover:-translate-y-1 hover:bg-white/6 hover:transform-[perspective(1100px)_rotateX(4deg)_rotateY(-7deg)]">
                <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-black">
                  <ImageWithFallback
                    src={entryPreview[index]?.src ?? item.gallery[0].src}
                    alt={item.title}
                    width={1000}
                    height={1200}
                    className="h-64 w-full object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                    wrapperClassName="rounded-[1.4rem]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/35 to-transparent p-4">
                    <div className="text-[0.65rem] uppercase tracking-[0.35em] text-white/50">
                      {item.gallery.length} photos
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="text-lg font-semibold text-white">{item.title}</div>
                  <p className="text-sm leading-6 text-white/60">{item.desc}</p>
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/50">
                    Open gallery
                    <span aria-hidden>→</span>
                  </div>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {activeEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEntry.title} gallery`}
          className="fixed inset-0 z-70 bg-black/92 p-4 backdrop-blur-xl"
          onClick={closeModal}
        >
          <div
            className="mx-auto flex h-full w-full max-w-7xl items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid h-full w-full overflow-hidden rounded-4xl border border-white/10 bg-[#080808] shadow-[0_30px_140px_rgba(0,0,0,0.75)] lg:grid-cols-[0.8fr_1.2fr]">
              <div className="flex flex-col justify-between border-b border-white/10 p-6 lg:border-b-0 lg:border-r lg:p-8">
                <div className="space-y-4">
                  <div className="text-xs uppercase tracking-[0.35em] text-white/45">
                    {eyebrow}
                  </div>
                  <div className="text-3xl font-semibold text-white">
                    {activeEntry.title}
                  </div>
                  <p className="max-w-md text-sm leading-7 text-white/60">
                    {activeEntry.desc}
                  </p>
                </div>
                <div className="mt-8 grid gap-3">
                  {activeGallery.map((image, index) => (
                    <button
                      key={`${image.title}-${index}`}
                      type="button"
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 p-2 text-left transition hover:bg-white/6"
                      onClick={() => setActiveImageIndex(index)}
                    >
                      <div className="h-14 w-20 overflow-hidden rounded-xl border border-white/10">
                        <ImageWithFallback
                          src={image.src}
                          alt={image.title}
                          width={160}
                          height={112}
                          className="h-full w-full object-cover"
                          wrapperClassName="h-full w-full"
                        />
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-[0.3em] text-white/45">
                          {image.tag}
                        </div>
                        <div className="mt-1 text-sm font-semibold text-white">
                          {image.title}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative flex min-h-0 flex-col">
                <div className="relative min-h-[52vh] bg-black lg:min-h-[60vh]">
                  <ImageWithFallback
                    src={activeGallery[activeImageIndex].src}
                    alt={activeGallery[activeImageIndex].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 70vw"
                    className="object-cover"
                    wrapperClassName="h-full w-full"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_55%),linear-gradient(180deg,transparent,rgba(0,0,0,0.6))]" />
                  <button
                    type="button"
                    onClick={closeModal}
                    className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-sm text-white transition hover:border-white/50"
                    aria-label="Close gallery"
                  >
                    ✕
                  </button>
                </div>
                <div className="border-t border-white/10 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.35em] text-white/45">
                        Gallery
                      </div>
                      <div className="mt-1 text-lg font-semibold text-white">
                        {activeGallery[activeImageIndex].title}
                      </div>
                    </div>
                    <div className="text-xs uppercase tracking-[0.35em] text-white/45">
                      {activeImageIndex + 1} / {activeGallery.length}
                    </div>
                  </div>
                  <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                    {activeGallery.map((image, imageIndex) => (
                      <div
                        key={image.title}
                        className={`h-20 w-28 shrink-0 overflow-hidden rounded-2xl border transition ${
                          imageIndex === activeImageIndex
                            ? "border-white/60"
                            : "border-white/10"
                        }`}
                      >
                        <ImageWithFallback
                          src={image.src}
                          alt={image.title}
                          width={180}
                          height={128}
                          className="h-full w-full object-cover grayscale transition duration-300 hover:grayscale-0"
                          wrapperClassName="h-full w-full"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex(
                          (current) =>
                            (current - 1 + activeGallery.length) % activeGallery.length,
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/40 hover:bg-white/10"
                      aria-label="Previous image"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIndex(
                          (current) => (current + 1) % activeGallery.length,
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/40 hover:bg-white/10"
                      aria-label="Next image"
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}