import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section, Eyebrow, H2, Btn, BtnRow, Bullets, DataTable, Lead, TeamNote } from "@/components/kc/ui";

export const metadata: Metadata = { title: "Roadmap and how the Circle is run" };

const phases = [
  { p: "Foundation", when: "Now", opens: "Team, mandate and the annual agenda. First meetup held.", target: "Done: first meetup run", done: true },
  {
    p: "Phase 1",
    when: "Dec 2026 to Feb 2027",
    opens: "Operations, Events and Media, Programs and Mentorship, Partnerships and Sponsors. The Professionals Circle with NIC Peshawar.",
    target: "Two meetups from a written run of show, a first Problem Board with 3 problems, 5 mentors signed",
  },
  {
    p: "Phase 2",
    when: "Mar to Jun 2027",
    opens: "Startups and Founders, Academia and Students, Private Sector, Government Affairs. First sprints.",
    target: "The first 3 sprints finished and 1 pilot confirmed by its problem owner",
  },
  { p: "Phase 3", when: "Jul to Nov 2027", opens: "City Chapters and Investor Relations.", target: "The first city chapter through its pilot meetup" },
];

export default function RoadmapPage() {
  return (
    <Shell>
      <PageHead
        eyebrow="Roadmap"
        title={<>Three phases. <span className="serif italic font-normal">Each one earns the next.</span></>}
        intro="We do not open everything at once. Each phase has a target that must be met before the next begins, and we publish whether we met it."
      />

      <Section>
        <ol data-stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {phases.map((x) => (
            <li key={x.p} className={`rounded-xl p-6 flex flex-col ring-1 ${x.done ? "bg-ink text-white ring-ink" : "bg-cream ring-black/[0.06]"}`}>
              <p className={`text-xs ${x.done ? "text-white/55" : "text-black/50"}`}>{x.when}</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">{x.p}</p>
              <p className={`mt-4 text-[11px] uppercase tracking-[0.1em] ${x.done ? "text-white/45" : "text-black/45"}`}>What opens</p>
              <p className={`mt-1 text-sm leading-relaxed ${x.done ? "text-white/80" : "text-black/70"}`}>{x.opens}</p>
              <div className="mt-auto pt-6">
                <p className={`text-[11px] uppercase tracking-[0.1em] ${x.done ? "text-white/45" : "text-black/45"}`}>Target before the next phase</p>
                <p className={`mt-1.5 inline rounded px-1 text-sm font-medium leading-relaxed [box-decoration-break:clone] ${x.done ? "text-white" : "text-black"}`}>
                  {x.target}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[15px] text-black/70">
          Our first meetup has already taken place. Next: the Professionals Circle in December 2026.
        </p>
        <TeamNote>Targets such as 5 mentors, 3 problems and 3 sprints are placeholders until the team confirms them.</TeamNote>
      </Section>

      <Section id="how-we-are-run" className="border-t border-black/10">
        <div className="grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-6">
            <Eyebrow>How the Circle is run</Eyebrow>
            <H2 className="mt-3">
              Open about <span className="serif italic font-normal">who does what.</span>
            </H2>
          </div>
          <Lead className="lg:col-span-6 text-[15px]">
            A Board of Founding Directors holds the brand, the money, the code of conduct and the calendar. Under it, ten
            directorships each have one Director who is answerable for their numbers.
          </Lead>
        </div>
        <DataTable
          head={["Directorship", "What it does", "Opens"]}
          rows={[
            ["Operations", "Admin, finance records, volunteers and the monthly scorecard", "Phase 1"],
            ["Events and Media", "Every meetup and showcase, hospitality at the door, and the Weekly Founder Qissa", "Phase 1"],
            ["Programs and Mentorship", "The Problem Board, team matching, sprints, mentors and the tools", "Phase 1"],
            ["Partnerships and Sponsors", "Sponsors, host venues, universities and institutional partners", "Phase 1"],
            ["Startups and Founders", "Founder talks, the Hot Seat and pilot support", "Phase 2"],
            ["Academia and Students", "Universities, student teams, internships", "Phase 2"],
            ["Private Sector", "Company problems, pilot sites and adoption", "Phase 2"],
            ["Government Affairs", "Public-service problems and DPI pilots, strictly non-partisan", "Phase 2"],
            ["City Chapters", "Opening and supporting chapters across KP", "Phase 3"],
            ["Investor Relations", "Introducing proven startups to investors and angels", "Phase 3"],
          ]}
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-12">
          <div>
            <Eyebrow>How people move up</Eyebrow>
            <div className="mt-5 space-y-4">
              <Ladder steps={["Member", "Associate", "Lead", "Manager", "Director"]} />
              <Ladder label="In a chapter" steps={["Member", "Vice President", "President", "Director"]} />
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-black/70">
              Promotion follows what someone has delivered and the respect of their peers.
            </p>
          </div>
          <div>
            <Eyebrow>Rules for everyone</Eyebrow>
            <Bullets
              items={[
                "Sponsors get visibility and a three-minute spotlight, never a say in who speaks, who joins or who is shown.",
                "No pay-to-speak and no pay-to-be-featured.",
                "One person, one hat at a time. Anyone with a link to a decision steps aside from it.",
                "Leaders serve one year with a named deputy, and hand over at the anniversary.",
              ]}
            />
          </div>
        </div>

        <BtnRow className="mt-12">
          <Btn href="/join">Volunteer with the Circle</Btn>
          <Btn disabledNote="draft, coming soon">Read the full operating model</Btn>
        </BtnRow>
        <TeamNote>
          Decide whether the full ten-directorship list belongs on the public site or only in a short &ldquo;How we are
          run&rdquo; paragraph. The operating model itself is still a draft for the team.
        </TeamNote>
      </Section>
    </Shell>
  );
}

function Ladder({ steps, label }: { steps: string[]; label?: string }) {
  return (
    <div>
      {label ? <p className="mb-2 text-xs text-black/50">{label}</p> : null}
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className={`inline-flex h-8 items-center px-3 rounded-md ${i === steps.length - 1 ? "bg-ink text-white" : "bg-black/[0.05]"}`}>{s}</span>
            {i < steps.length - 1 ? <span aria-hidden="true" className="text-black/30">→</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
