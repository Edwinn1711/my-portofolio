"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Photo } from "@/data/profile";

export const ROUND = "grid h-12 w-12 shrink-0 place-items-center rounded-full transition-[background-color,opacity,transform] duration-200 active:scale-95 disabled:opacity-30";

/** One photo at full size. The arrow keys move on, and Escape or a click beside the photo closes it. */
export function PhotoViewer({ label, photos, index, onChange }: { label: string; photos: Photo[]; index: number | null; onChange: (index: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = index !== null;
  const photo = photos[index ?? 0];
  const move = (way: number) => onChange(((index ?? 0) + way + photos.length) % photos.length);

  useEffect(() => {
    if (!shown) return;
    const el = dialog.current!;
    const page = document.documentElement;
    el.showModal();
    page.style.overflow = "hidden";
    return () => {
      el.close();
      page.style.overflow = "";
    };
  }, [shown]);

  const control = `${ROUND} bg-white/15 text-white hover:bg-white/30`;
  return (
    <dialog
      ref={dialog}
      aria-label={label}
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        onChange(null);
      }}
      onClick={(e) => !(e.target as Element).closest("button, img, p") && onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white"
    >
      {shown && (
        <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
          <div className="flex justify-end">
            <button type="button" aria-label="Close" onClick={() => onChange(null)} className={control}>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="100vw"
              className="photo-enter max-h-full w-auto max-w-full rounded-xl object-contain"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <button type="button" aria-label="Previous image" onClick={() => move(-1)} className={control}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <p className="text-center" aria-live="polite">
              <span className="font-medium">{photo.caption}</span>
              {photo.date && <span className="block text-silver">{photo.date}</span>}
            </p>
            <button type="button" aria-label="Next image" onClick={() => move(1)} className={control}>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
