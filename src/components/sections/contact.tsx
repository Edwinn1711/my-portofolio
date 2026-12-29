"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowDown, Check, Copy, Loader2 } from "lucide-react";
import { config } from "@/data/config";

const field =
  "mt-2 w-full rounded-2xl border-0 bg-white px-5 py-4 text-[1.05rem] text-ink outline-none ring-1 ring-inset ring-ink/15 transition-shadow focus:ring-2 focus:ring-ink disabled:opacity-60";

type Status = { kind: "idle" | "sending" } | { kind: "sent" | "failed"; text: string };

function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error);
      form.reset();
      setStatus({ kind: "sent", text: "Message sent. I will reply to your email address." });
    } catch (error) {
      const reason = error instanceof Error && error.message ? error.message : "The message was not sent.";
      setStatus({ kind: "failed", text: `${reason} You can also write to ${config.email}.` });
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-[1.75rem] bg-paper p-5 text-ink sm:p-8 lg:rounded-[2rem]">
      <div>
        <label htmlFor="fullName" className="font-medium">Your name</label>
        <input id="fullName" name="fullName" autoComplete="name" required minLength={2} maxLength={100} disabled={sending} className={field} />
      </div>
      <div>
        <label htmlFor="email" className="font-medium">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={sending} className={field} />
      </div>
      <div>
        <label htmlFor="message" className="font-medium">Message</label>
        <textarea id="message" name="message" rows={4} required minLength={10} maxLength={5000} disabled={sending} className={`${field} resize-y`} />
      </div>
      <div className="sr-field" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" disabled={sending} className="btn-ink h-16 w-full text-[1.05rem] disabled:opacity-70">
        {sending && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {sending ? "Sending message" : "Send message"}
      </button>
      <p role={status.kind === "failed" ? "alert" : "status"} className={status.kind === "sent" || status.kind === "failed" ? status.kind === "sent" ? "rounded-2xl bg-up px-5 py-4 font-medium" : "rounded-2xl bg-down px-5 py-4 font-medium" : "sr-only"}>
        {"text" in status ? status.text : ""}
      </p>
    </form>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(config.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          window.location.href = `mailto:${config.email}`;
        }
      }}
      className="btn h-12 bg-paper px-5 text-ink hover:bg-white"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
    </button>
  );
}

const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
const everySecond = (notify: () => void) => {
  const timer = setInterval(notify, 1000);
  return () => clearInterval(timer);
};

function LocalTime() {
  const time = useSyncExternalStore(everySecond, () => clock.format(new Date()), () => "");
  return (
    <p className="flex min-h-7 items-center gap-3 text-silver">
      {time && (
        <>
          <span className="pulse-dot h-2 w-2 rounded-full bg-up" aria-hidden="true" />
          {time} in Medan, Indonesia
        </>
      )}
    </p>
  );
}

const pill = "inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-medium ring-1 ring-inset ring-paper/30 transition-[background-color,color] duration-300 hover:bg-paper hover:text-ink";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-silver">
      <div className="rounded-t-[1.75rem] bg-ink pb-16 pt-20 text-paper lg:rounded-t-[3.5rem] lg:pb-24 lg:pt-32">
        <div className="frame">
          <h2 id="contact-title" className="max-w-[13ch] text-head">Have something interesting in mind?</h2>
          <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col justify-between gap-12 lg:col-span-6">
              <div>
                <p className="max-w-[34ch] text-lead text-silver">
                  Let&apos;s connect, exchange ideas, and build something meaningful. {config.availability}.
                </p>
                <a
                  href={`mailto:${config.email}`}
                  className="link mb-5 mt-9 inline-block font-display text-[clamp(0.85rem,4.7vw,1.4rem)] font-medium tracking-[-0.03em] lg:text-[clamp(1.4rem,2.1vw,2.1rem)]"
                >
                  {config.email}
                </a>
                <CopyEmail />
              </div>
              <div>
                <LocalTime />
                <ul className="mt-5 flex flex-wrap gap-2">
                  <li><a className={pill} href={config.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
                  <li><a className={pill} href={config.social.github} target="_blank" rel="noreferrer">GitHub</a></li>
                  <li>
                    <a className={pill} href={config.resume} download={config.resumeFileName}>
                      Resume
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
