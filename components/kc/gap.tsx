import { Section, Eyebrow, H2, Lead } from "./ui";

const groups = [
  {
    g: "Students",
    have: "Time, skill and the wish to learn",
    miss: "Real problems to build, and someone to review the work",
  },
  { g: "Founders and startups", have: "Products and speed", miss: "Customers who will pilot, and experienced guides" },
  {
    g: "Private sector",
    have: "Daily tasks and workflows that still run on paper and WhatsApp",
    miss: "Local software built for how they actually work",
  },
  {
    g: "Government",
    have: "Public services that need digital public infrastructure (DPI)",
    miss: "Builders who will take a problem on and finish it",
  },
];

export function Gap() {
  return (
    <Section id="gap" className="border-t border-black/10">
      <div className="grid lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7">
          <Eyebrow>The gap</Eyebrow>
          <H2 className="mt-3">
            Four groups, one province, <span className="serif italic font-normal">no shared table</span>
          </H2>
        </div>
        <Lead className="lg:col-span-5">
          Each group holds one piece of the answer. The Circle puts the pieces together and sets a deadline.
        </Lead>
      </div>

      <div data-stagger className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 rounded-xl overflow-hidden ring-1 ring-black/10">
        {groups.map((x, i) => (
          <div key={x.g} className="bg-paper p-6 flex flex-col">
            <span className="text-xs tabular-nums text-black/40">0{i + 1}</span>
            <p className="mt-3 text-xl font-semibold tracking-tight">{x.g}</p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.1em] text-black/45">What they have</p>
            <p className="mt-1.5 text-[15px] leading-snug">{x.have}</p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.1em] text-black/45">What they are missing</p>
            <p className="mt-1.5 text-[15px] leading-snug text-black/60">
              {x.miss}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
