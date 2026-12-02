import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section, Eyebrow, H2, Btn, BtnRow, Bullets, DataTable, TeamNote, Rich } from "@/components/kc/ui";
import { partnersIntro } from "@/components/kc/partners-strip";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <Shell>
      <PageHead
        eyebrow="Who builds this with us"
        title={<>A table is better when more people are <span className="serif italic font-normal">sitting at it.</span></>}
        intro={partnersIntro}
      >
        <BtnRow>
          <Btn href="mailto:contact@khybercircle.com?subject=Become%20a%20partner">Become a partner</Btn>
          <Btn disabledNote="being prepared">Download the partner pack</Btn>
        </BtnRow>
      </PageHead>

      <Section>
        <div className="grid lg:grid-cols-12 gap-10 items-center rounded-xl bg-ink text-white p-7 sm:p-12">
          <div className="lg:col-span-4">
            <span className="inline-flex h-7 items-center px-2.5 rounded-md bg-white/10 text-white text-xs font-medium">Featured partner</span>
            <p className="mt-5 text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.035em] leading-none">NIC Peshawar</p>
          </div>
          <p className="lg:col-span-8 text-[17px] leading-relaxed text-white/80">
            <Rich text="The National Incubation Centre in Peshawar has incubated more than 160 startups. It is our first institutional partner and co-hosts the Professionals Circle in December 2026. [Confirm wording with NIC. Add a quote only if NIC approves it.]" />
          </p>
        </div>
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>Partner groups</Eyebrow>
        <H2 className="mt-3">Who gives what, and what they get back</H2>
        <DataTable
          head={["Group", "Who they are", "What they give", "What the Circle gives back"]}
          rows={[
            ["Institutional partners", "NIC Peshawar, [other incubators, PSEB, Directorate of IT, government bodies]", "Introductions, venues, problem briefs, endorsement", "Joint sessions, a named role in the programme, a public result"],
            ["Universities", "[Names to confirm]", "A liaison, student teams and rooms", "Real problems for students, case studies and a path to internships"],
            ["Companies and problem owners", "[Names to confirm]", "A real problem, a pilot site and a contact", "Software built for you, piloted at your site"],
            ["Host venues", "[Names to confirm]", "A room for a meetup or showcase", "A full programme, guests and a recap with your name on it"],
            ["Sponsors", "[Names to confirm]", "Budget or in-kind support", "Visibility and a three-minute spotlight"],
            ["Mentors and experts", "[Individuals, with permission]", "An hour a week for one team over six weeks", "A named role and a record of the teams you guided"],
          ]}
        />
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>Ways to take part</Eyebrow>
        <H2 className="mt-3">Pick what fits</H2>
        <DataTable
          head={["Option", "Good for", "Commitment"]}
          rows={[
            ["Host a gathering", "Venues, universities, companies", "A room and a welcome, one evening"],
            ["Post a problem", "Companies, departments, communities", "A named contact and one hour a week for six weeks"],
            ["Mentor a team", "Experienced professionals", "One team, six weeks, a fixed weekly slot"],
            ["Sponsor an event or sprint", "Companies, banks, institutions", "[Amount tiers to be set], one event or one sprint"],
            ["Open your doors to a pilot", "Companies and public offices", "A site, data and a contact"],
            ["Back the Circle in kind", "Anyone", "Printing, equipment, travel, food and tea"],
          ]}
        />
      </Section>

      <Section className="border-t border-black/10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>What partnership means</Eyebrow>
            <H2 className="mt-3">The fine print, in plain words</H2>
          </div>
          <div className="lg:col-span-7">
            <Bullets
              items={[
                "We are non-partisan. We work with every government body and do not take sides on politics.",
                "Sponsors do not choose speakers, members or who is shown. Everyone goes through the same open process.",
                "Nobody judges a team they have a link with. An independent jury scores showcases.",
                "Everything is written down. Partners get a one-page agreement, and every pilot has one too.",
                "You can see where money goes. [Publish a yearly summary of income and spending.]",
              ]}
            />
          </div>
        </div>
        <BtnRow className="mt-12">
          <Btn href="mailto:contact@khybercircle.com?subject=Become%20a%20partner">Become a partner</Btn>
          <Btn disabledNote="being prepared">Download the partner pack</Btn>
        </BtnRow>
        <TeamNote>
          Partner pack (to prepare): one page on what the Circle is, one on the cycle, the phase plan, the list of options
          above and the fairness rules.
        </TeamNote>
      </Section>
    </Shell>
  );
}
