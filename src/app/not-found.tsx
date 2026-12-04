import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for doesn't exist or has been moved.",
};

const SECTIONS = [
  { title: "Skills", href: "/#skills" },
  { title: "Experience", href: "/#experience" },
  { title: "Organizations", href: "/#organizations" },
  { title: "Projects", href: "/#projects" },
  { title: "Contact", href: "/#contact" },
];

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 pb-16 pt-32 text-center">
      <p className="font-display text-7xl font-bold tracking-tight sm:text-8xl" aria-hidden="true">
        404
      </p>
      <h1 className="mt-4 text-xl font-semibold sm:text-2xl">Page not found</h1>
      <p className="mt-3 max-w-sm text-sm text-muted-foreground sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="mt-8 w-full max-w-[426px] rounded-2xl border border-border bg-muted/40 p-6 text-left">
        <div className="flex items-center gap-3 text-sm font-medium">
          <ShieldAlert className="h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
          Try one of these sections instead
        </div>
        <nav aria-label="Portfolio sections" className="mt-4 flex flex-wrap gap-2">
          {SECTIONS.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="inline-flex min-h-9 items-center rounded-full border border-border px-3.5 text-sm text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {section.title}
            </Link>
          ))}
        </nav>
      </div>

      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>
    </main>
  );
}
