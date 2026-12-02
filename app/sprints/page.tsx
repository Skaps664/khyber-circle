import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section, Eyebrow, H2, Btn, BtnRow, Bullets, DataTable, Lead } from "@/components/kc/ui";

export const metadata: Metadata = { title: "Sprints" };

export default function SprintsPage() {
  return (
    <Shell>
      <PageHead
        eyebrow="Sprints"
        title={<>Six weeks to build <span className="serif italic font-normal">something real.</span></>}
        intro="A sprint takes one problem from brief to working pilot. Every team has students, at least one founder or experienced builder, and a volunteer mentor."
      >
        <BtnRow>
          <Btn href="/join">Join a sprint</Btn>
          <Btn href="/join" variant="outline">Become a mentor</Btn>
        </BtnRow>
      </PageHead>

      <Section>
        <Eyebrow>Week by week</Eyebrow>
        <H2 className="mt-3">From brief to pilot</H2>
        <DataTable
          head={["Week", "What happens"]}
          rows={[
            ["1", "Team meets the problem owner. Roles and a goal are agreed in a one-page team charter."],
            ["2 to 5", "Build. A 30-minute check-in each week with the mentor and sprint lead. Progress is visible on the platform."],
            ["6", "Demo to the problem owner and the Builders Meetup, plus a handover note."],
            ["After", "Pilot with the owner, then a case study is published. A check at 90 days: is it still in use?"],
          ]}
        />
      </Section>

      <Section className="border-t border-black/10">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Eyebrow>Who can join a sprint</Eyebrow>
            <Lead className="mt-4 text-[17px] text-black/75">
              Students from any KP university, startup founders and developers, designers and analysts from companies,
              and people from government who want to help. You do not need a team. We match you.
            </Lead>
          </div>
          <div>
            <Eyebrow>Rules every sprint follows</Eyebrow>
            <Bullets
              className="mt-4"
              items={[
                "Everything built is documented so the next team can reuse it.",
                "Nobody judges a team they have a link with.",
                "Teams own what they make; the problem owner gets the right to use it. Terms are written down before the sprint begins. [Confirm with the team.]",
              ]}
            />
          </div>
        </div>
        <BtnRow className="mt-12">
          <Btn href="/join">Join a sprint</Btn>
          <Btn href="/join" variant="outline">Become a mentor</Btn>
        </BtnRow>
      </Section>
    </Shell>
  );
}
