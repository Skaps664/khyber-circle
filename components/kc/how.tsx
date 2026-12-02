import Link from "next/link";

const steps = [
  { t: "Problem Board", d: "Companies, departments and communities post real problems. We choose one or two a month.", href: "/problem-board" },
  { t: "Team match", d: "Students, founders and volunteer experts are put into a team around one problem.", href: "/sprints" },
  { t: "Six-week sprint", d: "The team builds with a mentor and a weekly check-in.", href: "/sprints" },
  { t: "Showcase", d: "Teams show the result to each other and to the person who posted the problem.", href: "/gatherings" },
  {
    t: "The world",
    d: "The best work is presented openly, with named investor introductions and a case study anyone can read.",
    href: "/gatherings",
  },
];

export function How() {
  return (
    <section id="what-we-do" className="scroll-mt-24 py-10">
      <div className="rounded-[20px] sm:rounded-[24px] bg-[#0f1115] text-white overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-5 p-7 sm:p-12 lg:p-14 flex flex-col">
          <p className="text-sm text-white/50">How it works</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-medium tracking-[-0.035em] leading-[1.04]">
            One cycle, <span className="serif italic">repeated</span>
          </h2>
          <p className="mt-auto pt-10 text-[15px] leading-relaxed text-white/65 max-w-sm">
            Everything the team builds is shared back, so the next team starts further ahead.
          </p>
        </div>
        <ol data-stagger className="lg:col-span-7 p-4 sm:p-8 lg:p-10 lg:pl-0 space-y-1">
          {steps.map((s, i) => (
            <li key={s.t}>
              <Link
                href={s.href}
                className="group flex items-baseline gap-5 py-4 px-3 rounded-lg hover:bg-white/[0.06] transition-colors"
              >
                <span className="text-sm tabular-nums text-white/40 group-hover:text-white/60">0{i + 1}</span>
                <span>
                  <span className="block text-3xl sm:text-4xl font-medium tracking-tight">{s.t}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-white/60 group-hover:text-white/80">{s.d}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
