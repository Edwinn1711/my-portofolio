"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Certificates } from "@/components/achievements/certificates";
import { findProject, projectColors } from "@/data/projects";
import { useMedia, useWebGL } from "@/lib/webgl";

const BronzeThree = dynamic(() => import("@/components/achievements/bronze-three"), { ssr: false });
const kawalriset = findProject("kawalriset")!;

export function Achievements() {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const webgl = useWebGL();
  const still = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setLoaded(true);
      },
      { rootMargin: "300px" }
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1640px] overflow-hidden rounded-[1.75rem] bg-ink text-paper lg:rounded-[2.5rem]">
        <div className="relative grid lg:min-h-[min(88svh,52rem)] lg:grid-cols-2">
          <div
            ref={stage}
            className="relative h-[24rem] bg-[radial-gradient(circle_at_50%_52%,#5b3414,#1d1109_48%,transparent_72%)] sm:h-[30rem] lg:h-auto"
          >
            {webgl ? (
              loaded && <BronzeThree still={still} running={visible} />
            ) : (
              <p aria-hidden="true" className="grid h-full place-items-center font-display text-[20rem] font-bold leading-none text-[#D08A4A]">3</p>
            )}
          </div>
          <div className="flex flex-col justify-between gap-14 p-6 sm:p-9 lg:p-14">
            <h2 id="achievements-title" className="text-title text-silver">Recognition through engineering.</h2>
            <div>
              <h3 className="text-[clamp(3.6rem,8.4vw,9rem)] leading-[0.86] tracking-[-0.065em]">Third place</h3>
              <p className="mt-6 text-lead font-medium lg:mt-8">Huawei ICT Competition 2026–2027</p>
              <p className="text-lead text-silver">Indonesia national level, Computing Track</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 p-3 lg:p-4">
          <Link
            href="/projects/kawalriset"
            style={projectColors(kawalriset)}
            className="group flex min-h-[15rem] flex-col justify-between gap-10 rounded-[1.4rem] bg-project p-6 text-on-project lg:rounded-[1.75rem] lg:p-8"
          >
            <span className="flex items-start justify-between gap-4 font-medium">
              Also competed in
              <ArrowUpRight className="h-7 w-7 transition-transform duration-500 ease-out group-hover:rotate-45" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-[clamp(1.7rem,2.5vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">Google Developer Hackathon</span>
              <span className="mt-3 block">With KAWALRISET, a citation verification platform.</span>
            </span>
          </Link>
          <div className="rounded-[1.4rem] bg-char p-6 lg:rounded-[1.75rem] lg:p-8">
            <h3 className="font-sans font-medium">Courses completed</h3>
            <Certificates />
          </div>
        </div>
      </div>
    </section>
  );
}
