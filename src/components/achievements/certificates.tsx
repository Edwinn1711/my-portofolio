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

/** From 1024px all five stand in one row at one height, because each column is as wide as its paper. */
const columns = courses.map((c) => `minmax(0,${(c.width / c.height).toFixed(3)}fr)`).join(" ");

export function Certificates() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="mt-6 grid gap-4 sm:grid-cols-6 sm:gap-x-4 sm:gap-y-8 lg:[grid-template-columns:var(--columns)]" style={{ "--columns": columns } as React.CSSProperties}>
        {courses.map((c, i) => (
          <li key={c.title} className={`${c.width > c.height ? "sm:col-span-3" : "sm:col-span-2"} lg:col-span-1`}>
            <button
              type="button"
              aria-label={`Enlarge certificate: ${c.title}, ${c.issuer}, ${c.date}`}
              onClick={() => setOpen(i)}
              className="group grid w-full grid-cols-[7rem_1fr] items-center gap-4 text-left sm:block"
            >
              <span className="block overflow-hidden rounded-lg bg-white lg:rounded-xl">
                <Image
                  src={c.image}
                  alt=""
                  width={c.width}
                  height={c.height}
                  sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 7rem"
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
      <PhotoViewer label="Certificate viewer" photos={certificates} index={open} onChange={setOpen} />
    </>
  );
}
