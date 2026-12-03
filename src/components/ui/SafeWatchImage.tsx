"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { WATCH_IMAGE_FALLBACK } from "@/lib/utils";

interface SafeWatchImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  fallbackSrc?: string;
}

export function SafeWatchImage({
  src,
  alt,
  fallbackSrc = WATCH_IMAGE_FALLBACK,
  onError,
  ...props
}: SafeWatchImageProps) {
  const resolvedSrc = src && src.trim().length > 0 ? src.trim() : fallbackSrc;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const activeSrc = failedSrc === resolvedSrc ? fallbackSrc : resolvedSrc;

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      onError={(e) => {
        if (activeSrc !== fallbackSrc) {
          setFailedSrc(resolvedSrc);
        }
        onError?.(e);
      }}
    />
  );
}
