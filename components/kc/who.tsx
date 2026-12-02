"use client";

import { useState } from "react";
import { Btn } from "./ui";

const groups = [
  {
    id: "students",
    label: "Students",
    who: "a student",
    rest: "in KP.",
    get: "A real problem, a team, a mentor and a portfolio piece with a named owner",
    ask: "Show up weekly and finish the sprint",
  },
  {
    id: "founders",
    label: "Founders",
    who: "a founder",
    rest: "building a startup.",
    get: "Teammates, pilot sites, a stage at the monthly meetup and introductions to investors",
    ask: "Share what you learn and help the next founder",
  },
  {
    id: "private",
    label: "Private sector",
    who: "with a company",
    rest: "in KP.",
    get: "Software built for your actual work, piloted at your site",
    ask: "Post a real problem and give a pilot site and a contact",
  },
  {
    id: "government",
    label: "Government and institutions",
    who: "in government",
    rest: "or an institution.",
    get: "Working pilots on public-service and DPI problems with written agreements",
    ask: "Name a focal person and share the problem openly",
  },
  {
    id: "mentors",
    label: "Mentors and experts",
    who: "a mentor",
    rest: "or an expert.",
    get: "A defined role: one team, six weeks, a fixed time commitment",
    ask: "Volunteer your experience, with no pitching",
  },
];

export function Who() {
  const [active, setActive] = useState(groups[0].id);
  const g = groups.find((x) => x.id === active)!;
  const others = groups.filter((x) => x.id !== active);

  return (
    <section id="who" className="scroll-mt-24 py-20 sm:py-28">
      <p className="text-sm text-black/50">Who it is for</p>
      <h2 className="mt-3 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.03em]">
        A seat for everyone who builds in KP
      </h2>

      <p className="mt-8 text-[clamp(2.3rem,6vw,5rem)] font-medium tracking-[-0.04em] leading-[1.08]">
        I&rsquo;m{" "}
        <span className="relative inline-flex items-baseline gap-2 rounded-lg px-2 -mx-1 underline decoration-lime decoration-[6px] underline-offset-[10px] hover:bg-black/[0.04] focus-within:ring-2 focus-within:ring-black transition-colors cursor-pointer">
          <span className="serif italic font-normal">{g.who}</span>
          <svg width="0.4em" height="0.4em" viewBox="0 0 12 12" aria-hidden="true" className="self-center">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
          <select
            aria-label="Who you are"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base"
          >
            {groups.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </span>{" "}
        <span className="text-black/35">{g.rest}</span>
      </p>

      <p className="mt-6 text-sm text-black/55">
        Not you? I&rsquo;m{" "}
        {others.map((x, n) => (
          <span key={x.id}>
            <button
              type="button"
              onClick={() => setActive(x.id)}
              className="underline underline-offset-4 decoration-black/25 hover:decoration-black hover:text-black transition-colors"
            >
              {x.who}
            </button>
            {n < others.length - 1 ? " · " : ""}
          </span>
        ))}
      </p>

      <div className="mt-12 border-t border-black/15 pt-10 grid lg:grid-cols-12 gap-10" aria-live="polite">
        <div key={g.id} className="kc-swap lg:col-span-7 flex flex-col">
          <p className="text-xs uppercase tracking-[0.12em] text-black/45">What you get</p>
          <p className="mt-3 text-[clamp(1.4rem,2.4vw,2rem)] font-medium tracking-[-0.02em] leading-snug">{g.get}</p>
          <p className="mt-10 text-xs uppercase tracking-[0.12em] text-black/45">What we ask</p>
          <p className="mt-3 text-[clamp(1.15rem,1.8vw,1.5rem)] tracking-[-0.01em] leading-snug text-black/65">{g.ask}</p>
          <div className="mt-10">
            <Btn href="/join">Find your place →</Btn>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg">
            <img
              src="/images/kp/islamia-college-illustration.jpg"
              alt="Illustration of Islamia College Peshawar framed by cypress trees and a sunlit lawn"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover transition-transform duration-[1600ms] ease-out hover:scale-[1.04]"
            />
          </div>
          <p className="mt-2 text-xs text-black/45">Islamia College, Peshawar</p>
        </div>
      </div>
    </section>
  );
}
