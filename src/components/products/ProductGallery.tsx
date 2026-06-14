"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < images.length - 1;

  if (!images.length) return null;

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div
        className={cn(
          "relative aspect-square rounded-[var(--radius-xl)] overflow-hidden",
          "bg-[var(--color-ivory-200)] cursor-zoom-in",
        )}
        onClick={() => setZoomed(!zoomed)}
      >
        <Image
          src={images[activeIndex].url}
          alt={images[activeIndex].alt || productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={cn(
            "object-cover transition-transform duration-500",
            zoomed ? "scale-125" : "scale-100",
          )}
        />

        {/* Zoom hint */}
        <div className="absolute bottom-3 right-3 rounded-full bg-white/80 backdrop-blur-sm p-2 text-[var(--color-charcoal-600)]">
          <ZoomIn size={16} />
        </div>

        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); setActiveIndex(activeIndex - 1); }}
              disabled={!canPrev}
              aria-label="Previous image"
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full",
                "flex items-center justify-center",
                "bg-white/80 backdrop-blur-sm border border-[var(--color-border)]",
                "transition-opacity duration-200",
                !canPrev && "opacity-30 cursor-not-allowed",
              )}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setActiveIndex(activeIndex + 1); }}
              disabled={!canNext}
              aria-label="Next image"
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full",
                "flex items-center justify-center",
                "bg-white/80 backdrop-blur-sm border border-[var(--color-border)]",
                "transition-opacity duration-200",
                !canNext && "opacity-30 cursor-not-allowed",
              )}
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              aria-label={`View image ${i + 1}`}
              aria-pressed={i === activeIndex}
              className={cn(
                "relative flex-shrink-0 h-16 w-16 rounded-[var(--radius-md)] overflow-hidden",
                "border-2 transition-all duration-150",
                i === activeIndex
                  ? "border-[var(--color-primary)] shadow-sm"
                  : "border-[var(--color-border)] hover:border-[var(--color-blush-300)]",
              )}
            >
              <Image
                src={img.url}
                alt={img.alt || `Image ${i + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
