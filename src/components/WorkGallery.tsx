"use client";

import { useMemo, useState, useEffect } from "react";
import ImageWithFallback from "./ImageWithFallback";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";

type WorkItem = {
  title: string;
  src: string;
  tag: string;
};

type WorkGalleryProps = {
  photos: WorkItem[];
};

export default function WorkGallery({ photos }: WorkGalleryProps) {
  const tags = useMemo(() => {
    const unique = Array.from(new Set(photos.map((photo) => photo.tag)));
    return ["All", ...unique];
  }, [photos]);

  const [activeTag, setActiveTag] = useState(tags[0]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeTag === "All") {
      return photos;
    }
    return photos.filter((photo) => photo.tag === activeTag);
  }, [activeTag, photos]);

  useEffect(() => {
    setActiveIndex(null);
  }, [activeTag]);

  const isOpen = activeIndex !== null && filteredPhotos.length > 0;
  const currentIndex = activeIndex ?? 0;

  const handleOpen = (index: number) => {
    setActiveIndex(index);
  };

  const handleNext = () => {
    setActiveIndex((prev) => {
      if (filteredPhotos.length === 0) return prev;
      if (prev === null) return 0;
      return (prev + 1) % filteredPhotos.length;
    });
  };

  const handlePrev = () => {
    setActiveIndex((prev) => {
      if (filteredPhotos.length === 0) return prev;
      if (prev === null) return 0;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => {
          const isActive = tag === activeTag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                isActive
                  ? "border-white/60 bg-white/10 text-white"
                  : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo, index) => (
          <Reveal key={`${photo.title}-${index}`} delay={index * 0.05}>
            <button
              type="button"
              onClick={() => handleOpen(index)}
              className="group text-left"
            >
              <div className="rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur">
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.title}
                  width={800}
                  height={960}
                  className="h-64 w-full rounded-2xl object-cover transition duration-300 group-hover:scale-[1.02]"
                  wrapperClassName="rounded-2xl"
                />
                <div className="mt-4">
                  <div className="text-xs uppercase tracking-[0.3em] text-white/50">
                    {photo.tag}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-white">
                    {photo.title}
                  </div>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox
        items={filteredPhotos}
        index={currentIndex}
        isOpen={isOpen}
        onClose={() => setActiveIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
}
