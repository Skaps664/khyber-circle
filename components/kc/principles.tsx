"use client";

import { useState } from "react";

const principles = [
  { t: "Everyone sits at the same table", b: "Students, founders, companies and government are shown and heard the same way." },
  { t: "Build, do not just talk", b: "A meeting ends with a task, a team or an introduction." },
  { t: "Experience travels", b: "Those who have done it guide those starting out, in the open." },
  { t: "Fair, in public", b: "Open rules, independent juries, no pay for a place on the stage." },
  { t: "Share what we make", b: "Everything built is documented and available to the next team." },
  { t: "Hospitality first", b: "Every guest is welcomed, fed and introduced." },
];

export function Principles() {
  const [i, setI] = useState(0);
  const p = principles[i];
  const next = () => setI((i + 1) % principles.length);
  const prev = () => setI((i - 1 + principles.length) % principles.length);

  return (
    <section id="principles" className="py-20 sm:py-24 text-center">
      <p className="inline-flex items-center gap-2 text-xs text-black/70">
        <span className="w-4 h-4 rounded-full bg-ink text-white inline-flex items-center justify-center text-[9px] font-semibold">6</span>
        Six principles
      </p>
      <h2 className="mt-4 mx-auto max-w-[14ch] text-[clamp(2.4rem,5.6vw,4.75rem)] font-semibold tracking-[-0.045em] leading-[1]">
        What we hold ourselves to
      </h2>
      <div className="mt-7 flex items-center justify-center gap-2">
        <a
          href="/join"
          className="inline-flex h-11 items-center px-6 rounded-full bg-ink text-white text-sm font-medium hover:bg-black/80 transition-colors"
        >
          Join the Circle
        </a>
        <a
          href="/faq"
          className="inline-flex h-11 items-center px-6 rounded-full border border-black/20 text-sm font-medium hover:border-black transition-colors"
        >
          Read the FAQ
        </a>
      </div>

      {/* Banner with floating principle card */}
      <div className="relative mt-14 rounded-xl overflow-hidden h-[440px] sm:h-[400px] text-left">
        <img
          src="/images/kp/new-hero.webp"
          alt="Brightly painted Bab-e-Khyber gate over a road, with a cyclist and mountains behind"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute top-5 left-5 inline-flex items-center gap-3 text-white text-sm">
          <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur inline-flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M7 0l1.6 5.4L14 7l-5.4 1.6L7 14l-1.6-5.4L0 7l5.4-1.6z" fill="currentColor" />
            </svg>
          </span>
          Our principles
        </div>

        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[460px]">
          <div className="flex -space-x-2 mb-[-14px] ml-4 relative z-10">
            <img src="/images/kp/chai-illustration.jpg" alt="" className="w-9 h-9 rounded-lg object-cover ring-2 ring-white" />
            <img src="/images/kp/class-circle.jpg" alt="" className="w-9 h-9 rounded-lg object-cover ring-2 ring-white" />
          </div>
          <div className="rounded-2xl bg-white text-black p-4 pt-6 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.55)]">
            <div key={i} aria-live="polite" className="kc-swap min-h-[88px]">
              <p className="text-[15px] font-semibold tracking-tight">{p.t}</p>
              <p className="mt-1 text-sm leading-snug text-black/65">{p.b}</p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous principle"
                className="w-8 h-8 rounded-full border border-black/15 inline-flex items-center justify-center hover:border-black transition-colors"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>
              </button>
              <span className="ml-auto inline-flex h-8 items-center px-3 rounded-full border border-black/15 text-xs tabular-nums">
                {String(i + 1).padStart(2, "0")} / 0{principles.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next principle"
                className="w-8 h-8 rounded-full bg-ink text-white inline-flex items-center justify-center hover:bg-black/80 transition-colors"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-white/85">
            Want to help shape these?{" "}
            <a href="mailto:contact@khybercircle.com" className="font-semibold underline underline-offset-2">
              Write to the core team
            </a>
          </p>
        </div>
      </div>

      {/* Principle names row, like a logo strip */}
      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3" role="group" aria-label="Choose a principle">
        {principles.map((x, n) => (
          <button
            key={x.t}
            type="button"
            onClick={() => setI(n)}
            aria-pressed={n === i}
            className={`text-sm font-semibold tracking-tight transition-colors ${
              n === i ? "text-black" : "text-black/35 hover:text-black/70"
            }`}
          >
            {x.t}
          </button>
        ))}
      </div>

    </section>
  );
}
