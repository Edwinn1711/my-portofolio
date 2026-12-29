import Link from "next/link";
import { config } from "@/data/config";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="-mt-px overflow-hidden bg-ink text-paper">
      <Wordmark />
      <div className="frame flex flex-col gap-4 pb-8 pt-6 text-[0.9rem] text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-display text-paper">{config.brand}</span>
          <span className="ml-4">Medan, North Sumatra, Indonesia</span>
        </p>
        <ul className="flex flex-wrap gap-x-6">
          <li><Link className="link inline-flex min-h-9 items-center" href="/projects">All projects</Link></li>
          <li><a className="link inline-flex min-h-9 items-center" href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className="link inline-flex min-h-9 items-center" href={config.social.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a className="link inline-flex min-h-9 items-center" href={config.resume} download={config.resumeFileName}>Resume</a></li>
        </ul>
      </div>
    </footer>
  );
}
