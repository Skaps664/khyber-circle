import { Section, Eyebrow, H2 } from "./ui";

const rows = [
  { t: "Task and order tracker for a factory", s: "In sprint" },
  { t: "Citizen-facing form and status page for a department", s: "Open" },
  { t: "Work tracker for a family business on WhatsApp", s: "Piloting" },
  { t: "Graduate and internship tracker for a university", s: "Done" },
];

const tone: Record<string, string> = {
  Open: "bg-white ring-1 ring-black/15",
  "In sprint": "bg-black/[0.06]",
  Piloting: "bg-black text-white",
  Done: "bg-black/10 text-black/60",
};

export function Platform() {
  return (
    <Section id="platform" className="border-t border-black/10">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <Eyebrow>The platform</Eyebrow>
          <H2 className="mt-3">
            One place to <span className="serif italic font-normal">see the work</span>
          </H2>
          <p className="mt-5 text-[15px] leading-relaxed text-black/65 max-w-md">
            We run problems, teams and sprints on a single platform, starting from EazStart. Team members update
            tasks. Mentors and investors can follow along but cannot edit. When a sprint ends, the record stays public
            as a case study.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl bg-white ring-1 ring-black/10 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.5)] overflow-hidden">
            <div className="flex items-center justify-between px-5 h-12 border-b border-black/10 text-sm">
              <span className="font-medium">Problem Board</span>
              <span className="text-xs text-black/45">Example view</span>
            </div>
            <ul>
              {rows.map((r) => (
                <li key={r.t} className="flex items-center justify-between gap-4 px-5 py-4 border-b border-black/[0.06] last:border-0">
                  <span className="text-[15px] leading-snug">{r.t}</span>
                  <span className={`shrink-0 inline-flex h-7 items-center px-2.5 rounded-md text-xs font-medium ${tone[r.s]}`}>
                    {r.s}
                  </span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-3 text-xs border-t border-black/10 bg-cream">
              <p className="px-5 py-3"><span className="block text-black/45">Team</span>Can edit</p>
              <p className="px-5 py-3 border-l border-black/10"><span className="block text-black/45">Mentors, investors</span>View only</p>
              <p className="px-5 py-3 border-l border-black/10"><span className="block text-black/45">After the sprint</span>Public case study</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
