"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";

/** Made-up sentences that show the idea behind KAWALRISET. Not output from the app. */
const CLAIMS = [
  {
    claim: "Two-step sign-in stopped every attack in the study",
    ref: 1,
    source: "Accounts with two-step sign-in were taken over less often than accounts without it.",
    supported: false,
    verdict: "Unsupported",
    reason: "The source says less often, not never.",
  },
  {
    claim: "Most participants reused a password",
    ref: 2,
    source: "Of the people we interviewed, more than half used the same password on several sites.",
    supported: true,
    verdict: "Supported",
    reason: "More than half is most of the participants.",
  },
  {
    claim: "Short lessons work better than long ones",
    ref: 3,
    source: "This paper describes how the questionnaire was translated and tested.",
    supported: false,
    verdict: "Wrong source",
    reason: "The cited paper is about a questionnaire, not lesson length.",
  },
];

export function ClaimCheck() {
  const [open, setOpen] = useState(0);
  const item = CLAIMS[open];

  return (
    <div className="grid h-full content-center gap-4">
      <div className="window p-6 sm:p-8">
        <p className="font-mono text-label text-graphite">Manuscript</p>
        <p className="mt-4 font-display text-[clamp(1.25rem,2.1vw,1.9rem)] leading-[1.5] tracking-[-0.02em]">
          {CLAIMS.map((c, i) => (
            <span key={c.ref}>
              <button
                type="button"
                aria-pressed={i === open}
                onClick={() => setOpen(i)}
                className={cn(
                  "inline bg-gradient-to-r bg-left bg-no-repeat text-left transition-[background-size] duration-500 ease-out [box-decoration-break:clone]",
                  "from-project to-project px-1",
                  i === open ? "bg-[length:100%_100%]" : "bg-[length:0%_100%] underline decoration-ink/25 decoration-dotted underline-offset-[6px] hover:bg-[length:100%_12%] hover:bg-bottom"
                )}
              >
                {c.claim} [{c.ref}].
              </button>{" "}
            </span>
          ))}
        </p>
      </div>

      <div className="window relative ml-auto min-h-[12.5rem] w-full p-6 sm:w-[86%] sm:p-7" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={open} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            <p className="font-mono text-label text-graphite">Source [{item.ref}]</p>
            <p className="mt-2 text-[1.05rem] leading-relaxed">{item.source}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.9rem] font-semibold text-ink", item.supported ? "bg-up" : "bg-down")}>
                {item.supported ? <Check className="h-4 w-4" aria-hidden="true" /> : <X className="h-4 w-4" aria-hidden="true" />}
                {item.verdict}
              </span>
              {item.reason}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="text-label font-medium">Example text that shows the idea. Not a screenshot of the app.</p>
    </div>
  );
}
