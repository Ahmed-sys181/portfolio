"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ImageWithFallbackProps = ImageProps & {
  wrapperClassName?: string;
  fallbackClassName?: string;
};

export default function ImageWithFallback({
  wrapperClassName = "",
  fallbackClassName = "",
  onError,
  alt,
  ...props
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!failed ? (
        <Image
          alt={alt}
          {...props}
          onError={(event) => {
            setFailed(true);
            onError?.(event);
          }}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex h-full w-full items-center justify-center bg-slate-900/60 text-xs uppercase tracking-[0.3em] text-slate-400 ${fallbackClassName}`}
        >
          Image offline
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/10" />
    </div>
  );
}
