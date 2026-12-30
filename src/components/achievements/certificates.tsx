"use client";

import { useState } from "react";
import Image from "next/image";
import { PhotoViewer } from "@/components/ui/photo-viewer";
import { courses, type Photo } from "@/data/profile";

const certificates: Photo[] = courses.map((c) => ({
  src: c.image,
  width: c.width,
  height: c.height,
  caption: c.title,
  date: `${c.issuer}, ${c.date}`,
  alt: `${c.title} course completion certificate for Devin Siahaan, from ${c.issuer}`,
}));

/** Upright papers first, then the wide ones. Upright papers share one shape, so equal columns fit them. The wide ones differ, so each column is as wide as its paper to keep one height. */
const numbered = courses.map((c, index) => ({ ...c, index }));
const upright = numbered.filter((c) => c.width < c.height);
const wide = numbered.filter((c) => c.width >= c.height);
const wideColumns = wide.map((c) => `minmax(0,${(c.width / c.height).toFixed(3)}fr)`).join(" ");

export function Certificates() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      {[upright, wide].map((row) => (
        <ul key={row[0].title} className={`mt-4 grid gap-4 sm:mt-8 ${row === wide ? "sm:[grid-template-columns:var(--columns)]" : "sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-6"}`} style={row === wide ? ({ "--columns": wideColumns } as React.CSSProperties) : undefined}>
          {row.map((c) => (
            <li key={c.title}>
              <button
                type="button"
                aria-label={`Enlarge certificate: ${c.title}, ${c.issuer}, ${c.date}`}
                onClick={() => setOpen(c.index)}
                className="group grid w-full grid-cols-[7rem_1fr] items-center gap-4 text-left sm:block"
              >
                <span className="block overflow-hidden rounded-lg bg-white lg:rounded-xl">
                  <Image
                    src={c.image}
                    alt=""
                    width={c.width}
                    height={c.height}
                    sizes="(min-width: 640px) 32vw, 7rem"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="block sm:mt-4">
                  <span className="block text-[1.1rem] font-medium leading-snug">{c.title}</span>
                  <span className="mt-1 block text-silver">{c.issuer}</span>
                  <span className="block text-silver">{c.date}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ))}
      <PhotoViewer label="Certificate viewer" photos={certificates} index={open} onChange={setOpen} />
    </>
  );
}
