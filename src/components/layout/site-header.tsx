"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { config, navigation } from "@/data/config";
import { cn } from "@/lib/cn";
import { Monogram } from "./monogram";

function useActiveSection(pathname: string) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navigation.map((n) => document.getElementById(n.id)).filter((el) => el !== null);
    // The last section that has passed the middle of the screen, so sections without a menu item keep the one before them.
    const update = () => {
      const middle = window.innerHeight * 0.45;
      const current = sections.findLast((el) => el.getBoundingClientRect().top <= middle);
      setActive(current?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return pathname === "/" ? active : pathname.startsWith("/projects") ? "projects" : "";
}

export function SiteHeader() {
  const pathname = usePathname();
  const active = useActiveSection(pathname);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  // A native modal dialog traps focus and closes on Escape.
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 lg:pt-5">
      <div className="pointer-events-auto mx-auto flex h-[3.75rem] max-w-[1180px] items-center justify-between rounded-full bg-white/85 pl-5 pr-2 text-ink shadow-[0_10px_40px_-14px_rgb(0_0_0/0.35)] ring-1 ring-ink/10 backdrop-blur-xl backdrop-saturate-150">
        <Link href="/#home" className="flex items-center gap-2.5 font-display text-[0.95rem] font-medium">
          <Monogram className="h-5 w-8" />
          {config.brand}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative block rounded-full px-4 py-2.5 text-[0.9rem] font-medium transition-colors duration-300",
                    active === item.id ? "text-paper" : "text-graphite hover:text-ink"
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/#contact"
          className="group hidden h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.9rem] font-medium text-paper transition-colors hover:bg-char lg:flex"
        >
          Let&apos;s connect
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        data-lenis-prevent
        className="pointer-events-auto m-0 h-[100dvh] max-h-none w-full max-w-none bg-ink text-paper backdrop:bg-ink"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
              animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col bg-ink"
            >
              <div className="frame flex h-[5.5rem] shrink-0 items-center justify-between">
                <Monogram className="h-5 w-8" />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full bg-paper text-ink">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile" className="frame flex flex-1 flex-col justify-center overflow-y-auto py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "py-2 font-display text-[clamp(2.2rem,11vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.045em]",
                      active === item.id ? "text-white" : "text-mute"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="frame flex flex-wrap gap-x-8 gap-y-2 border-t border-paper/15 py-6 text-silver">
                <a className="link py-1" href={`mailto:${config.email}`}>Email</a>
                <a className="link py-1" href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="link py-1" href={config.social.github} target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </header>
  );
}
