"use client";

import { useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journey, JOURNEY_END, JOURNEY_START, softSkills } from "@/data/profile";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const percent = (month: number) => ((month - JOURNEY_START) / (JOURNEY_END - JOURNEY_START)) * 100;
const YEARS = [2025, 2026, 2027].map((year) => ({ year, left: percent((year - 2024) * 12) }));

const never = () => () => {};
let today: number | undefined;
/** Where today falls on the axis, or null on the server and outside the axis. */
function readToday() {
  if (today === undefined) {
    const now = new Date();
    today = percent((now.getFullYear() - 2024) * 12 + now.getMonth() + now.getDate() / 31);
  }
  return today > 0 && today < 100 ? today : null;
}

/** Bars share one time axis, so overlapping commitments are visible. */
export function Journey() {
  const root = useRef<HTMLElement>(null);
  const now = useSyncExternalStore(never, readToday, () => null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) =>
          gsap.from(bar, {
            clipPath: "inset(0 100% 0 0 round 99px)",
            ease: "none",
            scrollTrigger: { trigger: bar, start: "top 94%", end: "top 58%", scrub: 0.5 },
          })
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="journey" aria-labelledby="journey-title" className="bg-paper py-24 lg:py-40">
      <div className="frame">
        <h2 id="journey-title" className="text-head">A journey of growth.</h2>

        <div className="relative mt-14 lg:mt-20">
          <div className="absolute inset-0" aria-hidden="true">
            {YEARS.map(({ year, left }) => (
              <div key={year} className="absolute inset-y-0 border-l border-dashed border-ink/20" style={{ left: `${left}%` }}>
                <span className="absolute left-2.5 top-0 font-mono text-label text-graphite">{year}</span>
              </div>
            ))}
          </div>
          {now !== null && (
            <div className="pointer-events-none absolute -bottom-9 top-7 border-l-2 border-down" style={{ left: `${now}%` }} aria-hidden="true">
              <span className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-full rounded-full bg-down px-3 py-1 text-label font-semibold text-ink">Today</span>
            </div>
          )}
          <ul className="relative space-y-7 pt-14 lg:space-y-3">
            {journey.map((item) => {
              const left = percent(item.start);
              const width = percent(item.end ?? JOURNEY_END) - left;
              return (
                <li key={item.title}>
                  <div className="mb-3 w-fit bg-paper pr-3 lg:hidden">
                    <Label item={item} />
                  </div>
                  <div
                    data-bar
                    className={cn(
                      "relative flex h-7 items-center overflow-hidden rounded-full lg:h-[6rem] lg:px-9",
                      item.strong
                        ? "bg-gradient-to-r from-[#E3A566] via-[#C77F40] to-[#E8B27A] text-ink"
                        : item.end === null
                          ? "bg-ink text-paper [mask-image:linear-gradient(90deg,black_72%,transparent)]"
                          : "bg-light text-ink"
                    )}
                    style={{ marginLeft: `${left}%`, width: `${width}%` }}
                  >
                    <div className="hidden whitespace-nowrap lg:block">
                      <Label item={item} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-28 lg:grid lg:grid-cols-12 lg:gap-8">
          <h3 className="text-title lg:col-span-4">What these years trained</h3>
          <ul className="mt-6 flex flex-wrap gap-2 lg:col-span-8 lg:mt-0">
            {softSkills.map((skill) => (
              <li key={skill} className="rounded-full px-5 py-2.5 text-[1.05rem] font-medium ring-1 ring-inset ring-ink/20">{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Label({ item }: { item: (typeof journey)[number] }) {
  return (
    <>
      <p className="font-display text-[1.25rem] font-medium leading-tight tracking-[-0.025em]">{item.title}</p>
      <p className="mt-0.5 text-[0.92rem] leading-snug">
        {item.place}
        <span className="block">{item.dates}</span>
      </p>
    </>
  );
}
