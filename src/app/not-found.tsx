import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="frame flex min-h-[80svh] flex-col justify-end pb-20 pt-40">
      <h1 className="text-head">This page is off.</h1>
      <p className="mt-6 max-w-[44ch] text-lead text-char">The address does not exist or has moved. The rest of the site is still running.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn-ink">Go to the home page</Link>
        <Link href="/projects" className="btn-glass">See all projects</Link>
      </div>
    </main>
  );
}
