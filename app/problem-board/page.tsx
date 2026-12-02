import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section, Eyebrow, H2, H3, Btn, BtnRow, Bullets, Steps, TeamNote, Rich } from "@/components/kc/ui";
import { MailForm } from "@/components/kc/mail-form";

export const metadata: Metadata = { title: "Problem Board" };

const statuses = ["Open", "In sprint", "Piloting", "Done"];

export default function ProblemBoardPage() {
  return (
    <Shell>
      <PageHead
        eyebrow="Problem Board"
        title={<>Real problems. Named owners. <span className="serif italic font-normal">Six weeks.</span></>}
        intro="The Problem Board is where companies, departments and communities in KP post something that needs building. A problem gets on the board only if it is real, can be worked on in six weeks, has a person who owns it, and is something technology can help with."
      >
        <BtnRow>
          <Btn href="#post">Post a problem</Btn>
          <Btn href="#open" variant="outline">See open problems</Btn>
        </BtnRow>
      </PageHead>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Examples</Eyebrow>
            <H2 className="mt-3">What a problem looks like</H2>
          </div>
          <div className="lg:col-span-7">
            <Bullets
              items={[
                "A factory that tracks orders on paper and needs a simple task and order tracker.",
                "A department that wants a citizen-facing service to be digital, such as a form, a queue or a status page.",
                "A family business whose staff coordinate on WhatsApp and lose track of work.",
                "A university that wants to follow its graduates and internships in one place.",
              ]}
            />
            <TeamNote>These are examples of the kind of brief we want. Replace with the first real problems once they are collected.</TeamNote>
          </div>
        </div>
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>How to post one</Eyebrow>
        <H2 className="mt-3">Four steps from form to brief</H2>
        <Steps
          items={[
            { t: "Fill in the short form", d: "What is the problem, who is affected, who owns it, and what would count as solved." },
            { t: "We review it", d: "We review it within [7 days] and tell you if it fits." },
            { t: "It is published", d: "If it is chosen, it is published as a brief and teams can pick it up." },
            { t: "You get a pilot", d: "You get a pilot slot, a named contact on the team and a short report at the end." },
          ]}
        />
        <div className="mt-3 grid md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-ink text-white p-6 sm:p-8">
            <H3>What the owner promises</H3>
            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
              A named contact, one hour a week during the sprint, and a pilot site or real data to test on.
            </p>
          </div>
          <div className="rounded-xl bg-cream ring-1 ring-black/[0.06] p-6 sm:p-8">
            <H3>What the Circle promises</H3>
            <p className="mt-3 text-[15px] leading-relaxed text-black/75">
              The problem is shown openly, the team is matched and mentored, and the result is checked with you before
              it is shown to anyone.
            </p>
          </div>
        </div>
      </Section>

      <Section id="post" className="border-t border-black/10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>Post a problem</Eyebrow>
            <H2 className="mt-3">Tell us what needs building</H2>
          </div>
          <div className="lg:col-span-8">
            <MailForm
              subject="Problem Board: new problem"
              submitLabel="Post a problem"
              success="Thank you. We review every problem within [7 days] and tell you if it fits."
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "org", label: "Company, department or community", required: true, autoComplete: "organization" },
                { name: "owner", label: "Who owns it", required: true, placeholder: "The named person responsible" },
                { name: "problem", label: "What is the problem", type: "textarea", required: true },
                { name: "affected", label: "Who is affected", type: "textarea", required: true },
                { name: "solved", label: "What would count as solved", type: "textarea", required: true },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section id="open" className="border-t border-black/10">
        <Eyebrow>Open problems</Eyebrow>
        <H2 className="mt-3">The board</H2>
        <div className="mt-8 flex flex-wrap gap-2 text-xs">
          {statuses.map((s) => (
            <span key={s} className="inline-flex h-7 items-center px-2.5 rounded-md bg-black/[0.05]">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-6 rounded-xl ring-1 ring-black/10 overflow-hidden">
          <div className="hidden md:grid grid-cols-4 gap-4 px-5 py-3 bg-cream text-xs uppercase tracking-[0.1em] text-black/45">
            <span>Title</span>
            <span>Posted by</span>
            <span>Sector</span>
            <span>Status</span>
          </div>
          <div className="px-5 py-14 text-center">
            <p className="text-lg font-medium tracking-tight">
              <Rich text="The first board opens in [Feb 2027]. Post yours now." />
            </p>
            <div className="mt-5 flex justify-center">
              <Btn href="#post">Post a problem</Btn>
            </div>
          </div>
        </div>
      </Section>
    </Shell>
  );
}
